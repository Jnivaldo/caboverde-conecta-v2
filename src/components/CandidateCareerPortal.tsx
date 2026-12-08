import React, { useEffect, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

type ExperienceEntry = { role: string; company: string; period: string; description: string };
type EducationEntry = { course: string; institution: string; period: string };
type CandidateProfile = {
  id?: string; user_id: string; profile_slug: string; full_name: string; professional_title: string;
  island: string; municipality: string; professional_summary: string; experience: string; education: string;
  skills: string[]; availability: "available" | "employed" | "not_looking"; is_public: boolean;
  photo_path: string | null; show_contact_details: boolean; public_fields: string[];
  birth_date: string | null; nationality: string; driver_license: string;
  experience_entries: ExperienceEntry[]; education_entries: EducationEntry[]; languages: string[];
  certifications: string; created_at?: string; updated_at?: string;
};
type CandidateContact = { user_id: string; contact_email: string; contact_phone: string };
type Props = { user: User | null; onAuthClick: () => void };

const DEFAULT_PROFESSIONAL_SUMMARY = "Profissional dedicado(a), pontual e com forte sentido de responsabilidade, focado(a) em garantir o bom funcionamento da empresa e a satisfação total dos clientes. Tenho facilidade de comunicação, aprendizagem rápida e postura proativa para resolver problemas do dia a dia sem precisar de supervisão constante. Procuro contribuir diretamente para o crescimento e a organização da equipa, trazendo energia, honestidade e compromisso com resultados desde o primeiro dia.";

const emptyProfile = (userId: string, email = ""): CandidateProfile => ({
  user_id: userId, profile_slug: "", full_name: "", professional_title: "", island: "", municipality: "",
  professional_summary: DEFAULT_PROFESSIONAL_SUMMARY, experience: "", education: "", skills: [], availability: "available",
  is_public: false, photo_path: null, show_contact_details: false, public_fields: [],
  birth_date: null, nationality: "Cabo-verdiana", driver_license: "",
  experience_entries: [{ role: "", company: "", period: "", description: "" }],
  education_entries: [{ course: "", institution: "", period: "" }], languages: [], certifications: "",
});

const islands = ["Santiago", "São Vicente", "Sal", "Boa Vista", "Santo Antão", "Fogo", "Maio", "São Nicolau", "Brava"];
const fieldStyle: React.CSSProperties = { width: "100%", minWidth: 0, boxSizing: "border-box", padding: ".76rem .85rem", borderRadius: 9, border: "1px solid #CBD5E1", background: "#FFFFFF", color: "#0F172A", font: "inherit", outlineColor: "#0F766E" };
const labelStyle: React.CSSProperties = { display: "block", marginBottom: ".42rem", color: "#1E293B", fontSize: ".82rem", fontWeight: 750 };
const primaryButton: React.CSSProperties = { minHeight: 44, border: 0, borderRadius: 9, padding: ".7rem 1rem", background: "#0F766E", color: "#FFFFFF", fontWeight: 850, cursor: "pointer" };
const secondaryButton: React.CSSProperties = { minHeight: 42, border: "1px solid #CBD5E1", borderRadius: 9, padding: ".65rem .9rem", background: "#FFFFFF", color: "#0F172A", fontWeight: 750, cursor: "pointer" };
const sectionTitle: React.CSSProperties = { margin: "0 0 .7rem", paddingBottom: ".42rem", borderBottom: "2px solid #0F766E", color: "#0F172A", fontSize: ".88rem", fontWeight: 900, letterSpacing: ".07em", textTransform: "uppercase" };

function slugify(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function availabilityLabel(value: CandidateProfile["availability"]) {
  if (value === "employed") return "Atualmente empregado(a)";
  if (value === "not_looking") return "Não procura emprego neste momento";
  return "Disponível para oportunidades";
}
function CandidatePublicCV({ profile, photoUrl, contact, isOwner = false }: { profile: CandidateProfile; photoUrl: string | null; contact: CandidateContact; isOwner?: boolean }) {
  const showContacts = isOwner || profile.show_contact_details;
  const experienceItems = (profile.experience_entries ?? []).filter((x) => x.role || x.company || x.period || x.description);
  const educationItems = (profile.education_entries ?? []).filter((x) => x.course || x.institution || x.period);
  const legacyExperience = !experienceItems.length && profile.experience.trim();
  const legacyEducation = !educationItems.length && profile.education.trim();
  return (
    <article className="candidate-cv-print-root" style={{ width: "100%", maxWidth: 900, minHeight: 760, margin: "1.5rem auto", display: "grid", gridTemplateColumns: "minmax(220px, 30%) minmax(0, 1fr)", background: "#FFFFFF", color: "#1E293B", fontFamily: "Arial, Helvetica, sans-serif", boxShadow: "0 16px 48px rgba(15,23,42,.16)", border: "1px solid #E2E8F0" }}>
      <style>{`
        .candidate-cv-print-root * { box-sizing: border-box; }
        .candidate-cv-print-root .cv-sidebar { background: #14243A; color: #E2E8F0; padding: 30px 22px; }
        .candidate-cv-print-root .cv-main { padding: 36px 34px; min-width: 0; }
        .candidate-cv-print-root .cv-photo { width: 40mm; height: 40mm; max-width: 100%; object-fit: cover; object-position: center; border: 3px solid #FFFFFF; border-radius: 3px; display: block; margin: 0 auto 22px; background: #E2E8F0; }
        .candidate-cv-print-root .cv-sidebar-title { color: #FFFFFF; font-size: 11px; letter-spacing: .11em; font-weight: 800; text-transform: uppercase; border-bottom: 1px solid rgba(226,232,240,.35); padding-bottom: 7px; margin: 22px 0 10px; }
        .candidate-cv-print-root .cv-main-title { color: #0F172A; font-size: 12px; letter-spacing: .1em; font-weight: 900; text-transform: uppercase; border-bottom: 2px solid #0F766E; padding-bottom: 7px; margin: 24px 0 12px; }
        .candidate-cv-print-root .cv-contact { font-size: 10px; line-height: 1.55; color: #E2E8F0; overflow-wrap: anywhere; margin: 0 0 8px; }
        .candidate-cv-print-root .cv-entry { margin: 0 0 15px; break-inside: avoid; }
        .candidate-cv-print-root .cv-entry h3 { margin: 0 0 3px; color: #0F172A; font-size: 12px; font-weight: 800; }
        .candidate-cv-print-root .cv-entry .cv-meta { margin: 0 0 5px; color: #0F766E; font-size: 10px; font-weight: 800; }
        .candidate-cv-print-root .cv-entry p { margin: 0; color: #475569; font-size: 10.5px; line-height: 1.55; white-space: pre-wrap; }
        .candidate-cv-print-root .cv-sidebar p { font-size: 10px; line-height: 1.5; margin: 0 0 7px; color: #CBD5E1; overflow-wrap: anywhere; }
        .candidate-cv-print-root .cv-skill { display: inline-block; margin: 0 4px 5px 0; padding: 4px 7px; border-radius: 3px; background: #E2E8F0; color: #1E293B; font-size: 9px; font-weight: 700; }
        @media (max-width: 620px) { .candidate-cv-print-root { grid-template-columns: 1fr !important; } .candidate-cv-print-root .cv-sidebar { order: 2; } .candidate-cv-print-root .cv-main { order: 1; padding: 25px 20px; } }
        @page { size: A4; margin: 0; }
        @media print {
          html, body { width: 210mm !important; height: auto !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: visible !important; }
          body * { visibility: hidden !important; }
          .candidate-cv-print-root, .candidate-cv-print-root * { visibility: visible !important; }
          .candidate-cv-print-root { position: relative !important; inset: auto !important; width: 210mm !important; max-width: none !important; min-height: 297mm !important; height: auto !important; margin: 0 !important; box-shadow: none !important; border: 0 !important; grid-template-columns: 65mm 1fr !important; align-items: start !important; align-content: start !important; overflow: visible !important; }
          .candidate-cv-print-root .cv-sidebar { padding: 14mm 8mm !important; }
          .candidate-cv-print-root .cv-main { display: block !important; align-self: start !important; padding: 5mm 12mm 12mm !important; margin: 0 !important; }
          .candidate-cv-print-root .cv-photo { width: 40mm !important; height: 40mm !important; }
          .candidate-cv-print-root .cv-summary-final { margin-top: 22px !important; break-inside: auto !important; page-break-inside: auto !important; }
          .candidate-cv-print-actions, .candidate-cv-print-footer { display: none !important; }
        }
      `}</style>
      <aside className="cv-sidebar">
        {photoUrl ? <img className="cv-photo" src={photoUrl} alt={"Fotografia de " + profile.full_name} /> : <div className="cv-photo" style={{ display: "grid", placeItems: "center", color: "#475569", fontSize: 10 }}>FOTOGRAFIA 4 × 4</div>}
        <h2 className="cv-sidebar-title" style={{ marginTop: 8 }}>Contactos</h2>
        {showContacts ? <><p className="cv-contact">✉ {contact.contact_email || "Email não indicado"}</p><p className="cv-contact">☎ {contact.contact_phone || "Telemóvel não indicado"}</p></> : <p>Contactos disponibilizados mediante autorização do candidato.</p>}
        <p className="cv-contact">⌖ {[profile.municipality, profile.island, "Cabo Verde"].filter(Boolean).join(" · ")}</p>
        {isOwner && profile.birth_date && <p className="cv-contact">Data de nascimento: {profile.birth_date}</p>}
        {profile.nationality && <p className="cv-contact">Nacionalidade: {profile.nationality}</p>}
        {isOwner && profile.driver_license && <p className="cv-contact">Carta de condução: {profile.driver_license}</p>}
        {profile.education_entries?.some((x) => x.course || x.institution || x.period) || profile.education.trim() ? <><h2 className="cv-sidebar-title">Formação académica</h2>{educationItems.map((item, i) => <div key={i} style={{ marginBottom: 10 }}><p style={{ color: "#FFFFFF", fontWeight: 800 }}>{item.course}</p><p>{item.institution}</p><p>{item.period}</p></div>)}{legacyEducation && <p style={{ whiteSpace: "pre-wrap" }}>{profile.education}</p>}</> : null}
        {profile.skills.length > 0 && <><h2 className="cv-sidebar-title">Competências</h2><div>{profile.skills.map((skill) => <span className="cv-skill" key={skill}>{skill}</span>)}</div></>}
        {profile.languages?.length > 0 && <><h2 className="cv-sidebar-title">Idiomas</h2>{profile.languages.map((language) => <p key={language}>{language}</p>)}</>}
      </aside>
      <main className="cv-main">
        <div style={{ borderBottom: "1px solid #CBD5E1", paddingBottom: 16 }}>
          <div style={{ color: "#0F766E", fontSize: 9, fontWeight: 900, letterSpacing: ".18em", marginBottom: 10 }}>CURRICULUM VITAE</div>
          <h1 style={{ color: "#0F172A", fontSize: "clamp(25px,4vw,34px)", lineHeight: 1.08, fontWeight: 900, margin: "0 0 7px", overflowWrap: "anywhere" }}>{profile.full_name || "Nome completo"}</h1>
          <p style={{ color: "#334155", fontSize: 15, fontWeight: 750, margin: 0 }}>{profile.professional_title}</p>
          <p style={{ color: "#0F766E", fontSize: 10, fontWeight: 800, margin: "9px 0 0" }}>{availabilityLabel(profile.availability)}</p>
        </div>
        
        {(experienceItems.length > 0 || legacyExperience) && <section><h2 className="cv-main-title">Experiência profissional</h2>{experienceItems.map((item, i) => <div className="cv-entry" key={i}><h3>{item.role || "Função"}</h3><p className="cv-meta">{[item.company, item.period].filter(Boolean).join(" · ")}</p><p>{item.description}</p></div>)}{legacyExperience && <p style={{ color: "#475569", fontSize: 10.5, lineHeight: 1.55, whiteSpace: "pre-wrap" }}>{profile.experience}</p>}</section>}
        {profile.certifications && <section><h2 className="cv-main-title">Cursos e certificações</h2><p style={{ color: "#475569", fontSize: 10.5, lineHeight: 1.55, whiteSpace: "pre-wrap", margin: 0 }}>{profile.certifications}</p></section>}
        {profile.professional_summary?.trim() && profile.professional_summary.trim() !== DEFAULT_PROFESSIONAL_SUMMARY && <section><h2 className="cv-main-title">Resumo pessoal</h2><p style={{ color: "#475569", fontSize: 10.5, lineHeight: 1.6, whiteSpace: "pre-wrap", margin: 0 }}>{profile.professional_summary.trim()}</p></section>}
        <section className="cv-summary-final" style={{ marginTop: "auto", paddingTop: 14, borderTop: "2px solid #0F766E", breakInside: "avoid" }}><h2 className="cv-main-title" style={{ marginTop: 0 }}>Perfil profissional</h2><p style={{ color: "#475569", fontSize: 11, lineHeight: 1.65, whiteSpace: "pre-wrap", margin: 0 }}>{DEFAULT_PROFESSIONAL_SUMMARY}</p></section>
        <div className="candidate-cv-print-actions" style={{ display: "flex", gap: ".65rem", flexWrap: "wrap", marginTop: 24, borderTop: "1px solid #E2E8F0", paddingTop: 14 }}>
          <button type="button" style={primaryButton} onClick={() => window.print()}>Guardar currículo em PDF</button>
          <button type="button" style={secondaryButton} onClick={() => { window.location.href = "/"; }}>Voltar ao CaboVerde Conecta</button>
        </div>
        <p className="candidate-cv-print-footer" style={{ color: "#94A3B8", fontSize: 8, marginTop: 18 }}>Currículo criado no CaboVerde Conecta · Talentos & Carreiras</p>
      </main>
    </article>
  );
}


type PublicVacancy = {
  id: string; title: string; category: string; description: string; island: string;
  municipality: string; employment_type: string; salary_min: number | null;
  salary_max: number | null; expires_at: string | null; created_at: string;
};
type CommunityWorkRequest = {
  id: string; title: string; category: string; description: string; island: string;
  municipality: string; requester_whatsapp: string | null; show_whatsapp: boolean;
  status: string; expires_at: string; created_at: string;
};
type CandidateApplication = {
  id: string; vacancy_id: string; status: string; created_at: string;
  job_vacancies?: { title?: string } | null;
};
const applicationStatusLabel = (status: string) => ({
  submitted: "Recebida", under_review: "Em análise", shortlisted: "Pré-selecionada",
  rejected: "Não selecionada", hired: "Contratado(a)",
}[status] || status);

function formatVacancyDate(value: string) {
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value);
  const date = dateOnly
    ? (() => { const [year, month, day] = value.split("-").map(Number); return new Date(year, month - 1, day); })()
    : new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString("pt-PT", { day: "2-digit", month: "long", year: "numeric" });
}

function CareerOpportunityBoard({ user, onAuthClick }: Props) {
  const [vacancies, setVacancies] = useState<PublicVacancy[]>([]);
  const [requests, setRequests] = useState<CommunityWorkRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState("");
  const [applying, setApplying] = useState<string | null>(null);
  const [applications, setApplications] = useState<CandidateApplication[]>([]);
  const [vacancyKeyword, setVacancyKeyword] = useState("");
  const [vacancyCategory, setVacancyCategory] = useState("");
  const [vacancyIsland, setVacancyIsland] = useState("");
  const [vacancyMunicipality, setVacancyMunicipality] = useState("");
  const [vacancyEmploymentType, setVacancyEmploymentType] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      const [vacancyResult, requestResult] = await Promise.all([
        supabase.from("job_vacancies").select("id,title,category,description,island,municipality,employment_type,salary_min,salary_max,expires_at,created_at").eq("status", "published").order("created_at", { ascending: false }),
        supabase.from("public_procurement_requests").select("id,title,category,description,island,municipality,requester_whatsapp,show_whatsapp,status,expires_at,created_at").in("category", ["Oportunidades", "Profissionais"]).in("status", ["active", "negotiating"]).gt("expires_at", new Date().toISOString()).order("created_at", { ascending: false }),
      ]);
      if (!active) return;
      let ownApplications: CandidateApplication[] = [];
      if (user) {
        const { data: applicationData, error: applicationError } = await supabase
          .from("job_applications")
          .select("id,vacancy_id,status,created_at,job_vacancies(title)")
          .eq("candidate_user_id", user.id)
          .order("created_at", { ascending: false });
        if (!active) return;
        if (applicationError) setFeedback("Não foi possível carregar o histórico das suas candidaturas.");
        else ownApplications = (applicationData ?? []) as CandidateApplication[];
      }
      setApplications(ownApplications);
      if (vacancyResult.error || requestResult.error) {
        setFeedback("Não foi possível carregar todas as oportunidades. Atualize a página ou tente novamente mais tarde.");
      } else {
        const today = new Date().toISOString().slice(0, 10);
        setVacancies(((vacancyResult.data ?? []) as PublicVacancy[]).filter((item) => !item.expires_at || item.expires_at >= today));
        setRequests((requestResult.data ?? []) as CommunityWorkRequest[]);
      }
      setLoading(false);
    }
    void load();
    return () => { active = false; };
  }, [user?.id]);

  async function apply(vacancyId: string) {
    if (!user) { setFeedback("Entre na sua conta para se candidatar a esta vaga."); onAuthClick(); return; }
    if (applying) return;
    if (applications.some((application) => application.vacancy_id === vacancyId)) {
      setFeedback("Já apresentou uma candidatura para esta vaga. Pode acompanhar o estado no seu histórico.");
      return;
    }
    const { data: savedProfile, error: profileError } = await supabase
      .from("candidate_profiles").select("id").eq("user_id", user.id).maybeSingle();
    if (profileError) { setFeedback("Não foi possível confirmar se o seu currículo está guardado. Tente novamente."); return; }
    if (!savedProfile) { setFeedback("Antes de se candidatar, preencha e guarde o seu currículo na área Talentos & Carreiras."); return; }

    setApplying(vacancyId); setFeedback("");
    const { data, error } = await supabase.from("job_applications")
      .insert({ vacancy_id: vacancyId, candidate_user_id: user.id, cover_note: "", status: "submitted" })
      .select("id,vacancy_id,status,created_at").single();
    setApplying(null);
    if (error?.code === "23505") {
      setFeedback("Já apresentou uma candidatura para esta vaga.");
      const { data: existing } = await supabase.from("job_applications")
        .select("id,vacancy_id,status,created_at,job_vacancies(title)")
        .eq("candidate_user_id", user.id).eq("vacancy_id", vacancyId).maybeSingle();
      if (existing) setApplications((current) => current.some((item) => item.id === existing.id) ? current : [existing as CandidateApplication, ...current]);
    } else if (error || !data) setFeedback("Não foi possível enviar a candidatura. Tente novamente.");
    else {
      const vacancy = vacancies.find((item) => item.id === vacancyId);
      setApplications((current) => [{ ...data, job_vacancies: { title: vacancy?.title ?? "Oferta de emprego" } }, ...current]);
      setFeedback("Candidatura enviada com sucesso. Pode acompanhar o estado na secção «As minhas candidaturas».");
    }
  }

  const card: React.CSSProperties = { border: "1px solid #CBD5E1", borderRadius: 13, background: "#FFFFFF", padding: "1rem", display: "grid", gap: ".55rem" };
  const meta: React.CSSProperties = { margin: 0, color: "#475569", fontSize: ".82rem", fontWeight: 650 };
  const title: React.CSSProperties = { margin: 0, color: "#0F172A", fontSize: "1.05rem", fontWeight: 900 };
  const button: React.CSSProperties = { minHeight: 40, border: 0, borderRadius: 8, padding: ".6rem .85rem", background: "#0F766E", color: "#FFFFFF", fontWeight: 850, cursor: "pointer", justifySelf: "start" };
  const wa = (phone: string) => "https://wa.me/" + phone.replace(/[^0-9]/g, "");
  const filteredVacancies = vacancies.filter((item) => {
    const keyword = vacancyKeyword.trim().toLocaleLowerCase("pt-PT");
    const municipality = vacancyMunicipality.trim().toLocaleLowerCase("pt-PT");
    const searchable = [item.title, item.category, item.description, item.municipality, item.island].join(" ").toLocaleLowerCase("pt-PT");
    return (!keyword || searchable.includes(keyword))
      && (!vacancyCategory || item.category === vacancyCategory)
      && (!vacancyIsland || item.island === vacancyIsland)
      && (!municipality || (item.municipality ?? "").toLocaleLowerCase("pt-PT").includes(municipality))
      && (!vacancyEmploymentType || item.employment_type === vacancyEmploymentType);
  });
  const professionalCategoryCatalog = [
    "Administração e Gestão",
    "Agricultura e Pesca",
    "Alimentação e Restauração",
    "Atendimento ao Cliente",
    "Comércio e Vendas",
    "Construção Civil",
    "Educação e Formação",
    "Eletricidade e Manutenção",
    "Hotelaria e Turismo",
    "Limpeza e Higienização",
    "Logística e Armazém",
    "Motoristas e Transportes",
    "Saúde e Cuidados",
    "Segurança",
    "Serviços Administrativos",
    "Serviços Domésticos",
    "Tecnologia e Informática",
    "Técnicos e Oficinas",
    "Outras Profissões",
  ];
  const vacancyCategories = [...new Set([
    ...professionalCategoryCatalog,
    ...vacancies.map((item) => item.category).filter(Boolean),
  ])].sort((a, b) => a.localeCompare(b, "pt-PT"));
  const municipalitiesByIsland: Record<string, string[]> = {
    "Santiago": ["Praia", "Ribeira Grande de Santiago", "São Domingos", "São Lourenço dos Órgãos", "São Miguel", "São Salvador do Mundo", "Santa Catarina", "Santa Cruz", "Tarrafal"],
    "Santo Antão": ["Paul", "Porto Novo", "Ribeira Grande"],
    "São Vicente": ["São Vicente"],
    "São Nicolau": ["Ribeira Brava", "Tarrafal de São Nicolau"],
    "Sal": ["Sal"],
    "Boa Vista": ["Boa Vista"],
    "Maio": ["Maio"],
    "Fogo": ["Mosteiros", "Santa Catarina do Fogo", "São Filipe"],
    "Brava": ["Brava"],
  };
  const vacancyIslands = islands;
  const vacancyMunicipalities = vacancyIsland ? (municipalitiesByIsland[vacancyIsland] ?? []) : [];
  const hasVacancyFilters = Boolean(vacancyKeyword || vacancyCategory || vacancyIsland || vacancyMunicipality || vacancyEmploymentType);

  return (
    <section style={{ marginBottom: "1.4rem", padding: "clamp(1rem,3vw,1.5rem)", borderRadius: 16, border: "1px solid #CBD5E1", background: "#F1F5F9", color: "#0F172A" }}>
      <div style={{ marginBottom: "1rem" }}>
        <span style={{ color: "#0F766E", fontSize: ".72rem", fontWeight: 900, letterSpacing: ".13em" }}>OPORTUNIDADES DE TRABALHO</span>
        <h2 style={{ margin: ".3rem 0", color: "#0F172A", fontSize: "1.45rem" }}>Encontre oportunidades em Cabo Verde</h2>
        <p style={{ margin: 0, color: "#475569", lineHeight: 1.55 }}>Vagas publicadas por empresas e pedidos reais da comunidade que procuram profissionais disponíveis.</p>
      </div>
      {feedback && <div role="status" style={{ marginBottom: ".9rem", padding: ".75rem", borderRadius: 9, background: "#ECFDF5", border: "1px solid #A7F3D0", color: "#065F46", fontSize: ".84rem" }}>{feedback}</div>}
      {loading ? <p style={meta}>A carregar oportunidades…</p> : <>
        <div style={{ display: "flex", justifyContent: "space-between", gap: ".6rem", alignItems: "center", flexWrap: "wrap", marginBottom: ".65rem" }}>
          <h3 style={{ margin: 0, color: "#0F172A", fontSize: "1rem" }}>Vagas publicadas por empresas ({vacancies.length})</h3>
          <span style={{ color: "#64748B", fontSize: ".75rem" }}>Ofertas formais</span>
        </div>
        <section aria-label="Pesquisar e filtrar vagas" style={{ display: "grid", gap: ".65rem", padding: ".85rem", marginBottom: ".85rem", border: "1px solid #CBD5E1", borderRadius: 12, background: "#FFFFFF" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".6rem", flexWrap: "wrap" }}>
            <strong style={{ color: "#0F172A", fontSize: ".88rem" }}>Encontrar a vaga certa</strong>
            <span style={{ color: "#64748B", fontSize: ".74rem" }}>{filteredVacancies.length} de {vacancies.length} vaga(s)</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(175px,1fr))", gap: ".6rem" }}>
            <label style={{ display: "grid", gap: ".3rem", color: "#334155", fontSize: ".75rem", fontWeight: 800 }}>Palavra-chave
              <input value={vacancyKeyword} onChange={(event) => setVacancyKeyword(event.target.value)} placeholder="Profissão, função ou termo…" style={{ ...fieldStyle, padding: ".62rem .7rem", fontSize: ".82rem" }} />
            </label>
            <label style={{ display: "grid", gap: ".3rem", color: "#334155", fontSize: ".75rem", fontWeight: 800 }}>Categoria profissional
              <select value={vacancyCategory} onChange={(event) => setVacancyCategory(event.target.value)} style={{ ...fieldStyle, padding: ".62rem .7rem", fontSize: ".82rem" }}>
                <option value="">Todas as categorias</option>
                {vacancyCategories.map((category) => <option key={category} value={category}>{category}</option>)}
              </select>
            </label>
            <label style={{ display: "grid", gap: ".3rem", color: "#334155", fontSize: ".75rem", fontWeight: 800 }}>Ilha
              <select value={vacancyIsland} onChange={(event) => { setVacancyIsland(event.target.value); setVacancyMunicipality(""); }} style={{ ...fieldStyle, padding: ".62rem .7rem", fontSize: ".82rem" }}>
                <option value="">Todas as ilhas</option>
                {vacancyIslands.map((island) => <option key={island} value={island}>{island}</option>)}
              </select>
            </label>
            <label style={{ display: "grid", gap: ".3rem", color: "#334155", fontSize: ".75rem", fontWeight: 800 }}>Concelho
              <select value={vacancyMunicipality} onChange={(event) => setVacancyMunicipality(event.target.value)} disabled={!vacancyIsland} style={{ ...fieldStyle, padding: ".62rem .7rem", fontSize: ".82rem", opacity: vacancyIsland ? 1 : .65, cursor: vacancyIsland ? "pointer" : "not-allowed" }}>
                <option value="">{vacancyIsland ? "Todos os concelhos" : "Selecione primeiro a ilha"}</option>
                {vacancyMunicipalities.map((municipality) => <option key={municipality} value={municipality}>{municipality}</option>)}
              </select>
            </label>
            <label style={{ display: "grid", gap: ".3rem", color: "#334155", fontSize: ".75rem", fontWeight: 800 }}>Tipo de oportunidade
              <select value={vacancyEmploymentType} onChange={(event) => setVacancyEmploymentType(event.target.value)} style={{ ...fieldStyle, padding: ".62rem .7rem", fontSize: ".82rem" }}>
                <option value="">Todos os tipos</option>
                {["Tempo inteiro", "Tempo parcial", "Temporário", "Estágio", "Prestação de serviços"].map((type) => <option key={type} value={type}>{type}</option>)}
              </select>
            </label>
          </div>
          {hasVacancyFilters && <button type="button" onClick={() => { setVacancyKeyword(""); setVacancyCategory(""); setVacancyIsland(""); setVacancyMunicipality(""); setVacancyEmploymentType(""); }} style={{ justifySelf: "start", border: "1px solid #CBD5E1", borderRadius: 8, padding: ".48rem .7rem", background: "#F8FAFC", color: "#334155", fontSize: ".76rem", fontWeight: 800, cursor: "pointer" }}>Limpar filtros</button>}
        </section>
        {vacancies.length === 0 ? <p style={meta}>Ainda não existem vagas formais publicadas.</p> : filteredVacancies.length === 0 ? <p style={{ ...meta, padding: ".85rem", border: "1px dashed #CBD5E1", borderRadius: 10, background: "#FFFFFF" }}>Não encontrámos vagas com estes critérios. Experimente alterar ou limpar os filtros.</p> : <div style={{ display: "grid", gap: ".7rem", marginBottom: "1.2rem" }}>
          {filteredVacancies.map((item) => {
            const existingApplication = applications.find((application) => application.vacancy_id === item.id);
            return <article key={item.id} style={{ position: "relative", overflow: "hidden", border: "1px solid #CBD5E1", borderRadius: 18, background: "linear-gradient(155deg,#FFFFFF 0%,#F8FAFC 100%)", boxShadow: "0 12px 30px rgba(15,23,42,.08)", display: "grid", gap: ".85rem" }}>
              <div style={{ padding: "1rem 1.15rem", background: "linear-gradient(110deg,#0F172A 0%,#183653 100%)", borderBottom: "3px solid #C7A45B" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".7rem", flexWrap: "wrap" }}>
                  <span style={{ color: "#E8D39B", fontSize: ".68rem", fontWeight: 900, letterSpacing: ".14em" }}>OPORTUNIDADE PROFISSIONAL</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: ".35rem", border: "1px solid rgba(226,232,240,.28)", borderRadius: 999, padding: ".3rem .62rem", color: "#F8FAFC", background: "rgba(255,255,255,.09)", fontSize: ".72rem", fontWeight: 800 }}>✦ Vaga de empresa</span>
                </div>
                <h4 style={{ margin: ".65rem 0 .1rem", color: "#FFFFFF", fontSize: "clamp(1.2rem,2.5vw,1.55rem)", lineHeight: 1.2, fontWeight: 900, letterSpacing: "-.025em" }}>{item.title}</h4>
                <p style={{ margin: ".35rem 0 0", color: "#D7E2EF", fontSize: ".82rem", fontWeight: 650 }}>{item.category || "Oportunidade profissional"}</p>
              </div>
              <div style={{ padding: "0 1.15rem 1.15rem", display: "grid", gap: ".9rem" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: ".45rem" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: ".35rem", border: "1px solid #DCE5EF", background: "#F8FAFC", borderRadius: 8, padding: ".4rem .62rem", color: "#334155", fontSize: ".78rem", fontWeight: 750 }}>⌖ {[item.municipality, item.island].filter(Boolean).join(" · ") || "Localização não indicada"}</span>
                  <span style={{ display: "inline-flex", alignItems: "center", border: "1px solid #DCE5EF", background: "#F8FAFC", borderRadius: 8, padding: ".4rem .62rem", color: "#334155", fontSize: ".78rem", fontWeight: 750 }}>◷ {item.employment_type}</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: ".5rem .9rem", padding: ".7rem .8rem", border: "1px solid #E2E8F0", borderRadius: 10, background: "#F8FAFC" }}>
                  <span style={{ color: "#475569", fontSize: ".76rem", fontWeight: 650 }}>Publicada em <strong style={{ color: "#0F172A" }}>{formatVacancyDate(item.created_at)}</strong></span>
                  {item.expires_at && <span style={{ color: "#475569", fontSize: ".76rem", fontWeight: 650 }}>Candidaturas até <strong style={{ color: "#0F766E" }}>{formatVacancyDate(item.expires_at)}</strong></span>}
                </div>
                <div>
                  <div style={{ color: "#64748B", fontSize: ".68rem", fontWeight: 900, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: ".4rem" }}>Sobre a oportunidade</div>
                  <p style={{ margin: 0, color: "#334155", fontSize: ".9rem", lineHeight: 1.75, whiteSpace: "pre-wrap" }}>{item.description}</p>
                </div>
                {(item.salary_min != null || item.salary_max != null) && <div style={{ padding: ".75rem .85rem", border: "1px solid #D9E6DF", borderRadius: 11, background: "#F0FDF4" }}>
                  <div style={{ color: "#166534", fontSize: ".67rem", fontWeight: 900, letterSpacing: ".1em", textTransform: "uppercase" }}>Remuneração indicada</div>
                  <div style={{ color: "#14532D", fontSize: "1.05rem", fontWeight: 900, marginTop: ".2rem" }}>{item.salary_min != null ? item.salary_min.toLocaleString("pt-PT") : "—"}{item.salary_max != null ? " – " + item.salary_max.toLocaleString("pt-PT") : ""} CVE</div>
                </div>}
                <div style={{ borderTop: "1px solid #E2E8F0", paddingTop: ".85rem", display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".8rem", flexWrap: "wrap" }}>
                  {existingApplication ? <div style={{ display: "grid", gap: ".25rem" }}>
                    <span style={{ color: "#047857", fontSize: ".82rem", fontWeight: 900 }}>✓ Candidatura enviada</span>
                    <span style={{ color: "#475569", fontSize: ".76rem", fontWeight: 750 }}>Estado: {applicationStatusLabel(existingApplication.status)}</span>
                  </div> : <span style={{ color: "#64748B", fontSize: ".78rem", fontWeight: 650 }}>Candidate-se através do seu currículo profissional</span>}
                  <button type="button" style={existingApplication ? { ...button, background: "#E2E8F0", color: "#475569", cursor: "default" } : { ...button, minHeight: 44, padding: ".7rem 1.1rem", borderRadius: 10, boxShadow: "0 5px 12px rgba(15,118,110,.2)" }}
                    disabled={applying === item.id || Boolean(existingApplication)}
                    onClick={() => void apply(item.id)}>
                    {applying === item.id ? "A enviar candidatura…" : existingApplication ? "Candidatura registada" : user ? "Candidatar-se →" : "Entrar para candidatar-se"}
                  </button>
                </div>
              </div>
            </article>;
          })}
        </div>}
        {user && <section aria-label="As minhas candidaturas" style={{ margin: "0 0 1.2rem", padding: ".95rem", borderRadius: 12, border: "1px solid #CBD5E1", background: "#FFFFFF" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".6rem", flexWrap: "wrap" }}>
            <h3 style={{ margin: 0, color: "#0F172A", fontSize: "1rem" }}>As minhas candidaturas ({applications.length})</h3>
            <span style={{ color: "#64748B", fontSize: ".75rem" }}>Histórico pessoal</span>
          </div>
          {applications.length === 0 ? <p style={{ ...meta, marginTop: ".55rem" }}>Ainda não enviou candidaturas para vagas de empresas.</p> : <div style={{ display: "grid", gap: ".55rem", marginTop: ".7rem" }}>
            {applications.map((application) => <article key={application.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".7rem", flexWrap: "wrap", padding: ".7rem", border: "1px solid #E2E8F0", borderRadius: 9, background: "#F8FAFC" }}>
              <div><strong style={{ color: "#0F172A", fontSize: ".88rem" }}>{application.job_vacancies?.title ?? "Oferta de emprego"}</strong><p style={{ ...meta, marginTop: ".2rem", fontSize: ".75rem" }}>Enviada em {new Date(application.created_at).toLocaleDateString("pt-PT")}</p></div>
              <span style={{ padding: ".3rem .6rem", borderRadius: 999, background: application.status === "hired" ? "#DCFCE7" : application.status === "rejected" ? "#FEE2E2" : "#DBEAFE", color: application.status === "hired" ? "#166534" : application.status === "rejected" ? "#991B1B" : "#1D4ED8", fontSize: ".74rem", fontWeight: 850 }}>{applicationStatusLabel(application.status)}</span>
            </article>)}
          </div>}
        </section>}
        <div style={{ display: "flex", justifyContent: "space-between", gap: ".6rem", alignItems: "center", flexWrap: "wrap", marginBottom: ".65rem" }}>
          <h3 style={{ margin: 0, color: "#0F172A", fontSize: "1rem" }}>Pedidos de trabalhadores ({requests.length})</h3>
          <span style={{ color: "#64748B", fontSize: ".75rem" }}>Pedidos da comunidade</span>
        </div>
        <p style={{ margin: "0 0 .75rem", color: "#475569", fontSize: ".8rem", lineHeight: 1.5 }}>Estes pedidos foram publicados em Procuro & Ofereço e aprovados pela moderação. Alguns autores não identificaram publicamente a empresa ou pessoa responsável.</p>
        {requests.length === 0 ? <p style={meta}>Não existem pedidos ativos de trabalhadores neste momento.</p> : <div style={{ display: "grid", gap: ".7rem" }}>
          {requests.map((item) => <article key={item.id} style={card}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: ".4rem" }}><span style={{ padding: ".22rem .5rem", borderRadius: 999, background: "#DBEAFE", color: "#1D4ED8", fontSize: ".7rem", fontWeight: 850 }}>Pedido da comunidade</span><span style={{ padding: ".22rem .5rem", borderRadius: 999, background: "#E2E8F0", color: "#334155", fontSize: ".7rem", fontWeight: 800 }}>{item.status === "negotiating" ? "Em negociação" : "Ativo"}</span></div>
            <h4 style={title}>{item.title}</h4>
            <p style={meta}>{[item.municipality, item.island].filter(Boolean).join(" · ")}</p>
            <p style={{ margin: 0, color: "#334155", fontSize: ".86rem", lineHeight: 1.55, whiteSpace: "pre-wrap" }}>{item.description}</p>
            {item.show_whatsapp && item.requester_whatsapp && <a href={wa(item.requester_whatsapp)} target="_blank" rel="noreferrer" style={{ display: "inline-flex", justifySelf: "start", padding: ".6rem .85rem", borderRadius: 8, background: "#15803D", color: "#FFFFFF", textDecoration: "none", fontWeight: 850, fontSize: ".82rem" }}>Contactar pelo WhatsApp</a>}
          </article>)}
        </div>}
      </>}
    </section>
  );
}

export default function CandidateCareerPortal({ user, onAuthClick }: Props) {
  const cvSlug = useMemo(() => new URLSearchParams(window.location.search).get("cv"), []);
  const [profile, setProfile] = useState<CandidateProfile | null>(null);
  const [contact, setContact] = useState<CandidateContact>({ user_id: user?.id ?? "", contact_email: user?.email ?? "", contact_phone: "" });
  const [skillsInput, setSkillsInput] = useState("");
  const [languagesInput, setLanguagesInput] = useState("");
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [publicNotFound, setPublicNotFound] = useState(false);
  const publicUrl = profile?.profile_slug ? `${window.location.origin}/?cv=${encodeURIComponent(profile.profile_slug)}` : "";

  async function refreshPhoto(path: string | null) {
    if (!path) { setPhotoUrl(null); return; }
    const { data } = await supabase.storage.from("candidate-cv-photos").createSignedUrl(path, 3600);
    setPhotoUrl(data?.signedUrl ?? null);
  }

  useEffect(() => {
    let active = true;
    async function loadProfile() {
      setLoading(true); setFeedback(""); setPublicNotFound(false);
      const selectFields = "id,user_id,profile_slug,full_name,professional_title,island,professional_summary,experience,education,skills,availability,is_public,photo_path,show_contact_details,public_fields,experience_entries,education_entries,languages,certifications,created_at,updated_at";
      const publicSelectFields = "id,profile_slug,full_name,professional_title,island,professional_summary,experience,education,skills,availability,is_public,photo_path,public_fields,experience_entries,education_entries,languages,certifications,created_at,updated_at";
      if (cvSlug) {
        const { data, error } = await supabase.from("candidate_profiles").select(publicSelectFields).eq("profile_slug", cvSlug).eq("is_public", true).maybeSingle();
        if (!active) return;
        if (error || !data) setPublicNotFound(true);
        else {
          const { data: publicDetails } = await supabase.rpc("get_public_candidate_details", { p_profile_slug: cvSlug });
          const details = publicDetails?.[0] ?? {};
          const publicProfile = { ...data, user_id: "", municipality: details.municipality ?? "", nationality: details.nationality ?? "", birth_date: details.birth_date ?? null, driver_license: details.driver_license ?? "" } as unknown as CandidateProfile;
          setProfile(publicProfile);
          setContact({ user_id: "", contact_email: details.contact_email ?? "", contact_phone: details.contact_phone ?? "" });
          if (data.photo_path) await refreshPhoto(data.photo_path);
        }
        setLoading(false); return;
      }
      if (!user) { setProfile(null); setLoading(false); return; }
      const { data, error } = await supabase.from("candidate_profiles").select(selectFields).eq("user_id", user.id).maybeSingle();
      const { data: privateData, error: privateError } = await supabase.from("candidate_profile_private").select("birth_date,driver_license,nationality,municipality").eq("user_id", user.id).maybeSingle();
      if (!active) return;
      if (error) setFeedback("Não foi possível carregar o seu perfil. Tente novamente.");
      if (privateError) setFeedback("Os dados privados do currículo ainda não estão disponíveis. A configuração da área de privacidade precisa de ser aplicada.");
      const next = data ? { ...data, birth_date: privateData?.birth_date ?? null, driver_license: privateData?.driver_license ?? "", nationality: privateData?.nationality ?? "", municipality: privateData?.municipality ?? "" } as CandidateProfile : emptyProfile(user.id, user.email ?? "");
      if (!next.professional_summary?.trim()) next.professional_summary = DEFAULT_PROFESSIONAL_SUMMARY;
      const { data: ownContact } = await supabase.from("candidate_profile_contacts").select("user_id,contact_email,contact_phone").eq("user_id", user.id).maybeSingle();
      setContact((ownContact as CandidateContact | null) ?? { user_id: user.id, contact_email: user.email ?? "", contact_phone: "" });
      next.experience_entries = next.experience_entries?.length ? next.experience_entries : (next.experience ? [{ role: "", company: "", period: "", description: next.experience }] : [{ role: "", company: "", period: "", description: "" }]);
      next.education_entries = next.education_entries?.length ? next.education_entries : (next.education ? [{ course: next.education, institution: "", period: "" }] : [{ course: "", institution: "", period: "" }]);
      setProfile(next); setSkillsInput((next.skills ?? []).join(", ")); setLanguagesInput((next.languages ?? []).join(", "));
      if (next.photo_path) await refreshPhoto(next.photo_path);
      setLoading(false);
    }
    void loadProfile();
    return () => { active = false; };
  }, [cvSlug, user?.id]);

  async function uploadPhoto(file?: File) {
    if (!user || !profile || !file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) { setFeedback("Escolha uma fotografia JPG, PNG ou WebP."); return; }
    if (file.size > 3 * 1024 * 1024) { setFeedback("A fotografia deve ter no máximo 3 MB."); return; }
    setUploadingPhoto(true); setFeedback("");
    const extension = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
    const path = `${user.id}/profile-photo.${extension}`;
    const { error } = await supabase.storage.from("candidate-cv-photos").upload(path, file, { upsert: true, contentType: file.type });
    setUploadingPhoto(false);    if (error) { setFeedback("Não foi possível carregar a fotografia. Tente novamente."); return; }
    setProfile({ ...profile, photo_path: path });
    await refreshPhoto(path);
    setFeedback("Fotografia carregada. Guarde o currículo para confirmar as alterações.");
  }

  async function saveProfile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user || !profile) return;
    if (profile.full_name.trim().length < 2 || profile.professional_title.trim().length < 2) { setFeedback("Preencha o nome completo e a profissão."); return; }
    if (contact.contact_email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.contact_email)) { setFeedback("Introduza um endereço de email válido."); return; }
    setSaving(true); setFeedback("");
    const slug = profile.profile_slug || `${slugify(profile.full_name) || "profissional"}-${user.id.slice(0, 6)}`;
    const experiences = (profile.experience_entries ?? []).filter((x) => x.role || x.company || x.period || x.description);
    const educations = (profile.education_entries ?? []).filter((x) => x.course || x.institution || x.period);
    const payload = {
      user_id: user.id, profile_slug: slug, full_name: profile.full_name.trim(), professional_title: profile.professional_title.trim(),
      island: profile.island, professional_summary: (profile.professional_summary || DEFAULT_PROFESSIONAL_SUMMARY).trim(),
      experience: experiences.map((x) => [x.role, x.company, x.period, x.description].filter(Boolean).join(" · ")).join("\n\n"),
      education: educations.map((x) => [x.course, x.institution, x.period].filter(Boolean).join(" · ")).join("\n"),
      experience_entries: experiences, education_entries: educations,
      skills: skillsInput.split(",").map((x) => x.trim()).filter(Boolean).slice(0, 30),
      languages: languagesInput.split(",").map((x) => x.trim()).filter(Boolean).slice(0, 20),
      availability: profile.availability, is_public: profile.is_public,
      photo_path: profile.photo_path, show_contact_details: profile.show_contact_details,
      public_fields: profile.public_fields ?? [], certifications: profile.certifications.trim(),
      updated_at: new Date().toISOString(),
    };
    const { data, error } = await supabase.from("candidate_profiles").upsert(payload, { onConflict: "user_id" }).select("*").single();
    if (!error && data) {
      const { error: privateError } = await supabase.from("candidate_profile_private").upsert({
        user_id: user.id, birth_date: profile.birth_date || null, driver_license: profile.driver_license.trim(), nationality: profile.nationality.trim(), municipality: profile.municipality.trim(), updated_at: new Date().toISOString(),
      }, { onConflict: "user_id" });
      if (privateError) { setSaving(false); setFeedback("O currículo foi guardado, mas não foi possível guardar os dados pessoais privados. Tente novamente."); return; }
      const { error: contactError } = await supabase.from("candidate_profile_contacts").upsert({ user_id: user.id, contact_email: contact.contact_email.trim(), contact_phone: contact.contact_phone.trim(), updated_at: new Date().toISOString() }, { onConflict: "user_id" });
      if (contactError) { setSaving(false); setFeedback("O currículo foi guardado, mas não foi possível guardar os contactos. Tente novamente."); return; }
    }
    setSaving(false);
    if (error || !data) { setFeedback(error?.code === "23505" ? "Este endereço de currículo já está em uso." : "Não foi possível guardar o currículo. Verifique os dados e tente novamente."); return; }
    setProfile({ ...profile, ...data, birth_date: profile.birth_date, driver_license: profile.driver_license } as CandidateProfile); setSkillsInput((data.skills ?? []).join(", ")); setLanguagesInput((data.languages ?? []).join(", "));
    if (data.photo_path) await refreshPhoto(data.photo_path);
    setFeedback("Currículo guardado com sucesso.");
  }

  if (loading) return <div role="status" style={{ padding: "2rem", color: "#CBD5E1" }}>A preparar Talentos & Carreiras…</div>;
  if (cvSlug) {
    if (publicNotFound || !profile) return <section style={{ maxWidth: 760, margin: "2rem auto", padding: "2rem", borderRadius: 16, background: "#111D31", color: "#F8FAFC" }}><h1>Currículo não encontrado</h1><p>Este currículo não existe ou o candidato ainda não autorizou a sua divulgação pública.</p><button style={secondaryButton} onClick={() => { window.location.href = "/"; }}>Voltar ao início</button></section>;
    return <CandidatePublicCV profile={profile} photoUrl={photoUrl} contact={contact} />;
  }
  if (!user) return (
    <>
      <CareerOpportunityBoard user={user} onAuthClick={onAuthClick} />
      <section style={{ maxWidth: 920, margin: "1rem auto", padding: "clamp(1.1rem,4vw,2rem)", borderRadius: 18, border: "1px solid #D7E1EC", background: "#FFFFFF", color: "#0F172A" }}>
      <span style={{ color: "#0F766E", fontSize: ".72rem", fontWeight: 900, letterSpacing: ".13em" }}>CABOVERDE CONECTA · TALENTOS & CARREIRAS</span>
      <h1 style={{ margin: ".45rem 0", fontSize: "clamp(1.7rem,4vw,2.5rem)" }}>O seu talento merece ser encontrado.</h1>
      <p style={{ color: "#475569", lineHeight: 1.65, maxWidth: 680 }}>Crie gratuitamente o seu perfil profissional, partilhe um currículo digital e apresente as suas competências às empresas de Cabo Verde.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: ".7rem", margin: "1.2rem 0" }}>
        {["Currículo profissional estruturado","Fotografia tipo passe 4 × 4","Email e telemóvel no currículo","PDF pronto para entregar às empresas"].map((item) => <div key={item} style={{ padding: ".85rem", borderRadius: 10, background: "#F1F5F9", border: "1px solid #E2E8F0", color: "#1E293B", fontWeight: 750, fontSize: ".85rem" }}>✓ {item}</div>)}
      </div>
      <button type="button" style={primaryButton} onClick={onAuthClick}>Entrar / Criar conta gratuitamente</button>
      <p style={{ color: "#64748B", fontSize: ".75rem", marginTop: ".9rem" }}>O perfil começa privado. Só será divulgado se autorizar expressamente.</p>
      </section>
    </>
  );
  if (!profile) return null;

  const updateExperience = (index: number, key: keyof ExperienceEntry, value: string) => setProfile({ ...profile, experience_entries: profile.experience_entries.map((entry, i) => i === index ? { ...entry, [key]: value } : entry) });
  const updateEducation = (index: number, key: keyof EducationEntry, value: string) => setProfile({ ...profile, education_entries: profile.education_entries.map((entry, i) => i === index ? { ...entry, [key]: value } : entry) });
  const formSection = (title: string, description?: string) => <div style={{ marginTop: ".4rem" }}><h2 style={{ margin: 0, color: "#0F172A", fontSize: "1rem", fontWeight: 900 }}>{title}</h2>{description && <p style={{ margin: ".25rem 0 0", color: "#64748B", fontSize: ".78rem" }}>{description}</p>}<div style={{ height: 1, background: "#E2E8F0", marginTop: ".7rem" }} /></div>;
  const visibilityFields = [
    ["contact_email", "Email de contacto"], ["contact_phone", "Telemóvel / WhatsApp"],
    ["birth_date", "Data de nascimento"], ["nationality", "Nacionalidade"],
    ["driver_license", "Carta de condução"], ["municipality", "Concelho / localidade"],
  ] as const;
  const visibilityControl = (field: string, label: string) => {
    const isPublic = (profile.public_fields ?? []).includes(field);
    return <label key={field} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: ".8rem", padding: ".75rem .85rem", border: "1px solid #CBD5E1", borderRadius: 9, background: "#FFFFFF", color: "#1E293B", fontSize: ".83rem", fontWeight: 750 }}>
      <span>{label}</span>
      <span style={{ display: "flex", alignItems: "center", gap: ".45rem", whiteSpace: "nowrap", color: isPublic ? "#166534" : "#64748B", fontSize: ".75rem", fontWeight: 850 }}>
        <input type="checkbox" checked={isPublic} onChange={(e) => setProfile({ ...profile, public_fields: e.target.checked ? [...(profile.public_fields ?? []), field] : (profile.public_fields ?? []).filter((item) => item !== field) })} style={{ accentColor: "#0F766E" }} />
        {isPublic ? "Público" : "Privado"}
      </span>
    </label>;
  };

  return (
    <section className="candidate-career-portal" style={{ maxWidth: 1080, margin: "1rem auto", padding: "clamp(1rem,3vw,1.7rem)", borderRadius: 18, border: "1px solid #D7E1EC", background: "#F8FAFC", color: "#0F172A" }}>
      <CareerOpportunityBoard user={user} onAuthClick={onAuthClick} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap", marginBottom: "1.2rem" }}>
        <div><span style={{ color: "#0F766E", fontSize: ".72rem", fontWeight: 900, letterSpacing: ".13em" }}>TALENTOS & CARREIRAS</span><h1 style={{ margin: ".35rem 0", fontSize: "clamp(1.55rem,4vw,2.2rem)", color: "#0F172A" }}>Construa o seu currículo profissional</h1><p style={{ margin: 0, color: "#475569", lineHeight: 1.55 }}>Preencha os campos. O CaboVerde Conecta organiza automaticamente tudo num currículo formal pronto para entregar.</p></div>
        <span style={{ padding: ".42rem .65rem", borderRadius: 999, background: profile.is_public ? "#DCFCE7" : "#FEF3C7", color: profile.is_public ? "#166534" : "#92400E", fontSize: ".75rem", fontWeight: 850 }}>{profile.is_public ? "Perfil público" : "Perfil privado"}</span>
      </div>
      <form onSubmit={saveProfile} style={{ display: "grid", gap: "1.05rem" }}>
        {formSection("1. Dados pessoais e contactos", "Informações essenciais para as empresas entrarem em contacto consigo.")}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: ".8rem" }}>
          <label style={labelStyle}>Nome completo *<input required minLength={2} maxLength={120} style={{ ...fieldStyle, display: "block", marginTop: ".38rem" }} value={profile.full_name} onChange={(e) => setProfile({ ...profile, full_name: e.target.value })} placeholder="Nome e apelido" /></label>
          <label style={labelStyle}>Profissão / função pretendida *<input required minLength={2} maxLength={120} style={{ ...fieldStyle, display: "block", marginTop: ".38rem" }} value={profile.professional_title} onChange={(e) => setProfile({ ...profile, professional_title: e.target.value })} placeholder="Ex.: Técnico de contabilidade" /></label>
          <label style={labelStyle}>Email de contacto<input type="email" maxLength={254} style={{ ...fieldStyle, display: "block", marginTop: ".38rem" }} value={contact.contact_email} onChange={(e) => setContact({ ...contact, contact_email: e.target.value })} placeholder="nome@email.com" /></label>
          <label style={labelStyle}>Telemóvel<input type="tel" maxLength={40} style={{ ...fieldStyle, display: "block", marginTop: ".38rem" }} value={contact.contact_phone} onChange={(e) => setContact({ ...contact, contact_phone: e.target.value })} placeholder="+238 000 00 00" /></label>
          <label style={labelStyle}>Ilha<select style={{ ...fieldStyle, display: "block", marginTop: ".38rem" }} value={profile.island} onChange={(e) => setProfile({ ...profile, island: e.target.value })}><option value="">Selecionar ilha</option>{islands.map((x) => <option key={x} value={x}>{x}</option>)}</select></label>
          <label style={labelStyle}>Concelho / localidade<input maxLength={80} style={{ ...fieldStyle, display: "block", marginTop: ".38rem" }} value={profile.municipality} onChange={(e) => setProfile({ ...profile, municipality: e.target.value })} placeholder="Ex.: Tarrafal" /></label>
          <label style={labelStyle}>Data de nascimento <span style={{ color: "#64748B", fontWeight: 500 }}>(privada; não aparece no currículo público)</span><input type="date" style={{ ...fieldStyle, display: "block", marginTop: ".38rem" }} value={profile.birth_date ?? ""} onChange={(e) => setProfile({ ...profile, birth_date: e.target.value || null })} /></label>
          <label style={labelStyle}>Nacionalidade<input maxLength={80} style={{ ...fieldStyle, display: "block", marginTop: ".38rem" }} value={profile.nationality} onChange={(e) => setProfile({ ...profile, nationality: e.target.value })} /></label>
          <label style={labelStyle}>Carta de condução <span style={{ color: "#64748B", fontWeight: 500 }}>(privada; não aparece no currículo público)</span><input maxLength={120} style={{ ...fieldStyle, display: "block", marginTop: ".38rem" }} value={profile.driver_license} onChange={(e) => setProfile({ ...profile, driver_license: e.target.value })} placeholder="Ex.: Categoria B (opcional)" /></label>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,280px))", gap: "1rem", alignItems: "start" }}>
          <div>
            <label style={labelStyle}>Fotografia tipo passe 4 × 4</label>
            <div style={{ width: 160, height: 160, border: "1px dashed #94A3B8", borderRadius: 10, background: "#E2E8F0", display: "grid", placeItems: "center", overflow: "hidden" }}>
              {photoUrl ? <img src={photoUrl} alt="Pré-visualização da fotografia 4 por 4" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <span style={{ color: "#64748B", fontSize: ".75rem", textAlign: "center", padding: 12 }}>Pré-visualização 4 × 4</span>}
            </div>
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => void uploadPhoto(e.target.files?.[0])} style={{ display: "block", maxWidth: 260, marginTop: ".6rem", color: "#334155", fontSize: ".78rem" }} />
            <p style={{ color: "#64748B", fontSize: ".72rem", lineHeight: 1.45 }}>JPG, PNG ou WebP · máximo 3 MB. A imagem será enquadrada em formato quadrado no currículo.</p>
            {uploadingPhoto && <p role="status" style={{ color: "#0F766E", fontSize: ".8rem" }}>A carregar fotografia…</p>}
          </div>
        </div>
        {formSection("2. Perfil profissional")}
        <label style={labelStyle}>Resumo / objetivo profissional<textarea maxLength={1600} rows={4} style={{ ...fieldStyle, display: "block", marginTop: ".38rem", resize: "vertical" }} value={profile.professional_summary} onChange={(e) => setProfile({ ...profile, professional_summary: e.target.value })} placeholder="Apresente-se em 4 a 6 linhas: experiência, principais qualidades e o tipo de oportunidade que procura." /></label>
        {formSection("3. Experiência profissional", "Adicione cada emprego ou experiência separadamente, começando pela mais recente.")}
        {profile.experience_entries.map((entry, index) => <div key={index} style={{ padding: "1rem", border: "1px solid #CBD5E1", borderRadius: 12, background: "#FFFFFF", display: "grid", gap: ".7rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: ".5rem", alignItems: "center" }}><strong style={{ color: "#0F172A", fontSize: ".85rem" }}>Experiência {index + 1}</strong>{profile.experience_entries.length > 1 && <button type="button" style={{ ...secondaryButton, minHeight: 32, padding: ".3rem .55rem", color: "#B91C1C" }} onClick={() => setProfile({ ...profile, experience_entries: profile.experience_entries.filter((_, i) => i !== index) })}>Remover</button>}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: ".7rem" }}>
            <label style={labelStyle}>Cargo / função<input style={{ ...fieldStyle, display: "block", marginTop: ".3rem" }} value={entry.role} onChange={(e) => updateExperience(index, "role", e.target.value)} placeholder="Ex.: Assistente administrativo" /></label>
            <label style={labelStyle}>Empresa / entidade<input style={{ ...fieldStyle, display: "block", marginTop: ".3rem" }} value={entry.company} onChange={(e) => updateExperience(index, "company", e.target.value)} placeholder="Nome da empresa" /></label>
            <label style={labelStyle}>Período<input style={{ ...fieldStyle, display: "block", marginTop: ".3rem" }} value={entry.period} onChange={(e) => updateExperience(index, "period", e.target.value)} placeholder="Ex.: 2022 – 2025" /></label>
          </div>
          <label style={labelStyle}>Principais tarefas e responsabilidades<textarea rows={3} style={{ ...fieldStyle, display: "block", marginTop: ".3rem", resize: "vertical" }} value={entry.description} onChange={(e) => updateExperience(index, "description", e.target.value)} placeholder="Descreva as funções e resultados mais relevantes." /></label>
        </div>)}
        <div><button type="button" style={secondaryButton} onClick={() => setProfile({ ...profile, experience_entries: [...profile.experience_entries, { role: "", company: "", period: "", description: "" }] })}>+ Adicionar experiência</button></div>
        {formSection("4. Formação académica e profissional")}
        {profile.education_entries.map((entry, index) => <div key={index} style={{ padding: "1rem", border: "1px solid #CBD5E1", borderRadius: 12, background: "#FFFFFF", display: "grid", gap: ".7rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: ".5rem", alignItems: "center" }}><strong style={{ color: "#0F172A", fontSize: ".85rem" }}>Formação {index + 1}</strong>{profile.education_entries.length > 1 && <button type="button" style={{ ...secondaryButton, minHeight: 32, padding: ".3rem .55rem", color: "#B91C1C" }} onClick={() => setProfile({ ...profile, education_entries: profile.education_entries.filter((_, i) => i !== index) })}>Remover</button>}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: ".7rem" }}>
            <label style={labelStyle}>Curso / habilitação<input style={{ ...fieldStyle, display: "block", marginTop: ".3rem" }} value={entry.course} onChange={(e) => updateEducation(index, "course", e.target.value)} placeholder="Ex.: 12.º ano, Gestão" /></label>
            <label style={labelStyle}>Escola / instituição<input style={{ ...fieldStyle, display: "block", marginTop: ".3rem" }} value={entry.institution} onChange={(e) => updateEducation(index, "institution", e.target.value)} placeholder="Nome da instituição" /></label>
            <label style={labelStyle}>Ano / período<input style={{ ...fieldStyle, display: "block", marginTop: ".3rem" }} value={entry.period} onChange={(e) => updateEducation(index, "period", e.target.value)} placeholder="Ex.: 2018 – 2021" /></label>
          </div>
        </div>)}
        <div><button type="button" style={secondaryButton} onClick={() => setProfile({ ...profile, education_entries: [...profile.education_entries, { course: "", institution: "", period: "" }] })}>+ Adicionar formação</button></div>
        {formSection("5. Competências, idiomas e certificados")}
        <label style={labelStyle}>Competências (separadas por vírgulas)<input style={{ ...fieldStyle, display: "block", marginTop: ".38rem" }} value={skillsInput} onChange={(e) => setSkillsInput(e.target.value)} placeholder="Ex.: Excel, atendimento, eletricidade, gestão de equipa" /></label>
        <label style={labelStyle}>Idiomas (separados por vírgulas)<input style={{ ...fieldStyle, display: "block", marginTop: ".38rem" }} value={languagesInput} onChange={(e) => setLanguagesInput(e.target.value)} placeholder="Ex.: Português (fluente), Crioulo, Inglês (intermédio)" /></label>
        <label style={labelStyle}>Cursos complementares e certificações<textarea rows={3} maxLength={2000} style={{ ...fieldStyle, display: "block", marginTop: ".38rem", resize: "vertical" }} value={profile.certifications} onChange={(e) => setProfile({ ...profile, certifications: e.target.value })} placeholder="Formações adicionais, certificados e qualificações relevantes." /></label>
        {formSection("6. Disponibilidade e privacidade")}
        <label style={labelStyle}>Disponibilidade<select style={{ ...fieldStyle, display: "block", marginTop: ".38rem" }} value={profile.availability} onChange={(e) => setProfile({ ...profile, availability: e.target.value as CandidateProfile["availability"] })}><option value="available">Disponível para oportunidades</option><option value="employed">Atualmente empregado(a)</option><option value="not_looking">Não procuro emprego neste momento</option></select></label>
        <div style={{ padding: ".9rem", borderRadius: 10, border: "1px solid #CBD5E1", background: "#F1F5F9" }}>
          <strong style={{ display: "block", color: "#0F172A", marginBottom: ".3rem", fontSize: ".9rem" }}>Escolha campo por campo o que pretende mostrar</strong>
          <p style={{ margin: "0 0 .75rem", color: "#475569", fontSize: ".78rem", lineHeight: 1.5 }}>Cada decisão é sua. Ative a opção para tornar o campo público ou deixe-a desativada para manter o dado privado. Pode alterar estas escolhas sempre que quiser.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: ".55rem" }}>{visibilityFields.map(([field, label]) => visibilityControl(field, label))}</div>
        </div>
        <label style={{ display: "flex", alignItems: "flex-start", gap: ".65rem", padding: ".9rem", borderRadius: 10, border: "1px solid #CBD5E1", background: "#FFFFFF", color: "#334155", lineHeight: 1.5, fontSize: ".84rem" }}>
          <input type="checkbox" checked={profile.is_public} onChange={(e) => setProfile({ ...profile, is_public: e.target.checked })} style={{ marginTop: ".2rem", accentColor: "#0F766E" }} />
          <span><strong style={{ color: "#0F172A" }}>Autorizo a publicação do meu currículo.</strong> Ao ativar, qualquer pessoa com o link poderá consultar o meu perfil e a fotografia. Pode retirar esta autorização quando quiser.</span>
        </label>
        {feedback && <div role="status" style={{ padding: ".8rem .9rem", borderRadius: 9, background: feedback.includes("sucesso") || feedback.includes("carregada") ? "#DCFCE7" : "#FEE2E2", border: "1px solid #CBD5E1", color: "#1E293B" }}>{feedback}</div>}
        <div style={{ display: "flex", flexWrap: "wrap", gap: ".65rem" }}>
          <button type="submit" disabled={saving || uploadingPhoto} style={{ ...primaryButton, opacity: saving || uploadingPhoto ? .65 : 1 }}>{saving ? "A guardar…" : "Guardar currículo"}</button>
          {profile.profile_slug && <button type="button" style={secondaryButton} onClick={() => window.print()}>Guardar PDF profissional</button>}
          {profile.profile_slug && profile.is_public && <button type="button" style={secondaryButton} onClick={() => window.open(publicUrl, "_blank", "noopener,noreferrer")}>Ver currículo público</button>}
          {profile.profile_slug && profile.is_public && <button type="button" style={secondaryButton} onClick={() => { void navigator.clipboard.writeText(publicUrl).then(() => setFeedback("Link do currículo copiado."), () => setFeedback("Não foi possível copiar automaticamente. Copie o endereço apresentado abaixo.")); }}>Copiar link</button>}
        </div>
        {profile.profile_slug && profile.is_public && <div style={{ padding: ".85rem", borderRadius: 10, background: "#ECFDF5", border: "1px solid #A7F3D0" }}><span style={{ display: "block", color: "#047857", fontSize: ".74rem", fontWeight: 850, marginBottom: ".35rem" }}>LINK PÚBLICO DO SEU CURRÍCULO</span><a href={publicUrl} target="_blank" rel="noreferrer" style={{ color: "#0F172A", overflowWrap: "anywhere", fontSize: ".86rem" }}>{publicUrl}</a></div>}
      </form>
      <div className="candidate-cv-print-only" style={{ display: "none" }}><CandidatePublicCV profile={profile} photoUrl={photoUrl} contact={contact} isOwner /></div>
      <style>{"@page { size: A4; margin: 0; } @media print { html, body, #root { width: 210mm !important; height: auto !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: visible !important; } body * { visibility: hidden !important; } #root { position: relative !important; } .candidate-career-portal { position: static !important; max-width: none !important; margin: 0 !important; padding: 0 !important; border: 0 !important; background: transparent !important; } .candidate-career-portal > :not(.candidate-cv-print-only):not(style) { display: none !important; } .candidate-cv-print-only, .candidate-cv-print-only * { visibility: visible !important; } .candidate-cv-print-only { display: block !important; position: absolute !important; top: 0 !important; left: 0 !important; width: 210mm !important; height: auto !important; margin: 0 !important; padding: 0 !important; overflow: visible !important; } .candidate-cv-print-only .candidate-cv-print-root { position: relative !important; inset: auto !important; width: 210mm !important; max-width: none !important; min-height: 0 !important; height: auto !important; margin: 0 !important; box-shadow: none !important; border: 0 !important; grid-template-columns: 65mm 1fr !important; align-items: start !important; align-content: start !important; overflow: visible !important; } .candidate-cv-print-only .cv-main { display: block !important; align-self: start !important; padding: 5mm 12mm 12mm !important; margin: 0 !important; } .candidate-cv-print-only .cv-sidebar { padding: 14mm 8mm !important; } .candidate-cv-print-only .cv-summary-final { margin-top: 22px !important; break-inside: auto !important; page-break-inside: auto !important; } .candidate-cv-print-only .candidate-cv-print-actions, .candidate-cv-print-only .candidate-cv-print-footer { display: none !important; } }"}</style>
    </section>
  );
}