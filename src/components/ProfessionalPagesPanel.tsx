import React, { useEffect, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
import { useLanguage } from "../lib/i18n";

type Page = {
  id: string;
  owner_id: string;
  featured_listing_id?: string | null;
  business_name: string;
  slug: string;
  description: string;
  island: string;
  municipality: string;
  whatsapp: string;
  services: string[];
  gallery_urls: string[];
  status: "active" | "suspended";
  created_at: string;
  updated_at: string;
};

type PublicListing = {
  id: string;
  title: string;
  category: string;
  subcategory: string;
  island: string;
  municipality: string;
  price: string;
  image_url: string;
};

type Props = {
  user: User | null;
  isAdmin: boolean;
  initialSlug?: string | null;
  onAuthClick: () => void;
};

const islands: Record<string, string[]> = {
  Santiago: ["Praia", "Tarrafal", "Assomada", "São Domingos", "Calheta de São Miguel", "Santa Cruz", "São Lourenço dos Órgãos", "São Salvador do Mundo", "Ribeira Grande de Santiago", "São Miguel", "São Catarina"],
  "São Vicente": ["Mindelo"],
  Sal: ["Espargos", "Santa Maria"],
  "Boa Vista": ["Sal Rei"],
  "Santo Antão": ["Porto Novo", "Ribeira Grande", "Paul"],
  "São Nicolau": ["Ribeira Brava", "Tarrafal de São Nicolau"],
  Fogo: ["São Filipe", "Mosteiros", "Santa Catarina do Fogo"],
  Maio: ["Porto Inglês"],
  Brava: ["Nova Sintra"],
};

const fieldStyle: React.CSSProperties = {
  width: "100%", boxSizing: "border-box", padding: ".78rem .9rem", borderRadius: 10,
  border: "1px solid rgba(181,195,216,.24)", background: "#0B1220", color: "#F8FAFC",
  fontSize: ".92rem", minWidth: 0, fontFamily: "inherit",
};

const panelStyle: React.CSSProperties = {
  background: "#10182A", border: "1px solid rgba(148,163,184,.24)",
  borderRadius: 16, padding: "clamp(1rem, 3vw, 1.5rem)", color: "#F8FAFC", fontFamily: "inherit",
};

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

export default function ProfessionalPagesPanel({ user, isAdmin, initialSlug, onAuthClick }: Props) {
  const { t } = useLanguage();
  const publicMode = Boolean(initialSlug);
  const [ownPage, setOwnPage] = useState<Page | null>(null);
  const [publicPage, setPublicPage] = useState<Page | null>(null);
  const [adminPages, setAdminPages] = useState<Page[]>([]);
  const [ads, setAds] = useState<PublicListing[]>([]);
  const [ownListings, setOwnListings] = useState<PublicListing[]>([]);
  const [featuredListingId, setFeaturedListingId] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [description, setDescription] = useState("");
  const [island, setIsland] = useState("Santiago");
  const [municipality, setMunicipality] = useState("Praia");
  const [whatsapp, setWhatsapp] = useState("");
  const [servicesText, setServicesText] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [adminMessage, setAdminMessage] = useState("");
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [shareMessage, setShareMessage] = useState("");

  useEffect(() => {
    if (!publicMode || (publicPage?.gallery_urls.length || 0) < 2 || lightboxOpen) return;
    const timer = window.setInterval(() => {
      setActivePhotoIndex((current) => (current + 1) % (publicPage?.gallery_urls.length || 1));
    }, 4500);
    return () => window.clearInterval(timer);
  }, [publicMode, publicPage?.gallery_urls.length, lightboxOpen]);

  const pageUrl = useMemo(() => ownPage ? "/profissional/" + ownPage.slug : "", [ownPage]);

  async function shareProfessionalPage() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: publicPage?.business_name || "Página profissional", text: "Conheça esta página no CaboVerde Conecta.", url });
        setShareMessage("Partilha iniciada.");
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setShareMessage("Link da página copiado. Já pode partilhar.");
      } else {
        window.prompt("Copie o endereço da página profissional:", url);
      }
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") setShareMessage("Não foi possível partilhar automaticamente. Copie o endereço na barra do navegador.");
    }
  }

  function applyPage(page: Page | null) {
    setOwnPage(page);
    setFeaturedListingId(page?.featured_listing_id || "");
    if (!page) return;
    setBusinessName(page.business_name);
    setSlug(page.slug);
    setSlugTouched(true);
    setDescription(page.description || "");
    setIsland(page.island || "Santiago");
    setMunicipality(page.municipality || "Praia");
    setWhatsapp(page.whatsapp || "");
    setServicesText((page.services || []).join(", "));
  }

  async function loadAdminPages() {
    if (!isAdmin) { setAdminPages([]); return; }
    const { data, error } = await supabase.from("professional_pages").select("*").order("created_at", { ascending: false });
    if (error) { setAdminMessage("Não foi possível carregar as páginas: " + error.message); return; }
    setAdminPages((data || []) as Page[]);
  }

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      if (publicMode && initialSlug) {
        const { data, error } = await supabase.from("professional_pages").select("*").eq("slug", initialSlug).eq("status", "active").maybeSingle();
        if (!active) return;
        if (error) setMessage("Não foi possível carregar esta página profissional.");
        setPublicPage((data || null) as Page | null);
        if (data) {
          const { data: listingRows } = await supabase.from("listings")
            .select("id,title,category,subcategory,island,municipality,price,image_url")
            .eq("owner_id", data.owner_id).eq("listing_status", "published")
            .order("created_at", { ascending: false });
          if (active) setAds((listingRows || []) as PublicListing[]);
        }
      } else if (user) {
        const { data, error } = await supabase.from("professional_pages").select("*").eq("owner_id", user.id).maybeSingle();
        if (!active) return;
        if (error) setMessage("A área profissional ainda não está disponível. Atualize a página ou contacte o suporte.");
        applyPage((data || null) as Page | null);
        const { data: ownRows } = await supabase.from("listings").select("id,title,category,subcategory,island,municipality,price,image_url").eq("owner_id", user.id).eq("listing_status", "published").order("created_at", { ascending: false });
        if (active) setOwnListings((ownRows || []) as PublicListing[]);
        if (isAdmin) await loadAdminPages();
      } else {
        setOwnListings([]);
        setMessage("Entre na sua conta para criar a sua página profissional.");
      }
      if (active) setLoading(false);
    }
    void load();
    return () => { active = false; };
  }, [user?.id, initialSlug, isAdmin]);

  function updateBusinessName(value: string) {
    setBusinessName(value);
    if (!slugTouched) setSlug(makeSlug(value));
  }

  async function saveProfile(event: React.FormEvent) {
    event.preventDefault();
    if (!user) { onAuthClick(); return; }
    if (ownPage?.status === "suspended") { setMessage("Esta página está suspensa pela administração. Contacte o suporte."); return; }
    const cleanName = businessName.trim();
    const cleanSlug = makeSlug(slug);
    const cleanWhatsApp = whatsapp.replace(/\D/g, "");
    if (cleanName.length < 2) { setMessage("Indique o nome da empresa ou profissional."); return; }
    if (cleanSlug.length < 3) { setMessage("O endereço público precisa de pelo menos 3 caracteres."); return; }
    if (description.trim().length > 1800) { setMessage("A apresentação não pode ultrapassar 1.800 caracteres."); return; }
    if (cleanWhatsApp && (cleanWhatsApp.length < 7 || cleanWhatsApp.length > 15)) { setMessage("O WhatsApp deve conter entre 7 e 15 dígitos, incluindo indicativo."); return; }
    if (files.length + (ownPage?.gallery_urls.length || 0) > 12) { setMessage("A galeria permite no máximo 12 fotografias."); return; }

    setBusy(true); setMessage("");
    const values = {
      owner_id: user.id, business_name: cleanName, slug: cleanSlug,
      featured_listing_id: featuredListingId || null,
      description: description.trim(), island, municipality, whatsapp: cleanWhatsApp,
      services: servicesText.split(",").map((item) => item.trim()).filter(Boolean).slice(0, 15),
      status: "active" as const, updated_at: new Date().toISOString(),
    };
    let saved = ownPage;
    if (ownPage) {
      const { data, error } = await supabase.from("professional_pages").update(values).eq("id", ownPage.id).select("*").maybeSingle();
      if (error || !data) { setBusy(false); setMessage("Não foi possível guardar: " + (error?.message || "confirme se a página continua ativa.")); return; }
      saved = data as Page;
    } else {
      const { data, error } = await supabase.from("professional_pages").insert(values).select("*").single();
      if (error || !data) { setBusy(false); setMessage("Não foi possível criar a página: " + (error?.message || "erro desconhecido")); return; }
      saved = data as Page;
    }

    const uploadedUrls = [...(saved.gallery_urls || [])];
    for (const file of files) {
      const extension = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
      const path = user.id + "/" + saved.id + "/" + crypto.randomUUID() + "." + extension;
      const { error: uploadError } = await supabase.storage.from("professional-pages").upload(path, file, {
        cacheControl: "3600", upsert: false, contentType: file.type,
      });
      if (uploadError) {
        setBusy(false); setMessage("A página foi guardada, mas uma fotografia não foi carregada: " + uploadError.message);
        applyPage(saved); return;
      }
      const { data: publicUrl } = supabase.storage.from("professional-pages").getPublicUrl(path);
      uploadedUrls.push(publicUrl.publicUrl);
    }
    if (files.length) {
      const { data, error } = await supabase.from("professional_pages")
        .update({ gallery_urls: uploadedUrls, updated_at: new Date().toISOString() })
        .eq("id", saved.id).select("*").maybeSingle();
      if (error || !data) {
        setBusy(false); setMessage("A página foi guardada, mas não foi possível atualizar a galeria: " + (error?.message || "erro desconhecido"));
        applyPage(saved); return;
      }
      saved = data as Page;
    }
    applyPage(saved);
    setFiles([]);
    setBusy(false);
    setMessage("Página profissional guardada com sucesso.");
    if (isAdmin) await loadAdminPages();
  }

  async function removePhoto(url: string) {
    if (!user || !ownPage || ownPage.status !== "active" || busy) return;
    if (!window.confirm("Pretende remover esta fotografia da galeria?")) return;
    setBusy(true); setMessage("");
    const path = objectPath(url);
    if (path) {
      const { error } = await supabase.storage.from("professional-pages").remove([path]);
      if (error) { setBusy(false); setMessage("Não foi possível remover a fotografia: " + error.message); return; }
    }
    const next = ownPage.gallery_urls.filter((item) => item !== url);
    const { data, error } = await supabase.from("professional_pages")
      .update({ gallery_urls: next, updated_at: new Date().toISOString() })
      .eq("id", ownPage.id).select("*").maybeSingle();
    setBusy(false);
    if (error || !data) { setMessage("Não foi possível atualizar a galeria: " + (error?.message || "erro desconhecido")); return; }
    applyPage(data as Page);
    setMessage("Fotografia removida.");
  }

  async function adminSetStatus(page: Page, status: "active" | "suspended") {
    if (!isAdmin || busy) return;
    const action = status === "suspended" ? "suspender" : "reativar";
    if (!window.confirm("Confirma " + action + " a página de " + page.business_name + "?")) return;
    setBusy(true);
    const { error } = await supabase.from("professional_pages").update({ status, updated_at: new Date().toISOString() }).eq("id", page.id);
    if (error) { setBusy(false); setAdminMessage("Não foi possível atualizar a página: " + error.message); return; }
    await supabase.from("audit_logs").insert({
      actor_id: user?.id, action: status === "suspended" ? "professional_page_suspended" : "professional_page_reactivated",
      details: { page_id: page.id, business_name: page.business_name, owner_id: page.owner_id },
    });
    setBusy(false); setAdminMessage("Estado da página atualizado.");
    await loadAdminPages();
  }

  async function adminDeletePage(page: Page) {
    if (!isAdmin || busy) return;
    if (!window.confirm("Eliminar definitivamente a página de " + page.business_name + " e as " + page.gallery_urls.length + " fotografias da galeria? Os anúncios do proprietário não serão eliminados por esta ação.")) return;
    setBusy(true); setAdminMessage("");
    const paths = page.gallery_urls.map(objectPath).filter(Boolean);
    if (paths.length) {
      const { error } = await supabase.storage.from("professional-pages").remove(paths);
      if (error) { setBusy(false); setAdminMessage("Não foi possível remover as fotografias. A página foi mantida: " + error.message); return; }
    }
    const { error } = await supabase.from("professional_pages").delete().eq("id", page.id);
    if (error) { setBusy(false); setAdminMessage("Não foi possível eliminar a página: " + error.message); return; }
    await supabase.from("audit_logs").insert({
      actor_id: user?.id, action: "professional_page_deleted",
      details: { page_id: page.id, business_name: page.business_name, owner_id: page.owner_id, gallery_count: paths.length },
    });
    setBusy(false); setAdminMessage("Página e fotografias eliminadas. Os anúncios do utilizador foram preservados.");
    await loadAdminPages();
  }

  if (publicMode) {
    if (loading) return <div style={{ ...panelStyle, margin: "2rem auto", maxWidth: 900 }}>{t("A carregar página profissional…")}</div>;
    if (!publicPage) return <main style={{ ...panelStyle, margin: "2rem auto", maxWidth: 900 }}><h1>{t("Página profissional indisponível")}</h1><p style={{ color: "#B5C3D8" }}>{t("O endereço pode estar incorreto ou a página foi retirada da plataforma.")}</p><a href="/" style={{ color: "#93C5FD" }}>{t("Voltar ao CaboVerde Conecta")}</a></main>;
    return <main style={{ maxWidth: 1100, margin: "2rem auto", padding: "0 1rem 3rem", color: "#F8FAFC", fontFamily: "'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <a href="/" style={{ color: "#93C5FD", textDecoration: "none", fontWeight: 700 }}>← CaboVerde Conecta</a>
        <button type="button" onClick={() => void shareProfessionalPage()} style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#172554", color: "#E2E8F0", border: "1px solid #334155", borderRadius: 10, padding: ".65rem .9rem", fontWeight: 750, cursor: "pointer", fontFamily: "inherit" }}>↗ Partilhar página</button>
      </div>
      {shareMessage && <p role="status" style={{ color: "#5EEAD4", fontSize: ".84rem", margin: ".5rem 0 0" }}>{shareMessage}</p>}
      <section style={{ ...panelStyle, marginTop: "1rem", overflow: "hidden", padding: 0 }}>
        {publicPage.gallery_urls.length > 0 && <div style={{ position: "relative", background: "#0B1220" }}>
          <button type="button" onClick={() => setLightboxOpen(true)} aria-label={t("Ampliar fotografia")} style={{ display: "block", width: "100%", padding: 0, border: 0, background: "transparent", cursor: "zoom-in" }}>
            <img src={publicPage.gallery_urls[activePhotoIndex]} alt={"Fotografia " + (activePhotoIndex + 1) + " de " + publicPage.business_name} style={{ width: "100%", height: "clamp(210px, 34vw, 360px)", objectFit: "cover", display: "block", transition: "opacity .35s ease" }} />
          </button>
          {publicPage.gallery_urls.length > 1 && <>
            <button type="button" aria-label={t("Fotografia anterior")} onClick={() => setActivePhotoIndex((activePhotoIndex - 1 + publicPage.gallery_urls.length) % publicPage.gallery_urls.length)} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", border: "1px solid rgba(255,255,255,.55)", borderRadius: 999, width: 42, height: 42, background: "rgba(15,23,42,.72)", color: "white", fontSize: 24, cursor: "pointer" }}>‹</button>
            <button type="button" aria-label={t("Fotografia seguinte")} onClick={() => setActivePhotoIndex((activePhotoIndex + 1) % publicPage.gallery_urls.length)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", border: "1px solid rgba(255,255,255,.55)", borderRadius: 999, width: 42, height: 42, background: "rgba(15,23,42,.72)", color: "white", fontSize: 24, cursor: "pointer" }}>›</button>
            <div style={{ position: "absolute", left: "50%", bottom: 14, transform: "translateX(-50%)", display: "flex", gap: 7, padding: "7px 10px", borderRadius: 99, background: "rgba(15,23,42,.68)" }}>
              {publicPage.gallery_urls.map((_, index) => <button key={index} type="button" aria-label={t("Mostrar fotografia") + " " + (index + 1)} onClick={() => setActivePhotoIndex(index)} style={{ width: index === activePhotoIndex ? 20 : 7, height: 7, border: 0, borderRadius: 99, padding: 0, background: index === activePhotoIndex ? "#FFFFFF" : "rgba(255,255,255,.55)", cursor: "pointer", transition: "all .2s ease" }} />)}
            </div>
          </>}
          <span style={{ position: "absolute", right: 14, top: 14, padding: "6px 10px", borderRadius: 99, background: "rgba(15,23,42,.72)", color: "white", fontSize: ".78rem", fontWeight: 700 }}>{activePhotoIndex + 1} / {publicPage.gallery_urls.length}</span>
        </div>}
        {lightboxOpen && publicPage.gallery_urls.length > 0 && <div role="dialog" aria-modal="true" aria-label={t("Galeria de fotografias")} onClick={() => setLightboxOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, background: "rgba(2,6,23,.94)" }}>
          <button type="button" aria-label={t("Fechar galeria")} onClick={() => setLightboxOpen(false)} style={{ position: "absolute", top: 18, right: 20, border: 0, background: "transparent", color: "white", fontSize: 34, cursor: "pointer" }}>×</button>
          {publicPage.gallery_urls.length > 1 && <button type="button" aria-label={t("Fotografia anterior")} onClick={(event) => { event.stopPropagation(); setActivePhotoIndex((activePhotoIndex - 1 + publicPage.gallery_urls.length) % publicPage.gallery_urls.length); }} style={{ position: "absolute", left: 14, border: 0, borderRadius: 999, width: 46, height: 46, background: "rgba(255,255,255,.14)", color: "white", fontSize: 26, cursor: "pointer" }}>‹</button>}
          <img src={publicPage.gallery_urls[activePhotoIndex]} alt={"Fotografia " + (activePhotoIndex + 1) + " de " + publicPage.business_name} onClick={(event) => event.stopPropagation()} style={{ maxWidth: "min(1100px, 90vw)", maxHeight: "86vh", objectFit: "contain", borderRadius: 12 }} />
          {publicPage.gallery_urls.length > 1 && <button type="button" aria-label={t("Fotografia seguinte")} onClick={(event) => { event.stopPropagation(); setActivePhotoIndex((activePhotoIndex + 1) % publicPage.gallery_urls.length); }} style={{ position: "absolute", right: 14, border: 0, borderRadius: 999, width: 46, height: 46, background: "rgba(255,255,255,.14)", color: "white", fontSize: 26, cursor: "pointer" }}>›</button>}
        </div>}
        <div style={{ padding: "clamp(1rem,3vw,2rem)" }}>
          <span style={{ color: "#38D6A0", fontWeight: 800, fontSize: ".74rem", letterSpacing: ".12em" }}>{t("PERFIL PROFISSIONAL")}</span>
          <h1 style={{ fontSize: "clamp(1.8rem,4vw,2.55rem)", lineHeight: 1.12, letterSpacing: "-.035em", margin: ".35rem 0" }}>{publicPage.business_name}</h1>
          <p style={{ color: "#B5C3D8", lineHeight: 1.7, whiteSpace: "pre-wrap" }}>{publicPage.description || "{t("Apresentação profissional.")}"}</p>
          <p style={{ color: "#93C5FD", marginBottom: 14 }}>📍 {publicPage.municipality}{publicPage.island ? ", " + publicPage.island : ""}</p>
          {publicPage.whatsapp && <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap", padding: 14, margin: "1rem 0", border: "1px solid rgba(34,197,94,.28)", borderRadius: 14, background: "rgba(22,163,74,.08)" }}><div><strong style={{ display: "block" }}>{t("Fale diretamente com a empresa")}</strong><span style={{ color: "#B5C3D8", fontSize: ".86rem" }}>{t("Peça informações sobre serviços e disponibilidade.")}</span></div><a href={"https://wa.me/" + publicPage.whatsapp + "?text=" + encodeURIComponent("Olá! Encontrei a sua página profissional no CaboVerde Conecta.")} target="_blank" rel="noreferrer" style={{ display: "inline-flex", background: "#16A34A", color: "white", borderRadius: 10, padding: ".8rem 1rem", textDecoration: "none", fontWeight: 800, whiteSpace: "nowrap" }}>{t("Contactar pelo WhatsApp ↗")}</a></div>}
          {publicPage.services.length > 0 && <div style={{ margin: "1.25rem 0 .25rem" }}><h2 style={{ fontSize: "1.15rem", margin: "0 0 .75rem" }}>{t("Serviços oferecidos")}</h2><div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{publicPage.services.map((service) => <span key={service} style={{ border: "1px solid rgba(96,165,250,.3)", borderRadius: 99, padding: ".45rem .75rem", color: "#BFDBFE", fontSize: ".86rem", background: "rgba(37,99,235,.08)" }}>{service}</span>)}</div></div>}
        </div>
      </section>
      
      <section style={{ marginTop: "1.75rem" }}>
        <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
          <div><span style={{ color: "#38D6A0", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".12em" }}>{t("MONTRA DA EMPRESA")}</span><h2 style={{ margin: ".25rem 0 0", fontSize: "clamp(1.35rem,3vw,1.8rem)" }}>{t("Anúncios e oportunidades")}</h2></div>
          <span style={{ color: "#94A3B8", fontSize: ".86rem" }}>{ads.length} {t("anúncio(s) publicado(s)")}</span>
        </div>
        {ads.length === 0 ? <div style={{ ...panelStyle, textAlign: "center", padding: 24 }}><p style={{ color: "#B5C3D8", margin: 0 }}>{t("Esta empresa ainda não tem anúncios publicados.")}</p></div> : (() => {
          const mainAd = ads.find(ad => ad.id === publicPage.featured_listing_id) || ads[0];
          const otherAds = ads.filter(ad => ad.id !== mainAd.id);
          return <>
            <article style={{ ...panelStyle, padding: 0, overflow: "hidden", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", borderColor: "rgba(56,214,160,.38)" }}>
              {mainAd.image_url ? <img src={mainAd.image_url} alt={mainAd.title} loading="lazy" style={{ width: "100%", height: "100%", minHeight: 230, maxHeight: 360, objectFit: "cover" }} /> : <div style={{ minHeight: 230, background: "linear-gradient(135deg,#172554,#0F766E)", display: "grid", placeItems: "center", color: "#D1FAE5", fontSize: "3rem" }}>✦</div>}
              <div style={{ padding: "clamp(1rem,3vw,1.6rem)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", gap: 8 }}>
                <span style={{ color: "#38D6A0", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".1em" }}>{t("ANÚNCIO PRINCIPAL")}</span>
                <span style={{ color: "#93C5FD", fontSize: ".82rem" }}>{mainAd.category}{mainAd.subcategory ? " · " + mainAd.subcategory : ""}</span>
                <h3 style={{ margin: 0, fontSize: "clamp(1.25rem,3vw,1.7rem)" }}>{mainAd.title}</h3>
                <p style={{ color: "#B5C3D8", margin: 0 }}>{mainAd.municipality}{mainAd.island ? ", " + mainAd.island : ""}</p>
                <strong style={{ color: "#5EEAD4", fontSize: "1.1rem" }}>{mainAd.price}</strong>
                <a href={"/anuncio/" + encodeURIComponent(mainAd.id)} style={{ display: "inline-flex", marginTop: 8, background: "#2563EB", color: "white", borderRadius: 9, padding: ".75rem 1rem", textDecoration: "none", fontWeight: 800 }}>{t("Ver anúncio →")}</a>
              </div>
            </article>
            {otherAds.length > 0 && <div style={{ marginTop: 22 }}><h3 style={{ margin: "0 0 12px", fontSize: "1.15rem" }}>{t("Mais anúncios desta empresa")}</h3><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))", gap: 12 }}>{otherAds.map(ad => <article key={ad.id} style={{ ...panelStyle, padding: 0, overflow: "hidden" }}>{ad.image_url && <img src={ad.image_url} alt={ad.title} loading="lazy" style={{ width: "100%", height: 155, objectFit: "cover" }} />}<div style={{ padding: 14 }}><span style={{ color: "#93C5FD", fontSize: ".78rem" }}>{ad.category}{ad.subcategory ? " · " + ad.subcategory : ""}</span><h3 style={{ margin: ".4rem 0" }}>{ad.title}</h3><p style={{ color: "#B5C3D8", fontSize: ".84rem" }}>{ad.municipality}{ad.island ? ", " + ad.island : ""}</p><strong style={{ color: "#5EEAD4" }}>{ad.price}</strong><p style={{ marginBottom: 0 }}><a href={"/anuncio/" + encodeURIComponent(ad.id)} style={{ color: "#93C5FD", fontWeight: 700 }}>{t("Ver anúncio →")}</a></p></div></article>)}</div></div>}
          </>;
        })()}
      </section>
    </main>;
  }

  if (!user) return <section style={{ ...panelStyle, textAlign: "center" }}><h2>{t("Entre na sua conta")}</h2><p style={{ color: "#B5C3D8" }}>{t("Crie uma conta ou entre para construir a sua página profissional.")}</p><button type="button" onClick={onAuthClick} style={{ fontFamily: "inherit", background: "#2563EB", color: "white", border: 0, borderRadius: 9, padding: ".75rem 1rem", fontWeight: 800 }}>{t("Minha Conta")}</button></section>;
  if (loading) return <section style={panelStyle}>{t("A carregar a sua página profissional…")}</section>;

  return <div style={{ display: "grid", gap: "1.2rem", fontFamily: "inherit" }}>
    <section style={panelStyle}>
      <span style={{ color: "#38D6A0", fontSize: ".75rem", fontWeight: 850, letterSpacing: ".13em" }}>{t("PRESENÇA DIGITAL")}</span>
      <h1 style={{ margin: ".35rem 0", fontSize: "clamp(1.5rem,3vw,2rem)" }}>{t("A sua página profissional")}</h1>
      <p style={{ color: "#B5C3D8", lineHeight: 1.6, marginTop: 0 }}>{t("Apresente a sua empresa ou atividade, mostre os seus trabalhos e reúna os seus anúncios num endereço fácil de partilhar.")}</p>
      {ownPage?.status === "suspended" && <div role="alert" style={{ padding: 12, border: "1px solid #F59E0B", borderRadius: 10, color: "#FDE68A" }}>{t("Esta página foi suspensa pela administração. Pode consultar os dados, mas não pode alterá-los enquanto estiver suspensa.")}</div>}
      {message && <p role="status" style={{ color: message.includes("sucesso") || message.includes("guardada") ? "#86EFAC" : "#FDE68A" }}>{message}</p>}
      <form onSubmit={saveProfile} style={{ display: "grid", gap: 12, marginTop: 14 }}>
        <label style={{ display: "grid", gap: 6, color: "#D7E6F4", fontSize: ".86rem", fontWeight: 700 }}>{t(t("Nome da empresa ou profissional"))}<input required maxLength={120} value={businessName} onChange={e => updateBusinessName(e.target.value)} style={fieldStyle} placeholder={t("Ex.: Oficina Santiago Auto")} /></label>
        <label style={{ display: "grid", gap: 6, color: "#D7E6F4", fontSize: ".86rem", fontWeight: 700 }}>{t("Endereço da página")}<input required maxLength={70} value={slug} onChange={e => { setSlugTouched(true); setSlug(makeSlug(e.target.value)); }} style={fieldStyle} placeholder="oficina-santiago-auto" /><small style={{ color: "#94A3B8" }}>www.caboverdeconecta.com/profissional/{makeSlug(slug) || "nome-da-empresa"}</small></label>
        <label style={{ display: "grid", gap: 6, color: "#D7E6F4", fontSize: ".86rem", fontWeight: 700 }}>{t("Apresentação")}<textarea maxLength={1800} rows={5} value={description} onChange={e => setDescription(e.target.value)} style={fieldStyle} placeholder={t("Conte aos visitantes o que faz, a sua experiência e o que distingue o seu trabalho.")} /></label>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 10 }}>
          <label style={{ display: "grid", gap: 6, color: "#D7E6F4", fontSize: ".86rem", fontWeight: 700 }}>{t("Ilha")}<select value={island} onChange={e => { setIsland(e.target.value); setMunicipality(islands[e.target.value]?.[0] || ""); }} style={fieldStyle}>{Object.keys(islands).map(name => <option key={name}>{name}</option>)}</select></label>
          <label style={{ display: "grid", gap: 6, color: "#D7E6F4", fontSize: ".86rem", fontWeight: 700 }}>{t(t("Concelho"))}<select value={municipality} onChange={e => setMunicipality(e.target.value)} style={fieldStyle}>{(islands[island] || []).map(name => <option key={name}>{name}</option>)}</select></label>
        </div>
        <label style={{ display: "grid", gap: 6, color: "#D7E6F4", fontSize: ".86rem", fontWeight: 700 }}>{t("WhatsApp (com indicativo)")}<input value={whatsapp} onChange={e => setWhatsapp(e.target.value)} style={fieldStyle} placeholder="238 991 23 45" inputMode="tel" /></label>
        <label style={{ display: "grid", gap: 6, color: "#D7E6F4", fontSize: ".86rem", fontWeight: 700 }}>{t("Serviços oferecidos (separados por vírgulas)")}<input value={servicesText} onChange={e => setServicesText(e.target.value)} style={fieldStyle} placeholder={t("Eletricidade, manutenção, instalações")} /><small style={{ color: "#94A3B8" }}>{t("Até 15 serviços.")}</small></label>
        <label style={{ display: "grid", gap: 6, color: "#D7E6F4", fontSize: ".86rem", fontWeight: 700 }}>Anúncio principal da página
          <select value={featuredListingId} onChange={e => setFeaturedListingId(e.target.value)} disabled={busy || ownPage?.status === "suspended"} style={fieldStyle}>
            <option value="">{t("Escolher automaticamente o anúncio mais recente")}</option>
            {ownListings.map(ad => <option key={ad.id} value={ad.id}>{ad.title}</option>)}
          </select>
          <small style={{ color: "#94A3B8" }}>{t("Só aparecem anúncios publicados na sua própria conta. Os restantes continuam visíveis na página.")}</small>
        </label>
        <div style={{ display: "grid", gap: 8, border: "1px solid rgba(148,163,184,.22)", borderRadius: 12, padding: 12 }}>
          <strong>{t("Galeria profissional")} · {ownPage?.gallery_urls.length || 0}/12 {t("fotografias")}</strong>
          <p style={{ color: "#94A3B8", fontSize: ".82rem", margin: 0 }}>{t("JPG, PNG, WEBP ou AVIF · até 5 MB por fotografia.")}</p>
          <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple disabled={busy || ownPage?.status === "suspended" || (ownPage?.gallery_urls.length || 0) >= 12} onChange={e => { const chosen = Array.from(e.target.files || []); e.target.value = ""; if (chosen.some(file => !["image/jpeg","image/png","image/webp","image/avif"].includes(file.type) || file.size > 5*1024*1024)) { setMessage(t("Use apenas imagens JPG, PNG, WEBP ou AVIF até 5 MB cada.")); return; } if (chosen.length + (ownPage?.gallery_urls.length || 0) > 12) { setMessage("A galeria permite no máximo 12 {t("fotografias")}."); return; } setFiles(chosen); }} style={{ color: "#D7E6F4" }} />
          {files.length > 0 && <span style={{ color: "#93C5FD", fontSize: ".82rem" }}>{files.length} {t("fotografia(s) selecionada(s), aguardam gravação.")}</span>}
          {(ownPage?.gallery_urls || []).length > 0 && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(115px,1fr))", gap: 8 }}>{ownPage!.gallery_urls.map((url,index) => <div key={url} style={{ position: "relative" }}><img src={url} alt={"Fotografia profissional " + (index+1)} style={{ width: "100%", aspectRatio: "1", objectFit: "cover", borderRadius: 9 }} /><button type="button" disabled={busy || ownPage?.status === "suspended"} onClick={() => void removePhoto(url)} style={{ fontFamily: "inherit", width: "100%", marginTop: 4, background: "#7F1D1D", color: "white", border: 0, borderRadius: 7, padding: ".4rem", cursor: "pointer" }}>{t("Remover")}</button></div>)}</div>}
        </div>
        <button type="submit" disabled={busy || ownPage?.status === "suspended"} style={{ fontFamily: "inherit", background: busy ? "#334155" : "#2563EB", color: "white", border: 0, borderRadius: 10, padding: ".9rem 1rem", fontWeight: 850, cursor: busy ? "wait" : "pointer" }}>{busy ? "A guardar…" : ownPage ? t("Guardar alterações") : t("Criar página profissional")}</button>
      </form>

      <section aria-label={t("Pré-visualização da página profissional")} style={{ marginTop: 22, border: "1px solid rgba(56,214,160,.42)", borderRadius: 16, overflow: "hidden", background: "#0B1424" }}>
        <div style={{ padding: "1rem 1.1rem", borderBottom: "1px solid rgba(148,163,184,.18)", background: "linear-gradient(110deg,rgba(16,185,129,.12),rgba(37,99,235,.10))" }}>
          <span style={{ color: "#5EEAD4", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".12em" }}>{t("VISTA DO VISITANTE")}</span>
          <h2 style={{ margin: ".25rem 0 0", fontSize: "1.2rem" }}>{t("Assim será apresentada a sua empresa")}</h2>
          <p style={{ color: "#B5C3D8", margin: ".35rem 0 0", fontSize: ".86rem" }}>{t("Esta área mostra a apresentação e os serviços que os visitantes verão na sua página pública.")}</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: 0 }}>
          <div style={{ minHeight: 190, background: "#111D31", display: "grid", placeItems: "center", overflow: "hidden" }}>
            {ownPage?.gallery_urls?.[0] ? <img src={ownPage.gallery_urls[0]} alt={t("Fotografia principal da página profissional")} style={{ width: "100%", height: "100%", minHeight: 190, maxHeight: 300, objectFit: "cover" }} /> : <div style={{ padding: 24, textAlign: "center", color: "#94A3B8" }}><div style={{ fontSize: "2.2rem", marginBottom: 8 }}>▧</div><strong style={{ color: "#D7E6F4", display: "block" }}>{t("A sua fotografia principal")}</strong><span style={{ fontSize: ".82rem" }}>Adicione {t("fotografias")} na galeria para valorizar o seu trabalho.</span></div>}
          </div>
          <div style={{ padding: "1.1rem", minWidth: 0 }}>
            <span style={{ color: "#5EEAD4", fontSize: ".7rem", fontWeight: 850, letterSpacing: ".12em" }}>{t("PERFIL PROFISSIONAL")}</span>
            <h3 style={{ margin: ".35rem 0", fontSize: "1.35rem", overflowWrap: "anywhere" }}>{businessName.trim() || t("Nome da empresa ou profissional")}</h3>
            <p style={{ color: "#93C5FD", fontSize: ".82rem", margin: "0 0 .75rem" }}>📍 {municipality || t("Concelho")}{island ? ", " + island : ""}</p>
            <p style={{ color: description.trim() ? "#D7E6F4" : "#94A3B8", lineHeight: 1.65, whiteSpace: "pre-wrap", overflowWrap: "anywhere", margin: 0 }}>{description.trim() || t("A sua apresentação aparecerá aqui. Descreva a sua experiência, os serviços que presta e o que distingue o seu trabalho.")}</p>
            {servicesText.split(",").map(item => item.trim()).filter(Boolean).length > 0 && <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 14 }}>{servicesText.split(",").map(item => item.trim()).filter(Boolean).slice(0,15).map(service => <span key={service} style={{ border: "1px solid rgba(96,165,250,.32)", background: "rgba(37,99,235,.10)", color: "#BFDBFE", padding: ".35rem .6rem", borderRadius: 99, fontSize: ".78rem" }}>{service}</span>)}</div>}
            {whatsapp.trim() && <div style={{ marginTop: 14, color: "#86EFAC", fontSize: ".82rem", fontWeight: 750 }}>{t("WhatsApp de contacto configurado")}</div>}
          </div>
        </div>
        <div style={{ padding: ".75rem 1rem", borderTop: "1px solid rgba(148,163,184,.16)", color: "#94A3B8", fontSize: ".78rem" }}>
          {ownPage ? t("Pré-visualização baseada nos dados atuais e na última galeria guardada. Guarde as alterações para atualizar a página pública.") : t("Pré-visualização em tempo real. A página pública será criada quando selecionar «Criar página profissional».")}
        </div>
      </section>
      {ownPage && ownPage.status === "active" && <a href={pageUrl} target="_blank" rel="noreferrer" style={{ display: "inline-block", marginTop: 14, color: "#93C5FD", fontWeight: 750 }}>{t("Abrir e partilhar a minha página ↗")}</a>}
    </section>

    {isAdmin && <section style={panelStyle}>
      <span style={{ color: "#FDE68A", fontSize: ".74rem", fontWeight: 850, letterSpacing: ".12em" }}>CONTROLO ADMINISTRATIVO</span>
      <h2 style={{ margin: ".3rem 0" }}>Empresas e profissionais ({adminPages.length})</h2>
      <p style={{ color: "#B5C3D8", fontSize: ".86rem" }}>Pode suspender, reativar ou eliminar páginas profissionais. A eliminação remove também as fotografias da galeria, mas preserva os anúncios do utilizador.</p>
      {adminMessage && <p role="status" style={{ color: "#FDE68A" }}>{adminMessage}</p>}
      {adminPages.length === 0 ? <p style={{ color: "#94A3B8" }}>Ainda não existem páginas profissionais registadas.</p> : <div style={{ display: "grid", gap: 10 }}>{adminPages.map(page => <article key={page.id} style={{ border: "1px solid rgba(148,163,184,.24)", borderRadius: 11, padding: 12, display: "grid", gap: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}><strong>{page.business_name}</strong><span style={{ color: page.status === "active" ? "#86EFAC" : "#FDE68A", fontSize: ".82rem", fontWeight: 800 }}>{page.status === "active" ? "Ativa" : "Suspensa"}</span></div>
        <span style={{ color: "#94A3B8", fontSize: ".8rem" }}>/{page.slug} · {page.municipality}, {page.island} · {page.gallery_urls.length}/12 fotografias</span>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <a href={"/profissional/" + page.slug} target="_blank" rel="noreferrer" style={{ color: "#93C5FD", alignSelf: "center", fontSize: ".84rem" }}>Ver página ↗</a>
          <button type="button" disabled={busy} onClick={() => void adminSetStatus(page, page.status === "active" ? "suspended" : "active")} style={{ fontFamily: "inherit", background: "#92400E", color: "white", border: 0, borderRadius: 8, padding: ".55rem .75rem" }}>{page.status === "active" ? "Suspender" : "Reativar"}</button>
          <button type="button" disabled={busy} onClick={() => void adminDeletePage(page)} style={{ fontFamily: "inherit", background: "#991B1B", color: "white", border: 0, borderRadius: 8, padding: ".55rem .75rem" }}>Eliminar página e fotos</button>
        </div>
      </article>)}</div>}
    </section>}
  </div>;
}
