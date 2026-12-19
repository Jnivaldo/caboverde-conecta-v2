import React, { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";

type ProfessionalPage = {
  id: string;
  owner_id: string;
  business_name: string;
  slug: string;
  status: string;
  sector: string;
  island: string;
  municipality: string;
};

type PageSubscription = {
  id: string;
  page_id: string;
  amount_cve: number;
  bank: string;
  payment_code: string;
  payment_reference: string | null;
  status: string;
  starts_at: string | null;
  ends_at: string | null;
  created_at: string;
  admin_note: string | null;
};

type PageService = {
  id: string;
  page_id: string;
  title: string;
  summary: string;
  description: string;
  slug: string;
  media_url: string;
  media_type: "image" | "video";
  is_active: boolean;
};

type ListingOption = { id: string; title: string; category: string; listing_status: string };
type PageListingLink = { page_id: string; listing_id: string };

const cardStyle: React.CSSProperties = {
  border: "1px solid rgba(148,163,184,.25)",
  borderRadius: 14,
  background: "linear-gradient(145deg,rgba(17,29,49,.96),rgba(10,17,31,.96))",
  padding: "1rem",
  display: "grid",
  gap: ".75rem",
};
const inputStyle: React.CSSProperties = {
  width: "100%",
  minWidth: 0,
  boxSizing: "border-box",
  border: "1px solid rgba(148,163,184,.35)",
  borderRadius: 9,
  padding: ".65rem .75rem",
  color: "#F8FAFC",
  background: "#0B1220",
  font: "inherit",
};
const primaryStyle: React.CSSProperties = {
  border: "1px solid #38D6A0",
  borderRadius: 9,
  padding: ".65rem .9rem",
  background: "#38D6A0",
  color: "#08251D",
  fontWeight: 800,
  cursor: "pointer",
};
const secondaryStyle: React.CSSProperties = {
  border: "1px solid rgba(148,163,184,.4)",
  borderRadius: 9,
  padding: ".6rem .8rem",
  background: "rgba(30,41,59,.72)",
  color: "#E2E8F0",
  fontWeight: 700,
  cursor: "pointer",
};
const labelStyle: React.CSSProperties = { display: "grid", gap: ".3rem", color: "#CBD5E1", fontSize: ".8rem", fontWeight: 650 };

function slugify(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70);
}

function formatDate(value: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("pt-PT");
}

export default function ProfessionalPagePremiumPanel({
  userId,
  canAdmin = false,
}: {
  userId: string | null;
  canAdmin?: boolean;
}) {
  const [pages, setPages] = useState<ProfessionalPage[]>([]);
  const [subscriptions, setSubscriptions] = useState<PageSubscription[]>([]);
  const [services, setServices] = useState<PageService[]>([]);
  const [listings, setListings] = useState<ListingOption[]>([]);
  const [links, setLinks] = useState<PageListingLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [subscriptionSchemaReady, setSubscriptionSchemaReady] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [bankByPage, setBankByPage] = useState<Record<string, "BCA" | "BCN">>({});
  const [newServicePage, setNewServicePage] = useState<string | null>(null);
  const [serviceTitle, setServiceTitle] = useState("");
  const [serviceSummary, setServiceSummary] = useState("");
  const [serviceDescription, setServiceDescription] = useState("");
  const [form, setForm] = useState({
    business_name: "",
    slug: "",
    tagline: "",
    sector: "",
    description: "",
    island: "Santiago",
    municipality: "Tarrafal",
    whatsapp: "",
    phone: "",
    business_email: "",
    website_url: "",
    logo_url: "",
  });
  const [slugEdited, setSlugEdited] = useState(false);

  const load = useCallback(async () => {
    if (!userId) {
      setPages([]);
      setSubscriptions([]);
      setServices([]);
      setListings([]);
      setLinks([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");
    const pageQuery = supabase.from("professional_pages")
      .select("id,owner_id,business_name,slug,status,sector,island,municipality")
      .order("created_at", { ascending: false });
    const { data: pageData, error: pageError } = canAdmin
      ? await pageQuery
      : await pageQuery.eq("owner_id", userId);
    if (pageError) {
      setError("Não foi possível carregar as páginas das empresas: " + pageError.message);
      setLoading(false);
      return;
    }
    const pageRows = (pageData ?? []) as ProfessionalPage[];
    setPages(pageRows);
    const pageIds = pageRows.map((page) => page.id);

    const subscriptionResult = await supabase.from("professional_page_subscriptions")
      .select("id,page_id,amount_cve,bank,payment_code,payment_reference,status,starts_at,ends_at,created_at,admin_note")
      .order("created_at", { ascending: false });
    if (subscriptionResult.error) {
      setSubscriptionSchemaReady(false);
      setSubscriptions([]);
    } else {
      setSubscriptionSchemaReady(true);
      setSubscriptions((subscriptionResult.data ?? []) as PageSubscription[]);
    }

    if (pageIds.length) {
      const serviceResult = await supabase.from("professional_services")
        .select("id,page_id,title,summary,description,slug,media_url,media_type,is_active")
        .in("page_id", pageIds)
        .order("created_at", { ascending: false });
      setServices((serviceResult.data ?? []) as PageService[]);
    } else {
      setServices([]);
    }

    const ownPageIds = pageRows.filter((page) => page.owner_id === userId).map((page) => page.id);
    if (ownPageIds.length) {
      const [listingResult, linkResult] = await Promise.all([
        supabase.from("listings").select("id,title,category,listing_status")
          .eq("owner_id", userId).eq("listing_status", "published").order("created_at", { ascending: false }),
        supabase.from("professional_page_listings").select("page_id,listing_id")
          .in("page_id", ownPageIds),
      ]);
      setListings((listingResult.data ?? []) as ListingOption[]);
      setLinks((linkResult.data ?? []) as PageListingLink[]);
    } else {
      setListings([]);
      setLinks([]);
    }
    setLoading(false);
  }, [userId, canAdmin]);

  useEffect(() => { void load(); }, [load]);

  const pendingSubscriptions = useMemo(
    () => subscriptions.filter((subscription) => subscription.status === "pending_payment"),
    [subscriptions],
  );

  function updateForm<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    if (key === "business_name" && !slugEdited) {
      setForm((current) => ({ ...current, business_name: value as string, slug: slugify(value as string) }));
    }
  }

  async function createPage(event: React.FormEvent) {
    event.preventDefault();
    if (!userId || busy) return;
    const name = form.business_name.trim();
    const slug = slugify(form.slug);
    if (name.length < 2 || name.length > 120 || slug.length < 3) {
      setError("Indique o nome da empresa e um endereço curto válido para a página.");
      return;
    }
    if (!form.sector.trim() || !form.whatsapp.trim() || !form.island || !form.municipality) {
      setError("Preencha o setor, WhatsApp, ilha e concelho.");
      return;
    }
    setBusy("create-page");
    setError("");
    setNotice("");
    const { error: insertError } = await supabase.from("professional_pages").insert({
      owner_id: userId,
      business_name: name,
      slug,
      tagline: form.tagline.trim(),
      sector: form.sector.trim(),
      description: form.description.trim(),
      island: form.island,
      municipality: form.municipality,
      whatsapp: form.whatsapp.trim(),
      phone: form.phone.trim(),
      business_email: form.business_email.trim(),
      website_url: form.website_url.trim(),
      logo_url: form.logo_url.trim(),
      social_links: {},
      services: [],
      gallery_urls: [],
      status: "active",
    });
    setBusy(null);
    if (insertError) {
      setError(insertError.message.includes("professional_pages_one_per_owner")
        ? "A base de dados ainda não recebeu a atualização que permite várias páginas por proprietário. A migração está preparada, mas ainda não foi aplicada."
        : "Não foi possível criar a página: " + insertError.message);
      return;
    }
    setForm({ business_name: "", slug: "", tagline: "", sector: "", description: "", island: "Santiago", municipality: "Tarrafal", whatsapp: "", phone: "", business_email: "", website_url: "", logo_url: "" });
    setSlugEdited(false);
    setNotice("Página da empresa criada. Já pode associar anúncios e serviços e solicitar o Premium.");
    await load();
  }

  async function requestPremium(page: ProfessionalPage) {
    if (!userId || busy) return;
    setBusy(page.id);
    setError("");
    setNotice("");
    const { error: requestError } = await supabase.rpc("request_professional_page_premium", {
      p_page_id: page.id,
      p_bank: bankByPage[page.id] ?? "BCA",
    });
    setBusy(null);
    if (requestError) {
      setError(requestError.message.includes("PREMIUM_PAYMENT_ALREADY_PENDING")
        ? "Esta página já tem um pedido Premium pendente."
        : "Não foi possível registar o pedido Premium: " + requestError.message);
      return;
    }
    setNotice("Pedido Premium registado. Use o código CVC apresentado nesta página como referência e aguarde a confirmação da equipa.");
    await load();
  }

  async function reviewPremium(subscription: PageSubscription, decision: "confirm" | "reject") {
    if (!canAdmin || busy) return;
    const prompt = decision === "confirm"
      ? "Confirma que recebeu e verificou os 2.000 CVE deste pedido Premium?"
      : "Confirma a rejeição deste pedido Premium?";
    if (!window.confirm(prompt)) return;
    setBusy(subscription.id);
    setError("");
    setNotice("");
    const { error: reviewError } = await supabase.rpc("review_professional_page_premium", {
      p_subscription_id: subscription.id,
      p_decision: decision,
      p_payment_reference: null,
      p_admin_note: null,
      p_bank: subscription.bank,
    });
    setBusy(null);
    if (reviewError) {
      setError("Não foi possível rever o pagamento: " + reviewError.message);
      return;
    }
    setNotice(decision === "confirm" ? "Pagamento confirmado e período Premium ativado/agendado." : "Pedido Premium rejeitado.");
    await load();
  }

  async function toggleListingLink(page: ProfessionalPage, listing: ListingOption, checked: boolean) {
    if (!userId || page.owner_id !== userId || busy) return;
    setBusy(page.id + ":" + listing.id);
    setError("");
    if (checked) {
      const { error: linkError } = await supabase.from("professional_page_listings").insert({
        page_id: page.id,
        listing_id: listing.id,
        owner_id: userId,
        sort_order: 0,
      });
      if (linkError) setError("Não foi possível associar o anúncio: " + linkError.message);
    } else {
      const { error: unlinkError } = await supabase.from("professional_page_listings")
        .delete().eq("page_id", page.id).eq("listing_id", listing.id).eq("owner_id", userId);
      if (unlinkError) setError("Não foi possível retirar a associação: " + unlinkError.message);
    }
    setBusy(null);
    await load();
  }

  async function addService(page: ProfessionalPage, event: React.FormEvent) {
    event.preventDefault();
    if (!userId || page.owner_id !== userId || busy) return;
    const title = serviceTitle.trim();
    const slug = slugify(title);
    if (title.length < 2 || title.length > 100 || serviceSummary.length > 220 || serviceDescription.length > 3000 || slug.length < 1) {
      setError("Verifique o título, resumo e descrição do serviço.");
      return;
    }
    setBusy("service:" + page.id);
    setError("");
    const { error: serviceError } = await supabase.from("professional_services").insert({
      page_id: page.id,
      owner_id: userId,
      title,
      slug,
      summary: serviceSummary.trim(),
      description: serviceDescription.trim(),
      media_url: "",
      media_type: "image",
      sort_order: services.filter((service) => service.page_id === page.id).length,
      is_active: true,
    });
    setBusy(null);
    if (serviceError) {
      setError("Não foi possível adicionar o serviço: " + serviceError.message);
      return;
    }
    setServiceTitle("");
    setServiceSummary("");
    setServiceDescription("");
    setNewServicePage(null);
    setNotice("Serviço associado à página da empresa.");
    await load();
  }

  if (!userId && !canAdmin) {
    return <section style={cardStyle}><strong style={{ color: "#F8FAFC" }}>Páginas das empresas</strong><span style={{ color: "#B5C3D8", fontSize: ".88rem" }}>Entre na sua conta para criar e gerir as páginas das suas empresas.</span></section>;
  }

  return (
    <section style={{ display: "grid", gap: "1rem", marginBottom: "1.2rem" }}>
      <header style={{ display: "grid", gap: ".25rem" }}>
        <span style={{ color: "#38D6A0", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".13em" }}>PRESENÇA EMPRESARIAL</span>
        <h2 style={{ margin: 0, color: "#F8FAFC", fontSize: "1.3rem" }}>{canAdmin ? "Gestão das Páginas Premium" : "As páginas das minhas empresas"}</h2>
        <p style={{ margin: 0, color: "#B5C3D8", fontSize: ".88rem", lineHeight: 1.5 }}>
          Cada empresa tem a sua própria página e subscrição. Uma subscrição de 2.000 CVE/mês cobre os anúncios e serviços associados àquela página.
        </p>
      </header>

      {error && <div role="alert" style={{ border: "1px solid rgba(248,113,113,.45)", borderRadius: 10, padding: ".75rem", color: "#FECACA", background: "rgba(127,29,29,.16)", fontSize: ".85rem" }}>{error}</div>}
      {notice && <div role="status" style={{ border: "1px solid rgba(56,214,160,.4)", borderRadius: 10, padding: ".75rem", color: "#A7F3D0", background: "rgba(6,78,59,.18)", fontSize: ".85rem" }}>{notice}</div>}

      {canAdmin && (
        <div style={cardStyle}>
          <strong style={{ color: "#F8FAFC" }}>Pedidos Premium pendentes</strong>
          {!subscriptionSchemaReady ? <span style={{ color: "#FCD34D", fontSize: ".85rem" }}>A estrutura de subscrições ainda não está instalada nesta base de dados.</span>
            : pendingSubscriptions.length === 0 ? <span style={{ color: "#94A3B8", fontSize: ".85rem" }}>Não existem pedidos Premium pendentes.</span>
            : pendingSubscriptions.map((subscription) => {
              const page = pages.find((item) => item.id === subscription.page_id);
              return <div key={subscription.id} style={{ border: "1px solid rgba(212,175,55,.35)", borderRadius: 10, padding: ".8rem", display: "grid", gap: ".45rem" }}>
                <strong style={{ color: "#FDE68A" }}>{page?.business_name ?? "Página " + subscription.page_id}</strong>
                <span style={{ color: "#CBD5E1", fontSize: ".82rem" }}>{subscription.amount_cve.toLocaleString("pt-PT")} CVE/mês · {subscription.bank} · {new Date(subscription.created_at).toLocaleString("pt-PT")}</span>
                <strong style={{ color: "#F8FAFC", letterSpacing: ".08em" }}>Código: {subscription.payment_code}</strong>
                <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
                  <button type="button" disabled={busy === subscription.id} onClick={() => void reviewPremium(subscription, "confirm")} style={primaryStyle}>{busy === subscription.id ? "A processar…" : "Confirmar pagamento"}</button>
                  <button type="button" disabled={busy === subscription.id} onClick={() => void reviewPremium(subscription, "reject")} style={secondaryStyle}>Rejeitar</button>
                </div>
              </div>;
            })}
        </div>
      )}

      {!canAdmin && (
        <form onSubmit={createPage} style={cardStyle}>
          <strong style={{ color: "#F8FAFC" }}>Criar página de empresa ou profissional</strong>
          <p style={{ margin: 0, color: "#94A3B8", fontSize: ".82rem" }}>Se gere várias empresas independentes, crie uma página para cada uma. Cada página terá a sua própria subscrição Premium.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: ".65rem" }}>
            <label style={labelStyle}>Nome da empresa<input required maxLength={120} value={form.business_name} onChange={(event) => updateForm("business_name", event.target.value)} style={inputStyle} /></label>
            <label style={labelStyle}>Endereço da página (slug)<input required minLength={3} maxLength={70} value={form.slug} onChange={(event) => { setSlugEdited(true); updateForm("slug", event.target.value); }} style={inputStyle} placeholder="nome-da-empresa" /></label>
            <label style={labelStyle}>Setor de atividade<input required maxLength={100} value={form.sector} onChange={(event) => updateForm("sector", event.target.value)} style={inputStyle} placeholder="Ex.: Construção" /></label>
            <label style={labelStyle}>Frase de apresentação<input maxLength={160} value={form.tagline} onChange={(event) => updateForm("tagline", event.target.value)} style={inputStyle} /></label>
            <label style={labelStyle}>Ilha<input required value={form.island} onChange={(event) => updateForm("island", event.target.value)} style={inputStyle} /></label>
            <label style={labelStyle}>Concelho<input required value={form.municipality} onChange={(event) => updateForm("municipality", event.target.value)} style={inputStyle} /></label>
            <label style={labelStyle}>WhatsApp<input required value={form.whatsapp} onChange={(event) => updateForm("whatsapp", event.target.value)} style={inputStyle} /></label>
            <label style={labelStyle}>Telefone<input value={form.phone} onChange={(event) => updateForm("phone", event.target.value)} style={inputStyle} /></label>
            <label style={labelStyle}>Email da empresa<input type="email" value={form.business_email} onChange={(event) => updateForm("business_email", event.target.value)} style={inputStyle} /></label>
            <label style={labelStyle}>Website<input type="url" value={form.website_url} onChange={(event) => updateForm("website_url", event.target.value)} style={inputStyle} /></label>
            <label style={labelStyle}>URL do logótipo<input type="url" value={form.logo_url} onChange={(event) => updateForm("logo_url", event.target.value)} style={inputStyle} /></label>
          </div>
          <label style={labelStyle}>Descrição da empresa<textarea required maxLength={1800} rows={4} value={form.description} onChange={(event) => updateForm("description", event.target.value)} style={{ ...inputStyle, resize: "vertical" }} /></label>
          <button type="submit" disabled={busy === "create-page"} style={{ ...primaryStyle, opacity: busy === "create-page" ? .65 : 1 }}>{busy === "create-page" ? "A criar página…" : "Criar página da empresa"}</button>
        </form>
      )}

      {loading ? <div style={{ color: "#B5C3D8", fontSize: ".86rem" }}>A carregar páginas e subscrições…</div>
        : pages.length === 0 ? <div style={cardStyle}><strong style={{ color: "#F8FAFC" }}>Ainda não existem páginas de empresas</strong><span style={{ color: "#B5C3D8", fontSize: ".85rem" }}>Crie uma página para reunir os contactos, serviços e anúncios da empresa num só lugar.</span></div>
        : pages.map((page) => {
          const pageSubscriptions = subscriptions.filter((subscription) => subscription.page_id === page.id);
          const activeSubscription = pageSubscriptions.find((subscription) => subscription.status === "active" && subscription.starts_at && subscription.ends_at && new Date(subscription.starts_at).getTime() <= Date.now() && new Date(subscription.ends_at).getTime() > Date.now());
          const pending = pageSubscriptions.find((subscription) => subscription.status === "pending_payment");
          const linkedServices = services.filter((service) => service.page_id === page.id);
          const linkedListings = links.filter((link) => link.page_id === page.id);
          const isOwner = page.owner_id === userId;
          return <article key={page.id} style={{ ...cardStyle, border: activeSubscription ? "1px solid rgba(56,214,160,.58)" : "1px solid rgba(148,163,184,.25)", background: activeSubscription ? "linear-gradient(145deg,rgba(8,54,48,.92),rgba(10,17,31,.98))" : cardStyle.background }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: ".7rem", flexWrap: "wrap" }}>
              <div style={{ display: "grid", gap: ".2rem" }}>
                <strong style={{ color: "#F8FAFC", fontSize: "1.08rem" }}>{page.business_name}</strong>
                <span style={{ color: "#94A3B8", fontSize: ".8rem" }}>{page.sector} · {page.municipality}, {page.island} · /{page.slug}</span>
                <a href={"/empresa/" + encodeURIComponent(page.slug)} style={{ color: "#93C5FD", fontSize: ".8rem", fontWeight: 750, textDecoration: "none" }}>Ver página pública ↗</a>
              </div>
              <span style={{ border: "1px solid rgba(56,214,160,.4)", borderRadius: 999, padding: ".3rem .6rem", color: activeSubscription ? "#A7F3D0" : "#CBD5E1", fontSize: ".74rem", fontWeight: 800 }}>
                {activeSubscription ? "PREMIUM ATIVO" : pending ? "PAGAMENTO PENDENTE" : page.status === "active" ? "PÁGINA NORMAL" : "SUSPENSA"}
              </span>
            </div>

            {!canAdmin && isOwner && (
              <div style={{ border: "1px solid rgba(212,175,55,.32)", borderRadius: 11, padding: ".85rem", display: "grid", gap: ".5rem", background: "rgba(120,85,20,.08)" }}>
                <strong style={{ color: "#FDE68A" }}>Página Premium · 2.000 CVE/mês</strong>
                <span style={{ color: "#CBD5E1", fontSize: ".82rem", lineHeight: 1.45 }}>A apresentação Premium dá destaque à página da empresa e abrange os anúncios e serviços associados. Não há cobrança individual por anúncio.</span>
                {activeSubscription && <span style={{ color: "#A7F3D0", fontSize: ".83rem", fontWeight: 750 }}>Ativa até {formatDate(activeSubscription.ends_at)}.</span>}
                {pending && <div style={{ display: "grid", gap: ".25rem" }}>
                  <span style={{ color: "#FCD34D", fontSize: ".82rem" }}>Pedido enviado · {pending.amount_cve.toLocaleString("pt-PT")} CVE · {pending.bank}</span>
                  <strong style={{ color: "#F8FAFC", letterSpacing: ".1em", fontSize: "1.1rem" }}>{pending.payment_code}</strong>
                  <button type="button" onClick={() => void navigator.clipboard?.writeText(pending.payment_code)} style={{ ...secondaryStyle, justifySelf: "start" }}>Copiar código CVC</button>
                  {pending.payment_reference && <span style={{ color: "#94A3B8", fontSize: ".76rem" }}>Referência: {pending.payment_reference}</span>}
                </div>}
                {!pending && subscriptionSchemaReady && page.status === "active" && <div style={{ display: "flex", gap: ".55rem", alignItems: "center", flexWrap: "wrap" }}>
                  <select aria-label="Banco para transferência" value={bankByPage[page.id] ?? "BCA"} onChange={(event) => setBankByPage((current) => ({ ...current, [page.id]: event.target.value as "BCA" | "BCN" }))} style={{ ...inputStyle, width: "auto" }}>
                    <option value="BCA">BCA</option><option value="BCN">BCN</option>
                  </select>
                  <button type="button" disabled={busy === page.id} onClick={() => void requestPremium(page)} style={{ ...primaryStyle, opacity: busy === page.id ? .65 : 1 }}>{busy === page.id ? "A registar…" : activeSubscription ? "Solicitar renovação Premium" : "Ativar Página Premium"}</button>
                </div>}
                {!subscriptionSchemaReady && <span style={{ color: "#FCD34D", fontSize: ".8rem" }}>A migração da subscrição ainda não foi aplicada nesta base de dados. Os pedidos Premium ficarão disponíveis após a instalação e validação.</span>}
                {pageSubscriptions.filter((subscription) => subscription.status !== "pending_payment").map((subscription) => <span key={subscription.id} style={{ color: "#94A3B8", fontSize: ".76rem" }}>Histórico: {subscription.status} · {formatDate(subscription.starts_at)} – {formatDate(subscription.ends_at)}</span>)}
              </div>
            )}

            <div style={{ display: "grid", gap: ".45rem" }}>
              <strong style={{ color: "#E2E8F0", fontSize: ".86rem" }}>Serviços associados ({linkedServices.length})</strong>
              {linkedServices.map((service) => <div key={service.id} style={{ borderTop: "1px solid rgba(148,163,184,.14)", paddingTop: ".4rem" }}>
                <strong style={{ color: "#F8FAFC", fontSize: ".84rem" }}>{service.title}</strong>
                {service.summary && <p style={{ margin: ".15rem 0 0", color: "#94A3B8", fontSize: ".78rem" }}>{service.summary}</p>}
              </div>)}
              {!linkedServices.length && <span style={{ color: "#94A3B8", fontSize: ".8rem" }}>Ainda não foram adicionados serviços.</span>}
              {isOwner && <button type="button" onClick={() => setNewServicePage((current) => current === page.id ? null : page.id)} style={{ ...secondaryStyle, justifySelf: "start" }}>{newServicePage === page.id ? "Fechar formulário" : "Adicionar serviço"}</button>}
              {isOwner && newServicePage === page.id && <form onSubmit={(event) => void addService(page, event)} style={{ display: "grid", gap: ".5rem", padding: ".7rem", borderRadius: 10, border: "1px solid rgba(148,163,184,.2)" }}>
                <input required minLength={2} maxLength={100} value={serviceTitle} onChange={(event) => setServiceTitle(event.target.value)} placeholder="Nome do serviço" style={inputStyle} />
                <input maxLength={220} value={serviceSummary} onChange={(event) => setServiceSummary(event.target.value)} placeholder="Resumo curto" style={inputStyle} />
                <textarea maxLength={3000} rows={3} value={serviceDescription} onChange={(event) => setServiceDescription(event.target.value)} placeholder="Descrição do serviço" style={{ ...inputStyle, resize: "vertical" }} />
                <button type="submit" disabled={busy === "service:" + page.id} style={primaryStyle}>{busy === "service:" + page.id ? "A guardar…" : "Guardar serviço"}</button>
              </form>}
            </div>

            <div style={{ display: "grid", gap: ".45rem" }}>
              <strong style={{ color: "#E2E8F0", fontSize: ".86rem" }}>Anúncios associados ({linkedListings.length})</strong>
              {isOwner && listings.length > 0 ? listings.map((listing) => {
                const checked = links.some((link) => link.page_id === page.id && link.listing_id === listing.id);
                return <label key={listing.id} style={{ display: "flex", alignItems: "center", gap: ".55rem", color: "#CBD5E1", fontSize: ".8rem" }}>
                  <input type="checkbox" checked={checked} disabled={busy === page.id + ":" + listing.id} onChange={(event) => void toggleListingLink(page, listing, event.target.checked)} />
                  <span>{listing.title} <span style={{ color: "#94A3B8" }}>· {listing.category}</span></span>
                </label>;
              }) : <span style={{ color: "#94A3B8", fontSize: ".8rem" }}>{isOwner ? "Não existem anúncios publicados nesta conta para associar." : "Associações de anúncios visíveis na página da empresa."}</span>}
            </div>

            {canAdmin && <div style={{ color: "#94A3B8", fontSize: ".76rem" }}>Proprietário: {page.owner_id}</div>}
          </article>;
        })}
    </section>
  );
}
