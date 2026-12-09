# FlipKin · landing

Página estática do FlipKin (pt, en, es) com lista de espera. Separada do sistema (`rodrigo-fontes/flipkin`).

- `index.html`, `privacidade.html`, `termos.html`, `licencas.html` e `confirmar.html`: as páginas. Os textos das três línguas (`pt`, `en`, `es`) ficam em `assets/i18n.js`, `assets/i18n2.js` e `assets/i18n3.js`.
- **Regra de i18n (#1016):** toda chave `data-i18n*` nova precisa existir nas 3 línguas dentro de um arquivo `assets/i18n*.js` **carregado pela página que a usa** (nem toda página carrega `i18n2.js` ou `i18n3.js`). Antes de publicar e em todo PR, `node ferramentas/conferir_i18n.mjs` barra qualquer página com chave sem texto.
- `assets/pets.js`: desenhos dos pets, copiados do banco de pets do bot (o polvo é um rascunho para a landing).
- `assets/config.js`: só marcadores (`__SUPABASE_URL__` etc.). Os valores reais entram na publicação, a partir dos Secrets.
- A lista de espera vive no repositório `flipkin` (Issue #81): a migração `20261205001100_lista_espera.sql` e a função `lista` (`supabase/functions/lista/`), publicadas pela Action Funções. A página chama só a função: pedir (`POST /functions/v1/lista`, resposta sempre igual), confirmar (`confirmar.html`, com o token no fragmento do link) e sair (link assinado em todo e-mail).
- `assets/img/real/`, `assets/video/`: telas e vídeo do app atual (dados de exemplo), em pt, en e es. Trocar antes do lançamento público, junto com o nome e o visual do console.
- `assets/og.jpg`: imagem que aparece quando o link é compartilhado.
- `ferramentas/prerender_pt.mjs`: na publicação, grava no HTML o texto em português (o `site.js` troca pelo idioma escolhido). Sem isso, robôs e prévias de link veriam a página vazia.
- `ferramentas/conferir_i18n.mjs`: valida todas as páginas e idiomas (e `node --test ferramentas/conferir_i18n.test.mjs` inclui teste de mutação).
- `.github/workflows/publicar.yml`: roda `conferir_i18n.mjs` em todo PR e antes de publicar no GitHub Pages a cada push na `main`.

## Configurar (uma vez)

1. **Supabase:** a tabela e a função da lista são publicadas pela Action Funções do `flipkin` (nada de SQL Editor).
2. **Secrets do repositório** (Settings › Secrets and variables › Actions › New repository secret):
   - `SUPABASE_URL`: a URL do projeto (Settings › API no Supabase).
   - `SUPABASE_ANON_KEY`: a chave pública *anon*. Nunca a *service_role*.
   - `CONTROLADOR`: o nome que aparece como responsável na política de privacidade, por exemplo o nome empresarial com o CNPJ.
3. **GitHub Pages:** Settings › Pages › Source: **GitHub Actions**. Depois, Actions › Publicar landing › Run workflow.
4. **Domínio:** Settings › Pages › Custom domain: `flipkin.com.br`, e marque *Enforce HTTPS* quando liberar.

## DNS de flipkin.com.br (no registro.br ou na Cloudflare)

| Tipo | Nome | Valor |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | rodrigo-fontes.github.io |

`flipkin.app` redireciona para `flipkin.com.br` (regra de redirecionamento no registrador ou na Cloudflare).

## Convites

Quem confirma recebe um link `?ref=CODIGO`. Só indicações confirmadas contam para a fila.

## E-mail de contato

A página usa `compliance@flipkin.com.br`. Crie um encaminhamento desse endereço para o seu e-mail (Cloudflare Email Routing ou o serviço do registrador), para os pedidos de saída da lista chegarem.
