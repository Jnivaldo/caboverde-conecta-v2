create or replace function public.update_conecta_store_order_status(p_order_id uuid, p_status text)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_order public.conecta_store_orders%rowtype;
  v_admin boolean := coalesce((select private.is_conecta_admin()), false);
  v_valid_transition boolean := false;
begin
  if auth.uid() is null then raise exception 'É necessário iniciar sessão para gerir encomendas.'; end if;
  if p_status not in ('confirmed','preparing','ready','delivered','cancelled') then raise exception 'Estado de encomenda inválido.'; end if;

  select o.* into v_order
  from public.conecta_store_orders o
  join public.conecta_stores s on s.id = o.store_id
  where o.id = p_order_id and (s.owner_id = auth.uid() or v_admin)
  for update of o;

  if not found then raise exception 'Encomenda não encontrada ou sem autorização.'; end if;
  if v_order.status in ('delivered','cancelled') then raise exception 'Esta encomenda já foi encerrada.'; end if;

  if v_order.status = 'new' and p_status in ('confirmed','cancelled') then v_valid_transition := true; end if;
  if v_order.status = 'confirmed' and p_status in ('preparing','cancelled') then v_valid_transition := true; end if;
  if v_order.status = 'preparing' and p_status in ('ready','cancelled') then v_valid_transition := true; end if;
  if v_order.status = 'ready' and p_status in ('delivered','cancelled') then v_valid_transition := true; end if;

  if not v_admin and not v_valid_transition then raise exception 'Esta alteração não corresponde à próxima etapa permitida da encomenda.'; end if;

  update public.conecta_store_orders set status = p_status, updated_at = now() where id = p_order_id;
  insert into public.conecta_store_order_events(order_id, actor_id, from_status, to_status)
  values(p_order_id, auth.uid(), v_order.status, p_status);
  return true;
end;
$$;

revoke all on function public.update_conecta_store_order_status(uuid,text) from public, anon;
grant execute on function public.update_conecta_store_order_status(uuid,text) to authenticated;
