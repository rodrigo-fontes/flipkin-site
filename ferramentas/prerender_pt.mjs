// Escreve no HTML o texto em português que o site.js poria ao abrir a página.
// Assim robôs de busca, prévias de link e quem está sem JavaScript recebem a página com texto.
// Uso (na publicação): node ferramentas/prerender_pt.mjs <pasta do site> <arquivo.html>...
// Precisa do pacote jsdom (instalado pela Action, fora do repositório).
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { JSDOM } from 'jsdom';

const [pasta, ...paginas] = process.argv.slice(2);
if (!pasta || !paginas.length) { console.error('uso: prerender_pt.mjs <pasta> <html>...'); process.exit(2); }

const janela = {};
const contexto = vm.createContext({ window: janela });
for (const f of ['config.js', 'i18n.js', 'i18n2.js', 'i18n3.js']) {
  const p = path.join(pasta, 'assets', f);
  if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, 'utf8'), contexto, { filename: f });
}
const T = janela.FK_I18N || {};
const cfg = janela.FK_CONFIG || {};
const controlador = cfg.controller && !cfg.controller.includes('__') ? cfg.controller : 'Rodrigo Fontes';
const t = (k) => { const e = T[k]; return e ? (e.pt || '').replace('__CONTROLADOR__', controlador) : null; };

for (const nome of paginas) {
  const arq = path.join(pasta, nome);
  const dom = new JSDOM(fs.readFileSync(arq, 'utf8'));
  const d = dom.window.document;
  let n = 0;
  d.querySelectorAll('[data-i18n]').forEach((el) => {
    const s = t(el.getAttribute('data-i18n'));
    if (s === null) return;
    if (s.includes('\n')) {
      el.textContent = '';
      s.split('\n').forEach((linha) => { const sp = d.createElement('span'); sp.className = 'ln'; sp.textContent = linha; el.appendChild(sp); });
    } else el.textContent = s;
    n++;
  });
  for (const [attr, alvo] of [['data-i18n-aria', 'aria-label'], ['data-i18n-title', 'title'], ['data-i18n-alt', 'alt']]) {
    d.querySelectorAll('[' + attr + ']').forEach((el) => { const s = t(el.getAttribute(attr)); if (s !== null) el.setAttribute(alvo, s); });
  }
  fs.writeFileSync(arq, dom.serialize());
  console.log(nome + ': ' + n + ' textos em português gravados no HTML');
}
