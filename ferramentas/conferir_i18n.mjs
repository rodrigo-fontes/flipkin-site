// Confere se toda chave data-i18n* usada em cada página HTML do flipkin-site tem texto em pt, en e es
// nos scripts assets/i18n*.js que a própria página carrega (Issue #1016).
// Uso: node ferramentas/conferir_i18n.mjs [pasta-do-site]
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

export const PAGINAS = ['index.html', 'privacidade.html', 'termos.html', 'licencas.html', 'confirmar.html', 'sair.html'];
export const LINGUAS = ['pt', 'en', 'es'];

/** Extrai na ordem os arquivos assets/i18n*.js carregados por <script src="..."> no HTML. */
export function extrairScriptsI18n(html) {
  const limpo = String(html).replace(/<!--[\s\S]*?-->/g, '');
  const lista = [];
  const re = /<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*>/gi;
  for (let m; (m = re.exec(limpo));) {
    const src = m[1].split(/[?#]/)[0].replace(/^\.\//, '');
    if (/^assets\/i18n[^/]*\.js$/i.test(src)) lista.push(src);
  }
  return lista;
}

/** Extrai todas as chaves de tradução usadas no HTML (data-i18n*, data-title e meta.desc). */
export function extrairChavesHtml(html) {
  const limpo = String(html).replace(/<!--[\s\S]*?-->/g, '');
  const chaves = new Set();
  const reI18n = /\bdata-i18n(?:-[a-z-]+)?\s*=\s*["']([^"']+)["']/gi;
  for (let m; (m = reI18n.exec(limpo));) chaves.add(m[1].trim());
  const reTitle = /\bdata-title\s*=\s*["']([^"']+)["']/i.exec(limpo);
  if (reTitle) chaves.add(reTitle[1].trim());
  else if (/<body\b/i.test(limpo)) chaves.add('meta.title');
  if (/<meta\b[^>]*\bname\s*=\s*["']description["']/i.test(limpo)) chaves.add('meta.desc');
  return [...chaves].filter(Boolean);
}

/** Carrega em um contexto vm (window === globalThis) os scripts i18n da página e retorna o dicionário FK_I18N. */
export function carregarDicionario(pasta, scripts) {
  const janela = {};
  janela.window = janela;
  janela.self = janela;
  janela.globalThis = janela;
  const ctx = vm.createContext(janela);
  for (const rel of scripts) {
    const arq = path.join(pasta, rel);
    if (!fs.existsSync(arq)) throw new Error(`Script i18n ausente: ${rel}`);
    vm.runInContext(fs.readFileSync(arq, 'utf8'), ctx, { filename: rel });
  }
  return janela.FK_I18N || {};
}

/** Confere todas as páginas da pasta e devolve { ok, resultados }. */
export function conferirSite(pasta) {
  const resultados = [];
  let ok = true;
  for (const pagina of PAGINAS) {
    const arq = path.join(pasta, pagina);
    if (!fs.existsSync(arq)) {
      ok = false;
      resultados.push({ pagina, total: 0, faltando: [{ chave: '(arquivo ausente)', linguas: LINGUAS }] });
      continue;
    }
    const html = fs.readFileSync(arq, 'utf8');
    const scripts = extrairScriptsI18n(html);
    const T = carregarDicionario(pasta, scripts);
    const chaves = extrairChavesHtml(html);
    const faltando = [];
    for (const chave of chaves) {
      const reg = T[chave];
      const ausentes = LINGUAS.filter((l) => !reg || typeof reg[l] !== 'string' || reg[l].trim().length === 0);
      if (ausentes.length) faltando.push({ chave, linguas: ausentes });
    }
    if (faltando.length) ok = false;
    resultados.push({ pagina, scripts, total: chaves.length, faltando });
  }
  return { ok, resultados };
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('conferir_i18n.mjs')) {
  const pasta = path.resolve(process.argv[2] || '.');
  const { ok, resultados } = conferirSite(pasta);
  for (const r of resultados) {
    console.log(`${r.pagina}: ${r.total} chaves, ${r.faltando.length} sem texto (${(r.scripts || []).join(', ') || 'nenhum i18n'})`);
    for (const f of r.faltando) console.error(`  - ${f.chave} [faltando: ${f.linguas.join(', ')}]`);
  }
  process.exit(ok ? 0 : 1);
}
