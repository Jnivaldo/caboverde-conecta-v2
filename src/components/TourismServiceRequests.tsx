import React, { FormEvent, useEffect, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

type Language = "pt" | "en" | "fr" | "es";
type RequestRow = {
  id: string;
  service_type: string;
  island: string;
  municipality: string;
  requested_date: string | null;
  description: string;
  preferred_language: Language;
  requester_whatsapp: string;
  created_at: string;
  expires_at: string;
};

type Props = { user: User | null; language: Language; onAuthClick: () => void };

type Copy = { [key: string]: any; services: string[]; islands: string[]; langs: string[] };

const copy: Record<Language, Copy> = {
  pt: {
    title: "Não encontrou o serviço que procura?",
    intro: "Publique o seu pedido e permita que profissionais locais encontrem uma oportunidade para o ajudar.",
    cta: "Pedir um serviço",
    free: "Gratuito · Simples · Contacto direto pelo WhatsApp",
    formTitle: "Conte-nos de que serviço precisa",
    service: "Serviço pretendido",
    island: "Ilha",
    municipality: "Concelho / localidade",
    date: "Data pretendida (opcional)",
    description: "Descreva brevemente o que precisa",
    whatsapp: "O seu WhatsApp com indicativo do país",
    language: "Idioma preferido para contacto",
    consent: "Autorizo que prestadores com página profissional ativa no CaboVerde Conecta consultem este pedido e me contactem pelo WhatsApp.",
    submit: "Publicar pedido",
    signin: "Iniciar sessão para publicar",
    signinNote: "Para proteger o seu pedido e permitir que o possa cancelar, precisa de entrar na sua conta.",
    privacy: "O seu número não aparece publicamente. Só prestadores com conta ativa, página profissional ativa e pelo menos um anúncio aprovado podem consultar o pedido. O pedido termina automaticamente após 7 dias.",
    close: "Cancelar",
    mine: "Os meus pedidos",
    inbox: "Pedidos de serviço disponíveis",
    contact: "Contactar pelo WhatsApp",
    emptyMine: "Ainda não publicou pedidos de serviço.",
    emptyInbox: "Ainda não existem pedidos disponíveis nesta área.",
    sent: "Pedido publicado com sucesso. Os prestadores elegíveis já o podem consultar.",
    closed: "Pedido cancelado.",
    pending: "A funcionalidade está preparada no Preview, mas a configuração segura da base de dados ainda não foi ativada.",
    error: "Não foi possível concluir a operação. Tente novamente.",
    required: "Preencha todos os campos obrigatórios e confirme a autorização de contacto.",
    services: ["Transfer / táxi", "Guia turístico", "Excursão / passeio", "Alojamento", "Aluguer de viatura", "Restaurante", "Outro serviço"],
    islands: ["Santiago", "Santo Antão", "São Vicente", "São Nicolau", "Sal", "Boa Vista", "Maio", "Fogo", "Brava"],
    langs: ["Português", "English", "Français", "Español"],
  },
  en: {
    title: "Can't find the service you need?",
    intro: "Post your request and let local professionals find an opportunity to help you.",
    cta: "Request a service",
    free: "Free · Simple · Direct WhatsApp contact",
    formTitle: "Tell us what service you need",
    service: "Service needed",
    island: "Island",
    municipality: "Municipality / location",
    date: "Preferred date (optional)",
    description: "Briefly describe what you need",
    whatsapp: "Your WhatsApp with country code",
    language: "Preferred contact language",
    consent: "I agree that providers with an active professional page on CaboVerde Conecta may view this request and contact me on WhatsApp.",
    submit: "Publish request",
    signin: "Sign in to publish",
    signinNote: "Sign in to protect your request and allow you to cancel it.",
    privacy: "Your number is not public. Only providers with an active account, professional page and at least one approved listing can view the request. It expires automatically after 7 days.",
    close: "Cancel",
    mine: "My requests",
    inbox: "Available service requests",
    contact: "Contact on WhatsApp",
    emptyMine: "You have not published any service requests yet.",
    emptyInbox: "There are no requests available in this area yet.",
    sent: "Request published successfully. Eligible providers can now view it.",
    closed: "Request cancelled.",
    pending: "The feature is prepared in Preview, but its secure database setup has not yet been activated.",
    error: "The operation could not be completed. Please try again.",
    required: "Complete all required fields and confirm contact permission.",
    services: ["Transfer / taxi", "Tourist guide", "Excursion / tour", "Accommodation", "Car rental", "Restaurant", "Other service"],
    islands: ["Santiago", "Santo Antão", "São Vicente", "São Nicolau", "Sal", "Boa Vista", "Maio", "Fogo", "Brava"],
    langs: ["Português", "English", "Français", "Español"],
  },
  fr: {
    title: "Vous ne trouvez pas le service recherché ?",
    intro: "Publiez votre demande et laissez les professionnels locaux vous proposer leur aide.",
    cta: "Demander un service",
    free: "Gratuit · Simple · Contact direct par WhatsApp",
    formTitle: "De quel service avez-vous besoin ?",
    service: "Service recherché",
    island: "Île",
    municipality: "Municipalité / localité",
    date: "Date souhaitée (facultatif)",
    description: "Décrivez brièvement votre besoin",
    whatsapp: "Votre WhatsApp avec indicatif du pays",
    language: "Langue préférée",
    consent: "J’autorise les prestataires ayant une page professionnelle active sur CaboVerde Conecta à consulter cette demande et à me contacter par WhatsApp.",
    submit: "Publier la demande",
    signin: "Se connecter pour publier",
    signinNote: "Connectez-vous pour protéger votre demande et pouvoir l’annuler.",
    privacy: "Votre numéro n’est pas public. Seuls les prestataires ayant un compte actif, une page professionnelle active et au moins une annonce approuvée peuvent consulter la demande. Elle expire après 7 jours.",
    close: "Annuler",
    mine: "Mes demandes",
    inbox: "Demandes de service disponibles",
    contact: "Contacter par WhatsApp",
    emptyMine: "Vous n’avez pas encore publié de demande.",
    emptyInbox: "Aucune demande n’est disponible dans cette région.",
    sent: "Demande publiée. Les prestataires éligibles peuvent maintenant la consulter.",
    closed: "Demande annulée.",
    pending: "La fonctionnalité est préparée dans Preview, mais la configuration sécurisée de la base de données n’est pas encore activée.",
    error: "Impossible de terminer l’opération. Veuillez réessayer.",
    required: "Remplissez les champs obligatoires et confirmez l’autorisation de contact.",
    services: ["Transfert / taxi", "Guide touristique", "Excursion / visite", "Hébergement", "Location de voiture", "Restaurant", "Autre service"],
    islands: ["Santiago", "Santo Antão", "São Vicente", "São Nicolau", "Sal", "Boa Vista", "Maio", "Fogo", "Brava"],
    langs: ["Português", "English", "Français", "Español"],
  },
  es: {
    title: "¿No encuentra el servicio que necesita?",
    intro: "Publique su solicitud y permita que profesionales locales le ayuden.",
    cta: "Solicitar un servicio",
    free: "Gratis · Sencillo · Contacto directo por WhatsApp",
    formTitle: "Cuéntenos qué servicio necesita",
    service: "Servicio solicitado",
    island: "Isla",
    municipality: "Municipio / localidad",
    date: "Fecha deseada (opcional)",
    description: "Describa brevemente lo que necesita",
    whatsapp: "Su WhatsApp con prefijo del país",
    language: "Idioma preferido",
    consent: "Autorizo a los proveedores con página profesional activa en CaboVerde Conecta a consultar esta solicitud y contactarme por WhatsApp.",
    submit: "Publicar solicitud",
    signin: "Iniciar sesión para publicar",
    signinNote: "Inicie sesión para proteger su solicitud y poder cancelarla.",
    privacy: "Su número no es público. Solo proveedores con cuenta activa, página profesional activa y al menos un anuncio aprobado pueden consultar la solicitud. Caduca automáticamente después de 7 días.",
    close: "Cancelar",
    mine: "Mis solicitudes",
    inbox: "Solicitudes de servicio disponibles",
    contact: "Contactar por WhatsApp",
    emptyMine: "Todavía no ha publicado solicitudes.",
    emptyInbox: "Todavía no hay solicitudes disponibles en esta zona.",
    sent: "Solicitud publicada. Los proveedores elegibles ya pueden consultarla.",
    closed: "Solicitud cancelada.",
    pending: "La función está preparada en Preview, pero la configuración segura de la base de datos aún no está activada.",
    error: "No se pudo completar la operación. Inténtelo de nuevo.",
    required: "Complete los campos obligatorios y confirme el permiso de contacto.",
    services: ["Traslado / taxi", "Guía turístico", "Excursión / paseo", "Alojamiento", "Alquiler de coche", "Restaurante", "Otro servicio"],
    islands: ["Santiago", "Santo Antão", "São Vicente", "São Nicolau", "Sal", "Boa Vista", "Maio", "Fogo", "Brava"],
    langs: ["Português", "English", "Français", "Español"],
  },
};

const card: React.CSSProperties = {
  background: "linear-gradient(145deg,#14263D,#101D30)",
  border: "1px solid rgba(148,163,184,.32)",
  borderRadius: 18,
  padding: "clamp(1rem,2.4vw,1.5rem)",
  color: "#F8FAFC",
  boxShadow: "0 12px 32px rgba(2,8,23,.18)",
};

export default function TourismServiceRequests({ user, language, onAuthClick }: Props) {
  const t = copy[language];
  const [expanded, setExpanded] = useState(false);
  const [service, setService] = useState("");
  const [island, setIsland] = useState("");
  const [municipality, setMunicipality] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState<Language>(language);
  const [consent, setConsent] = useState(false);
  const [schemaReady, setSchemaReady] = useState<boolean | null>(null);
  const [isProvider, setIsProvider] = useState(false);
  const [mine, setMine] = useState<RequestRow[]>([]);
  const [inbox, setInbox] = useState<RequestRow[]>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  const languageOptions = useMemo(() => ["pt", "en", "fr", "es"] as Language[], []);

  useEffect(() => {
    let active = true;
    async function load() {
      // Anonymous visitors must not probe a table protected by authenticated-only RLS.
      // Wait until the visitor signs in, then check the schema with their real session.
      if (!user) {
        setSchemaReady(null);
        setMine([]);
        setInbox([]);
        setIsProvider(false);
        return;
      }

      setSchemaReady(null);
      const { error } = await supabase.from("tourism_service_requests").select("id").limit(1);
      if (!active) return;
      if (error) { setSchemaReady(false); return; }
      setSchemaReady(true);

      const [{ data: own }, { data: page }, { data: approvedListing }] = await Promise.all([
        supabase.from("tourism_service_requests")
          .select("id,service_type,island,municipality,requested_date,description,preferred_language,requester_whatsapp,created_at,expires_at")
          .eq("requester_id", user.id).order("created_at", { ascending: false }),
        supabase.from("professional_pages").select("id").eq("owner_id", user.id).eq("status", "active").maybeSingle(),
        supabase.from("listings").select("id").eq("owner_id", user.id).eq("listing_status", "published").limit(1).maybeSingle(),
      ]);
      if (!active) return;
      setMine((own ?? []) as RequestRow[]);
      const provider = Boolean(page && approvedListing);
      setIsProvider(provider);
      if (provider) {
        const { data: requests } = await supabase.from("tourism_service_requests")
          .select("id,service_type,island,municipality,requested_date,description,preferred_language,requester_whatsapp,created_at,expires_at")
          .eq("status", "open").neq("requester_id", user.id).gt("expires_at", new Date().toISOString()).order("created_at", { ascending: false }).limit(50);
        if (active) setInbox((requests ?? []) as RequestRow[]);
      } else {
        setInbox([]);
      }
    }
    void load();
    return () => { active = false; };
  }, [user]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    if (!user) { onAuthClick(); return; }
    if (!service || !island || municipality.trim().length < 2 || description.trim().length < 10 || whatsapp.replace(/\D/g, "").length < 7 || !consent) {
      setNotice(t.required);
      return;
    }
    if (schemaReady !== true) { setNotice(t.pending); return; }
    setBusy(true);
    const { error } = await supabase.from("tourism_service_requests").insert({
      requester_id: user.id,
      service_type: service,
      island,
      municipality: municipality.trim(),
      requested_date: date || null,
      description: description.trim(),
      requester_whatsapp: whatsapp.trim(),
      preferred_language: preferredLanguage,
      consent_to_contact: consent,
      status: "open",
    });
    setBusy(false);
    if (error) { setNotice(t.error); return; }
    setService(""); setIsland(""); setMunicipality(""); setDate(""); setDescription(""); setWhatsapp(""); setConsent(false);
    setNotice(t.sent);
    const { data } = await supabase.from("tourism_service_requests")
      .select("id,service_type,island,municipality,requested_date,description,preferred_language,requester_whatsapp,created_at,expires_at")
      .eq("requester_id", user.id).order("created_at", { ascending: false });
    setMine((data ?? []) as RequestRow[]);
    if (isProvider) {
      const { data: requests } = await supabase.from("tourism_service_requests")
        .select("id,service_type,island,municipality,requested_date,description,preferred_language,requester_whatsapp,created_at,expires_at")
        .eq("status", "open").neq("requester_id", user.id).gt("expires_at", new Date().toISOString()).order("created_at", { ascending: false }).limit(50);
      setInbox((requests ?? []) as RequestRow[]);
    }
  }

  async function closeRequest(id: string) {
    const { error } = await supabase.from("tourism_service_requests").update({ status: "closed" }).eq("id", id);
    if (error) { setNotice(t.error); return; }
    setMine(current => current.map(item => item.id === id ? { ...item, expires_at: new Date().toISOString() } : item));
    setInbox(current => current.filter(item => item.id !== id));
    setNotice(t.closed);
  }

  function contactLink(item: RequestRow) {
    const number = item.requester_whatsapp.replace(/\D/g, "");
    const message = item.preferred_language === "en" ? "Hello! I saw your service request on CaboVerde Conecta and would like to help." :
      item.preferred_language === "fr" ? "Bonjour ! J’ai vu votre demande de service sur CaboVerde Conecta et je souhaite vous aider." :
      item.preferred_language === "es" ? "¡Hola! He visto su solicitud de servicio en CaboVerde Conecta y me gustaría ayudarle." :
      "Olá! Vi o seu pedido de serviço no CaboVerde Conecta e gostaria de o ajudar.";
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }

  const field: React.CSSProperties = { width: "100%", boxSizing: "border-box", minHeight: 44, borderRadius: 10, border: "1px solid #64748B", background: "#0B1728", color: "#F8FAFC", padding: ".65rem .75rem", font: "inherit" };
  const label: React.CSSProperties = { display: "grid", gap: ".4rem", color: "#E2E8F0", fontWeight: 750, fontSize: ".9rem" };

  return <section style={{ ...card, marginTop: "1rem", borderColor: "rgba(52,211,153,.42)", background: "linear-gradient(115deg,#123A37,#17263C)" }}>
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
      <div style={{ flex: "1 1 300px" }}>
        <span style={{ color: "#6EE7B7", fontWeight: 900, fontSize: ".72rem", letterSpacing: ".12em", textTransform: "uppercase" }}>CABOVERDE CONECTA · TURISMO</span>
        <h2 style={{ margin: ".45rem 0", fontSize: "clamp(1.25rem,2.6vw,1.8rem)", lineHeight: 1.2 }}>{t.title}</h2>
        <p style={{ margin: 0, color: "#D4DFEC", lineHeight: 1.65 }}>{t.intro}</p>
        <p style={{ margin: ".55rem 0 0", color: "#A7F3D0", fontWeight: 800, fontSize: ".84rem" }}>{t.free}</p>
      </div>
      <button type="button" onClick={() => setExpanded(value => !value)} style={{ border: "1px solid #A7F3D0", borderRadius: 999, padding: ".8rem 1.15rem", background: "#10B981", color: "#052E27", fontWeight: 900, cursor: "pointer", minHeight: 46 }}>
        {t.cta}
      </button>
    </div>

    {expanded && <div style={{ marginTop: "1.25rem", display: "grid", gap: "1rem" }}>
      <div style={{ border: "1px solid rgba(148,163,184,.28)", borderRadius: 14, padding: "1rem", background: "rgba(2,8,23,.24)" }}>
        <h3 style={{ margin: "0 0 .8rem", fontSize: "1.1rem" }}>{t.formTitle}</h3>
        {!user ? <div style={{ display: "grid", gap: ".7rem" }}>
          <p style={{ margin: 0, color: "#D4DFEC", lineHeight: 1.6 }}>{t.signinNote}</p>
          <button type="button" onClick={onAuthClick} style={{ justifySelf: "start", border: "1px solid #A7F3D0", borderRadius: 10, padding: ".7rem 1rem", background: "#0F766E", color: "#ECFDF5", fontWeight: 850, cursor: "pointer" }}>{t.signin}</button>
        </div> : <form onSubmit={submit} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,230px),1fr))", gap: ".85rem" }}>
          <label style={label}>{t.service}<select required value={service} onChange={e => setService(e.target.value)} style={field}><option value="">—</option>{t.services.map(value => <option key={value} value={value}>{value}</option>)}</select></label>
          <label style={label}>{t.island}<select required value={island} onChange={e => setIsland(e.target.value)} style={field}><option value="">—</option>{t.islands.map(value => <option key={value} value={value}>{value}</option>)}</select></label>
          <label style={label}>{t.municipality}<input required minLength={2} maxLength={80} value={municipality} onChange={e => setMunicipality(e.target.value)} placeholder="Ex.: Tarrafal" style={field}/></label>
          <label style={label}>{t.date}<input type="date" min={new Date().toISOString().slice(0,10)} value={date} onChange={e => setDate(e.target.value)} style={field}/></label>
          <label style={{ ...label, gridColumn: "1 / -1" }}>{t.description}<textarea required minLength={10} maxLength={1200} rows={3} value={description} onChange={e => setDescription(e.target.value)} style={{ ...field, resize: "vertical" }}/></label>
          <label style={label}>{t.whatsapp}<input required type="tel" autoComplete="tel" maxLength={24} value={whatsapp} onChange={e => setWhatsapp(e.target.value)} placeholder="+238 9xx xx xx" style={field}/></label>
          <label style={label}>{t.language}<select value={preferredLanguage} onChange={e => setPreferredLanguage(e.target.value as Language)} style={field}>{languageOptions.map((value, index) => <option key={value} value={value}>{t.langs[index]}</option>)}</select></label>
          <label style={{ gridColumn: "1 / -1", display: "flex", alignItems: "flex-start", gap: ".65rem", color: "#E2E8F0", fontSize: ".86rem", lineHeight: 1.55 }}>
            <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} style={{ marginTop: ".2rem", width: 18, height: 18, accentColor: "#10B981", flex: "0 0 auto" }}/>
            <span>{t.consent}</span>
          </label>
          <div style={{ gridColumn: "1 / -1", display: "grid", gap: ".7rem" }}>
            <p style={{ margin: 0, color: "#AFC0D6", fontSize: ".78rem", lineHeight: 1.55 }}>{t.privacy}</p>
            {schemaReady === false && <p role="status" style={{ margin: 0, color: "#FDE68A", fontSize: ".84rem" }}>{t.pending}</p>}
            <button type="submit" disabled={busy || schemaReady !== true} style={{ justifySelf: "start", border: "1px solid #A7F3D0", borderRadius: 10, padding: ".75rem 1.1rem", background: busy || schemaReady !== true ? "#475569" : "#10B981", color: busy || schemaReady !== true ? "#CBD5E1" : "#052E27", fontWeight: 900, cursor: busy || schemaReady !== true ? "not-allowed" : "pointer" }}>{busy ? "…" : t.submit}</button>
          </div>
        </form>}
      </div>

      {notice && <p role="status" style={{ margin: 0, color: notice === t.sent || notice === t.closed ? "#A7F3D0" : "#FDE68A", fontWeight: 750 }}>{notice}</p>}

      {user && schemaReady && <div style={{ display: "grid", gap: "1rem" }}>
        <div>
          <h3 style={{ margin: "0 0 .7rem" }}>{t.mine}</h3>
          {mine.length === 0 ? <p style={{ color: "#CBD5E1" }}>{t.emptyMine}</p> : <div style={{ display: "grid", gap: ".65rem" }}>{mine.map(item => <article key={item.id} style={{ border: "1px solid rgba(148,163,184,.25)", borderRadius: 12, padding: ".8rem", background: "rgba(2,8,23,.25)" }}>
            <strong>{item.service_type} · {item.island} / {item.municipality}</strong>
            <p style={{ color: "#CBD5E1", margin: ".35rem 0" }}>{item.description}</p>
            <span style={{ color: "#A7F3D0", fontSize: ".78rem" }}>Válido até {new Date(item.expires_at).toLocaleDateString()}</span>
            {new Date(item.expires_at).getTime() > Date.now() && <button type="button" onClick={() => void closeRequest(item.id)} style={{ marginLeft: ".6rem", border: "1px solid #64748B", borderRadius: 8, padding: ".35rem .6rem", color: "#E2E8F0", background: "#1E293B", cursor: "pointer" }}>{t.close}</button>}
          </article>)}</div>}
        </div>

        {isProvider && <div>
          <h3 style={{ margin: "0 0 .7rem" }}>{t.inbox}</h3>
          {inbox.length === 0 ? <p style={{ color: "#CBD5E1" }}>{t.emptyInbox}</p> : <div style={{ display: "grid", gap: ".7rem" }}>{inbox.map(item => <article key={item.id} style={{ border: "1px solid rgba(52,211,153,.28)", borderRadius: 12, padding: ".9rem", background: "rgba(2,8,23,.25)" }}>
            <strong style={{ color: "#F8FAFC" }}>{item.service_type}</strong>
            <p style={{ margin: ".35rem 0", color: "#A7F3D0", fontWeight: 800 }}>{item.island} · {item.municipality}{item.requested_date ? ` · ${new Date(item.requested_date + "T12:00:00").toLocaleDateString()}` : ""}</p>
            <p style={{ margin: ".3rem 0 .7rem", color: "#D4DFEC", lineHeight: 1.6 }}>{item.description}</p>
            <a href={contactLink(item)} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", border: "1px solid #A7F3D0", borderRadius: 9, padding: ".6rem .85rem", background: "#0F766E", color: "#ECFDF5", fontWeight: 850, textDecoration: "none" }}>{t.contact}</a>
          </article>)}</div>}
        </div>}
      </div>}
    </div>}
  </section>;
}
