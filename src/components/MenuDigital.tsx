import React, { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";
import "./MenuDigital.css";

type Restaurant = {
  id: string; slug: string; store_name: string; category: string; description: string;
  island: string; municipality: string; whatsapp: string; phone: string;
  cover_path: string | null; logo_path: string | null;
};
type MenuItem = {
  id: string; store_id: string; name: string; description: string;
  price_cve: number; image_path: string | null; catalog_group: string;
};
type CartLine = { item: MenuItem; quantity: number };

const imageUrl = (path: string | null) => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return supabase.storage.from("store-media").getPublicUrl(path.replace(/^\/+/, "")).data.publicUrl;
};
const phoneDigits = (value: string) => {
  const digits = value.replace(/\D/g, "");
  return digits.length === 7 ? `238${digits}` : digits;
};
const money = (value: number) => `${Number(value || 0).toLocaleString("pt-PT")} CVE`;

export default function MenuDigital() {
  const slug = window.location.pathname.split("/").filter(Boolean)[0] || "";

  useEffect(() => {
    document.title = "Menus Digitais | CaboVerde Conecta";
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.appendChild(robots);
    }
    robots.content = "noindex,nofollow";
  }, []);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("Todos");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [table, setTable] = useState("");
  const [note, setNote] = useState("");
  const [sending, setSending] = useState(false);
  const [confirmation, setConfirmation] = useState<{code:string; url:string; total:number} | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true); setError("");
      try {
        const result = await supabase.from("conecta_stores")
          .select("id,slug,store_name,category,description,island,municipality,whatsapp,phone,cover_path,logo_path")
          .eq("status", "active").order("store_name");
        if (result.error) throw result.error;
        const rows = (result.data || []) as Restaurant[];
        if (!active) return;
        setRestaurants(rows);
        if (slug) {
          const selected = rows.find(row => row.slug === slug);
          if (!selected) throw new Error("Restaurante não encontrado ou ainda não publicado.");
          setRestaurant(selected);
          const products = await supabase.from("conecta_store_products")
            .select("id,store_id,name,description,price_cve,image_path,catalog_group")
            .eq("store_id", selected.id).eq("status", "active").eq("is_available", true)
            .order("catalog_group").order("name");
          if (products.error) throw products.error;
          if (active) setItems((products.data || []) as MenuItem[]);
        } else {
          setRestaurant(null); setItems([]);
        }
      } catch (e) {
        if (active) setError(e instanceof Error ? e.message : "Não foi possível carregar o menu.");
      } finally { if (active) setLoading(false); }
    })();
    return () => { active = false; };
  }, [slug]);

  const categories = useMemo(() => ["Todos", ...Array.from(new Set(items.map(item => item.catalog_group || "Geral")))], [items]);
  const visibleItems = useMemo(() => items.filter(item =>
    (category === "Todos" || (item.catalog_group || "Geral") === category) &&
    `${item.name} ${item.description}`.toLocaleLowerCase("pt").includes(search.toLocaleLowerCase("pt"))
  ), [items, category, search]);
  const cartLines: CartLine[] = items.filter(item => (cart[item.id] || 0) > 0).map(item => ({item, quantity:cart[item.id]}));
  const total = cartLines.reduce((sum, line) => sum + Number(line.item.price_cve) * line.quantity, 0);
  const changeQty = (id: string, delta: number) => setCart(current => {
    const next = {...current}; const quantity = (next[id] || 0) + delta;
    if (quantity <= 0) delete next[id]; else next[id] = Math.min(99, quantity);
    return next;
  });

  const submitOrder = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!restaurant || cartLines.length === 0) return;
    setSending(true); setError(""); setConfirmation(null);
    try {
      const customer = customerName.trim();
      const phone = phoneDigits(customerPhone);
      const details = [table.trim() ? `Mesa: ${table.trim()}` : "", note.trim()].filter(Boolean).join(" | ");
      const { data, error: rpcError } = await supabase.rpc("create_conecta_store_order", {
        p_store_id: restaurant.id,
        p_customer_name: customer,
        p_customer_phone: phone,
        p_customer_note: details,
        p_items: cartLines.map(line => ({product_id:line.item.id, quantity:line.quantity}))
      });
      if (rpcError) throw rpcError;
      const created = Array.isArray(data) ? data[0] : data;
      const code = created?.order_code || "Pedido registado";
      const orderText = [
        `Olá, ${restaurant.store_name}! Quero confirmar este pedido.`,
        `Pedido: ${code}`,
        table.trim() ? `Mesa: ${table.trim()}` : "",
        ...cartLines.map(line => `${line.quantity} × ${line.item.name} — ${money(line.item.price_cve * line.quantity)}`),
        `Total: ${money(Number(created?.subtotal_cve ?? total))}`,
        customer ? `Cliente: ${customer}` : "",
        phone ? `Telefone: ${phone}` : "",
        note.trim() ? `Observações: ${note.trim()}` : ""
      ].filter(Boolean).join("\n");
      const url = `https://wa.me/${phoneDigits(restaurant.whatsapp)}?text=${encodeURIComponent(orderText)}`;
      setConfirmation({code, url, total:Number(created?.subtotal_cve ?? total)});
      setCart({});
    } catch (e) {
      setError(e instanceof Error ? e.message : "Não foi possível registar o pedido. Tente novamente.");
    } finally { setSending(false); }
  };

  if (loading) return <main className="md-shell"><p className="md-status">A carregar menus…</p></main>;
  if (error && !restaurant) return <main className="md-shell"><p className="md-status md-error">{error}</p><a className="md-back" href="/">Voltar aos restaurantes</a></main>;

  if (!restaurant) return <main className="md-shell">
    <header className="md-top"><a className="md-brand" href="https://caboverdeconecta.com">CABOVERDE<span>CONECTA</span></a><span className="md-kicker">MENUS DIGITAIS</span></header>\n    <aside className="md-demo-notice">Ambiente em demonstração. Nenhum restaurante é apresentado como parceiro sem acordo e autorização.</aside>
    <section className="md-hero"><p className="md-kicker">MENU DIGITAL · CABO VERDE</p><h1>Descubra. Escolha. <em>Peça.</em></h1><p>Menus digitais dos restaurantes aderentes ao CaboVerde Conecta.</p></section>
    <h2 className="md-section-title">Restaurantes com menu digital</h2>
    <div className="md-restaurant-grid">{restaurants.filter(r => /restaurante|alimentação|alimentacao|café|cafe/i.test(r.category)).map(r =>
      <a className="md-restaurant-card" href={`/${r.slug}`} key={r.id}>
        {r.cover_path && <img src={imageUrl(r.cover_path)} alt="" />}
        <div><h3>{r.store_name}</h3><p>{[r.municipality,r.island].filter(Boolean).join(" · ")}</p><span>Ver menu →</span></div>
      </a>
    )}</div>
    {restaurants.length === 0 && <p className="md-empty">Os primeiros restaurantes serão apresentados aqui em breve.</p>}
  </main>;

  return <main className="md-shell">
    <header className="md-top"><a className="md-brand" href="https://caboverdeconecta.com">CABOVERDE<span>CONECTA</span></a><a className="md-back" href="/">Todos os restaurantes</a></header>\n    <aside className="md-demo-notice">Demonstração técnica. A publicação comercial e a receção de pedidos dependem de acordo e autorização do restaurante.</aside>
    <section className="md-restaurant-hero" style={restaurant.cover_path ? {backgroundImage:`linear-gradient(90deg,rgba(8,13,24,.94),rgba(8,13,24,.55)),url("${imageUrl(restaurant.cover_path)}")`} : undefined}>
      {restaurant.logo_path && <img className="md-logo" src={imageUrl(restaurant.logo_path)} alt={`Logótipo de ${restaurant.store_name}`} />}
      <p className="md-kicker">MENU DIGITAL</p><h1>{restaurant.store_name}</h1>
      <p>{restaurant.description || [restaurant.municipality,restaurant.island].filter(Boolean).join(" · ")}</p>
    </section>
    <section className="md-menu-tools"><input aria-label="Pesquisar pratos" placeholder="Pesquisar pratos…" value={search} onChange={e=>setSearch(e.target.value)} />
      <div className="md-categories">{categories.map(c=><button className={category===c?"active":""} key={c} onClick={()=>setCategory(c)}>{c}</button>)}</div>
    </section>
    <section className="md-items-grid">{visibleItems.map(item=><article className="md-item" key={item.id}>
      {item.image_path && <img src={imageUrl(item.image_path)} alt={item.name} loading="lazy" />}
      <div className="md-item-body"><p className="md-item-category">{item.catalog_group}</p><h2>{item.name}</h2><p>{item.description}</p><div className="md-item-bottom"><strong>{money(item.price_cve)}</strong><button onClick={()=>changeQty(item.id,1)}>Adicionar +</button></div>
      {cart[item.id] ? <div className="md-qty"><button onClick={()=>changeQty(item.id,-1)} aria-label={`Diminuir ${item.name}`}>−</button><span>{cart[item.id]}</span><button onClick={()=>changeQty(item.id,1)} aria-label={`Aumentar ${item.name}`}>+</button></div> : null}</div>
    </article>)}</section>
    {visibleItems.length===0 && <p className="md-empty">Não existem pratos disponíveis nesta categoria.</p>}
    <section className="md-order-panel"><div><p className="md-kicker">O SEU PEDIDO</p><h2>{cartLines.length} {cartLines.length===1?"produto":"produtos"}</h2><strong className="md-total">{money(total)}</strong></div>
      {cartLines.length>0 && <form onSubmit={submitOrder} className="md-order-form">
        <label>Nome<input required minLength={2} value={customerName} onChange={e=>setCustomerName(e.target.value)} placeholder="O seu nome" /></label>
        <label>Telefone / WhatsApp<input required value={customerPhone} onChange={e=>setCustomerPhone(e.target.value)} placeholder="Ex.: 9912345" inputMode="tel" /></label>
        <label>Mesa (opcional)<input value={table} onChange={e=>setTable(e.target.value)} placeholder="Número da mesa" /></label>
        <label>Observações (opcional)<textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Ex.: sem picante…" /></label>
        <button className="md-submit" disabled={sending}>{sending?"A registar pedido…":"Registar pedido e abrir WhatsApp"}</button>
      </form>}
      {error && <p className="md-error" role="alert">{error}</p>}
      {confirmation && <div className="md-confirm" role="status"><strong>Pedido registado: {confirmation.code}</strong><p>Total: {money(confirmation.total)}. Confirme o envio ao restaurante pelo WhatsApp.</p><a href={confirmation.url} target="_blank" rel="noreferrer">Enviar pedido pelo WhatsApp ↗</a></div>}
    </section>
    <footer className="md-footer">Menu digital · CaboVerde Conecta</footer>
  </main>;
}
