#!/usr/bin/env bash
set -u
d=$(mktemp -d); here=$(cd "$(dirname "$0")" && pwd); ref=npdvnxhlwbwyffehnqjx; f=0
t(){ printf "%s" "$2" > "$d/c.js"; "$here/host_config.sh" "$d/c.js" $ref >/dev/null 2>&1; r=$?
  [ "$r" = "$3" ] && echo "ok $1" || { echo "FALHOU $1"; f=1; }; }
t certo "window.FK_CONFIG={supabaseUrl:'https://$ref.supabase.co',x:1};" 0
t barra "supabaseUrl: 'https://$ref.supabase.co/'" 0
t antigo "supabaseUrl: 'https://idgsnldpvvvnylioahox.supabase.co'" 1
t vazio "supabaseUrl: ''" 1
t placeholder "supabaseUrl: '__SUPABASE_URL__'" 1
t falso "supabaseUrl: 'https://$ref.supabase.co.evil.com'" 1
exit $f
