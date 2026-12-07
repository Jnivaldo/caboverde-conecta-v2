import React, { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

type Props = { user: User | null; onAuthClick: () => void };
type Company = {
  id: string; owner_user_id: string; company_name: string; sector: string; island: string;
  municipality: string; website: string; description: string; contact_email: string; contact_phone: string;
};
type Vacancy = {
  id: string; company_id: string; title: string; category: string; description: string;
  island: string; municipality: string; employment_type: string; salary_min: number | null;
  salary_max: number | null; status: "draft" | "published" | "closed"; expires_at: string | null;
  created_at: string;
};
type Candidate = {
  profile_slug: string; full_name: string; professional_title: string; island: string; municipality: string | null;
  professional_summary: string; skills: string[]; availability: string;
  experience_entries: Array<{ role?: string; company?: string; period?: string; description?: string }>;
  education_entries: Array<{ course?: string; institution?: string; period?: string }>;
  languages: string[]; certifications: string;
};
type Application = {
  id: string; vacancy_id: string; candidate_user_id: string; cover_note: string; status: string;
  created_at: string; job_vacancies?: { title?: string; company_id?: string } | null;
  candidate?: { full_name?: string; professional_title?: string; profile_slug?: string } | null;
};

const islands = ["Santiago", "São Vicente", "Sal", "Boa Vista", "Santo Antão", "Fogo", "Maio", "São Nicolau", "Brava"];
const input: React.CSSProperties = { width: "100%", minWidth: 0, boxSizing: "border-box", padding: ".78rem .9rem", border: "1px solid #CBD5E1", borderRadius: 10, background: "#FFFFFF", color: "#0F172A", font: "inherit" };
const label: React.CSSProperties = { display: "block", marginBottom: 6, color: "#1E293B", fontSize: ".82rem", fontWeight: 800 };
const primary: React.CSSProperties = { minHeight: 42, border: 0, borderRadius: 9, padding: ".68rem 1rem", background: "#0F766E", color: "#FFFFFF", fontWeight: 850, cursor: "pointer" };
const secondary: React.CSSProperties = { minHeight: 40, border: "1px solid #CBD5E1", borderRadius: 9, padding: ".6rem .85rem", background: "#FFFFFF", color: "#0F172A", fontWeight: 750, cursor: "pointer" };
const card: React.CSSProperties = { background: "#FFFFFF", border: "1px solid #D8E1EB", borderRadius: 14, padding: "1.05rem", boxShadow: "0 5px 18px rgba(15,23,42,.045)" };
const muted: React.CSSProperties = { color: "#64748B", fontSize: ".9rem", lineHeight: 1.55 };
const emptyCompany = (user: User): Company => ({
  id: "", owner_user_id: user.id, company_name: "", sector: "", island: "", municipality: "",
  website: "", description: "", contact_email: user.email ?? "", contact_phone: "",
});
const statusLabel = (s: string) => ({ draft: "Rascunho", published: "Publicada", closed: "Encerrada", submitted: "Recebida", under_review: "Em análise", shortlisted: "Pré-selecionada", rejected: "Não selecionada", hired: "Contratado(a)" }[s] || s);

export default function EmployerRecruiterPortal({ user, onAuthClick }: Props) {
  const [tab, setTab] = useState<"company" | "vacancies" | "candidates" | "applications">("company");
  const [company, setCompany] = useState<Company | null>(null);
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [schemaMissing, setSchemaMissing] = useState(false);
  const [search, setSearch] = useState("");
  const [island, setIsland] = useState("");
  const [municipality, setMunicipality] = useState("");
  const [availability, setAvailability] = useState("");
  const [editingId, setEditingId] = useState("");
  const [vacancyForm, setVacancyForm] = useState({
    title: "", category: "", description: "", island: "", municipality: "",
    employment_type: "Tempo inteiro", salary_min: "", salary_max: "", expires_at: "",
  });

  async function loadWorkspace() {
    if (!user) { setLoading(false); return; }
    setLoading(true); setFeedback(""); setSchemaMissing(false);
    const { data: companyData, error: companyError } = await supabase.from("employer_companies").select("*").eq("owner_user_id", user.id).maybeSingle();
    if (companyError) {
      setSchemaMissing(companyError.code === "42P01" || companyError.code === "PGRST205" || /does not exist|schema cache/i.test(companyError.message));
      setFeedback("A estrutura da área de empresas ainda precisa de ser ativada na base de dados. O perfil e os anúncios existentes não foram alterados.");
      setCompany(emptyCompany(user)); setLoading(false); return;
    }
    const nextCompany = (companyData as Company | null) ?? emptyCompany(user);
    setCompany(nextCompany);
    if (nextCompany.id) {
      const [vacancyResult, applicationResult] = await Promise.all([
        supabase.from("job_vacancies").select("*").eq("company_id", nextCompany.id).order("created_at", { ascending: false }),
        supabase.from("job_applications").select("id,vacancy_id,candidate_user_id,cover_note,status,created_at,job_vacancies(title,company_id)").order("created_at", { ascending: false }),
      ]);
      if (vacancyResult.error) setFeedback("Não foi possível carregar as ofertas: " + vacancyResult.error.message);
      else setVacancies((vacancyResult.data ?? []) as Vacancy[]);
      if (applicationResult.error) {
        setFeedback((current) => current || "Não foi possível carregar as candidaturas: " + applicationResult.error.message);
        setApplications([]);
      } else {
        // RLS limits this result to vacancies owned by the signed-in company.
        // Candidate identity is shown only when the candidate has a public CV.
        const ownedApplications = (applicationResult.data ?? []).filter((a: any) => a.job_vacancies?.company_id === nextCompany.id) as Application[];
        const candidateIds = [...new Set(ownedApplications.map((a) => a.candidate_user_id))];
        if (candidateIds.length > 0) {
          const { data: publicProfiles, error: profileError } = await supabase
            .from("candidate_profiles")
            .select("user_id,full_name,professional_title,profile_slug")
            .in("user_id", candidateIds)
            .eq("is_public", true);
          const profilesByUser = new Map((publicProfiles ?? []).map((p: any) => [p.user_id, p]));
          setApplications(ownedApplications.map((application) => ({
            ...application,
            candidate: profilesByUser.get(application.candidate_user_id) ?? null,
          })));
          if (profileError) setFeedback((current) => current || "As candidaturas foram carregadas, mas não foi possível consultar os perfis públicos dos candidatos.");
        } else {
          setApplications([]);
        }
      }
    } else { setVacancies([]); setApplications([]); }
    setLoading(false);
  }

  useEffect(() => { void loadWorkspace(); }, [user?.id]);

  async function saveCompany(event: React.FormEvent) {
    event.preventDefault();
    if (!user || !company) return;
    setSaving(true); setFeedback("");
    const { id, ...companyFields } = company;
    const payload = { ...companyFields, owner_user_id: user.id, updated_at: new Date().toISOString() };
    if (id) Object.assign(payload, { id });
    const { data, error } = await supabase.from("employer_companies").upsert(payload, { onConflict: "owner_user_id" }).select("*").single();
    if (error) setFeedback("Não foi possível guardar o perfil da empresa: " + error.message);
    else { setCompany(data as Company); setFeedback("Perfil da empresa guardado com sucesso."); }
    setSaving(false);
  }

  function resetVacancy() {
    setEditingId("");
    setVacancyForm({ title: "", category: "", description: "", island: company?.island ?? "", municipality: company?.municipality ?? "", employment_type: "Tempo inteiro", salary_min: "", salary_max: "", expires_at: "" });
  }

  async function saveVacancy(event: React.FormEvent) {
    event.preventDefault();
    if (!user || !company?.id) { setFeedback("Guarde primeiro o perfil da empresa."); return; }
    setSaving(true); setFeedback("");
    const payload = {
      company_id: company.id, created_by: user.id, title: vacancyForm.title.trim(), category: vacancyForm.category.trim(),
      description: vacancyForm.description.trim(), island: vacancyForm.island, municipality: vacancyForm.municipality.trim(),
      employment_type: vacancyForm.employment_type,
      salary_min: vacancyForm.salary_min ? Number(vacancyForm.salary_min) : null,
      salary_max: vacancyForm.salary_max ? Number(vacancyForm.salary_max) : null,
      expires_at: vacancyForm.expires_at || null, updated_at: new Date().toISOString(),
    };
    const query = editingId
      ? supabase.from("job_vacancies").update(payload).eq("id", editingId).eq("company_id", company.id)
      : supabase.from("job_vacancies").insert(payload);
    const { error } = await query;
    if (error) setFeedback("Não foi possível guardar a oferta: " + error.message);
    else { setFeedback("Oferta guardada como rascunho. Pode publicá-la quando estiver pronta."); resetVacancy(); await loadWorkspace(); }
    setSaving(false);
  }

  async function setVacancyStatus(vacancy: Vacancy, status: Vacancy["status"]) {
    setFeedback("");
    const { error } = await supabase.from("job_vacancies").update({ status, updated_at: new Date().toISOString() }).eq("id", vacancy.id);
    if (error) setFeedback("Não foi possível atualizar a oferta: " + error.message);
    else await loadWorkspace();
  }

  async function searchCandidates(event?: React.FormEvent) {
    event?.preventDefault();
    if (!company?.id) {
      setCandidates([]);
      setFeedback("Para consultar o Banco de Currículos, guarde primeiro o perfil da sua empresa.");
      return;
    }
    setSaving(true); setFeedback("");
    // Select only the public CV fields. Municipality and contact details live in
    // private tables and are retrieved only through the consent-aware RPC.
    const publicFields = "profile_slug,full_name,professional_title,island,professional_summary,skills,availability,experience_entries,education_entries,languages,certifications";
    let query = supabase.from("candidate_profiles").select(publicFields).eq("is_public", true).order("updated_at", { ascending: false }).limit(200);
    if (island) query = query.eq("island", island);
    if (availability) query = query.eq("availability", availability);
    const { data, error } = await query;
    if (error) {
      setFeedback("Não foi possível pesquisar currículos públicos: " + error.message);
      setCandidates([]);
      setSaving(false);
      return;
    }
    const term = search.trim().toLocaleLowerCase("pt-PT");
    const requestedMunicipality = municipality.trim().toLocaleLowerCase("pt-PT");
    const enriched = await Promise.all((data ?? []).map(async (candidate: any) => {
      const { data: details } = await supabase.rpc("get_public_candidate_details", { p_profile_slug: candidate.profile_slug });
      const allowedDetails = Array.isArray(details) ? details[0] : details;
      return { ...candidate, municipality: allowedDetails?.municipality ?? null } as Candidate;
    }));
    const filtered = enriched.filter((candidate) => {
      const matchesMunicipality = !requestedMunicipality || (candidate.municipality ?? "").toLocaleLowerCase("pt-PT").includes(requestedMunicipality);
      const searchable = [candidate.full_name, candidate.professional_title, candidate.professional_summary, ...(candidate.skills ?? [])].join(" ").toLocaleLowerCase("pt-PT");
      return matchesMunicipality && (!term || searchable.includes(term));
    });
    setCandidates(filtered);
    setFeedback(filtered.length === 0 ? "Não foram encontrados currículos públicos com estes critérios." : `${filtered.length} currículo(s) público(s) encontrado(s).`);
    setSaving(false);
  }

  async function updateApplicationStatus(application: Application, status: string) {
    const { error } = await supabase.from("job_applications").update({ status, updated_at: new Date().toISOString() }).eq("id", application.id);
    if (error) setFeedback("Não foi possível atualizar a candidatura: " + error.message);
    else { setFeedback("Estado da candidatura atualizado."); await loadWorkspace(); }
  }

  if (!user) return (
    <section style={{ ...card, maxWidth: 760, margin: "2rem auto", textAlign: "center" }}>
      <div style={{ color: "#0F766E", fontWeight: 900, letterSpacing: ".12em", fontSize: ".75rem" }}>ÁREA PROFISSIONAL</div>
      <h1 style={{ color: "#0F172A", fontSize: "1.8rem", margin: ".5rem 0" }}>Empresas & Recrutadores</h1>
      <p style={muted}>Entre na sua conta para criar o perfil da empresa, publicar oportunidades e acompanhar candidaturas.</p>
      <button type="button" style={primary} onClick={onAuthClick}>Entrar ou criar conta</button>
    </section>
  );

  const tabs = [
    ["company", "Perfil da empresa"], ["vacancies", "Ofertas de emprego"],
    ["candidates", "Banco de Currículos"], ["applications", "Candidaturas"],
  ] as const;

  return (
    <section style={{ maxWidth: 1120, margin: "1.5rem auto 3rem", padding: "0 1rem", color: "#0F172A" }}>
      <header style={{ ...card, background: "linear-gradient(120deg,#10253B,#173E50)", color: "#FFFFFF", border: "1px solid #294A60", padding: "1.4rem" }}>
        <div style={{ color: "#5EEAD4", fontSize: ".72rem", fontWeight: 900, letterSpacing: ".14em" }}>TALENTOS & CARREIRAS CV</div>
        <h1 style={{ color: "#FFFFFF", margin: ".35rem 0", fontSize: "clamp(1.5rem,3vw,2.15rem)", fontWeight: 900 }}>Empresas & Recrutadores</h1>
        <p style={{ color: "#D6E5EE", margin: 0, lineHeight: 1.55 }}>Encontre profissionais, divulgue oportunidades e acompanhe candidaturas num único espaço.</p>
      </header>

      <div style={{ display: "flex", flexWrap: "wrap", gap: ".55rem", margin: "1rem 0" }}>
        {tabs.map(([key, title]) => <button key={key} type="button" onClick={() => { setTab(key); if (key === "candidates" && company?.id) void searchCandidates(); }} style={{ ...secondary, background: tab === key ? "#0F766E" : "#FFFFFF", color: tab === key ? "#FFFFFF" : "#0F172A", borderColor: tab === key ? "#0F766E" : "#CBD5E1" }}>{title}</button>)}
      </div>

      {feedback && <div role="status" style={{ ...card, marginBottom: "1rem", borderColor: schemaMissing ? "#F59E0B" : "#CBD5E1", color: schemaMissing ? "#92400E" : "#334155" }}>{feedback}</div>}
      {loading ? <div style={{ ...card, ...muted }}>A carregar a área profissional…</div> : (
        <>
          {tab === "company" && company && <form onSubmit={saveCompany} style={card}>
            <h2 style={{ margin: "0 0 .3rem", fontSize: "1.2rem" }}>Identidade da empresa</h2>
            <p style={muted}>Estes dados identificam a entidade responsável pelas ofertas de emprego.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: ".85rem" }}>
              <label><span style={label}>Nome da empresa *</span><input required maxLength={140} style={input} value={company.company_name} onChange={e => setCompany({ ...company, company_name: e.target.value })} /></label>
              <label><span style={label}>Sector de actividade</span><input maxLength={100} style={input} value={company.sector} onChange={e => setCompany({ ...company, sector: e.target.value })} /></label>
              <label><span style={label}>Ilha</span><select style={input} value={company.island} onChange={e => setCompany({ ...company, island: e.target.value })}><option value="">Seleccione</option>{islands.map(x => <option key={x}>{x}</option>)}</select></label>
              <label><span style={label}>Concelho / localidade</span><input maxLength={80} style={input} value={company.municipality} onChange={e => setCompany({ ...company, municipality: e.target.value })} /></label>
              <label><span style={label}>Email profissional</span><input type="email" maxLength={254} style={input} value={company.contact_email} onChange={e => setCompany({ ...company, contact_email: e.target.value })} /></label>
              <label><span style={label}>Telefone / WhatsApp</span><input maxLength={40} style={input} value={company.contact_phone} onChange={e => setCompany({ ...company, contact_phone: e.target.value })} /></label>
              <label style={{ gridColumn: "1 / -1" }}><span style={label}>Website (opcional)</span><input type="url" maxLength={240} placeholder="https://" style={input} value={company.website} onChange={e => setCompany({ ...company, website: e.target.value })} /></label>
              <label style={{ gridColumn: "1 / -1" }}><span style={label}>Apresentação da empresa</span><textarea maxLength={2400} rows={5} style={input} value={company.description} onChange={e => setCompany({ ...company, description: e.target.value })} /></label>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "1rem" }}><button type="submit" style={primary} disabled={saving}>{saving ? "A guardar…" : "Guardar perfil da empresa"}</button></div>
          </form>}

          {tab === "vacancies" && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,330px),1fr))", gap: "1rem", alignItems: "start" }}>
            <form onSubmit={saveVacancy} style={card}>
              <h2 style={{ margin: "0 0 .75rem", fontSize: "1.15rem" }}>{editingId ? "Editar oferta" : "Publicar nova oportunidade"}</h2>
              {!company?.id && <p style={{ ...muted, color: "#92400E" }}>Guarde primeiro o perfil da empresa para poder criar ofertas.</p>}
              <label><span style={label}>Título da vaga *</span><input required minLength={3} maxLength={140} style={input} value={vacancyForm.title} onChange={e => setVacancyForm({ ...vacancyForm, title: e.target.value })} /></label>
              <label style={{ display: "block", marginTop: ".7rem" }}><span style={label}>Área profissional</span><input maxLength={100} style={input} value={vacancyForm.category} onChange={e => setVacancyForm({ ...vacancyForm, category: e.target.value })} placeholder="Ex.: Administração, Construção, Turismo" /></label>
              <label style={{ display: "block", marginTop: ".7rem" }}><span style={label}>Descrição e requisitos *</span><textarea required minLength={20} maxLength={5000} rows={7} style={input} value={vacancyForm.description} onChange={e => setVacancyForm({ ...vacancyForm, description: e.target.value })} /></label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".65rem", marginTop: ".7rem" }}>
                <label><span style={label}>Ilha</span><select style={input} value={vacancyForm.island} onChange={e => setVacancyForm({ ...vacancyForm, island: e.target.value })}><option value="">Seleccione</option>{islands.map(x => <option key={x}>{x}</option>)}</select></label>
                <label><span style={label}>Concelho</span><input style={input} value={vacancyForm.municipality} onChange={e => setVacancyForm({ ...vacancyForm, municipality: e.target.value })} /></label>
                <label><span style={label}>Regime</span><select style={input} value={vacancyForm.employment_type} onChange={e => setVacancyForm({ ...vacancyForm, employment_type: e.target.value })}>{["Tempo inteiro","Tempo parcial","Temporário","Estágio","Prestação de serviços"].map(x => <option key={x}>{x}</option>)}</select></label>
                <label><span style={label}>Prazo de candidatura</span><input type="date" style={input} value={vacancyForm.expires_at} onChange={e => setVacancyForm({ ...vacancyForm, expires_at: e.target.value })} /></label>
                <label><span style={label}>Salário mínimo (CVE)</span><input type="number" min="0" style={input} value={vacancyForm.salary_min} onChange={e => setVacancyForm({ ...vacancyForm, salary_min: e.target.value })} /></label>
                <label><span style={label}>Salário máximo (CVE)</span><input type="number" min="0" style={input} value={vacancyForm.salary_max} onChange={e => setVacancyForm({ ...vacancyForm, salary_max: e.target.value })} /></label>
              </div>
              <div style={{ display: "flex", gap: ".6rem", flexWrap: "wrap", marginTop: "1rem" }}><button type="submit" style={primary} disabled={saving || !company?.id}>{saving ? "A guardar…" : "Guardar como rascunho"}</button>{editingId && <button type="button" style={secondary} onClick={resetVacancy}>Cancelar edição</button>}</div>
            </form>
            <div style={{ display: "grid", gap: ".75rem" }}>
              <h2 style={{ margin: 0, fontSize: "1.15rem" }}>As suas ofertas ({vacancies.length})</h2>
              {vacancies.length === 0 ? <div style={card}><p style={muted}>Ainda não existem ofertas. Crie a primeira oportunidade para começar a receber candidaturas.</p></div> : vacancies.map(v => <article key={v.id} style={card}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: ".7rem", alignItems: "start" }}><div><h3 style={{ margin: "0 0 .25rem", fontSize: "1rem" }}>{v.title}</h3><p style={{ ...muted, margin: 0 }}>{[v.municipality, v.island, v.employment_type].filter(Boolean).join(" · ")}</p></div><span style={{ background: v.status === "published" ? "#DCFCE7" : "#E2E8F0", color: v.status === "published" ? "#166534" : "#334155", borderRadius: 99, padding: ".28rem .55rem", fontSize: ".72rem", fontWeight: 850 }}>{statusLabel(v.status)}</span></div>
                <p style={{ ...muted, marginBottom: ".7rem" }}>{v.description.slice(0,180)}{v.description.length > 180 ? "…" : ""}</p>
                <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
                  <button type="button" style={secondary} onClick={() => { setEditingId(v.id); setVacancyForm({ title:v.title,category:v.category,description:v.description,island:v.island,municipality:v.municipality,employment_type:v.employment_type,salary_min:v.salary_min == null ? "" : String(v.salary_min),salary_max:v.salary_max == null ? "" : String(v.salary_max),expires_at:v.expires_at ?? "" }); window.scrollTo({top:0,behavior:"smooth"}); }}>Editar</button>
                  {v.status !== "published" && <button type="button" style={primary} onClick={() => void setVacancyStatus(v,"published")}>Publicar</button>}
                  {v.status === "published" && <button type="button" style={secondary} onClick={() => void setVacancyStatus(v,"closed")}>Encerrar</button>}
                  {v.status === "closed" && <button type="button" style={primary} onClick={() => void setVacancyStatus(v,"published")}>Reabrir</button>}
                </div>
              </article>)}
            </div>
          </div>}

          {tab === "candidates" && <div style={card}>
            <h2 style={{ margin: "0 0 .3rem", fontSize: "1.2rem" }}>Banco de Currículos</h2>
            <p style={muted}>Consulte os currículos que os próprios candidatos autorizaram tornar públicos. Os dados pessoais e contactos só aparecem quando o candidato os autorizou.</p>
            {!company?.id ? <div style={{ padding: "1rem", border: "1px solid #FCD34D", borderRadius: 10, background: "#FFFBEB", color: "#92400E" }}>
              <strong>Perfil da empresa necessário</strong>
              <p style={{ margin: ".35rem 0 0", fontSize: ".86rem" }}>Guarde primeiro os dados da empresa no separador “Perfil da empresa”. Depois poderá consultar o Banco de Currículos.</p>
            </div> : <>
              <form onSubmit={searchCandidates} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: ".7rem", marginBottom: "1rem" }}>
                <label><span style={label}>Nome, profissão ou competência</span><input style={input} value={search} onChange={e => setSearch(e.target.value)} placeholder="Ex.: electricista, contabilista…" /></label>
                <label><span style={label}>Ilha</span><select style={input} value={island} onChange={e => setIsland(e.target.value)}><option value="">Todas as ilhas</option>{islands.map(x => <option key={x}>{x}</option>)}</select></label>
                <label><span style={label}>Concelho / localidade</span><input style={input} value={municipality} onChange={e => setMunicipality(e.target.value)} placeholder="Ex.: Tarrafal" /></label>
                <label><span style={label}>Disponibilidade</span><select style={input} value={availability} onChange={e => setAvailability(e.target.value)}><option value="">Todas</option><option value="available">Disponível</option><option value="employed">Empregado(a)</option><option value="not_looking">Não procura</option></select></label>
                <div style={{ display: "flex", alignItems: "end" }}><button type="submit" style={primary} disabled={saving}>{saving ? "A pesquisar…" : "Pesquisar currículos"}</button></div>
              </form>
              {candidates.length === 0 ? <p style={muted}>Ainda não existem resultados para os critérios escolhidos. Experimente retirar algum filtro.</p> : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: ".8rem" }}>{candidates.map(c => <article key={c.profile_slug} style={{ position: "relative", overflow: "hidden", background: "linear-gradient(145deg,#FFFFFF 0%,#F8FAFC 100%)", border: "1px solid #D6B66A", borderRadius: 16, padding: "1.05rem", boxShadow: "0 8px 24px rgba(15,23,42,.08)", display: "flex", flexDirection: "column", gap: ".35rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".5rem", margin: "-1.05rem -1.05rem .45rem", padding: ".65rem 1.05rem", background: "linear-gradient(100deg,#0F172A 0%,#1E3A5F 100%)", color: "#F8FAFC" }}>
                  <span style={{ fontSize: ".68rem", fontWeight: 900, letterSpacing: ".12em" }}>DESTAQUE PREMIUM</span>
                  <span style={{ color: "#F5D88A", fontSize: ".68rem", fontWeight: 800 }}>✦ CURRÍCULO PÚBLICO</span>
                </div>
                <h3 style={{ margin: ".1rem 0", color: "#0F172A", fontSize: "1.08rem", fontWeight: 850, letterSpacing: "-.02em" }}>{c.full_name}</h3>
                <div style={{ color: "#9A6B19", fontSize: ".92rem", fontWeight: 800 }}>{c.professional_title}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: ".4rem", margin: ".25rem 0" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: ".3rem", border: "1px solid #E2E8F0", background: "#FFFFFF", borderRadius: 999, padding: ".28rem .55rem", color: "#334155", fontSize: ".74rem", fontWeight: 700 }}>⌖ {[c.municipality,c.island].filter(Boolean).join(" · ") || "Localização não divulgada"}</span>
                  <span style={{ display: "inline-flex", alignItems: "center", border: "1px solid #DCE8E2", background: "#F0FDF4", borderRadius: 999, padding: ".28rem .55rem", color: "#166534", fontSize: ".74rem", fontWeight: 750 }}>{c.availability === "available" ? "Disponível" : c.availability === "employed" ? "Empregado(a)" : "Não procura neste momento"}</span>
                </div>
                {c.professional_summary && <p style={{ color: "#475569", fontSize: ".86rem", lineHeight: 1.6, margin: ".3rem 0" }}>{c.professional_summary}</p>}
                {c.skills?.length > 0 && <div style={{ marginTop: ".2rem" }}><div style={{ color: "#64748B", fontSize: ".66rem", fontWeight: 850, letterSpacing: ".08em", marginBottom: ".35rem" }}>COMPETÊNCIAS</div><div style={{ display: "flex", flexWrap: "wrap", gap: ".3rem" }}>{c.skills.slice(0,8).map(skill => <span key={skill} style={{ background: "#EEF2F7", color: "#334155", borderRadius: 6, padding: ".25rem .45rem", fontSize: ".72rem", fontWeight: 650 }}>{skill}</span>)}</div></div>}
                <a href={`/?cv=${encodeURIComponent(c.profile_slug)}`} target="_blank" rel="noreferrer" style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: ".4rem", marginTop: "auto", padding: ".7rem .85rem", borderRadius: 9, background: "#0F172A", color: "#FFFFFF", fontWeight: 850, fontSize: ".84rem", textDecoration: "none" }}>Consultar currículo completo <span aria-hidden="true">↗</span></a>
              </article>)}</div>}
            </>}
          </div>}

          {tab === "applications" && <div style={card}>
            <h2 style={{ margin: "0 0 .3rem", fontSize: "1.2rem" }}>Candidaturas recebidas</h2>
            <p style={muted}>Acompanhe cada candidatura e actualize o seu estado. O candidato só vê as candidaturas associadas à sua própria conta.</p>
            {applications.length === 0 ? <p style={muted}>Ainda não recebeu candidaturas para as suas ofertas.</p> : <div style={{ display: "grid", gap: ".7rem" }}>{applications.map(a => <article key={a.id} style={{ overflow: "hidden", border: "1px solid #CBD5E1", borderRadius: 16, background: "#FFFFFF", boxShadow: "0 6px 20px rgba(15,23,42,.055)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: ".6rem", padding: ".7rem 1rem", background: "#F8FAFC", borderBottom: "1px solid #E2E8F0" }}>
                <span style={{ color: "#334155", fontSize: ".76rem", fontWeight: 850, letterSpacing: ".04em" }}>CANDIDATURA · {new Date(a.created_at).toLocaleDateString("pt-PT")}</span>
                <span style={{ display: "inline-flex", alignItems: "center", borderRadius: 999, padding: ".32rem .7rem", background: a.status === "hired" ? "#DCFCE7" : a.status === "rejected" ? "#FEE2E2" : a.status === "shortlisted" ? "#FEF3C7" : a.status === "under_review" ? "#DBEAFE" : "#E2E8F0", color: a.status === "hired" ? "#166534" : a.status === "rejected" ? "#991B1B" : a.status === "shortlisted" ? "#92400E" : a.status === "under_review" ? "#1D4ED8" : "#334155", fontSize: ".74rem", fontWeight: 900 }}>{statusLabel(a.status)}</span>
              </div>
              <div style={{ padding: "1rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: "1rem", alignItems: "center" }}>
                <div style={{ minWidth: 0 }}>
                  <div style={{ color: "#64748B", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".08em", textTransform: "uppercase" }}>Vaga a que se candidatou</div>
                  <h3 style={{ color: "#0F172A", fontSize: "1.05rem", fontWeight: 900, margin: ".2rem 0 .65rem", lineHeight: 1.35 }}>{a.job_vacancies?.title ?? "Oferta de emprego"}</h3>
                  <p style={{ color: "#0F172A", fontWeight: 850, margin: 0 }}>{a.candidate?.full_name ?? "Candidato com perfil reservado"}</p>
                  {a.candidate?.professional_title && <p style={{ color: "#475569", fontSize: ".88rem", fontWeight: 650, margin: ".2rem 0" }}>{a.candidate.professional_title}</p>}
                  {a.cover_note && <div style={{ marginTop: ".7rem", padding: ".7rem .8rem", borderLeft: "3px solid #CBD5E1", borderRadius: "0 8px 8px 0", background: "#F8FAFC", color: "#475569", fontSize: ".86rem", lineHeight: 1.55 }}>{a.cover_note}</div>}
                  {a.candidate?.profile_slug && <a href={`/?cv=${encodeURIComponent(a.candidate.profile_slug)}`} target="_blank" rel="noreferrer" style={{ display: "inline-flex", marginTop: ".7rem", color: "#0F766E", fontWeight: 850, textDecoration: "none" }}>Consultar currículo público ↗</a>}
                </div>
                <div style={{ padding: ".85rem", border: "1px solid #DCE5EF", borderRadius: 12, background: "#F8FAFC" }}>
                  <label><span style={{ ...label, marginBottom: ".45rem" }}>Actualizar estado</span><select style={{ ...input, minWidth: 0, fontWeight: 750, borderColor: "#B8C7D8" }} value={a.status} onChange={e => void updateApplicationStatus(a,e.target.value)}>{[["submitted","Recebida"],["under_review","Em análise"],["shortlisted","Pré-seleccionada"],["rejected","Não seleccionada"],["hired","Contratado(a)"]].map(([v,t]) => <option key={v} value={v}>{t}</option>)}</select><span style={{ display: "block", color: "#64748B", fontSize: ".72rem", lineHeight: 1.45, marginTop: ".45rem" }}>A alteração será guardada e ficará visível ao candidato na sua conta.</span></label>
                </div>
              </div>
            </article>)}</div>}
          </div>}
        </>
      )}
    </section>
  );
}
