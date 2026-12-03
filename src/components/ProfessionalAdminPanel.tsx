import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type ProfessionalPage = {
  id: string;
  owner_id: string;
  business_name: string;
  slug: string;
  description: string;
  island: string;
  municipality: string;
  whatsapp: string;
  services: string[];
  gallery_urls: string[];
  status: "active" | "suspended";
  is_featured: boolean;
  updated_at: string;
};

type Draft = Pick<ProfessionalPage, "business_name" | "slug" | "description" | "island" | "municipality" | "whatsapp"> & { services: string };

const islands: Record<string, string[]> = {
  Santiago: ["Praia", "Tarrafal", "Assomada", "São Domingos", "Santa Cruz", "São Miguel", "Ribeira Grande de Santiago"],
  "São Vicente": ["Mindelo"],
  Sal: ["Espargos", "Santa Maria"],
  "Boa Vista": ["Sal Rei", "Rabil"],
  "Santo Antão": ["Porto Novo", "Ribeira Grande", "Paul"],
  "São Nicolau": ["Ribeira Brava", "Tarrafal de São Nicolau"],
  Fogo: ["São Filipe", "Mosteiros", "Santa Catarina do Fogo"],
  Maio: ["Porto Inglês"],
  Brava: ["Nova Sintra"],
};

const inputStyle: React.CSSProperties = {
  width: "100%", boxSizing: "border-box", padding: ".68rem .78rem", borderRadius: 9,
  border: "1px solid rgba(148,163,184,.3)", background: "#0B1220", color: "#F8FAFC",
  font: "inherit", fontSize: ".88rem", minWidth: 0,
};
const cardStyle: React.CSSProperties = {
  display: "grid", gap: 10, padding: 14, borderRadius: 12,
  border: "1px solid rgba(148,163,184,.24)", background: "#0B1424",
};
const buttonStyle = (background: string): React.CSSProperties => ({
  border: "1px solid rgba(255,255,255,.12)", borderRadius: 8, padding: ".58rem .78rem",
  background, color: "#fff", font: "inherit", fontSize: ".82rem", fontWeight: 800, cursor: "pointer",
});
function makeSlug(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70);
}
function objectPath(url: string) {
  const marker = "/object/public/professional-pages/";
  const index = url.indexOf(marker);
  if (index < 0) return "";
  try { return decodeURIComponent(url.slice(index + marker.length).split("?")[0]); }
  catch { return url.slice(index + marker.length).split("?")[0]; }
}

export default function ProfessionalAdminPanel({ canAdmin, userId }: { canAdmin: boolean; userId: string | null }) {
  const [pages, setPages] = useState<ProfessionalPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [message, setMessage] = useState("");

  async function loadPages() {
    if (!canAdmin) { setPages([]); setLoading(false); return; }
    setLoading(true);
    const { data, error } = await supabase.from("professional_pages")
      .select("id,owner_id,business_name,slug,description,island,municipality,whatsapp,services,gallery_urls,status,is_featured,updated_at")
      .order("updated_at", { ascending: false });
    if (error) setMessage("Não foi possível carregar as empresas e profissionais: " + error.message);
    else setPages((data || []) as ProfessionalPage[]);
    setLoading(false);
  }

  useEffect(() => { void loadPages(); }, [canAdmin]);

  function beginEdit(page: ProfessionalPage) {
    setEditingId(page.id);
    setDraft({
      business_name: page.business_name, slug: page.slug, description: page.description || "",
      island: page.island || "Santiago", municipality: page.municipality || "Praia",
      whatsapp: page.whatsapp || "", services: (page.services || []).join(", "),
    });
    setMessage("");
  }

  async function saveEdit(page: ProfessionalPage) {
    if (!canAdmin || !draft || !userId) return;
    const businessName = draft.business_name.trim();
    const slug = makeSlug(draft.slug);
    const whatsapp = draft.whatsapp.replace(/\D/g, "");
    if (businessName.length < 2 || slug.length < 3) { setMessage("Indique um nome e um endereço válido (mínimo 3 caracteres)."); return; }
    if (draft.description.length > 1800 || whatsapp && (whatsapp.length < 7 || whatsapp.length > 15)) {
      setMessage("Verifique o limite da apresentação (1.800 caracteres) e o WhatsApp (7 a 15 dígitos)."); return;
    }
    setBusyId(page.id); setMessage("");
    const { data, error } = await supabase.from("professional_pages").update({
      business_name: businessName, slug, description: draft.description.trim(),
      island: draft.island, municipality: draft.municipality, whatsapp,
      services: draft.services.split(",").map(value => value.trim()).filter(Boolean).slice(0, 15),
      updated_at: new Date().toISOString(),
    }).eq("id", page.id).select("id").maybeSingle();
    if (error || !data) { setBusyId(null); setMessage("Não foi possível guardar a página: " + (error?.message || "sem autorização ou registo indisponível.")); return; }
    const { error: auditError } = await supabase.from("audit_logs").insert({
      actor_id: userId, action: "professional_page_admin_edited",
      details: { page_id: page.id, business_name: businessName, owner_id: page.owner_id },
    });
    setBusyId(null); setEditingId(null); setDraft(null);
    setMessage(auditError ? "Página atualizada; não foi possível registar a auditoria: " + auditError.message : "Página profissional atualizada com sucesso.");
    await loadPages();
  }

  async function toggleFeatured(page: ProfessionalPage) {
    if (!canAdmin || !userId) return;
    const next = !page.is_featured;
    if (!window.confirm(next
      ? "Colocar " + page.business_name + " na secção Empresas e Profissionais em Destaque?"
      : "Retirar " + page.business_name + " da secção de destaque?")) return;
    setBusyId(page.id); setMessage("");
    const { data, error } = await supabase.from("professional_pages")
      .update({ is_featured: next, updated_at: new Date().toISOString() })
      .eq("id", page.id).select("id,is_featured").maybeSingle();
    if (error || !data) { setBusyId(null); setMessage("Não foi possível alterar o destaque: " + (error?.message || "o servidor não autorizou a alteração.")); return; }
    const { error: auditError } = await supabase.from("audit_logs").insert({
      actor_id: userId, action: next ? "professional_page_featured" : "professional_page_unfeatured",
      details: { page_id: page.id, business_name: page.business_name, owner_id: page.owner_id },
    });
    setBusyId(null);
    setMessage(auditError ? "Destaque atualizado; auditoria não registada: " + auditError.message : next ? "Empresa/profissional colocado em destaque." : "Destaque retirado.");
    await loadPages();
  }

  async function setStatus(page: ProfessionalPage, status: "active" | "suspended") {
    if (!canAdmin || !userId) return;
    if (!window.confirm("Confirma " + (status === "suspended" ? "suspender" : "reativar") + " a página de " + page.business_name + "?")) return;
    setBusyId(page.id); setMessage("");
    const { error } = await supabase.from("professional_pages").update({ status, updated_at: new Date().toISOString() }).eq("id", page.id);
    if (error) { setBusyId(null); setMessage("Não foi possível atualizar o estado: " + error.message); return; }
    await supabase.from("audit_logs").insert({ actor_id: userId, action: status === "suspended" ? "professional_page_suspended" : "professional_page_reactivated", details: { page_id: page.id, business_name: page.business_name } });
    setBusyId(null); setMessage("Estado da página atualizado."); await loadPages();
  }

  async function deletePage(page: ProfessionalPage) {
    if (!canAdmin || !userId) return;
    if (!window.confirm("Eliminar definitivamente a página de " + page.business_name + " e as respetivas fotografias? Os anúncios do proprietário serão preservados.")) return;
    setBusyId(page.id); setMessage("");
    const paths = (page.gallery_urls || []).map(objectPath).filter(Boolean);
    if (paths.length) {
      const { error } = await supabase.storage.from("professional-pages").remove(paths);
      if (error) { setBusyId(null); setMessage("Não foi possível remover as fotografias. A página foi mantida: " + error.message); return; }
    }
    const { error } = await supabase.from("professional_pages").delete().eq("id", page.id);
    if (error) { setBusyId(null); setMessage("Não foi possível eliminar a página: " + error.message); return; }
    await supabase.from("audit_logs").insert({ actor_id: userId, action: "professional_page_deleted", details: { page_id: page.id, business_name: page.business_name, owner_id: page.owner_id, gallery_count: paths.length } });
    setBusyId(null); setMessage("Página e fotografias eliminadas. Os anúncios do proprietário foram preservados."); await loadPages();
  }

  if (!canAdmin) return null;
  return <section style={{ ...cardStyle, marginBottom: "1rem", background: "linear-gradient(135deg,#111C31,#102A35)", borderColor: "rgba(56,214,160,.34)" }}>
    <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      <div>
        <span style={{ color: "#5EEAD4", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".12em" }}>GESTÃO DA MONTRA PRINCIPAL</span>
        <h2 style={{ margin: ".25rem 0", fontSize: "1.2rem" }}>Empresas e Profissionais em Destaque</h2>
        <p style={{ margin: 0, color: "#B5C3D8", fontSize: ".84rem" }}>Escolha quem aparece na página inicial, edite os perfis, suspenda ou elimine páginas.</p>
      </div>
      <span style={{ color: "#A7F3D0", fontWeight: 800 }}>{pages.filter(page => page.is_featured && page.status === "active").length} em destaque</span>
    </div>
    {message && <p role="status" aria-live="polite" style={{ margin: 0, color: "#FDE68A", fontSize: ".85rem" }}>{message}</p>}
    {loading ? <p style={{ color: "#B5C3D8" }}>A carregar páginas profissionais…</p> : pages.length === 0 ? <p style={{ color: "#94A3B8" }}>Ainda não existem páginas profissionais registadas.</p> :
      <div style={{ display: "grid", gap: 10 }}>{pages.map(page => <article key={page.id} style={cardStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
          <div style={{ minWidth: 0 }}><strong>{page.business_name}</strong><div style={{ color: "#94A3B8", fontSize: ".8rem", marginTop: 3 }}>/{page.slug} · {page.municipality}, {page.island} · {page.gallery_urls?.length || 0} fotografias</div></div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ color: page.status === "active" ? "#86EFAC" : "#FDE68A", fontSize: ".78rem", fontWeight: 800 }}>{page.status === "active" ? "Ativa" : "Suspensa"}</span>
            {page.is_featured && <span style={{ color: "#FDE68A", fontSize: ".78rem", fontWeight: 850 }}>✦ EM DESTAQUE</span>}
          </div>
        </div>
        <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
          <a href={"/profissional/" + encodeURIComponent(page.slug)} target="_blank" rel="noreferrer" style={{ color: "#93C5FD", fontSize: ".82rem", fontWeight: 750, alignSelf: "center" }}>Ver página ↗</a>
          <button type="button" disabled={busyId === page.id} onClick={() => void toggleFeatured(page)} style={buttonStyle(page.is_featured ? "#854D0E" : "#0F766E")}>{page.is_featured ? "Retirar destaque" : "Colocar em destaque"}</button>
          <button type="button" disabled={busyId === page.id} onClick={() => beginEdit(page)} style={buttonStyle("#1D4ED8")}>Editar perfil</button>
          <button type="button" disabled={busyId === page.id} onClick={() => void setStatus(page, page.status === "active" ? "suspended" : "active")} style={buttonStyle("#92400E")}>{page.status === "active" ? "Suspender" : "Reativar"}</button>
          <button type="button" disabled={busyId === page.id} onClick={() => void deletePage(page)} style={buttonStyle("#991B1B")}>Eliminar página</button>
        </div>
        {editingId === page.id && draft && <form onSubmit={event => { event.preventDefault(); void saveEdit(page); }} style={{ display: "grid", gap: 9, paddingTop: 10, borderTop: "1px solid rgba(148,163,184,.2)" }}>
          <label style={{ display: "grid", gap: 4, color: "#CBD5E1", fontSize: ".82rem" }}>Nome da empresa/profissional<input required maxLength={120} value={draft.business_name} onChange={event => setDraft({ ...draft, business_name: event.target.value })} style={inputStyle} /></label>
          <label style={{ display: "grid", gap: 4, color: "#CBD5E1", fontSize: ".82rem" }}>Endereço público<input required maxLength={70} value={draft.slug} onChange={event => setDraft({ ...draft, slug: makeSlug(event.target.value) })} style={inputStyle} /></label>
          <label style={{ display: "grid", gap: 4, color: "#CBD5E1", fontSize: ".82rem" }}>Apresentação<textarea rows={3} maxLength={1800} value={draft.description} onChange={event => setDraft({ ...draft, description: event.target.value })} style={inputStyle} /></label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(145px,1fr))", gap: 8 }}>
            <label style={{ display: "grid", gap: 4, color: "#CBD5E1", fontSize: ".82rem" }}>Ilha<select value={draft.island} onChange={event => setDraft({ ...draft, island: event.target.value, municipality: islands[event.target.value]?.[0] || "" })} style={inputStyle}>{Object.keys(islands).map(island => <option key={island}>{island}</option>)}</select></label>
            <label style={{ display: "grid", gap: 4, color: "#CBD5E1", fontSize: ".82rem" }}>Concelho<select value={draft.municipality} onChange={event => setDraft({ ...draft, municipality: event.target.value })} style={inputStyle}>{(islands[draft.island] || []).map(place => <option key={place}>{place}</option>)}</select></label>
            <label style={{ display: "grid", gap: 4, color: "#CBD5E1", fontSize: ".82rem" }}>WhatsApp<input value={draft.whatsapp} onChange={event => setDraft({ ...draft, whatsapp: event.target.value })} style={inputStyle} /></label>
          </div>
          <label style={{ display: "grid", gap: 4, color: "#CBD5E1", fontSize: ".82rem" }}>Serviços (separados por vírgulas)<input value={draft.services} onChange={event => setDraft({ ...draft, services: event.target.value })} style={inputStyle} /></label>
          <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}><button type="submit" disabled={busyId === page.id} style={buttonStyle("#15803D")}>{busyId === page.id ? "A guardar…" : "Guardar perfil"}</button><button type="button" onClick={() => { setEditingId(null); setDraft(null); }} style={buttonStyle("#475569")}>Cancelar</button></div>
        </form>}
      </article>)}</div>}
  </section>;
}
