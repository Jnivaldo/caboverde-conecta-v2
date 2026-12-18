import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type PublicPage = {
  id: string;
  business_name: string;
  slug: string;
  tagline: string;
  sector: string;
  description: string;
  island: string;
  municipality: string;
  whatsapp: string;
  phone: string;
  business_email: string;
  website_url: string;
  logo_url: string;
  social_links: Record<string, unknown>;
  gallery_urls: string[];
};

type PublicService = {
  id: string;
  title: string;
  summary: string;
  description: string;
  media_url: string;
  media_type: "image" | "video";
};

type PublicListing = {
  id: string;
  title: string;
  category: string;
  subcategory: string;
  island: string;
  municipality: string;
  price: string;
  description: string;
  whatsapp: string;
  phone: string;
  image_url: string;
  created_at: string;
  is_featured: boolean;
  featured_until: string | null;
  is_verified: boolean;
};

const panelStyle: React.CSSProperties = {
  width: "min(1120px, calc(100% - 2rem))",
  margin: "0 auto",
  padding: "clamp(1rem,3vw,2rem) 0 3rem",
  color: "#F8FAFC",
};
const cardStyle: React.CSSProperties = {
  border: "1px solid rgba(148,163,184,.22)",
  borderRadius: 16,
  background: "linear-gradient(145deg,#111D31,#0B1220)",
  padding: "1rem",
  display: "grid",
  gap: ".65rem",
};
const buttonStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: ".45rem",
  border: "1px solid rgba(148,163,184,.38)",
  borderRadius: 10,
  padding: ".7rem .9rem",
  color: "#F8FAFC",
  background: "#17243A",
  textDecoration: "none",
  fontWeight: 750,
  fontSize: ".88rem",
};

function safeUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : "";
  } catch { return ""; }
}

function whatsappUrl(value: string, businessName: string) {
  const phone = value.replace(/\D/g, "");
  if (!phone) return "";
  return `https://wa.me/${phone}?text=${encodeURIComponent("Olá! Tenho interesse em conhecer os serviços de " + businessName + ".")}`;
}

export default function PublicProfessionalPage({ slug }: { slug: string }) {
  const [page, setPage] = useState<PublicPage | null>(null);
  const [services, setServices] = useState<PublicService[]>([]);
  const [listings, setListings] = useState<PublicListing[]>([]);
  const [premium, setPremium] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setNotFound(false);
      const { data, error } = await supabase.from("professional_pages")
        .select("id,business_name,slug,tagline,sector,description,island,municipality,whatsapp,phone,business_email,website_url,logo_url,social_links,gallery_urls")
        .eq("slug", slug)
        .eq("status", "active")
        .maybeSingle();
      if (!active) return;
      if (error || !data) {
        setPage(null);
        setServices([]);
        setListings([]);
        setPremium(false);
        setNotFound(true);
        setLoading(false);
        return;
      }
      const pageData = data as PublicPage;
      setPage(pageData);
      const [serviceResult, linkResult, premiumResult] = await Promise.all([
        supabase.from("professional_services")
          .select("id,title,summary,description,media_url,media_type")
          .eq("page_id", pageData.id)
          .eq("is_active", true)
          .order("sort_order", { ascending: true }),
        supabase.from("professional_page_listings")
          .select("listing_id")
          .eq("page_id", pageData.id),
        supabase.rpc("professional_page_has_active_premium", { p_page_id: pageData.id }),
      ]);
      if (!active) return;
      setServices((serviceResult.data ?? []) as PublicService[]);
      setPremium(!premiumResult.error && premiumResult.data === true);
      const listingIds = (linkResult.data ?? []).map((entry) => String(entry.listing_id));
      if (listingIds.length) {
        const { data: listingData } = await supabase.from("public_listings")
          .select("id,title,category,subcategory,island,municipality,price,description,whatsapp,phone,image_url,created_at,is_featured,featured_until,is_verified")
          .in("id", listingIds);
        if (active) setListings((listingData ?? []) as PublicListing[]);
      } else {
        setListings([]);
      }
      if (active) setLoading(false);
    }
    void load();
    return () => { active = false; };
  }, [slug]);

  if (loading) return <main style={panelStyle}><div style={cardStyle}>A carregar a página da empresa…</div></main>;
  if (notFound || !page) return <main style={panelStyle}><div style={cardStyle}><h1 style={{ margin: 0 }}>Página não encontrada</h1><p style={{ color: "#B5C3D8", margin: 0 }}>Esta página não existe ou não está disponível publicamente.</p><a href="/" style={buttonStyle}>Voltar ao CaboVerde Conecta</a></div></main>;

  const whatsapp = whatsappUrl(page.whatsapp, page.business_name);
  const phone = page.phone.replace(/\D/g, "");
  const website = safeUrl(page.website_url);
  const socialLinks = Object.entries(page.social_links ?? {}).filter(([, value]) => typeof value === "string" && safeUrl(value));
  const gallery = (page.gallery_urls ?? []).map(safeUrl).filter(Boolean);

  return (
    <main style={panelStyle}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".8rem", flexWrap: "wrap", marginBottom: "1rem" }}>
        <a href="/" style={{ color: "#93C5FD", textDecoration: "none", fontWeight: 750, fontSize: ".88rem" }}>← CaboVerde Conecta</a>
        <span style={{ color: "#94A3B8", fontSize: ".78rem" }}>Página pública da empresa</span>
      </div>

      <section style={{
        border: premium ? "1px solid rgba(212,175,55,.72)" : "1px solid rgba(148,163,184,.25)",
        borderRadius: 22,
        padding: "clamp(1.1rem,3vw,2rem)",
        background: premium
          ? "radial-gradient(circle at 90% 0%,rgba(212,175,55,.2),transparent 35%),linear-gradient(125deg,#18243A 0%,#101B2F 58%,#18302F 100%)"
          : "linear-gradient(125deg,#111D31 0%,#0B1220 100%)",
        boxShadow: premium ? "0 20px 50px rgba(0,0,0,.32),0 0 0 1px rgba(212,175,55,.08)" : "0 16px 36px rgba(0,0,0,.18)",
        display: "grid",
        gap: "1rem",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          {page.logo_url && safeUrl(page.logo_url) && <img src={safeUrl(page.logo_url)} alt={"Logótipo " + page.business_name} style={{ width: 86, height: 86, objectFit: "contain", borderRadius: 16, background: "rgba(255,255,255,.96)", padding: 8 }} />}
          <div style={{ flex: 1, minWidth: 220, display: "grid", gap: ".3rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: ".5rem", flexWrap: "wrap" }}>
              <span style={{ color: premium ? "#FDE68A" : "#6EE7B7", fontSize: ".7rem", fontWeight: 900, letterSpacing: ".14em" }}>{premium ? "PÁGINA PREMIUM" : "EMPRESA / PROFISSIONAL"}</span>
              {premium && <span style={{ border: "1px solid rgba(253,230,138,.65)", borderRadius: 99, padding: ".2rem .5rem", color: "#FDE68A", fontSize: ".68rem", fontWeight: 850 }}>DESTAQUE PREMIUM</span>}
            </div>
            <h1 style={{ margin: 0, fontSize: "clamp(1.7rem,4vw,2.6rem)", lineHeight: 1.08, letterSpacing: "-.04em" }}>{page.business_name}</h1>
            <div style={{ color: "#B5C3D8", fontSize: ".9rem" }}>{page.sector} · {page.municipality}, {page.island}</div>
            {page.tagline && <p style={{ margin: 0, color: "#E2E8F0", fontSize: "1rem", lineHeight: 1.45 }}>{page.tagline}</p>}
          </div>
        </div>
        {page.description && <p style={{ margin: 0, color: "#D5DFEA", lineHeight: 1.7, whiteSpace: "pre-wrap" }}>{page.description}</p>}
        <div style={{ display: "flex", gap: ".6rem", flexWrap: "wrap" }}>
          {whatsapp && <a href={whatsapp} target="_blank" rel="noopener noreferrer" style={{ ...buttonStyle, background: "#138A58", borderColor: "#38D6A0" }}>Contactar via WhatsApp</a>}
          {phone && <a href={"tel:+" + phone} style={buttonStyle}>Ligar</a>}
          {page.business_email && <a href={"mailto:" + page.business_email} style={buttonStyle}>Enviar email</a>}
          {website && <a href={website} target="_blank" rel="noopener noreferrer" style={buttonStyle}>Website ↗</a>}
        </div>
        {socialLinks.length > 0 && <div style={{ display: "flex", gap: ".55rem", flexWrap: "wrap" }}>{socialLinks.map(([name, value]) => <a key={name} href={String(value)} target="_blank" rel="noopener noreferrer" style={{ color: "#93C5FD", fontSize: ".82rem", fontWeight: 700 }}>{name} ↗</a>)}</div>}
      </section>

      {gallery.length > 0 && <section style={{ marginTop: "1.2rem", display: "grid", gap: ".6rem" }}>
        <h2 style={{ margin: 0, fontSize: "1.1rem" }}>Galeria</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: ".6rem" }}>
          {gallery.map((url, index) => <img key={url + index} src={url} alt={page.business_name + " — fotografia " + (index + 1)} loading="lazy" style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", borderRadius: 12, border: "1px solid rgba(148,163,184,.2)" }} />)}
        </div>
      </section>}

      <section style={{ marginTop: "1.4rem", display: "grid", gap: ".7rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".7rem", flexWrap: "wrap" }}>
          <h2 style={{ margin: 0, fontSize: "1.2rem" }}>Serviços</h2>
          <span style={{ color: "#94A3B8", fontSize: ".8rem" }}>{services.length} serviço(s)</span>
        </div>
        {services.length ? <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: ".75rem" }}>
          {services.map((service) => <article key={service.id} style={cardStyle}>
            {service.media_url && safeUrl(service.media_url) && service.media_type === "image" && <img src={safeUrl(service.media_url)} alt={service.title} loading="lazy" style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", borderRadius: 10 }} />}
            <strong style={{ fontSize: "1rem" }}>{service.title}</strong>
            {service.summary && <span style={{ color: "#93C5FD", fontSize: ".84rem" }}>{service.summary}</span>}
            {service.description && <p style={{ margin: 0, color: "#B5C3D8", fontSize: ".86rem", lineHeight: 1.55, whiteSpace: "pre-wrap" }}>{service.description}</p>}
            {whatsapp && <a href={whatsapp} target="_blank" rel="noopener noreferrer" style={{ ...buttonStyle, justifySelf: "start" }}>Pedir informações</a>}
          </article>)}
        </div> : <div style={cardStyle}><span style={{ color: "#94A3B8", fontSize: ".86rem" }}>Ainda não foram adicionados serviços a esta página.</span></div>}
      </section>

      <section style={{ marginTop: "1.4rem", display: "grid", gap: ".7rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".7rem", flexWrap: "wrap" }}>
          <h2 style={{ margin: 0, fontSize: "1.2rem" }}>Anúncios desta empresa</h2>
          <span style={{ color: "#94A3B8", fontSize: ".8rem" }}>{listings.length} anúncio(s)</span>
        </div>
        {listings.length ? <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: ".75rem" }}>
          {listings.map((listing) => <a key={listing.id} href={"/anuncio/" + encodeURIComponent(listing.id)} style={{ ...cardStyle, textDecoration: "none", color: "inherit", padding: 0, overflow: "hidden" }}>
            {listing.image_url && safeUrl(listing.image_url) && <img src={safeUrl(listing.image_url)} alt={listing.title} loading="lazy" style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover" }} />}
            <div style={{ padding: ".9rem", display: "grid", gap: ".35rem" }}>
              <span style={{ color: "#93C5FD", fontSize: ".72rem", fontWeight: 800 }}>{listing.category} · {listing.subcategory}</span>
              <strong>{listing.title}</strong>
              <span style={{ color: "#6EE7B7", fontWeight: 800 }}>{listing.price || "Preço sob consulta"}</span>
              <span style={{ color: "#94A3B8", fontSize: ".78rem" }}>{listing.municipality}, {listing.island}</span>
            </div>
          </a>)}
        </div> : <div style={cardStyle}><span style={{ color: "#94A3B8", fontSize: ".86rem" }}>Ainda não existem anúncios associados a esta empresa.</span></div>}
      </section>

      <footer style={{ marginTop: "1.6rem", borderTop: "1px solid rgba(148,163,184,.18)", paddingTop: ".9rem", color: "#8192AA", fontSize: ".76rem" }}>
        As informações são apresentadas pela própria empresa. Contacte diretamente o anunciante para confirmar disponibilidade e condições.
      </footer>
    </main>
  );
}
