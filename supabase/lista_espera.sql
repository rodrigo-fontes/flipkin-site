-- FlipKin · lista de espera da landing, com convites.
-- Rodar uma vez no SQL Editor do Supabase do FlipKin (pode rodar de novo sem problema).
-- A página não lê nem escreve na tabela direto: ela só chama a função entrar_lista.
-- Ninguém de fora consegue listar os e-mails.

create table if not exists public.lista_espera (
  id            bigint generated always as identity primary key,
  email         text not null
                check (char_length(email) between 6 and 254
                       and email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]{2,}$'),
  lingua        text not null check (lingua in ('pt', 'en', 'es')),
  codigo        text not null unique
                default lower(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8)),
  indicado_por  text,
  criado_em     timestamptz not null default now()
);

-- para quem já tinha criado a versão sem convites
alter table public.lista_espera add column if not exists codigo text;
alter table public.lista_espera add column if not exists indicado_por text;
update public.lista_espera
   set codigo = lower(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))
 where codigo is null;
alter table public.lista_espera alter column codigo set not null;
alter table public.lista_espera
  alter column codigo set default lower(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
create unique index if not exists lista_espera_codigo_unico on public.lista_espera (codigo);

comment on table public.lista_espera is
  'Lista de espera da landing (LGPD: e-mail, língua e código de convite; base legal: consentimento).';

create unique index if not exists lista_espera_email_unico
  on public.lista_espera (lower(email));
create index if not exists lista_espera_indicado_por on public.lista_espera (indicado_por);

-- segurança: RLS ligada e nenhum acesso direto para o público
alter table public.lista_espera enable row level security;
revoke all on table public.lista_espera from anon, authenticated;
drop policy if exists "landing pode inserir" on public.lista_espera;

-- Entra na lista (ou reencontra o cadastro) e devolve o código de convite,
-- quantas pessoas já entraram por ele e a posição na fila.
create or replace function public.entrar_lista(p_email text, p_lingua text, p_ref text default null)
returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  v_email  text := lower(trim(p_email));
  v_lingua text := case when p_lingua in ('pt', 'en', 'es') then p_lingua else 'pt' end;
  v_ref    text := nullif(lower(trim(coalesce(p_ref, ''))), '');
  v_codigo text;
begin
  if v_email is null or char_length(v_email) > 254
     or v_email !~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]{2,}$' then
    raise exception 'email invalido' using errcode = '22023';
  end if;

  -- só aceita convite de um código que existe
  if v_ref is not null and not exists (select 1 from lista_espera where codigo = v_ref) then
    v_ref := null;
  end if;

  select codigo into v_codigo from lista_espera where lower(email) = v_email;

  if v_codigo is null then
    insert into lista_espera (email, lingua, indicado_por)
    values (v_email, v_lingua, v_ref)
    returning codigo into v_codigo;
  end if;

  return (
    with fila as (
      select l.codigo, l.criado_em,
             (select count(*) from lista_espera x where x.indicado_por = l.codigo) as n
        from lista_espera l
    ), eu as (select * from fila where codigo = v_codigo)
    select json_build_object(
      'codigo', v_codigo,
      'indicacoes', eu.n,
      -- posição na fila: quem trouxe mais amigos vem antes; empate, quem chegou antes
      'posicao', 1 + (select count(*) from fila f where f.n > eu.n or (f.n = eu.n and f.criado_em < eu.criado_em))
    ) from eu
  );
end;
$$;

revoke all on function public.entrar_lista(text, text, text) from public;
grant execute on function public.entrar_lista(text, text, text) to anon;

-- Consultas úteis (no SQL Editor, como dono):
-- Fila por indicações (quem trouxe mais gente primeiro, depois quem chegou antes):
--   select l.email, l.lingua, l.criado_em,
--          (select count(*) from lista_espera x where x.indicado_por = l.codigo) as indicacoes
--     from lista_espera l
--    order by indicacoes desc, l.criado_em;
-- Tirar alguém (pedido de saída):
--   delete from public.lista_espera where lower(email) = lower('pessoa@exemplo.com');
