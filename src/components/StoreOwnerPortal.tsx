import React, { useCallback, useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
import "./StoreOwnerPortal.css";

type Store = {
  id: string; owner_id: string; store_name: string; slug: string; category: string;
  description: string; island: string; municipality: string; whatsapp: string; phone: string;
  cover_path: string | null; logo_path: string | null; status: string; has_transport: boolean;
};
type Product = {
  id: string; store_id: string; owner_id: string; name: string; description: string;
  price_cve: number; image_path: string | null; status: string; is_available: boolean;
  catalog_group: string;
};
type StoreOrder = {
  id: string; order_code: string; customer_name: string; customer_phone: string;
  customer_note: string; status: string; subtotal_cve: number; created_at: string;
};
type StoreOrderItem = {
  order_id: string; product_name: string; quantity: number;
  unit_price_cve: number; line_total_cve: number;
};

const categories = ["Eletrónica", "Alimentação", "Casa e mobiliário", "Moda", "Construção e ferragens", "Beleza e cuidados", "Automóveis e peças", "Desporto e lazer", "Agricultura", "Outras lojas"];
const islands = ["Santiago", "São Vicente", "Sal", "Boa Vista", "Santo Antão", "Fogo", "São Nicolau", "Maio", "Brava"];
const slugify = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const normalizeCapeVerdePhone = (value: string) => { const digits = value.replace(/\D/g, ""); return digits.length === 7 ? `238${digits}` : digits; };

const resolveStoreImage = (value: string | null | undefined) => {
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value;
  return supabase.storage.from("store-media").getPublicUrl(value.replace(/^\/+/, "")).data.publicUrl;
};

export default function StoreOwnerPortal() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [store, setStore] = useState<Store | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [orderItems, setOrderItems] = useState<StoreOrderItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [storeForm, setStoreForm] = useState({ store_name: "", category: categories[0], description: "", island: islands[0], municipality: "", whatsapp: "", phone: "", cover_path: "", has_transport: false });
  const [productForm, setProductForm] = useState({ name: "", description: "", price_cve: "", image_path: "", catalog_group: "Geral" });
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    const { data: auth } = await supabase.auth.getUser();
    const currentUser = auth.user ?? null; setUser(currentUser); setAuthReady(true);
    if (!currentUser) { setStore(null); setProducts([]); setOrders([]); setOrderItems([]); setLoading(false); return; }
    const { data, error: storeError } = await supabase.from("conecta_stores").select("*").eq("owner_id", currentUser.id).order("created_at", { ascending: false }).limit(1).maybeSingle();
    if (storeError) { setError("Não foi possível carregar a sua loja. Tente novamente."); setLoading(false); return; }
    if (data) {
      const s = data as Store; setStore(s);
      setStoreForm({ store_name: s.store_name, category: s.category, description: s.description, island: s.island, municipality: s.municipality, whatsapp: s.whatsapp, phone: s.phone, cover_path: s.cover_path ?? "", has_transport: s.has_transport });
      const { data: items, error: productsError } = await supabase.from("conecta_store_products").select("*").eq("store_id", s.id).order("created_at", { ascending: false });
      if (productsError) setError("A loja foi carregada, mas não foi possível consultar os produtos.");
      else setProducts((items ?? []) as Product[]);
      const { data: orderRows, error: ordersError } = await supabase.from("conecta_store_orders").select("id,order_code,customer_name,customer_phone,customer_note,status,subtotal_cve,created_at").eq("store_id", s.id).order("created_at", { ascending: false });
      if (ordersError) setError("A loja foi carregada, mas não foi possível consultar as encomendas.");
      else {
        const loadedOrders = (orderRows ?? []) as StoreOrder[];
        setOrders(loadedOrders);
        if (loadedOrders.length) {
          const { data: lines, error: linesError } = await supabase.from("conecta_store_order_items").select("order_id,product_name,quantity,unit_price_cve,line_total_cve").in("order_id", loadedOrders.map(order => order.id));
          if (linesError) setError("As encomendas foram carregadas, mas não foi possível consultar os seus produtos.");
          else setOrderItems((lines ?? []) as StoreOrderItem[]);
        } else setOrderItems([]);
      }
    } else { setStore(null); setProducts([]); setOrders([]); setOrderItems([]); }
    setLoading(false);
  }, []);

  useEffect(() => { void load(); }, [load]);

  const uploadStoreImage = async (file: File, kind: "cover" | "product") => {
    if (!user || !store) throw new Error("Crie primeiro a sua loja para carregar fotografias.");
    if (store.status === "suspended") throw new Error("A loja está suspensa. Não é possível carregar fotografias até à reativação.");
    if (!["image/jpeg","image/png","image/webp","image/avif"].includes(file.type) || file.size > 5 * 1024 * 1024) throw new Error("Use JPG, PNG, WEBP ou AVIF até 5 MB.");
    const path = `${user.id}/${store.id}/${kind}-${Date.now()}.${file.name.split(".").pop()?.toLowerCase() || "jpg"}`;
    const { error } = await supabase.storage.from("store-media").upload(path,file,{contentType:file.type,upsert:false});
    if(error) throw error;
    return supabase.storage.from("store-media").getPublicUrl(path).data.publicUrl;
  };
  const handleImageUpload = async (file: File | undefined, kind: "cover" | "product") => {
    if(!file) return; setSaving(true); setError("");
    try { const url=await uploadStoreImage(file,kind); if(kind==="cover") setStoreForm(v=>({...v,cover_path:url})); else setProductForm(v=>({...v,image_path:url})); setNotice("Fotografia carregada. Guarde as alterações para enviar a revisão."); }
    catch(e){setError(e instanceof Error?e.message:"Não foi possível carregar a fotografia.");} finally{setSaving(false);}
  };

  const submitStore = async (event: React.FormEvent) => {
    event.preventDefault(); setSaving(true); setError(""); setNotice("");
    if (!user) { setError("Entre na sua conta para criar uma loja."); setSaving(false); return; }
    if (store?.status === "suspended") { setError("Esta loja está suspensa. Contacte a equipa de apoio para pedir a reativação."); setSaving(false); return; }
    const digits = storeForm.whatsapp.replace(/\D/g, "");
    const phoneDigits = storeForm.phone.replace(/\D/g, "");
    if (storeForm.store_name.trim().length < 2 || storeForm.description.trim().length < 10 || storeForm.municipality.trim().length < 2) {
      setError("Preencha o nome, a descrição (mínimo 10 caracteres) e a localidade.");
      setSaving(false); return;
    }
    if (![7, 10].includes(digits.length)) {
      setError("Indique um WhatsApp válido de Cabo Verde: 7 dígitos locais ou 238 seguido de 7 dígitos.");
      setSaving(false); return;
    }
    if (storeForm.phone.trim() && ![7, 10].includes(phoneDigits.length)) {
      setError("O telefone deve ter 7 dígitos locais ou 10 dígitos com o indicativo 238.");
      setSaving(false); return;
    }
    const payload = {
      store_name: storeForm.store_name.trim(), slug: slugify(storeForm.store_name) + "-" + user.id.slice(0, 6),
      category: storeForm.category, description: storeForm.description.trim(), island: storeForm.island,
      municipality: storeForm.municipality.trim(), whatsapp: normalizeCapeVerdePhone(storeForm.whatsapp), phone: storeForm.phone.trim() ? normalizeCapeVerdePhone(storeForm.phone) : "",
      cover_path: storeForm.cover_path.trim() || null, has_transport: storeForm.has_transport
    };
    const result = store
      ? await supabase.from("conecta_stores").update(payload).eq("id", store.id).select("*").single()
      : await supabase.from("conecta_stores").insert({ ...payload, owner_id: user.id, status: "pending" }).select("*").single();
    if (result.error) setError(result.error.message.includes("duplicate") ? "Já existe uma loja com este endereço. Altere o nome e tente novamente." : "Não foi possível guardar a loja. Verifique os campos e tente novamente.");
    else {
      setStore(result.data as Store);
      setNotice(store ? "Dados da loja atualizados. Se já estava aprovada, a equipa poderá rever as alterações." : "Pedido de criação enviado! A sua loja ficará pendente até à aprovação da equipa.");
      await load();
    }
    setSaving(false);
  };

  const submitProduct = async (event: React.FormEvent) => {
    event.preventDefault(); if (!user || !store) return;
    if (store.status === "suspended") { setError("A loja está suspensa. Não é possível alterar o catálogo até à reativação."); return; }
    setSaving(true); setError(""); setNotice("");
    const price = Number(productForm.price_cve);
    if (productForm.name.trim().length < 2 || productForm.description.trim().length < 3) {
      setError("Indique o nome do produto e uma descrição com pelo menos 3 caracteres."); setSaving(false); return;
    }
    if (!Number.isFinite(price) || price < 0 || !Number.isInteger(price)) { setError("Indique um preço válido em CVE, sem casas decimais."); setSaving(false); return; }
    const payload = { name: productForm.name.trim(), description: productForm.description.trim(), price_cve: price, image_path: productForm.image_path.trim() || null, catalog_group: productForm.catalog_group.trim() || "Geral" };
    const result = editingProduct ? await supabase.from("conecta_store_products").update(payload).eq("id",editingProduct.id).select("*").single() : await supabase.from("conecta_store_products").insert({...payload,store_id:store.id,owner_id:user.id,status:"pending"}).select("*").single();
    if (result.error) setError("Não foi possível guardar o produto. Confirme se a sua loja está ativa e tente novamente.");
    else { setEditingProduct(null); setProductForm({ name:"",description:"",price_cve:"",image_path:"",catalog_group:"Geral" }); setNotice(editingProduct?"Produto atualizado e enviado novamente para aprovação.":"Produto enviado para aprovação. Só ficará público depois da validação."); await load(); }
    setSaving(false);
  };

  const startEditProduct = (item: Product) => { setEditingProduct(item); setProductForm({name:item.name,description:item.description,price_cve:String(item.price_cve),image_path:item.image_path??"",catalog_group:item.catalog_group}); };

  const removeProduct = async (id: string) => {
    if (store?.status === "suspended") { setError("A loja está suspensa. Não é possível alterar o catálogo neste momento."); return; }
    if (!window.confirm("Pretende remover este produto?")) return;
    const { error: deleteError } = await supabase.from("conecta_store_products").delete().eq("id", id);
    if (deleteError) setError("Não foi possível remover o produto.");
    else { setProducts(current => current.filter(item => item.id !== id)); setNotice("Produto removido."); }
  };

  const updateOrderStatus = async (orderId: string, nextStatus: string) => {
    if (!store || store.status !== "active") return;
    setSaving(true); setError(""); setNotice("");
    try {
      const { error: updateError } = await supabase.rpc("update_conecta_store_order_status", { p_order_id: orderId, p_status: nextStatus });
      if (updateError) throw updateError;
      setNotice("Estado da encomenda atualizado.");
      await load();
    } catch (error) {
      console.error("Loja Conecta: failed to update order status", error);
      setError("Não foi possível atualizar esta encomenda. Verifique a ligação e tente novamente.");
    } finally {
      setSaving(false);
    }
  };

  const orderStatusLabel = (status: string) => status === "new" ? "Nova" : status === "confirmed" ? "Confirmada" : status === "preparing" ? "Em preparação" : status === "ready" ? "Pronta para entrega" : status === "delivered" ? "Entregue" : "Cancelada";
  const statusLabel = (status: string) => status === "active" ? "Aprovada e pública" : status === "rejected" ? "Requer alterações" : status === "suspended" ? "Suspensa" : "Pendente de aprovação";

  return <section className="store-owner" aria-labelledby="store-owner-title">
    <div className="store-owner-promo" aria-label="Vantagens de aderir à Loja Conecta">
      <div className="store-owner-promo-copy">
        <span className="store-owner-promo-kicker">A SUA EMPRESA, MAIS PERTO DOS CLIENTES</span>
        <h2>Leve a sua loja para o centro comercial digital de Cabo Verde.</h2>
        <p>Apresente o seu negócio, mostre os seus produtos e receba pedidos de clientes através de um espaço próprio na Loja Conecta.</p>
        <a href="#store-owner-account" className="store-owner-promo-cta">Quero apresentar a minha loja <span aria-hidden="true">→</span></a>
      </div>
      <div className="store-owner-promo-benefits">
        <div><span aria-hidden="true">01</span><strong>Mais visibilidade</strong><small>Uma montra digital acessível a clientes de várias ilhas.</small></div>
        <div><span aria-hidden="true">02</span><strong>Catálogo organizado</strong><small>Mostre fotografias, descrições e preços dos seus produtos.</small></div>
        <div><span aria-hidden="true">03</span><strong>Contacto direto</strong><small>Receba pedidos e combine os detalhes diretamente com o cliente.</small></div>
      </div>
    </div>
    <div className="store-owner-heading" id="store-owner-account">
      <div><span className="store-owner-kicker">ÁREA DO COMERCIANTE</span><h2 id="store-owner-title">Crie e gira a sua loja</h2><p>Apresente a sua empresa, publique o catálogo e receba encomendas diretamente pelo WhatsApp.</p></div>
      {store && <span className={"store-owner-status " + store.status}>{statusLabel(store.status)}</span>}
    </div>
    {!authReady || loading ? <p className="store-owner-message">A verificar a sua conta e a carregar a loja…</p> : !user ? <div className="store-owner-message"><strong>Entre na sua conta para começar.</strong><p>A criação da loja fica associada ao seu utilizador e só pode ser gerida por si.</p></div> : <>
      {notice && <div className="store-owner-notice" role="status">{notice}</div>}
      {error && <div className="store-owner-error" role="alert">{error}</div>}
      <form className="store-owner-card" onSubmit={submitStore}>
        <h3>{store ? "Dados da minha loja" : "1. Dados da loja"}</h3>
        <div className="store-owner-grid">
          <label>Nome comercial<input required maxLength={100} value={storeForm.store_name} onChange={e => setStoreForm({...storeForm, store_name:e.target.value})} placeholder="Ex.: Mercado do Tarrafal" /></label>
          <label>Categoria<select value={storeForm.category} onChange={e => setStoreForm({...storeForm, category:e.target.value})}>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
          <label>Ilha<select value={storeForm.island} onChange={e => setStoreForm({...storeForm, island:e.target.value})}>{islands.map(c => <option key={c}>{c}</option>)}</select></label>
          <label>Concelho / localidade<input required value={storeForm.municipality} onChange={e => setStoreForm({...storeForm, municipality:e.target.value})} placeholder="Ex.: Tarrafal" /></label>
          <label>WhatsApp (obrigatório)<input required value={storeForm.whatsapp} onChange={e => setStoreForm({...storeForm, whatsapp:e.target.value})} placeholder="Ex.: 238 9XX XX XX" /></label>
          <label>Telefone (opcional)<input value={storeForm.phone} onChange={e => setStoreForm({...storeForm, phone:e.target.value})} placeholder="Contacto telefónico" /></label>
          <label className="store-owner-wide">Descrição da loja<textarea required rows={3} maxLength={1200} value={storeForm.description} onChange={e => setStoreForm({...storeForm, description:e.target.value})} placeholder="Descreva a empresa, os produtos e o que a distingue." /></label>
          <label className="store-owner-wide">Fotografia de capa (máx. 5 MB)<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={!store || saving || store.status === "suspended"} onChange={e=>void handleImageUpload(e.target.files?.[0],"cover")} />{!store&&<small>Crie a loja primeiro para carregar a capa.</small>}</label>{storeForm.cover_path&&<div className="store-owner-wide"><img className="store-owner-upload-preview" src={resolveStoreImage(storeForm.cover_path)} alt="Pré-visualização da capa"/></div>}
          <label className="store-owner-check"><input type="checkbox" checked={storeForm.has_transport} onChange={e => setStoreForm({...storeForm,has_transport:e.target.checked})} /> Disponibilizo entrega / transporte</label>
        </div>
        <button className="store-owner-primary" disabled={saving || store?.status === "suspended"} type="submit">{saving ? "A guardar…" : store ? "Guardar alterações" : "Enviar pedido de criação da loja"}</button>
      </form>
      {store && <div className="store-owner-card">
        <div className="store-owner-card-heading"><div><h3>2. Catálogo de produtos</h3><p>Os novos produtos são enviados para aprovação antes de aparecerem ao público.</p></div><span>{products.length} produto(s)</span></div>
        <form className="store-owner-product-form" onSubmit={submitProduct}>
          <label>Nome do produto<input required maxLength={120} value={productForm.name} onChange={e=>setProductForm({...productForm,name:e.target.value})} placeholder="Nome do produto" /></label>
          <label>Preço (CVE)<input required type="number" min="0" step="1" value={productForm.price_cve} onChange={e=>setProductForm({...productForm,price_cve:e.target.value})} placeholder="0" /></label>
          <label>Grupo / secção<input value={productForm.catalog_group} onChange={e=>setProductForm({...productForm,catalog_group:e.target.value})} placeholder="Geral" /></label>
          <label>Fotografia do produto (máx. 5 MB)<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={saving || store.status === "suspended"} onChange={e=>void handleImageUpload(e.target.files?.[0],"product")} /></label>{productForm.image_path&&<div className="store-owner-wide"><img className="store-owner-upload-preview" src={resolveStoreImage(productForm.image_path)} alt="Pré-visualização do produto"/></div>}
          <label className="store-owner-wide">Descrição<textarea rows={2} value={productForm.description} onChange={e=>setProductForm({...productForm,description:e.target.value})} placeholder="Detalhes do produto" /></label>
          <div className="store-owner-wide store-owner-form-actions"><button className="store-owner-primary" disabled={saving || store.status === "suspended"} type="submit">{editingProduct?"Guardar edição e reenviar para aprovação":"Adicionar produto para aprovação"}</button>{editingProduct&&<button className="store-owner-secondary" type="button" onClick={()=>{setEditingProduct(null);setProductForm({name:"",description:"",price_cve:"",image_path:"",catalog_group:"Geral"});}}>Cancelar edição</button>}</div>
        </form>
        <div className="store-owner-products">{products.map(item=><article key={item.id} className="store-owner-product">
          {item.image_path && <img src={resolveStoreImage(item.image_path)} alt="" loading="lazy" />}
          <div><strong>{item.name}</strong><span>{Number(item.price_cve).toLocaleString("pt-PT")} CVE · {item.status === "active" ? "Publicado" : item.status === "rejected" ? "Requer alterações" : "Pendente"}</span><p>{item.description}</p></div>
          <button type="button" disabled={saving || store.status === "suspended"} onClick={()=>startEditProduct(item)} aria-label={"Editar "+item.name}>Editar</button><button type="button" disabled={saving || store.status === "suspended"} onClick={()=>void removeProduct(item.id)} aria-label={"Remover "+item.name}>Remover</button>
        </article>)}</div>
      </div>}
      {store && <section className="store-owner-card store-owner-orders">
        <div className="store-owner-card-heading"><div><h3>3. Encomendas recebidas</h3><p>Consulte os pedidos dos clientes e atualize o respetivo estado. O pagamento é combinado diretamente com o cliente.</p></div><span>{orders.length} pedido(s)</span></div>
        {orders.length === 0 ? <div className="store-owner-orders-empty"><strong>Ainda não recebeu encomendas.</strong><p>Quando um cliente enviar um pedido pelo catálogo, ele aparecerá aqui.</p></div> : <div className="store-owner-orders-list">{orders.map(order => {
          const lines = orderItems.filter(item => item.order_id === order.id);
          const next = order.status === "new" ? "confirmed" : order.status === "confirmed" ? "preparing" : order.status === "preparing" ? "ready" : order.status === "ready" ? "delivered" : "";
          const nextLabel = order.status === "new" ? "Confirmar pedido" : order.status === "confirmed" ? "Iniciar preparação" : order.status === "preparing" ? "Marcar como pronto" : order.status === "ready" ? "Marcar como entregue" : "";
          return <article className="store-owner-order" key={order.id}>
            <div className="store-owner-order-head"><div><strong>{order.order_code}</strong><span>{new Date(order.created_at).toLocaleString("pt-PT")}</span></div><b className={"store-owner-order-status " + order.status}>{orderStatusLabel(order.status)}</b></div>
            <div className="store-owner-order-customer"><strong>{order.customer_name}</strong><a href={`https://wa.me/${normalizeCapeVerdePhone(order.customer_phone)}?text=${encodeURIComponent("Olá " + order.customer_name + ", sobre o seu pedido " + order.order_code + " na nossa loja.")}`} target="_blank" rel="noreferrer">{order.customer_phone} · WhatsApp ↗</a>{order.customer_note && <p>Observações: {order.customer_note}</p>}</div>
            <div className="store-owner-order-lines">{lines.map((line,index)=><div key={order.id + "-" + index}><span>{line.product_name} × {line.quantity}</span><strong>{Number(line.line_total_cve).toLocaleString("pt-PT")} CVE</strong></div>)}</div>
            <div className="store-owner-order-total"><span>Total do pedido</span><strong>{Number(order.subtotal_cve).toLocaleString("pt-PT")} CVE</strong></div>
            {(next || !["delivered","cancelled"].includes(order.status)) && <div className="store-owner-order-actions">
              {next && <button type="button" disabled={saving || store.status !== "active"} onClick={() => void updateOrderStatus(order.id,next)}>{nextLabel}</button>}
              {!["delivered","cancelled"].includes(order.status) && <button type="button" className="store-owner-order-cancel" disabled={saving || store.status !== "active"} onClick={() => void updateOrderStatus(order.id,"cancelled")}>Cancelar</button>}
            </div>}
          </article>;
        })}</div>}
      </section>}
    </>}
  </section>;
}
