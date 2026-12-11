#!/usr/bin/env bash
# Uso: host_config.sh <config.js> <ref esperado>
# Falha se o host de supabaseUrl no config.js não for <ref>.supabase.co. Não imprime chaves.
set -u
arq="$1"; ref="$2"
url=$(grep -o "supabaseUrl: *'[^']*'" "$arq" | head -1 | sed "s/.*'\(.*\)'/\1/")
host=$(printf '%s' "$url" | sed -E 's#^[a-zA-Z]+://##; s#[/:?].*$##')
if [ "$host" != "$ref.supabase.co" ]; then
  echo "ERRO: o endereço do Supabase no config.js é '${host:-vazio}', mas a produção é '$ref.supabase.co'. Confira o Secret SUPABASE_URL do repositório (o Rodrigo troca); a publicação foi barrada." >&2
  exit 1
fi
echo "Endereço do config.js confere com a produção ($host)."
