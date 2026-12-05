#!/usr/bin/env python3
"""Gera assets/console/app.html a partir do index.html do app (rodrigo-fontes/traca-app).

O console do site é o do app, copiado tal e qual (mesmo desenho, mesmas animações, mesmos sons, mesmo easter egg).
Este script só tira o que não cabe numa página de divulgação (abas, planilha, Telegram, service worker),
liga os textos em pt/en/es e deixa o fundo transparente. Para atualizar o console depois de uma mudança no app:

    python3 ferramentas/vendorar_console.py /caminho/do/traca-app/index.html
"""
import re, sys, shutil, os

src = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/rodrigo-fontes/traca-app/index.html'
here = os.path.dirname(os.path.abspath(__file__))
out_dir = os.path.join(here, '..', 'assets', 'console')
html = open(src, encoding='utf-8').read()


def sub1(old, new, regex=False):
    """Troca exatamente uma ocorrência; se o app mudou e não achou, para e avisa."""
    global html
    if regex:
        html, n = re.subn(old, new, html, count=0, flags=re.S)
    else:
        n = html.count(old)
        html = html.replace(old, new)
    if n != 1:
        sys.exit('ERRO: esperava 1 ocorrência e achei %d de: %s' % (n, old[:90]))


# 1. cabeça: sem manifesto, ícones, Telegram, fontes do Google nem o aviso de erro; fontes locais do site
sub1(r'<link rel="manifest"[^>]*>\n', '', True)
sub1(r'<link rel="icon"[^>]*>\n', '', True)
sub1(r'<link rel="apple-touch-icon"[^>]*>\n', '', True)
sub1(r'<script src="https://telegram.org/js/telegram-web-app.js" async></script>\n', '', True)
sub1(r'<link rel="preconnect" href="https://fonts.googleapis.com">\n', '', True)
sub1(r'<!-- Fontes sem travar.*?-->\n', '', True)
sub1(r'<link href="https://fonts.googleapis.com/css2[^>]*onload[^>]*>\n', '', True)
sub1(r'<noscript><link href="https://fonts.googleapis.com/css2[^>]*></noscript>\n', '', True)
sub1(r'<script>\n  // Se algo quebrar na abertura.*?</script>\n', '', True)
sub1('<title>FlipKin</title>', '<title>FlipKin · console</title>\n<link rel="stylesheet" href="../fonts.css">')

# 2. sem checagem de versão, sem service worker (a página faz parte do site, não é o app instalado)
sub1("if (Date.now() - checouVersao < 120000 || location.protocol !== 'https:'", "if (true || Date.now() - checouVersao < 120000 || location.protocol !== 'https:'")
sub1("if ('serviceWorker' in navigator && location.protocol === 'https:' &&", "if (false && 'serviceWorker' in navigator && location.protocol === 'https:' &&")

# 3. textos da tela de pontos (letras de 4 colunas) passam por uma tabela de tradução
sub1("function texto(t, y, x, k = 1) {                     // k = 2: letras em dobro (carimbo)\n",
     "function texto(t, y, x, k = 1) {                     // k = 2: letras em dobro (carimbo)\n  t = window.__tr ? window.__tr(t) : t;\n")

# 4. só o aparelho: some a barra de abas, as outras abas e os avisos do app; fundo transparente
css = '''<style id="vendor-site">
html,body{background:transparent!important;height:100%;overflow:hidden}
:root{--bg:transparent}
#nav,#t1,#t2,#t3,.versao-nova,#exemplo,.pedeMic,#erroApp{display:none!important}
.trilho{overflow:hidden!important}
.app{grid-template-rows:minmax(0,1fr)!important;padding:0!important;height:100%!important}
#t0.fixa{padding:46px 0 6px!important}
</style>
'''
sub1('</head>', css + '</head>')

# 5. ponte com a página do site: a escolha do livro troca país e idioma da Traça; textos em pt/en/es
ponte = r'''<script>
(() => {
  const L = (new URLSearchParams(location.search).get('l') || 'pt').slice(0, 2);
  const T = {
    en: { 'HOJE': 'TODAY', ' PAG': ' PG', 'IDADE': 'AGE', ' DIAS': ' DAYS', 'FASE': 'STAGE', 'LISTRAS': 'STRIPES', 'JOGO': 'GAME', 'ETAPA 4': 'STEP 4', 'ROUPAS': 'CLOTHES', 'MAPA': 'MAP', 'ATENCAO': 'ALERT', 'FOME': 'HUNGRY', 'DOENTE': 'SICK', 'SONO': 'SLEEP', 'SUJEIRA': 'DIRT', 'TUDO OK': 'ALL OK', 'LEIA!': 'READ!', 'REF ': 'RND ', 'OVO': 'EGG', 'LAGARTA': 'CATERP', 'CASULO': 'COCOON', 'MARIPOS': 'MOTH', 'SABIA': 'SAGE', 'ENERGIA': 'ENERGY', 'SABER': 'WISDOM' },
    es: { 'HOJE': 'HOY', 'IDADE': 'EDAD', 'LISTRAS': 'RAYAS', 'JOGO': 'JUEGO', 'ROUPAS': 'ROPA', 'ATENCAO': 'AVISO', 'FOME': 'HAMBRE', 'DOENTE': 'ENFERMA', 'SONO': 'SUENO', 'SUJEIRA': 'SUCIO', 'TUDO OK': 'TODO OK', 'LEIA!': 'LEE!', 'REF ': 'RND ', 'OVO': 'HUEVO', 'LAGARTA': 'ORUGA', 'CASULO': 'CAPULLO', 'MARIPOS': 'POLILLA' },
  }[L];
  window.__tr = T ? (t) => { t = String(t); if (T[t]) return T[t]; return t.replace(/^(REF |[A-ZÀ-Ý]+!?)|( PAG| DIAS)$/g, (m) => T[m] || m); } : null;
  const TXT = {
    en: { tela: 'DOT SCREEN · 44×32', som: 'SOUND', lig: 'Power', cT: 'TURN OFF THE TRAÇA?', cP: 'It stops eating, talking and sending alerts. Your reading keeps counting and, when you turn it on again, it picks up where it left off.', cS: 'A · TURN OFF', cN: 'B · CANCEL', dica: 'TAP AGAIN TO SLOT IN' },
    es: { tela: 'PANTALLA DE PUNTOS · 44×32', som: 'SONIDO', lig: 'Encendido', cT: '¿APAGAR LA TRAÇA?', cP: 'Deja de comer, hablar y mandar avisos. Tu lectura sigue contando y, al encenderla otra vez, sigue donde se quedó.', cS: 'A · APAGAR', cN: 'B · CANCELAR', dica: 'TOCA DE NUEVO PARA ENCAJAR' },
  }[L];
  document.documentElement.lang = { pt: 'pt-BR', en: 'en', es: 'es' }[L] || 'pt-BR';
  addEventListener('DOMContentLoaded', () => {
    if (!TXT) return;
    const q = (s) => document.querySelector(s);
    q('.marca span').textContent = TXT.tela;
    const som = q('#sSom'); [...som.childNodes].forEach((n) => { if (n.nodeType === 3) n.textContent = TXT.som; }); som.setAttribute('aria-label', TXT.som);
    q('#confT').textContent = TXT.cT; q('#confirmaDesliga p').textContent = TXT.cP;
    q('#confSim').textContent = TXT.cS; q('#confNao').textContent = TXT.cN;
    const d = q('.cartucho .dica'); if (d) d.textContent = TXT.dica;
  });
  // a página do site manda o livro escolhido; a Traça passa a falar o idioma dele e mostra o país
  addEventListener('message', (e) => {
    if (e.origin !== location.origin) return;
    const m = e.data;
    if (!m || m.fk !== 'livro' || !window.__traca) return;
    window.__traca.set({ pais: m.pais || '', idioma: m.idioma || '', titulo: m.titulo || '', curto: String(m.curto || '').slice(0, 7) });
    if (m.ola && window.__traca.ola) window.__traca.ola();
  });
})();
</script>
'''
sub1('<script>\n{\n// ---------- mapa-múndi', ponte + '<script>\n{\n// ---------- mapa-múndi')

# 5b. tradução das falas (o app mostra "Oi!" em português ao lado da frase no idioma do livro) e tamanho de brinquedo um pouco maior na página
sub1("const TRAD = ['Oi!', 'Tchau!', 'Bom dia!', 'Boa tarde!', 'Boa noite!', 'Boa noite, vou dormir!', 'Obrigada!', 'Estou com fome!'];",
     "const TRAD = window.__TRAD || ['Oi!', 'Tchau!', 'Bom dia!', 'Boa tarde!', 'Boa noite!', 'Boa noite, vou dormir!', 'Obrigada!', 'Estou com fome!'];")
sub1("const MAXH = 500;", "const MAXH = 620;")
sub1("  window.__tr = T ?", "  window.__TRAD = { en: ['Hi!', 'Bye!', 'Good morning!', 'Good afternoon!', 'Good evening!', 'Good night, I am going to sleep!', 'Thank you!', 'I am hungry!'], es: ['¡Hola!', '¡Adiós!', '¡Buenos días!', '¡Buenas tardes!', '¡Buenas noches!', '¡Buenas noches, me voy a dormir!', '¡Gracias!', '¡Tengo hambre!'] }[L] || null;\n  window.__tr = T ?")

# 6. o app expõe __traca; acrescenta um "olá" (cumprimento no idioma do livro) para a troca de livro
sub1("window.__traca = { estado: () => s,", "window.__traca = { ola: () => { falaAte = 0; proxFala = 0; fala(saudacao()); }, estado: () => s,")

os.makedirs(out_dir, exist_ok=True)
open(os.path.join(out_dir, 'app.html'), 'w', encoding='utf-8').write(html)
fonte_kalam = os.path.join(os.path.dirname(src), 'kalam-700.woff2')
if os.path.exists(fonte_kalam):
    shutil.copy(fonte_kalam, os.path.join(out_dir, 'kalam-700.woff2'))
print('ok: assets/console/app.html (%d bytes)' % len(html.encode()))
