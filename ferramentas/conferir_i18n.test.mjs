// Testes de ferramentas/conferir_i18n.mjs, incluindo o teste de mutação exigido na Issue #1016.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { PAGINAS, conferirSite } from './conferir_i18n.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function copiarSiteParaTemp() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'flipkin-site-i18n-'));
  for (const arq of PAGINAS) fs.copyFileSync(path.join(RAIZ, arq), path.join(tmp, arq));
  fs.cpSync(path.join(RAIZ, 'assets'), path.join(tmp, 'assets'), { recursive: true });
  return tmp;
}

test('site atual passa com 0 chaves sem texto em todas as páginas', () => {
  const res = conferirSite(RAIZ);
  assert.equal(res.ok, true);
  assert.equal(res.resultados.length, 6);
  for (const r of res.resultados) {
    assert.equal(r.faltando.length, 0, `${r.pagina} com chaves sem texto`);
    assert.ok(r.total > 0, `${r.pagina} sem chaves lidas`);
  }
  const out = execFileSync('node', [path.join(RAIZ, 'ferramentas/conferir_i18n.mjs'), RAIZ], { encoding: 'utf8' });
  assert.match(out, /termos\.html: \d+ chaves, 0 sem texto/);
});

test('mutação (#1016): remover <script src="assets/i18n3.js"> de termos.html falha com exit 1', () => {
  const tmp = copiarSiteParaTemp();
  try {
    const termosPath = path.join(tmp, 'termos.html');
    const original = fs.readFileSync(termosPath, 'utf8');
    const mutado = original.replace(/<script\s+src="assets\/i18n3\.js"[^>]*><\/script>\s*/i, '');
    assert.notEqual(mutado, original, 'esperava encontrar assets/i18n3.js em termos.html');
    fs.writeFileSync(termosPath, mutado);

    const proc = spawnSync('node', [path.join(RAIZ, 'ferramentas/conferir_i18n.mjs'), tmp], { encoding: 'utf8' });
    assert.equal(proc.status, 1, 'script precisa falhar quando i18n3.js falta em termos.html');
    assert.match(proc.stdout, /termos\.html: \d+ chaves, [1-9]\d* sem texto/);
    assert.match(proc.stderr, /termos\.title \[faltando: pt, en, es\]/);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('falha quando uma chave usada no HTML está vazia em uma das línguas', () => {
  const tmp = copiarSiteParaTemp();
  try {
    const idx = path.join(tmp, 'licencas.html');
    fs.writeFileSync(idx, fs.readFileSync(idx, 'utf8').replace('lic.title', 'chave.inexistente.teste'));
    const proc = spawnSync('node', [path.join(RAIZ, 'ferramentas/conferir_i18n.mjs'), tmp], { encoding: 'utf8' });
    assert.equal(proc.status, 1);
    assert.match(proc.stderr, /chave\.inexistente\.teste \[faltando: pt, en, es\]/);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('chaves usadas em t(...) por convite.js e site.js (lista de espera, #1455) têm pt, en e es', async () => {
  const { carregarDicionario, extrairScriptsI18n } = await import('./conferir_i18n.mjs');
  const dic = carregarDicionario(RAIZ, extrairScriptsI18n(fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8')));
  const chaves = new Set();
  for (const arq of ['assets/convite.js', 'assets/site.js']) {
    const src = fs.readFileSync(path.join(RAIZ, arq), 'utf8');
    for (const m of src.matchAll(/\bt\('((?:wait|ref|ok)\.[a-zA-Z0-9]+)'/g)) chaves.add(m[1]);
    for (const m of src.matchAll(/(?:say|avisar)\('((?:wait|ref|ok)\.[a-zA-Z0-9]+)'/g)) chaves.add(m[1]);
  }
  assert.ok(chaves.has('ref.igok') && chaves.has('wait.error') && chaves.has('ref.copied'));
  for (const c of chaves) for (const l of ['pt', 'en', 'es']) assert.ok(dic[c] && dic[c][l], `${c} sem ${l}`);
});

// Extrai as declarações de um seletor exato fora ou dentro de @media (forced-colors: active), na ordem da cascata.
function cascata(css, seletorAlvo, emForced = false) {
  const limpo = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const props = new Map();
  const aplicar = (corpo) => {
    for (const d of corpo.split(';')) {
      const i = d.indexOf(':');
      if (i > 0) props.set(d.slice(0, i).trim(), d.slice(i + 1).trim());
    }
  };
  let pos = 0;
  while (pos < limpo.length) {
    const abre = limpo.indexOf('{', pos);
    if (abre < 0) break;
    const cab = limpo.slice(pos, abre).trim();
    if (cab.startsWith('@')) {
      let nivel = 1, p = abre + 1;
      while (p < limpo.length && nivel > 0) { if (limpo[p] === '{') nivel++; else if (limpo[p] === '}') nivel--; p++; }
      const interno = limpo.slice(abre + 1, p - 1);
      const ehForced = /^@media\s*\(\s*forced-colors\s*:\s*active\s*\)/i.test(cab);
      if (emForced && ehForced) {
        for (const m of interno.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
          if (m[1].split(',').map((s) => s.trim()).includes(seletorAlvo)) aplicar(m[2]);
        }
      }
      pos = p;
    } else {
      const fecha = limpo.indexOf('}', abre + 1);
      if (fecha < 0) break;
      if (!emForced && cab.split(',').map((s) => s.trim()).includes(seletorAlvo)) aplicar(limpo.slice(abre + 1, fecha));
      pos = fecha + 1;
    }
  }
  return props;
}

test('tema escuro forçado (#1512): todas as 6 páginas declaram color-scheme dark, theme-color #1d1b3a e darkreader-lock', () => {
  for (const pag of PAGINAS) {
    const html = fs.readFileSync(path.join(RAIZ, pag), 'utf8');
    assert.match(html, /<meta\s+name="theme-color"\s+content="#1d1b3a"\s*>/i, `${pag} sem theme-color #1d1b3a`);
    assert.match(html, /<meta\s+name="color-scheme"\s+content="dark"\s*>/i, `${pag} sem color-scheme dark`);
    assert.match(html, /<meta\s+name="darkreader-lock"\s*>/i, `${pag} sem darkreader-lock`);
    assert.doesNotMatch(html, /black-translucent/i, `${pag} não deve usar black-translucent`);
  }
});

test('tema escuro forçado (#1512): cascata preserva :root escuro, campos LCD legíveis sem reinversão e estados em forced-colors sem URL externa', () => {
  const c2 = fs.readFileSync(path.join(RAIZ, 'assets/c2.css'), 'utf8');
  assert.doesNotMatch(c2, /https?:\/\//i, 'c2.css não deve ter URL externa');
  assert.equal(cascata(c2, ':root').get('color-scheme'), 'dark');
  for (const sel of ['.field input', '.field select', '.reflink input', '.draw-row input']) {
    assert.notEqual(cascata(c2, sel).get('color-scheme'), 'light', `${sel} não deve reativar WebContentsForceDark com color-scheme: light`);
  }
  assert.equal(cascata(c2, '.field input').get('caret-color'), 'var(--lt)');
  assert.equal(cascata(c2, '.field input::placeholder').get('color'), '#44512e');
  assert.equal(cascata(c2, '.field select').get('appearance'), 'none');
  assert.match(cascata(c2, '.field select').get('background-image') || '', /%232f3a1f/);
  assert.equal(cascata(c2, '.field select option').get('background'), '#1d1b3a');
  assert.equal(cascata(c2, '.field select', true).get('appearance'), 'auto');
  assert.equal(cascata(c2, '.field select', true).get('background-image'), 'none');
  assert.equal(cascata(c2, '.btn', true).get('border'), '2px solid currentColor');
  assert.equal(cascata(c2, '.langs button[aria-pressed=true]', true).get('outline'), '2px solid Highlight');
  assert.equal(cascata(c2, '.car-dot[aria-current=true]', true).get('background'), 'Highlight');

  for (const pag of ['privacidade.html', 'termos.html', 'licencas.html']) {
    const html = fs.readFileSync(path.join(RAIZ, pag), 'utf8');
    const inlineCss = [...html.matchAll(/<style>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n');
    assert.equal(cascata(inlineCss, ':root').get('color-scheme'), 'dark', `${pag} sem :root color-scheme: dark`);
    assert.equal(cascata(inlineCss, '.btn', true).get('border'), '2px solid currentColor', `${pag} sem borda de .btn em forced-colors`);
    assert.equal(cascata(inlineCss, '.langs button[aria-pressed=true]', true).get('outline'), '2px solid Highlight', `${pag} sem outline do idioma ativo em forced-colors`);
  }
});
