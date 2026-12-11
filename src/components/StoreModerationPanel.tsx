import React, { useCallback, useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

type Language = "pt" | "en" | "fr" | "es";
type Store = { id: string; store_name: string; slug: string; category: string; island: string; municipality: string; status: string; created_at: string };
type Product = { id: string; store_id: string; name: string; price_cve: number; status: string; created_at: string };
type Props = { user: User | null; canAdmin: boolean; language?: Language };

const copy = {
  pt: { title: "Gestão de lojas", intro: "Revise os pedidos de adesão à Loja Conecta. Só as lojas aprovadas ficam visíveis ao público.", stores: "Lojas pendentes", activeStores: "Lojas ativas", products: "Produtos pendentes", approve: "Aprovar loja", reject: "Rejeitar", emptyStores: "Não existem lojas à espera de aprovação.", emptyActiveStores: "Ainda não existem lojas ativas.", emptyProducts: "Não existem produtos à espera de aprovação.", loading: "A carregar pedidos…", error: "Não foi possível carregar os pedidos de moderação.", done: "Estado atualizado com sucesso.", failed: "Não foi possível atualizar o estado. Verifique as permissões e tente novamente.", retry: "Tentar novamente", pending: "Pendente", location: "Localização", busy: "A atualizar…" },
  en: { title: "Shop management", intro: "Review Loja Conecta applications. Only approved shops are visible to the public.", stores: "Pending shops", activeStores: "Active shops", products: "Pending products", approve: "Approve shop", reject: "Reject", emptyStores: "There are no shops awaiting approval.", emptyActiveStores: "There are no active shops yet.", emptyProducts: "There are no products awaiting approval.", loading: "Loading requests…", error: "Could not load moderation requests.", done: "Status updated successfully.", failed: "Could not update the status. Check permissions and try again.", retry: "Try again", pending: "Pending", location: "Location", busy: "Updating…" },
  fr: { title: "Gestion des boutiques", intro: "Examinez les demandes Loja Conecta. Seules les boutiques approuvées sont visibles du public.", stores: "Boutiques en attente", activeStores: "Boutiques actives", products: "Produits en attente", approve: "Approuver", reject: "Refuser", emptyStores: "Aucune boutique en attente.", emptyActiveStores: "Aucune boutique active pour le moment.", emptyProducts: "Aucun produit en attente.", loading: "Chargement…", error: "Impossible de charger les demandes.", done: "Statut mis à jour.", failed: "Impossible de modifier le statut.", retry: "Réessayer", pending: "En attente", location: "Emplacement", busy: "Mise à jour…" },
  es: { title: "Gestión de tiendas", intro: "Revisa las solicitudes de Loja Conecta. Solo las tiendas aprobadas son visibles al público.", stores: "Tiendas pendientes", activeStores: "Tiendas activas", products: "Productos pendientes", approve: "Aprobar", reject: "Rechazar", emptyStores: "No hay tiendas pendientes.", emptyActiveStores: "Todavía no hay tiendas activas.", emptyProducts: "No hay productos pendientes.", loading: "Cargando solicitudes…", error: "No se pudieron cargar las solicitudes.", done: "Estado actualizado.", failed: "No se pudo actualizar el estado.", retry: "Reintentar", pending: "Pendiente", location: "Ubicación", busy: "Actualizando…" }
} as const;

export default function StoreModerationPanel({ user, canAdmin, language = "pt" }: Props) {
  const t = copy[language];
  const [stores, setStores] = useState<Store[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");

  const refresh = useCallback(async () => {
    if (!canAdmin) { setLoading(false); return; }
    setLoading(true);
    setError("");
    const [storeResult, productResult] = await Promise.all([
      supabase.from("conecta_stores").select("id,store_name,slug,category,island,municipality,status,created_at").order("created_at", { ascending: true }),
      supabase.from("conecta_store_products").select("id,store_id,name,price_cve,status,created_at").eq("status", "pending").order("created_at", { ascending: true })
    ]);
    if (storeResult.error || productResult.error) {
      console.error("Falha ao carregar moderação da Loja Conecta:", storeResult.error?.message, productResult.error?.message);
      setError(t.error);
    }
    setStores((storeResult.data || []) as Store[]);
    setProducts((productResult.data || []) as Product[]);
    setLoading(false);
  }, [canAdmin, t.error]);

  useEffect(() => { void refresh(); }, [refresh]);

  async function moderate(table: "conecta_stores" | "conecta_store_products", id: string, status: "active" | "rejected") {
    if (!canAdmin || !user || busy) return;
    setBusy(id);
    setFeedback("");
    const result = await supabase.from(table).update({ status }).eq("id", id).eq("status", "pending");
    if (result.error) {
      console.error("Falha na moderação da Loja Conecta:", result.error.message);
      setFeedback(t.failed);
      setBusy(null);
      return;
    }
    const storeId = table === "conecta_stores" ? id : products.find((item) => item.id === id)?.store_id;
    const log = await supabase.from("conecta_store_moderation_log").insert({
      actor_id: user.id,
      store_id: storeId || null,
      product_id: table === "conecta_store_products" ? id : null,
      action: status === "active" ? "approved" : "rejected",
      details: { entity: table }
    });
    if (log.error) console.error("Não foi possível registar a auditoria da moderação:", log.error.message);
    setFeedback(t.done);
    setBusy(null);
    await refresh();
  }


  const panel: React.CSSProperties = { margin: "1rem 0 1.4rem", padding: "1.15rem", border: "1px solid rgba(212,175,55,.42)", borderRadius: 14, background: "#142136", display: "grid", gap: ".8rem" };
  const row: React.CSSProperties = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: ".8rem", flexWrap: "wrap", padding: ".8rem", border: "1px solid rgba(181,195,216,.2)", borderRadius: 10, background: "#101A2B" };
  const action: React.CSSProperties = { border: "1px solid #2D9D78", borderRadius: 8, padding: ".55rem .8rem", background: "#146B50", color: "#fff", fontWeight: 750, cursor: "pointer" };
  const reject: React.CSSProperties = { ...action, borderColor: "#A54A57", background: "#6C2934" };

  return <section style={panel} aria-labelledby="store-moderation-title">
    <span style={{ color: "#FDE68A", fontSize: ".76rem", fontWeight: 800, letterSpacing: ".07em" }}>LOJA CONECTA · MODERAÇÃO</span>
    <h2 id="store-moderation-title" style={{ margin: 0, color: "#F8FAFC", fontSize: "1.35rem" }}>{t.title}</h2>
    <p style={{ margin: 0, color: "#C4D1E0", lineHeight: 1.5 }}>{t.intro}</p>
    {!canAdmin ? <p role="alert" style={{ margin: 0, padding: ".85rem", border: "1px solid #A54A57", borderRadius: 9, background: "#351D29", color: "#FECACA", lineHeight: 1.5 }}>A sessão atual ainda não confirmou a permissão de administrador. A gestão permanece bloqueada por segurança. Atualize a página ou entre novamente com a conta master; se o aviso continuar, a equipa técnica deverá verificar a leitura do perfil.</p> : <>
    {feedback && <p role="status" style={{ margin: 0, color: "#86EFAC", fontWeight: 650 }}>{feedback}</p>}
    {loading ? <p role="status" style={{ color: "#C4D1E0" }}>{t.loading}</p> : error ? <div><p role="alert" style={{ color: "#FCA5A5" }}>{error}</p><button type="button" style={action} onClick={() => void refresh()}>{t.retry}</button></div> : <>
      <div>
        <h3 style={{ color: "#F8FAFC", margin: ".35rem 0 .65rem" }}>{t.stores} ({stores.length})</h3>
        {stores.length === 0 ? <p style={{ color: "#AFC0D6" }}>{t.emptyStores}</p> : stores.map((store) => <article key={store.id} style={row}>
          <div style={{ display: "grid", gap: ".25rem", minWidth: 0 }}>
            <strong style={{ color: "#F8FAFC" }}>{store.store_name}</strong>
            <span style={{ color: "#C4D1E0", fontSize: ".82rem" }}>{store.category} · {store.slug}</span>
            <small style={{ color: "#AFC0D6" }}>{[store.municipality, store.island].filter(Boolean).join(" · ")} · {t.pending}</small>
          </div>
          <div style={{ display: "flex", gap: ".45rem", flexWrap: "wrap" }}>
            <button type="button" disabled={!!busy} style={action} onClick={() => void moderate("conecta_stores", store.id, "active")}>{busy === store.id ? t.busy : t.approve}</button>
            <button type="button" disabled={!!busy} style={reject} onClick={() => void moderate("conecta_stores", store.id, "rejected")}>{t.reject}</button>
          </div>
        </article>)}
      </div>
      <div>
        <h3 style={{ color: "#F8FAFC", margin: ".8rem 0 .65rem" }}>{t.activeStores} ({stores.filter((store) => store.status === "active").length})</h3>
        {stores.filter((store) => store.status === "active").length === 0 ? <p style={{ color: "#AFC0D6" }}>{t.emptyActiveStores}</p> : stores.filter((store) => store.status === "active").map((store) => <article key={store.id} style={row}>
          <div style={{ display: "grid", gap: ".25rem", minWidth: 0 }}>
            <strong style={{ color: "#F8FAFC" }}>{store.store_name}</strong>
            <span style={{ color: "#C4D1E0", fontSize: ".82rem" }}>{store.category} · {store.slug}</span>
            <small style={{ color: "#AFC0D6" }}>{[store.municipality, store.island].filter(Boolean).join(" · ")}</small>
          </div>
          <span style={{ color: "#86EFAC", fontWeight: 750, fontSize: ".82rem" }}>ATIVA</span>
        </article>)}
      </div>
      <div>
        <h3 style={{ color: "#F8FAFC", margin: ".8rem 0 .65rem" }}>{t.products} ({products.length})</h3>
        {products.length === 0 ? <p style={{ color: "#AFC0D6" }}>{t.emptyProducts}</p> : products.map((product) => <article key={product.id} style={row}>
          <div style={{ display: "grid", gap: ".25rem" }}><strong style={{ color: "#F8FAFC" }}>{product.name}</strong><small style={{ color: "#AFC0D6" }}>{new Intl.NumberFormat("pt-CV").format(Number(product.price_cve))} CVE</small></div>
          <div style={{ display: "flex", gap: ".45rem", flexWrap: "wrap" }}>
            <button type="button" disabled={!!busy} style={action} onClick={() => void moderate("conecta_store_products", product.id, "active")}>{busy === product.id ? t.busy : t.approve}</button>
            <button type="button" disabled={!!busy} style={reject} onClick={() => void moderate("conecta_store_products", product.id, "rejected")}>{t.reject}</button>
          </div>
        </article>)}
      </div>
    </>}
    </>}
  </section>;
}
