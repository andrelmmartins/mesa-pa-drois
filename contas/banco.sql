create extension if not exists pgcrypto;
create table if not exists pessoas(id bigint generated always as identity primary key, usuario text unique not null, nome text not null, senha text not null, criada timestamptz not null default now());
create table if not exists entradas(chave text primary key, pessoa bigint not null references pessoas on delete cascade, ate timestamptz not null default now() + interval '180 days');
create table if not exists casos(pessoa bigint not null references pessoas on delete cascade, caso text not null, estado text not null, estrelas int, minutos int, turma text, sala text, quando timestamptz not null default now(), primary key(pessoa, caso));
create table if not exists salas(codigo text primary key, dados jsonb not null, quando timestamptz not null default now());
create table if not exists tentativas(usuario text not null, quando timestamptz not null default now());
create index if not exists tentativas_i on tentativas(usuario, quando);
-- Uma porta só: rota, chave de entrada e corpo. Devolve { _s: status, ... }
create or replace function api(rota text, chave_ text, corpo text) returns jsonb language plpgsql as $f$
declare b jsonb; p pessoas; u text; s text; c text; lista jsonb;
begin
  if length(corpo) > 250000 then return '{"_s":413,"erro":"Grande demais."}'; end if;
  begin b := coalesce(nullif(corpo, ''), '{}')::jsonb; exception when others then return '{"_s":400,"erro":"Pedido inválido."}'; end;
  if rota = 'saude' then return jsonb_build_object('ok', true, 'pessoas', (select count(*) from pessoas)); end if;
  if rota in ('criar', 'entrar') then
    u := lower(trim(coalesce(b->>'usuario', ''))); s := coalesce(b->>'senha', '');
    if rota = 'criar' then
      if u !~ '^[^<>&"''\\/[:cntrl:]]{2,14}$' then return '{"_s":400,"erro":"Use de 2 a 14 letras ou números no nome."}'; end if;
      if length(s) < 6 or octet_length(s) > 72 then return '{"_s":400,"erro":"A senha precisa ter de 6 a 72 caracteres."}'; end if;
      insert into pessoas(usuario, nome, senha) values (u, trim(b->>'usuario'), crypt(s, gen_salt('bf', 9))) on conflict do nothing returning * into p;
      if p.id is null then return '{"_s":409,"erro":"Esse nome já tem dono. Escolha outro ou entre na conta."}'; end if;
    else
      delete from tentativas where quando < now() - interval '10 minutes';
      if (select count(*) from tentativas t where t.usuario = left(u, 40)) >= 8 then return '{"_s":429,"erro":"Muitas tentativas. Espere 10 minutos."}'; end if;
      select * into p from pessoas x where x.usuario = u;
      if crypt(s, coalesce(p.senha, '$2a$09$abcdefghijklmnopqrstuu3Zz0Zz0Zz0Zz0Zz0Zz0Zz0Zz0Zz0Zz0')) is distinct from p.senha then insert into tentativas values (left(u, 40)); return '{"_s":401,"erro":"Nome ou senha não conferem."}'; end if;
      delete from tentativas t where t.usuario = u;
    end if;
    c := encode(gen_random_bytes(32), 'hex'); insert into entradas(chave, pessoa) values (encode(digest(c, 'sha256'), 'hex'), p.id);
  else
    select x.* into p from entradas e join pessoas x on x.id = e.pessoa where e.chave = encode(digest(coalesce(chave_, ''), 'sha256'), 'hex') and e.ate > now();
    if p.id is null then return '{"_s":401,"erro":"Entre na sua conta."}'; end if;
  end if;
  if rota in ('criar', 'entrar', 'eu') then
    select coalesce(jsonb_agg(to_jsonb(k) - 'pessoa' order by k.quando desc), '[]') into lista from casos k where k.pessoa = p.id;
    return jsonb_strip_nulls(jsonb_build_object('chave', c, 'nome', p.nome, 'casos', lista));
  elsif rota = 'sair' then delete from entradas where chave = encode(digest(chave_, 'sha256'), 'hex'); return '{"ok":true}';
  elsif rota = 'caso' then
    if coalesce(b->>'caso', '') !~ '^[a-z0-9-]{2,30}$' or coalesce(b->>'estado', '') not in ('andamento', 'resolvido', 'revelado') then return '{"_s":400,"erro":"Caso inválido."}'; end if;
    -- resolvido e revelado nunca voltam a andamento
    insert into casos(pessoa, caso, estado, estrelas, minutos, turma, sala) values (p.id, b->>'caso', b->>'estado', (b->>'estrelas')::numeric::int, (b->>'minutos')::numeric::int, left(b->>'turma', 160), left(b->>'sala', 4))
      on conflict (pessoa, caso) do update set estado = excluded.estado, estrelas = excluded.estrelas, minutos = excluded.minutos, turma = excluded.turma, sala = excluded.sala, quando = now() where casos.estado = 'andamento';
    return '{"ok":true}';
  elsif rota = 'guardar' then
    if coalesce(b->>'codigo', '') !~ '^[A-Z]{4}$' or jsonb_typeof(b->'dados') is distinct from 'object' then return '{"_s":400,"erro":"Sala inválida."}'; end if;
    insert into salas(codigo, dados) values (b->>'codigo', b->'dados') on conflict (codigo) do update set dados = excluded.dados, quando = now(); delete from salas where quando < now() - interval '60 days'; return '{"ok":true}';
  elsif rota = 'sala' then
    select x.dados into lista from salas x where x.codigo = b->>'codigo'; if lista is null then return '{"_s":404,"erro":"Não achei essa sala."}'; end if; return jsonb_build_object('dados', lista);
  end if;
  return '{"_s":404,"erro":"Não existe."}';
end $f$;
