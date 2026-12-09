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
  assert.equal(res.resultados.length, 5);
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
