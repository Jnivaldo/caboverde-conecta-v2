import React, { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import "./AdminStoreModeration.css";

type StoreRow = {
  id: string; store_name: string; slug: string; category: string;
  description: string; island: string; municipality: string; whatsapp: string;
  phone: string; logo_path: string | null; status: string; created_at: string;
};
type ProductRow = {
  id: string; store_id: string; name: string; description: string;
  price_cve: number; image_path: string | null; status: string; created_at: string;
  store: { store_name: string }[];
};
type BankDetailsRow = { store_id: string; bank_name: string; account_holder: string; account_number: string | null; nib: string | null; iban: string | null };
type ModerationLogRow = { id: number; action: string; created_at: string; details: Record<string, unknown> | null; store: { store_name: string }[]; product: { name: string }[] };
type Props = { canAdmin: boolean; userId: string | null };

const dateLabel = (value: string) => new Intl.DateTimeFormat("pt-CV", {
  dateStyle: "medium", timeStyle: "short"
}).format(new Date(value));

export default function AdminStoreModeration({ canAdmin, userId }: Props) {
  const [stores, setStores] = useState<StoreRow[]>([]);
  const [activeStores, setActiveStores] = useState<StoreRow[]>([]);
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [history, setHistory] = useState<ModerationLogRow[]>([]);
  const [bankDetails, setBankDetails] = useState<BankDetailsRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [revealedBankStores, setRevealedBankStores] = useState<Set<string>>(new Set());
  const toggleBankVisibility = (storeId: string) => setRevealedBankStores(current => {
    const next = new Set(current);
    if (next.has(storeId)) next.delete(storeId); else next.add(storeId);
    return next;
  });

  const load = useCallback(async () => {
    if (!canAdmin) { setLoading(false); return; }
    setLoading(true);
    const [storeResult, activeStoreResult, productResult, historyResult, bankResult] = await Promise.all([
      supabase.from("conecta_stores").select("id,store_name,slug,category,description,island,municipality,whatsapp,phone,logo_path,status,created_at").eq("status", "pending").order("created_at", { ascending: true }),
      supabase.from("conecta_stores").select("id,store_name,slug,category,description,island,municipality,whatsapp,phone,logo_path,status,created_at").eq("status", "active").order("created_at", { ascending: false }),
      supabase.from("conecta_store_products").select("id,store_id,name,description,price_cve,image_path,status,created_at,store:conecta_stores(store_name)").eq("status", "pending").order("created_at", { ascending: true }),
      supabase.from("conecta_store_moderation_log").select("id,action,created_at,details,store:conecta_stores(store_name),product:conecta_store_products(name)").order("created_at", { ascending: false }).limit(20),
      supabase.from("conecta_store_bank_details").select("store_id,bank_name,account_holder,account_number,nib,iban")
    ]);
    if (storeResult.error || activeStoreResult.error || productResult.error || historyResult.error || bankResult.error) {
      console.error("Falha ao carregar a moderação da Loja Conecta:", storeResult.error || activeStoreResult.error || productResult.error || historyResult.error || bankResult.error);
      setNotice("Não foi possível carregar a fila de moderação. Confirme a sessão da conta master e tente atualizar.");
    } else {
      setStores((storeResult.data || []) as StoreRow[]);
      setActiveStores((activeStoreResult.data || []) as StoreRow[]);
      setProducts((productResult.data || []) as ProductRow[]);
      setHistory((historyResult.data || []) as ModerationLogRow[]);
      setBankDetails((bankResult.data || []) as BankDetailsRow[]);
      setNotice("");
    }
    setLoading(false);
  }, [canAdmin]);

  useEffect(() => { void load(); }, [load]);

  async function moderate(kind: "store" | "product", id: string, status: "active" | "rejected") {
    if (!canAdmin || !userId) return;
    const key = kind + ":" + id;
    setBusy(key); setNotice("");
    const table = kind === "store" ? "conecta_stores" : "conecta_store_products";
    const result = await supabase.from(table).update({ status }).eq("id", id).eq("status", "pending").select("id").maybeSingle();
    if (result.error || !result.data) {
      setNotice(result.error?.message || "Este item já não está pendente. Atualize a lista.");
      setBusy(null); return;
    }
    const audit = await supabase.from("conecta_store_moderation_log").insert({
      actor_id: userId,
      store_id: kind === "store" ? id : (products.find(item => item.id === id)?.store_id || null),
      product_id: kind === "product" ? id : null,
      action: status === "active" ? "approved" : "rejected",
      details: { entity: table }
    });
    if (audit.error) {
      console.error("O estado foi atualizado, mas o registo de auditoria falhou:", audit.error);
      setNotice("Estado atualizado, mas não foi possível gravar o registo de auditoria. Avise a equipa técnica.");
    } else {
      setNotice(status === "active" ? "Aprovação concluída." : "Item rejeitado.");
    }
    await load();
    setBusy(null);
  }

  if (!canAdmin) return <section aria-label="Loja Conecta — acesso administrativo" style={{ margin: "1.2rem 0", border: "1px solid #F59E0B", borderRadius: 14, padding: 16, background: "#FFFBEB", color: "#78350F" }}>
    <strong style={{ display: "block", marginBottom: 5 }}>Loja Conecta — acesso administrativo</strong>
    <span>O painel ainda não confirmou as permissões de administrador desta sessão. Confirme que entrou com a conta master e atualize esta área.</span>
  </section>;

  const normalizedSearch = searchTerm.trim().toLocaleLowerCase("pt-CV");
  const matches = (...values: (string | null | undefined)[]) =>
    !normalizedSearch || values.some(value => (value || "").toLocaleLowerCase("pt-CV").includes(normalizedSearch));
  const bankByStore = new Map(bankDetails.map(item => [item.store_id, item]));
  const visibleStores = stores.filter(store => { const bank = bankByStore.get(store.id); return matches(store.store_name, store.category, store.municipality, store.island, store.whatsapp, store.phone, store.description, bank?.bank_name, bank?.account_holder); });
  const visibleActiveStores = activeStores.filter(store => { const bank = bankByStore.get(store.id); return matches(store.store_name, store.category, store.municipality, store.island, store.whatsapp, store.phone, store.description, bank?.bank_name, bank?.account_holder, bank?.nib, bank?.iban); });
  const visibleProducts = products.filter(product => matches(product.name, product.description, product.store?.[0]?.store_name));

  const card: React.CSSProperties = {
    border: "1px solid #CBD5E1", borderRadius: 14, padding: 16,
    background: "#FFFFFF", color: "#0F172A", display: "grid", gap: 10
  };
  const action: React.CSSProperties = {
    border: 0, borderRadius: 9, padding: "10px 14px", fontWeight: 750,
    cursor: "pointer", minHeight: 40
  };

  return <section className="admin-store-moderation" aria-labelledby="admin-store-moderation-title" style={{ margin: "1.2rem 0", display: "grid", gap: 16 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
      <div>
        <span style={{ color: "#2563EB", fontSize: 12, fontWeight: 800, letterSpacing: ".12em" }}>LOJA CONECTA · CONTROLO ADMINISTRATIVO</span>
        <h2 id="admin-store-moderation-title" style={{ color: "#0F172A", margin: "5px 0", fontSize: "1.45rem" }}>Aprovação de lojas e produtos</h2>
        <p style={{ color: "#475569", margin: 0 }}>Analise os dados enviados pelas empresas antes de os publicar no diretório.</p>
      </div>
      <button type="button" onClick={() => void load()} disabled={loading} style={{ ...action, background: "#E2E8F0", color: "#0F172A" }}>↻ Atualizar fila</button>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10 }}>
      <div style={{ ...card, background: "#EFF6FF", borderColor: "#93C5FD" }}><span style={{ color: "#1E40AF", fontWeight: 700 }}>Lojas pendentes</span><strong style={{ fontSize: 28, color: "#0F172A" }}>{visibleStores.length}</strong></div>
      <div style={{ ...card, background: "#F8FAFC" }}><span style={{ color: "#334155", fontWeight: 700 }}>Produtos pendentes</span><strong style={{ fontSize: 28, color: "#0F172A" }}>{visibleProducts.length}</strong></div>
    </div>
    <input
      type="search"
      aria-label="Pesquisar lojas e produtos"
      placeholder="Pesquisar por loja, produto, categoria, ilha, município ou contacto…"
      value={searchTerm}
      onChange={event => setSearchTerm(event.target.value)}
      style={{ width: "100%", boxSizing: "border-box", minHeight: 46, border: "1px solid #94A3B8", borderRadius: 11, padding: "11px 14px", color: "#0F172A", background: "#FFFFFF", fontSize: 14, outlineColor: "#2563EB" }}
    />
    {notice && <div role="status" style={{ border: "1px solid #93C5FD", background: "#EFF6FF", color: "#1E3A8A", borderRadius: 10, padding: 12 }}>{notice}</div>}
    {loading ? <p style={{ color: "#475569" }}>A carregar pedidos de aprovação…</p> : <>
      <div style={{ display: "grid", gap: 10 }}>
        <h3 style={{ color: "#0F172A", margin: "4px 0" }}>Lojas à espera de aprovação</h3>
        {visibleStores.length === 0 ? <div style={card}><strong>Não há lojas pendentes.</strong><span style={{ color: "#475569" }}>Quando uma empresa submeter o perfil, aparecerá aqui para análise.</span></div> : visibleStores.map(store => <article key={store.id} style={card}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <div style={{ display: "grid", gap: 4 }}>
              <strong style={{ fontSize: 18 }}>{store.store_name}</strong>
              <span style={{ color: "#475569" }}>{store.category} · {store.municipality}, {store.island}</span>
              <span style={{ color: "#475569", fontSize: 13 }}>/{store.slug} · WhatsApp: {store.whatsapp}</span>
              <span style={{ color: "#64748B", fontSize: 12 }}>Submetida em {dateLabel(store.created_at)}</span>
            </div>
            <span style={{ alignSelf: "start", background: "#FEF3C7", color: "#92400E", borderRadius: 99, padding: "5px 10px", fontSize: 12, fontWeight: 800 }}>PENDENTE</span>
          </div>
          {store.description && <p style={{ color: "#334155", margin: 0, lineHeight: 1.5 }}>{store.description}</p>}
          <div className="admin-store-bank-details">
            <div className="admin-bank-heading"><strong>Dados bancários para receber pagamentos</strong>{bankByStore.get(store.id) && <button type="button" className="admin-bank-toggle" aria-expanded={revealedBankStores.has(store.id)} onClick={() => toggleBankVisibility(store.id)}>{revealedBankStores.has(store.id) ? "Ocultar dados" : "Consultar dados"}</button>}</div>
            {bankByStore.get(store.id) ? revealedBankStores.has(store.id) ? <div className="admin-bank-values">
              <span>Banco: {bankByStore.get(store.id)?.bank_name}</span>
              <span>Titular: {bankByStore.get(store.id)?.account_holder}</span>
              {bankByStore.get(store.id)?.account_number && <span>Número de conta: {bankByStore.get(store.id)?.account_number}</span>}
              {bankByStore.get(store.id)?.nib && <span>NIB: {bankByStore.get(store.id)?.nib}</span>}
              {bankByStore.get(store.id)?.iban && <span>IBAN: {bankByStore.get(store.id)?.iban}</span>}
            </div> : <span className="admin-bank-hidden">Dados protegidos. Se precisar de os consultar, use «Consultar dados».</span> : <span className="is-missing">O proprietário ainda não indicou os dados bancários.</span>}
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button type="button" disabled={busy === "store:" + store.id} onClick={() => void moderate("store", store.id, "active")} style={{ ...action, background: "#166534", color: "#FFFFFF" }}>{busy === "store:" + store.id ? "A processar…" : "✓ Aprovar loja"}</button>
            <button type="button" disabled={busy === "store:" + store.id} onClick={() => void moderate("store", store.id, "rejected")} style={{ ...action, background: "#FEE2E2", color: "#991B1B" }}>Rejeitar</button>
          </div>
        </article>)}
      </div>
      <div style={{ display: "grid", gap: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <h3 style={{ color: "#0F172A", margin: "4px 0" }}>Lojas publicadas e ativas</h3>
          <span style={{ background: "#DCFCE7", color: "#166534", borderRadius: 99, padding: "5px 10px", fontSize: 12, fontWeight: 800 }}>{visibleActiveStores.length} ATIVAS</span>
        </div>
        {visibleActiveStores.length === 0 ? <div style={card}><strong>Ainda não há lojas publicadas.</strong><span style={{ color: "#475569" }}>As lojas aprovadas aparecerão aqui para consulta administrativa.</span></div> : visibleActiveStores.map(store => <article key={store.id} style={{ ...card, borderColor: "#86EFAC" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <div style={{ display: "grid", gap: 4 }}>
              <strong style={{ fontSize: 18 }}>{store.store_name}</strong>
              <span style={{ color: "#475569" }}>{store.category} · {store.municipality}, {store.island}</span>
              <span style={{ color: "#475569", fontSize: 13 }}>/{store.slug} · WhatsApp: {store.whatsapp || "Não indicado"}</span>
              <span style={{ color: "#64748B", fontSize: 12 }}>Registada em {dateLabel(store.created_at)}</span>
            </div>
            <span style={{ alignSelf: "start", background: "#DCFCE7", color: "#166534", borderRadius: 99, padding: "5px 10px", fontSize: 12, fontWeight: 800 }}>ATIVA</span>
          </div>
          {store.description && <p style={{ color: "#334155", margin: 0, lineHeight: 1.5 }}>{store.description}</p>}
          {bankByStore.get(store.id) && <div className="admin-store-bank-details">
            <div className="admin-bank-heading"><strong>Dados bancários registados</strong><button type="button" className="admin-bank-toggle" aria-expanded={revealedBankStores.has(store.id)} onClick={() => toggleBankVisibility(store.id)}>{revealedBankStores.has(store.id) ? "Ocultar dados" : "Consultar dados"}</button></div>
            {revealedBankStores.has(store.id) ? <div className="admin-bank-values">
              <span>Banco: {bankByStore.get(store.id)?.bank_name}</span>
              <span>Titular: {bankByStore.get(store.id)?.account_holder}</span>
              {bankByStore.get(store.id)?.account_number && <span>Número de conta: {bankByStore.get(store.id)?.account_number}</span>}
              {bankByStore.get(store.id)?.nib && <span>NIB: {bankByStore.get(store.id)?.nib}</span>}
              {bankByStore.get(store.id)?.iban && <span>IBAN: {bankByStore.get(store.id)?.iban}</span>}
            </div> : <span className="admin-bank-hidden">Dados protegidos. Use «Consultar dados» apenas quando necessário.</span>}
          </div>}
        </article>)}
      </div>
      <div style={{ display: "grid", gap: 10 }}>
        <h3 style={{ color: "#0F172A", margin: "4px 0" }}>Produtos à espera de aprovação</h3>
        {visibleProducts.length === 0 ? <div style={card}><strong>Não há produtos pendentes.</strong></div> : visibleProducts.map(product => <article key={product.id} style={card}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <div style={{ display: "grid", gap: 4 }}>
              <strong style={{ fontSize: 17 }}>{product.name}</strong>
              <span style={{ color: "#475569" }}>Loja: {product.store?.[0]?.store_name || "Loja não identificada"}</span>
              <span style={{ color: "#475569" }}>{new Intl.NumberFormat("pt-CV").format(Number(product.price_cve))} CVE</span>
              <span style={{ color: "#64748B", fontSize: 12 }}>Submetido em {dateLabel(product.created_at)}</span>
            </div>
            <span style={{ alignSelf: "start", background: "#FEF3C7", color: "#92400E", borderRadius: 99, padding: "5px 10px", fontSize: 12, fontWeight: 800 }}>PENDENTE</span>
          </div>
          {product.description && <p style={{ color: "#334155", margin: 0, lineHeight: 1.5 }}>{product.description}</p>}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button type="button" disabled={busy === "product:" + product.id} onClick={() => void moderate("product", product.id, "active")} style={{ ...action, background: "#166534", color: "#FFFFFF" }}>{busy === "product:" + product.id ? "A processar…" : "✓ Aprovar produto"}</button>
            <button type="button" disabled={busy === "product:" + product.id} onClick={() => void moderate("product", product.id, "rejected")} style={{ ...action, background: "#FEE2E2", color: "#991B1B" }}>Rejeitar</button>
          </div>
        </article>)}
      </div>
      <div style={{ display: "grid", gap: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <h3 style={{ color: "#0F172A", margin: "4px 0" }}>Histórico de moderação</h3>
          <span style={{ color: "#475569", fontSize: 13 }}>Últimas {history.length} decisões</span>
        </div>
        {history.length === 0 ? <div style={card}><strong>Ainda não existem decisões registadas.</strong><span style={{ color: "#475569" }}>As aprovações e rejeições feitas pela administração aparecerão aqui.</span></div> : history.map(entry => {
          const approved = entry.action === "approved";
          const rejected = entry.action === "rejected";
          const label = approved ? "Aprovado" : rejected ? "Rejeitado" : entry.action === "suspended" ? "Suspenso" : "Reativado";
          const subject = entry.product?.[0]?.name ? `Produto: ${entry.product[0].name}` : entry.store?.[0]?.store_name ? `Loja: ${entry.store[0].store_name}` : "Item da Loja Conecta";
          return <article key={entry.id} style={{ ...card, gridTemplateColumns: "minmax(0,1fr) auto", alignItems: "center" }}>
            <div style={{ display: "grid", gap: 4 }}>
              <strong style={{ color: "#0F172A" }}>{subject}</strong>
              <span style={{ color: "#64748B", fontSize: 12 }}>{dateLabel(entry.created_at)}</span>
            </div>
            <span style={{ background: approved ? "#DCFCE7" : rejected ? "#FEE2E2" : "#FEF3C7", color: approved ? "#166534" : rejected ? "#991B1B" : "#92400E", borderRadius: 99, padding: "6px 10px", fontSize: 12, fontWeight: 800 }}>{label}</span>
          </article>;
        })}
      </div>
    </>}
  </section>;
}
