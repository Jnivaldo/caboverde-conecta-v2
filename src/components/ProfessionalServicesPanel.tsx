import React, { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

type BusinessPage = { id: string; owner_id: string; business_name: string; slug: string; whatsapp: string; status: string };
type Service = {
  id: string; page_id: string; owner_id: string; title: string; slug: string;
  summary: string; description: string; media_url: string; media_type: "image" | "video";
  sort_order: number; is_active: boolean;
};

const card: React.CSSProperties = { background: "#FFFFFF", border: "1px solid #D5DEE8", borderRadius: 14, overflow: "hidden", boxShadow: "0 4px 14px rgba(16,36,59,.06)" };
const field: React.CSSProperties = { width: "100%", boxSizing: "border-box", padding: ".72rem .85rem", borderRadius: 9, border: "1px solid #CBD5E1", background: "#fff", color: "#10243B", font: "inherit" };
const button: React.CSSProperties = { border: 0, borderRadius: 9, padding: ".65rem .9rem", background: "#173B63", color: "#fff", fontWeight: 750, cursor: "pointer" };

function slugify(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70);
}
function videoEmbed(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) return "https://www.youtube-nocookie.com/embed/" + parsed.pathname.slice(1);
    if (parsed.hostname.includes("youtube.com")) {
      const id = parsed.searchParams.get("v") || parsed.pathname.split("/").filter(Boolean).pop();
      return id ? "https://www.youtube-nocookie.com/embed/" + id : url;
    }
    if (parsed.hostname.includes("vimeo.com")) return "https://player.vimeo.com/video/" + parsed.pathname.split("/").filter(Boolean).pop();
  } catch { /* use direct video URL */ }
  return url;
}
function isDirectVideo(url: string) { return /\.(mp4|webm|ogg)(\?|#|$)/i.test(url); }

export function ProfessionalServicesManager({ page, user }: { page: BusinessPage | null; user: User | null }) {
  const [items, setItems] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [description, setDescription] = useState("");
  const [mediaType, setMediaType] = useState<"image" | "video">("image");
  const [mediaUrl, setMediaUrl] = useState("");
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [feedback, setFeedback] = useState("");

  async function loadItems() {
    if (!page) { setItems([]); return; }
    setLoading(true);
    const { data, error } = await supabase.from("professional_services").select("*").eq("page_id", page.id).order("sort_order").order("created_at", { ascending: false });
    if (error) setFeedback("Não foi possível carregar os serviços: " + error.message);
    setItems((data || []) as Service[]);
    setLoading(false);
  }
  useEffect(() => { void loadItems(); }, [page?.id]);

  function resetForm() {
    setEditing(null); setTitle(""); setSummary(""); setDescription("");
    setMediaType("image"); setMediaUrl(""); setMediaFile(null);
  }
  function startEdit(item: Service) {
    setEditing(item.id); setTitle(item.title); setSummary(item.summary);
    setDescription(item.description); setMediaType(item.media_type);
    setMediaUrl(item.media_url || ""); setMediaFile(null);
    setFeedback("");
  }
  async function save(event: React.FormEvent) {
    event.preventDefault();
    if (!page || !user || page.owner_id !== user.id || busy) return;
    const cleanTitle = title.trim();
    if (cleanTitle.length < 2) { setFeedback("Indique um nome com pelo menos 2 caracteres."); return; }
    if (summary.trim().length > 220 || description.trim().length > 3000) { setFeedback("A descrição curta permite 220 caracteres e a completa 3.000."); return; }
    if (mediaType === "video" && mediaUrl.trim()) {
      try { const u = new URL(mediaUrl.trim()); if (!["https:", "http:"].includes(u.protocol)) throw new Error(); }
      catch { setFeedback("Indique um endereço de vídeo válido (YouTube, Vimeo ou MP4)."); return; }
    }
    if (mediaType === "image" && mediaFile && (!["image/jpeg","image/png","image/webp","image/avif"].includes(mediaFile.type) || mediaFile.size > 5 * 1024 * 1024)) {
      setFeedback("A imagem deve ser JPG, PNG, WEBP ou AVIF e ter até 5 MB."); return;
    }
    if (mediaType === "image" && !mediaFile && !mediaUrl.trim() && !editing) { setFeedback("Adicione uma fotografia ou escolha vídeo."); return; }
    setBusy(true); setFeedback("");
    const values = {
      page_id: page.id, owner_id: user.id, title: cleanTitle, slug: slugify(cleanTitle),
      summary: summary.trim(), description: description.trim(), media_type: mediaType,
      media_url: mediaType === "video" ? mediaUrl.trim() : mediaUrl.trim(),
      updated_at: new Date().toISOString(),
    };
    let saved: Service | null = null;
    if (editing) {
      const { data, error } = await supabase.from("professional_services").update(values).eq("id", editing).select("*").single();
      if (error) { setBusy(false); setFeedback("Não foi possível guardar: " + error.message); return; }
      saved = data as Service;
    } else {
      const { data, error } = await supabase.from("professional_services").insert(values).select("*").single();
      if (error) { setBusy(false); setFeedback("Não foi possível criar o serviço: " + error.message); return; }
      saved = data as Service;
    }
    if (mediaFile && saved) {
      const ext = mediaFile.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
      const path = user.id + "/" + page.id + "/services/" + saved.id + "-" + crypto.randomUUID() + "." + ext;
      const { error: uploadError } = await supabase.storage.from("professional-pages").upload(path, mediaFile, { cacheControl: "3600", upsert: false, contentType: mediaFile.type });
      if (uploadError) { setBusy(false); setFeedback("O serviço foi guardado, mas a fotografia não foi carregada: " + uploadError.message); await loadItems(); return; }
      const { data: publicUrl } = supabase.storage.from("professional-pages").getPublicUrl(path);
      const { data: updated, error: updateError } = await supabase.from("professional_services").update({ media_url: publicUrl.publicUrl }).eq("id", saved.id).select("*").single();
      if (updateError) { setBusy(false); setFeedback("O serviço foi guardado, mas não foi possível associar a imagem: " + updateError.message); await loadItems(); return; }
      saved = updated as Service;
    }
    setBusy(false); resetForm(); setFeedback("Serviço guardado com sucesso."); await loadItems();
  }
  async function toggle(item: Service) {
    if (!user || !page || busy) return;
    setBusy(true);
    const { error } = await supabase.from("professional_services").update({ is_active: !item.is_active, updated_at: new Date().toISOString() }).eq("id", item.id);
    setBusy(false); setFeedback(error ? "Não foi possível atualizar: " + error.message : "Estado do serviço atualizado.");
    if (!error) await loadItems();
  }
  async function remove(item: Service) {
    if (!user || !page || busy || !window.confirm("Eliminar o serviço «" + item.title + "»?")) return;
    setBusy(true);
    const { error } = await supabase.from("professional_services").delete().eq("id", item.id);
    setBusy(false); setFeedback(error ? "Não foi possível eliminar: " + error.message : "Serviço eliminado.");
    if (!error) { if (editing === item.id) resetForm(); await loadItems(); }
  }

  if (!page) return null;
  const canManage = Boolean(user && user.id === page.owner_id);
  return <section style={{ marginTop: "1.4rem", display: "grid", gap: 14 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 10, flexWrap: "wrap" }}>
      <div style={{ background: "#F8FAFC", border: "1px solid #CBD5E1", borderRadius: 14, padding: "14px 16px", boxShadow: "0 2px 8px rgba(15,23,42,.08)" }}><span style={{ color: "#166534", fontSize: ".76rem", fontWeight: 900, letterSpacing: ".12em" }}>CATÁLOGO EMPRESARIAL</span>
        <h2 style={{ color: "#10243B", fontSize: "1.25rem", fontWeight: 850, margin: ".3rem 0" }}>{canManage ? "Gerir serviços e produtos" : "Serviços e experiências"}</h2>
        <p style={{ color: "#334155", fontSize: ".96rem", fontWeight: 650, lineHeight: 1.65, margin: 0 }}>{canManage ? "Cada serviço pode ter uma página própria, fotografias ou vídeo e um link partilhável." : "Explore os serviços e produtos desta empresa."}</p></div>
      {canManage && <span style={{ color: "#334155", fontSize: ".84rem", fontWeight: 700 }}>{items.length} serviço(s)</span>}
    </div>
    {canManage && <form onSubmit={(event) => void save(event)} style={{ ...card, padding: 16, display: "grid", gap: 10 }}>
      <strong style={{ color: "#10243B" }}>{editing ? "Editar serviço ou produto" : "Adicionar serviço ou produto"}</strong>
      <label style={{ color: "#E2E8F0", fontSize: ".84rem", fontWeight: 700 }}>Nome do serviço / produto<input required maxLength={100} value={title} onChange={e => setTitle(e.target.value)} placeholder="Ex.: Alojamento no Tarrafal" style={field}/></label>
      <label style={{ color: "#E2E8F0", fontSize: ".84rem", fontWeight: 700 }}>Descrição curta<textarea maxLength={220} rows={2} value={summary} onChange={e => setSummary(e.target.value)} placeholder="Uma frase para apresentar este serviço..." style={field}/></label>
      <label style={{ color: "#E2E8F0", fontSize: ".84rem", fontWeight: 700 }}>Descrição completa<textarea maxLength={3000} rows={4} value={description} onChange={e => setDescription(e.target.value)} placeholder="Explique o que está incluído, condições e informações úteis..." style={field}/></label>
      <label style={{ color: "#E2E8F0", fontSize: ".84rem", fontWeight: 700 }}>Tipo de conteúdo<select value={mediaType} onChange={e => setMediaType(e.target.value as "image" | "video")} style={field}><option value="image">Fotografia</option><option value="video">Vídeo por link (YouTube, Vimeo ou MP4)</option></select></label>
      {mediaType === "image" ? <><label style={{ color: "#E2E8F0", fontSize: ".84rem", fontWeight: 700 }}>Fotografia principal<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={e => setMediaFile(e.target.files?.[0] || null)} style={{ ...field, color: "#E2E8F0", background: "transparent" }}/></label><label style={{ color: "#E2E8F0", fontSize: ".84rem", fontWeight: 700 }}>Ou endereço de imagem (opcional)<input type="url" value={mediaUrl} onChange={e => setMediaUrl(e.target.value)} placeholder="https://..." style={field}/></label></> : <label style={{ color: "#E2E8F0", fontSize: ".84rem", fontWeight: 700 }}>Link do vídeo<input required type="url" value={mediaUrl} onChange={e => setMediaUrl(e.target.value)} placeholder="https://youtube.com/watch?v=..." style={field}/></label>}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><button type="submit" disabled={busy} style={button}>{busy ? "A guardar…" : editing ? "Guardar serviço" : "Adicionar serviço"}</button>{editing && <button type="button" onClick={resetForm} style={{ ...button, background: "#334155" }}>Cancelar</button>}</div>
    </form>}
    {feedback && <p role="status" style={{ color: "#166534", margin: 0, fontSize: ".84rem" }}>{feedback}</p>}
    {loading ? <p style={{ color: "#334155", fontWeight: 650 }}>A carregar catálogo…</p> : items.length === 0 ? <div style={{ ...card, padding: 18, color: "#F1F5F9", fontWeight: 600, lineHeight: 1.6 }}>{canManage ? "Ainda não adicionou serviços. Comece por alojamento, excursões ou experiências." : "Esta empresa ainda não publicou serviços individuais."}</div> :
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,250px),1fr))", gap: 12 }}>
        {items.filter(item => canManage || item.is_active).map(item => <article key={item.id} style={card}>
          {item.media_url && (item.media_type === "video" ? (isDirectVideo(item.media_url) ? <video src={item.media_url} controls preload="metadata" style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", background: "#070B18" }}/> : <iframe src={videoEmbed(item.media_url)} title={item.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen style={{ width: "100%", aspectRatio: "16/9", border: 0, background: "#070B18" }}/>) : <img src={item.media_url} alt={item.title} loading="lazy" style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", display: "block" }}/>)}
          <div style={{ padding: 14, display: "grid", gap: 8 }}><strong style={{ color: "#F8FAFC", fontSize: "1.02rem" }}>{item.title}</strong>{item.summary && <p style={{ color: "#F1F5F9", fontSize: ".9rem", lineHeight: 1.6, margin: 0 }}>{item.summary}</p>}
            <a href={"/profissional/" + page.slug + "/servico/" + item.slug} style={{ color: "#173B63", background: "#EEF4F9", border: "1px solid #CBD5E1", borderRadius: 9, padding: ".62rem .8rem", display: "inline-flex", width: "fit-content", fontWeight: 850, textDecoration: "none" }}>Ver detalhes →</a>
            {canManage && <div style={{ display: "flex", flexWrap: "wrap", gap: 7, borderTop: "1px solid rgba(181,195,216,.14)", paddingTop: 9 }}><button type="button" disabled={busy} onClick={() => startEdit(item)} style={{ ...button, background: "#334155", padding: ".5rem .7rem" }}>Editar</button><button type="button" disabled={busy} onClick={() => void toggle(item)} style={{ ...button, background: item.is_active ? "#92400E" : "#166534", padding: ".5rem .7rem" }}>{item.is_active ? "Ocultar" : "Publicar"}</button><button type="button" disabled={busy} onClick={() => void remove(item)} style={{ ...button, background: "#991B1B", padding: ".5rem .7rem" }}>Eliminar</button></div>}
            {canManage && <span style={{ color: item.is_active ? "#86EFAC" : "#FCD34D", fontSize: ".76rem" }}>{item.is_active ? "Publicado" : "Oculto"}</span>}
          </div>
        </article>)}
      </div>}
  </section>;
}

export default function ProfessionalServicePage() {
  const match = window.location.pathname.match(/^\/profissional\/([^/]+)\/servico\/([^/]+)\/?$/);
  const pageSlug = match?.[1] || "";
  const serviceSlug = match?.[2] || "";
  const [page, setPage] = useState<BusinessPage | null>(null);
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      const { data: p } = await supabase.from("professional_pages").select("id,owner_id,business_name,slug,whatsapp,status").eq("slug", pageSlug).eq("status", "active").maybeSingle();
      if (!active) return;
      if (p) {
        setPage(p as BusinessPage);
        const { data: s } = await supabase.from("professional_services").select("*").eq("page_id", p.id).eq("slug", serviceSlug).eq("is_active", true).maybeSingle();
        if (active) setService((s || null) as Service | null);
      }
      if (active) setLoading(false);
    }
    void load();
    return () => { active = false; };
  }, [pageSlug, serviceSlug]);
  if (loading) return <main style={{ maxWidth: 900, margin: "2rem auto", padding: 24, color: "#E2E8F0" }}>A carregar serviço…</main>;
  if (!page || !service) return <main style={{ maxWidth: 900, margin: "2rem auto", padding: 24, color: "#E2E8F0" }}><h1>Serviço indisponível</h1><p>Este serviço pode ter sido retirado ou o endereço está incorreto.</p><a href={page ? "/profissional/" + page.slug : "/"} style={{ color: "#93C5FD" }}>Voltar à página da empresa</a></main>;
  const wa = page.whatsapp.replace(/\D/g, "");
  return <main style={{ maxWidth: 1000, margin: "2rem auto", padding: "0 1rem 3rem", color: "#F8FAFC", fontFamily: "Inter,system-ui,sans-serif" }}>
    <a href={"/profissional/" + page.slug} style={{ color: "#BFDBFE", fontWeight: 800, textDecoration: "none" }}>← {page.business_name}</a>
    <article style={{ ...card, marginTop: 16 }}>
      {service.media_url && (service.media_type === "video" ? (isDirectVideo(service.media_url) ? <video src={service.media_url} controls preload="metadata" style={{ width: "100%", maxHeight: 520, background: "#070B18" }}/> : <iframe src={videoEmbed(service.media_url)} title={service.title} allowFullScreen style={{ width: "100%", aspectRatio: "16/9", border: 0 }}/>) : <img src={service.media_url} alt={service.title} style={{ width: "100%", maxHeight: 520, objectFit: "cover", display: "block" }}/>)}
      <div style={{ padding: "clamp(1rem,3vw,2rem)" }}><span style={{ color: "#38D6A0", fontSize: ".74rem", fontWeight: 850, letterSpacing: ".1em" }}>SERVIÇO / PRODUTO</span><h1 style={{ fontSize: "clamp(1.8rem,4vw,2.7rem)", margin: ".45rem 0" }}>{service.title}</h1>{service.summary && <p style={{ color: "#CBD5E1", fontSize: "1.05rem", lineHeight: 1.65 }}>{service.summary}</p>}<div style={{ whiteSpace: "pre-wrap", color: "#E2E8F0", lineHeight: 1.8 }}>{service.description}</div>
        {wa && <a href={"https://wa.me/" + wa + "?text=" + encodeURIComponent("Olá! Tenho interesse em " + service.title + " da " + page.business_name + ". Gostaria de obter mais informações.")} target="_blank" rel="noreferrer" style={{ display: "inline-flex", marginTop: 20, background: "#15803D", color: "#FFFFFF", border: "1px solid #22C55E", textDecoration: "none", padding: ".9rem 1.1rem", borderRadius: 10, fontWeight: 800 }}>Pedir informações pelo WhatsApp ↗</a>}
      </div>
    </article>
  </main>;
}
