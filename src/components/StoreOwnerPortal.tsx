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

const categories = ["Eletrónica", "Alimentação", "Casa e mobiliário", "Moda", "Construção e ferragens", "Beleza e cuidados", "Automóveis e peças", "Desporto e lazer", "Agricultura", "Outras lojas"];
const islands = ["Santiago", "São Vicente", "Sal", "Boa Vista", "Santo Antão", "Fogo", "São Nicolau", "Maio", "Brava"];
const slugify = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function StoreOwnerPortal() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [store, setStore] = useState<Store | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [storeForm, setStoreForm] = useState({ store_name: "", category: categories[0], description: "", island: islands[0], municipality: "", whatsapp: "", phone: "", cover_path: "", has_transport: false });
  const [productForm, setProductForm] = useState({ name: "", description: "", price_cve: "", image_path: "", catalog_group: "Geral" });

  const load = useCallback(async () => {
    setLoading(true); setError("");
    const { data: auth } = await supabase.auth.getUser();
    const currentUser = auth.user ?? null; setUser(currentUser); setAuthReady(true);
    if (!currentUser) { setStore(null); setProducts([]); setLoading(false); return; }
    const { data, error: storeError } = await supabase.from("conecta_stores").select("*").eq("owner_id", currentUser.id).order("created_at", { ascending: false }).limit(1).maybeSingle();
    if (storeError) { setError("Não foi possível carregar a sua loja. Tente novamente."); setLoading(false); return; }
    if (data) {
      const s = data as Store; setStore(s);
      setStoreForm({ store_name: s.store_name, category: s.category, description: s.description, island: s.island, municipality: s.municipality, whatsapp: s.whatsapp, phone: s.phone, cover_path: s.cover_path ?? "", has_transport: s.has_transport });
      const { data: items, error: productsError } = await supabase.from("conecta_store_products").select("*").eq("store_id", s.id).order("created_at", { ascending: false });
      if (productsError) setError("A loja foi carregada, mas não foi possível consultar os produtos.");
      else setProducts((items ?? []) as Product[]);
    } else { setStore(null); setProducts([]); }
    setLoading(false);
  }, []);

  useEffect(() => { void load(); }, [load]);

  const submitStore = async (event: React.FormEvent) => {
    event.preventDefault(); setSaving(true); setError(""); setNotice("");
    if (!user) { setError("Entre na sua conta para criar uma loja."); setSaving(false); return; }
    const payload = {
      owner_id: user.id, store_name: storeForm.store_name.trim(), slug: slugify(storeForm.store_name) + "-" + user.id.slice(0, 6),
      category: storeForm.category, description: storeForm.description.trim(), island: storeForm.island,
      municipality: storeForm.municipality.trim(), whatsapp: storeForm.whatsapp.trim(), phone: storeForm.phone.trim(),
      cover_path: storeForm.cover_path.trim() || null, has_transport: storeForm.has_transport
    };
    const result = store
      ? await supabase.from("conecta_stores").update(payload).eq("id", store.id).select("*").single()
      : await supabase.from("conecta_stores").insert({ ...payload, status: "pending" }).select("*").single();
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
    setSaving(true); setError(""); setNotice("");
    const price = Number(productForm.price_cve);
    if (!Number.isFinite(price) || price < 0) { setError("Indique um preço válido em CVE."); setSaving(false); return; }
    const { error: insertError } = await supabase.from("conecta_store_products").insert({
      store_id: store.id, owner_id: user.id, name: productForm.name.trim(),
      description: productForm.description.trim(), price_cve: price,
      image_path: productForm.image_path.trim() || null, catalog_group: productForm.catalog_group.trim() || "Geral", status: "pending"
    });
    if (insertError) setError("Não foi possível adicionar o produto. Confirme se a sua loja está ativa e tente novamente.");
    else { setProductForm({ name: "", description: "", price_cve: "", image_path: "", catalog_group: "Geral" }); setNotice("Produto enviado para aprovação. Só ficará público depois da validação."); await load(); }
    setSaving(false);
  };

  const removeProduct = async (id: string) => {
    if (!window.confirm("Pretende remover este produto?")) return;
    const { error: deleteError } = await supabase.from("conecta_store_products").delete().eq("id", id);
    if (deleteError) setError("Não foi possível remover o produto.");
    else { setProducts(current => current.filter(item => item.id !== id)); setNotice("Produto removido."); }
  };

  const statusLabel = (status: string) => status === "active" ? "Aprovada e pública" : status === "rejected" ? "Requer alterações" : status === "suspended" ? "Suspensa" : "Pendente de aprovação";

  return <section className="store-owner" aria-labelledby="store-owner-title">
    <div className="store-owner-heading">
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
          <label className="store-owner-wide">Imagem de capa (URL HTTPS, opcional)<input type="url" value={storeForm.cover_path} onChange={e => setStoreForm({...storeForm, cover_path:e.target.value})} placeholder="https://..." /></label>
          <label className="store-owner-check"><input type="checkbox" checked={storeForm.has_transport} onChange={e => setStoreForm({...storeForm,has_transport:e.target.checked})} /> Disponibilizo entrega / transporte</label>
        </div>
        <button className="store-owner-primary" disabled={saving} type="submit">{saving ? "A guardar…" : store ? "Guardar alterações" : "Enviar pedido de criação da loja"}</button>
      </form>
      {store && <div className="store-owner-card">
        <div className="store-owner-card-heading"><div><h3>2. Catálogo de produtos</h3><p>Os novos produtos são enviados para aprovação antes de aparecerem ao público.</p></div><span>{products.length} produto(s)</span></div>
        <form className="store-owner-product-form" onSubmit={submitProduct}>
          <label>Nome do produto<input required maxLength={120} value={productForm.name} onChange={e=>setProductForm({...productForm,name:e.target.value})} placeholder="Nome do produto" /></label>
          <label>Preço (CVE)<input required type="number" min="0" step="1" value={productForm.price_cve} onChange={e=>setProductForm({...productForm,price_cve:e.target.value})} placeholder="0" /></label>
          <label>Grupo / secção<input value={productForm.catalog_group} onChange={e=>setProductForm({...productForm,catalog_group:e.target.value})} placeholder="Geral" /></label>
          <label>Fotografia (URL HTTPS, opcional)<input type="url" value={productForm.image_path} onChange={e=>setProductForm({...productForm,image_path:e.target.value})} placeholder="https://..." /></label>
          <label className="store-owner-wide">Descrição<textarea rows={2} value={productForm.description} onChange={e=>setProductForm({...productForm,description:e.target.value})} placeholder="Detalhes do produto" /></label>
          <button className="store-owner-primary" disabled={saving || store.status === "suspended"} type="submit">Adicionar produto para aprovação</button>
        </form>
        <div className="store-owner-products">{products.map(item=><article key={item.id} className="store-owner-product">
          {item.image_path && <img src={item.image_path} alt="" loading="lazy" />}
          <div><strong>{item.name}</strong><span>{Number(item.price_cve).toLocaleString("pt-PT")} CVE · {item.status === "active" ? "Publicado" : item.status === "rejected" ? "Requer alterações" : "Pendente"}</span><p>{item.description}</p></div>
          <button type="button" onClick={()=>void removeProduct(item.id)} aria-label={"Remover "+item.name}>Remover</button>
        </article>)}</div>
      </div>}
    </>}
  </section>;
}
