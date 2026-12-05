# FlipKin · landing

Página estática do FlipKin (pt, en, es) com lista de espera. Separada do sistema (`rodrigo-fontes/flipkin`).

- `index.html` e `privacidade.html`: as páginas. Os textos das três línguas estão em `assets/i18n.js`.
- `assets/pets.js`: desenhos dos pets, copiados do banco de pets do bot (o polvo é um rascunho para a landing).
- `assets/config.js`: só marcadores (`__SUPABASE_URL__` etc.). Os valores reais entram na publicação, a partir dos Secrets.
- `supabase/lista_espera.sql`: a tabela da lista de espera e a função `entrar_lista`, que cadastra, devolve o código de convite e conta as indicações. O público não lê nem escreve na tabela direto.
- `assets/img/real/`, `assets/video/`: telas e vídeo do app atual (dados de exemplo), em pt, en e es. Trocar antes do lançamento público, junto com o nome e o visual do console.
- `assets/og.jpg`: imagem que aparece quando o link é compartilhado.
- `.github/workflows/publicar.yml`: publica no GitHub Pages a cada push na `main`.

## Configurar (uma vez)

1. **Supabase:** no projeto do FlipKin, abra o SQL Editor e rode `supabase/lista_espera.sql`.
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

Quem entra recebe um link `?ref=CODIGO`. Para ver a fila por indicações, use a consulta comentada no fim de `supabase/lista_espera.sql`.

## E-mail de contato

A página usa `contato@flipkin.com.br`. Crie um encaminhamento desse endereço para o seu e-mail (Cloudflare Email Routing ou o serviço do registrador), para os pedidos de saída da lista chegarem.
