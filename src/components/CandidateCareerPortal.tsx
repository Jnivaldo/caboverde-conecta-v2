import React, { useEffect, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

type CandidateProfile = {
  id?: string;
  user_id: string;
  profile_slug: string;
  full_name: string;
  professional_title: string;
  island: string;
  municipality: string;
  professional_summary: string;
  experience: string;
  education: string;
  skills: string[];
  availability: "available" | "employed" | "not_looking";
  is_public: boolean;
  created_at?: string;
  updated_at?: string;
};

type Props = { user: User | null; onAuthClick: () => void };

const emptyProfile = (userId: string): CandidateProfile => ({
  user_id: userId, profile_slug: "", full_name: "", professional_title: "",
  island: "", municipality: "", professional_summary: "", experience: "",
  education: "", skills: [], availability: "available", is_public: false,
});

const islands = ["Santiago", "São Vicente", "Sal", "Boa Vista", "Santo Antão", "Fogo", "Maio", "São Nicolau", "Brava"];

const fieldStyle: React.CSSProperties = {
  width: "100%", minWidth: 0, boxSizing: "border-box", padding: ".78rem .85rem",
  borderRadius: 10, border: "1px solid rgba(148,163,184,.3)", background: "#0B1425",
  color: "#F8FAFC", font: "inherit", outlineColor: "#38D6A0",
};
const labelStyle: React.CSSProperties = {
  display: "block", marginBottom: ".42rem", color: "#DCE7F5", fontSize: ".82rem", fontWeight: 750,
};
const primaryButton: React.CSSProperties = {
  minHeight: 44, border: 0, borderRadius: 10, padding: ".7rem 1rem",
  background: "linear-gradient(135deg,#10B981,#059669)", color: "#06251D",
  fontWeight: 850, cursor: "pointer",
};
const secondaryButton: React.CSSProperties = {
  minHeight: 42, border: "1px solid rgba(148,163,184,.35)", borderRadius: 10,
  padding: ".65rem .9rem", background: "rgba(255,255,255,.06)", color: "#E2E8F0",
  fontWeight: 750, cursor: "pointer",
};

function slugify(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function availabilityLabel(value: CandidateProfile["availability"]) {
  if (value === "employed") return "Atualmente empregado(a)";
  if (value === "not_looking") return "Não procura emprego neste momento";
  return "Disponível para oportunidades";
}

function CandidatePublicCV({ profile }: { profile: CandidateProfile }) {
  return (
    <section className="candidate-cv-print-root" style={{ maxWidth: 850, margin: "1.5rem auto", padding: "clamp(1rem,4vw,2.2rem)", borderRadius: 20, border: "1px solid rgba(148,163,184,.25)", background: "#111D31", color: "#F8FAFC", boxShadow: "0 20px 55px rgba(0,0,0,.25)" }}>
      <style>{`
        @media print {
          body * { visibility: hidden !important; }
          .candidate-cv-print-root, .candidate-cv-print-root * { visibility: visible !important; }
          .candidate-cv-print-root { position: absolute !important; inset: 0 !important; width: 100% !important; max-width: none !important; margin: 0 !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; background: #fff !important; color: #111827 !important; }
          .candidate-cv-print-root h1,.candidate-cv-print-root h2,.candidate-cv-print-root strong { color: #111827 !important; }
          .candidate-cv-print-root p,.candidate-cv-print-root li,.candidate-cv-print-root span { color: #374151 !important; }
          .candidate-cv-print-actions { display: none !important; }
        }
      `}</style>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap", borderBottom: "1px solid rgba(148,163,184,.25)", paddingBottom: "1.25rem" }}>
        <div style={{ minWidth: 0 }}>
          <span style={{ color: "#6EE7B7", fontSize: ".72rem", fontWeight: 900, letterSpacing: ".14em" }}>CABOVERDE CONECTA · TALENTOS & CARREIRAS</span>
          <h1 style={{ margin: ".5rem 0 .35rem", color: "#F8FAFC", fontSize: "clamp(1.8rem,5vw,2.65rem)", lineHeight: 1.08 }}>{profile.full_name}</h1>
          <p style={{ margin: 0, color: "#AFC0D6", fontSize: "1.08rem", fontWeight: 750 }}>{profile.professional_title}</p>
          <p style={{ margin: ".55rem 0 0", color: "#CBD5E1", fontSize: ".88rem" }}>{[profile.municipality, profile.island].filter(Boolean).join(" · ") || "Cabo Verde"}</p>
        </div>
        <span style={{ display: "inline-flex", padding: ".45rem .7rem", borderRadius: 999, background: "rgba(16,185,129,.14)", color: "#6EE7B7", border: "1px solid rgba(16,185,129,.35)", fontSize: ".75rem", fontWeight: 850 }}>{availabilityLabel(profile.availability)}</span>
      </div>
      {profile.professional_summary && <section style={{ marginTop: "1.35rem" }}><h2 style={{ color: "#F8FAFC", fontSize: "1rem", margin: "0 0 .45rem" }}>Perfil profissional</h2><p style={{ whiteSpace: "pre-wrap", color: "#CBD5E1", lineHeight: 1.7, margin: 0 }}>{profile.professional_summary}</p></section>}
      {profile.experience && <section style={{ marginTop: "1.25rem" }}><h2 style={{ color: "#F8FAFC", fontSize: "1rem", margin: "0 0 .45rem" }}>Experiência profissional</h2><p style={{ whiteSpace: "pre-wrap", color: "#CBD5E1", lineHeight: 1.7, margin: 0 }}>{profile.experience}</p></section>}
      {profile.education && <section style={{ marginTop: "1.25rem" }}><h2 style={{ color: "#F8FAFC", fontSize: "1rem", margin: "0 0 .45rem" }}>Formação académica</h2><p style={{ whiteSpace: "pre-wrap", color: "#CBD5E1", lineHeight: 1.7, margin: 0 }}>{profile.education}</p></section>}
      {profile.skills.length > 0 && <section style={{ marginTop: "1.25rem" }}><h2 style={{ color: "#F8FAFC", fontSize: "1rem", margin: "0 0 .55rem" }}>Competências</h2><div style={{ display: "flex", flexWrap: "wrap", gap: ".45rem" }}>{profile.skills.map((skill) => <span key={skill} style={{ padding: ".42rem .65rem", borderRadius: 8, background: "rgba(56,214,160,.1)", border: "1px solid rgba(56,214,160,.25)", color: "#A7F3D0", fontSize: ".8rem", fontWeight: 750 }}>{skill}</span>)}</div></section>}
      <div className="candidate-cv-print-actions" style={{ display: "flex", gap: ".65rem", flexWrap: "wrap", marginTop: "1.7rem", paddingTop: "1rem", borderTop: "1px solid rgba(148,163,184,.2)" }}>
        <button type="button" style={primaryButton} onClick={() => window.print()}>Guardar currículo em PDF</button>
        <button type="button" style={secondaryButton} onClick={() => { window.location.href = "/"; }}>Voltar ao CaboVerde Conecta</button>
      </div>
      <p style={{ margin: "1.1rem 0 0", color: "#8293AA", fontSize: ".72rem" }}>Currículo digital criado no CaboVerde Conecta. Contactos pessoais não são exibidos nesta página pública.</p>
    </section>
  );
}

export default function CandidateCareerPortal({ user, onAuthClick }: Props) {
  const cvSlug = useMemo(() => new URLSearchParams(window.location.search).get("cv"), []);
  const [profile, setProfile] = useState<CandidateProfile | null>(null);
  const [skillsInput, setSkillsInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [publicNotFound, setPublicNotFound] = useState(false);
  const publicUrl = profile?.profile_slug ? `${window.location.origin}/?cv=${encodeURIComponent(profile.profile_slug)}` : "";

  useEffect(() => {
    let active = true;
    async function loadProfile() {
      setLoading(true);
      setFeedback("");
      setPublicNotFound(false);
      if (cvSlug) {
        const { data, error } = await supabase.from("candidate_profiles")
          .select("id,user_id,profile_slug,full_name,professional_title,island,municipality,professional_summary,experience,education,skills,availability,is_public,created_at,updated_at")
          .eq("profile_slug", cvSlug).eq("is_public", true).maybeSingle();
        if (!active) return;
        if (error || !data) setPublicNotFound(true);
        else setProfile(data as CandidateProfile);
        setLoading(false);
        return;
      }
      if (!user) { setProfile(null); setLoading(false); return; }
      const { data, error } = await supabase.from("candidate_profiles")
        .select("id,user_id,profile_slug,full_name,professional_title,island,municipality,professional_summary,experience,education,skills,availability,is_public,created_at,updated_at")
        .eq("user_id", user.id).maybeSingle();
      if (!active) return;
      if (error) setFeedback("Não foi possível carregar o seu perfil. Tente novamente.");
      const next = data ? data as CandidateProfile : emptyProfile(user.id);
      setProfile(next);
      setSkillsInput((next.skills ?? []).join(", "));
      setLoading(false);
    }
    void loadProfile();
    return () => { active = false; };
  }, [cvSlug, user?.id]);

  async function saveProfile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user || !profile) return;
    if (profile.full_name.trim().length < 2 || profile.professional_title.trim().length < 2) {
      setFeedback("Preencha o nome completo e a profissão.");
      return;
    }
    setSaving(true);
    setFeedback("");
    const slug = profile.profile_slug || `${slugify(profile.full_name) || "profissional"}-${user.id.slice(0, 6)}`;
    const payload = {
      user_id: user.id,
      profile_slug: slug,
      full_name: profile.full_name.trim(),
      professional_title: profile.professional_title.trim(),
      island: profile.island,
      municipality: profile.municipality.trim(),
      professional_summary: profile.professional_summary.trim(),
      experience: profile.experience.trim(),
      education: profile.education.trim(),
      skills: skillsInput.split(",").map((item) => item.trim()).filter(Boolean).slice(0, 30),
      availability: profile.availability,
      is_public: profile.is_public,
      updated_at: new Date().toISOString(),
    };
    const { data, error } = await supabase.from("candidate_profiles").upsert(payload, { onConflict: "user_id" })
      .select("id,user_id,profile_slug,full_name,professional_title,island,municipality,professional_summary,experience,education,skills,availability,is_public,created_at,updated_at")
      .single();
    setSaving(false);
    if (error || !data) {
      setFeedback(error?.code === "23505" ? "Este endereço de currículo já está em uso. Contacte o suporte." : "Não foi possível guardar o currículo. Verifique os dados e tente novamente.");
      return;
    }
    setProfile(data as CandidateProfile);
    setSkillsInput((data.skills ?? []).join(", "));
    setFeedback("Currículo guardado com sucesso.");
  }

  if (loading) return <div role="status" style={{ padding: "2rem", color: "#CBD5E1" }}>A preparar Talentos & Carreiras…</div>;
  if (cvSlug) {
    if (publicNotFound || !profile) return <section style={{ maxWidth: 760, margin: "2rem auto", padding: "2rem", borderRadius: 16, background: "#111D31", color: "#F8FAFC" }}><h1>Currículo não encontrado</h1><p style={{ color: "#B5C3D6" }}>Este currículo não existe ou o candidato ainda não autorizou a sua divulgação pública.</p><button style={secondaryButton} onClick={() => { window.location.href = "/"; }}>Voltar ao início</button></section>;
    return <CandidatePublicCV profile={profile} />;
  }

  if (!user) return (
    <section style={{ maxWidth: 920, margin: "1rem auto", padding: "clamp(1.1rem,4vw,2rem)", borderRadius: 20, border: "1px solid rgba(56,214,160,.25)", background: "linear-gradient(145deg,#10182A,#14243A)", color: "#F8FAFC" }}>
      <span style={{ color: "#6EE7B7", fontSize: ".72rem", fontWeight: 900, letterSpacing: ".13em" }}>CABOVERDE CONECTA · TALENTOS & CARREIRAS</span>
      <h1 style={{ margin: ".45rem 0", fontSize: "clamp(1.7rem,4vw,2.5rem)" }}>O seu talento merece ser encontrado.</h1>
      <p style={{ color: "#C5D2E3", lineHeight: 1.65, maxWidth: 680 }}>Crie gratuitamente o seu perfil profissional, partilhe o seu currículo digital e apresente as suas competências às empresas de Cabo Verde.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: ".7rem", margin: "1.2rem 0" }}>
        {["Perfil profissional gratuito","Currículo digital com link próprio","Guardar ou imprimir em PDF","Controlo sobre a divulgação dos seus dados"].map((item) => <div key={item} style={{ padding: ".85rem", borderRadius: 12, background: "rgba(255,255,255,.05)", border: "1px solid rgba(148,163,184,.18)", color: "#DCE7F5", fontWeight: 750, fontSize: ".85rem" }}>✓ {item}</div>)}
      </div>
      <button type="button" style={primaryButton} onClick={onAuthClick}>Entrar / Criar conta gratuitamente</button>
      <p style={{ color: "#8FA2BD", fontSize: ".75rem", marginTop: ".9rem" }}>O perfil começa privado. Só será divulgado se autorizar expressamente.</p>
    </section>
  );

  if (!profile) return null;
  return (
    <section style={{ maxWidth: 1040, margin: "1rem auto", padding: "clamp(1rem,3vw,1.6rem)", borderRadius: 20, border: "1px solid rgba(56,214,160,.22)", background: "linear-gradient(145deg,#10182A,#14243A)", color: "#F8FAFC" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap", marginBottom: "1.2rem" }}>
        <div><span style={{ color: "#6EE7B7", fontSize: ".72rem", fontWeight: 900, letterSpacing: ".13em" }}>TALENTOS & CARREIRAS</span><h1 style={{ margin: ".35rem 0", fontSize: "clamp(1.55rem,4vw,2.2rem)" }}>O seu currículo profissional</h1><p style={{ margin: 0, color: "#AFC0D6", lineHeight: 1.55 }}>Preencha os seus dados uma vez e partilhe um currículo digital sempre atualizado.</p></div>
        <span style={{ padding: ".42rem .65rem", borderRadius: 999, background: profile.is_public ? "rgba(16,185,129,.14)" : "rgba(250,204,21,.12)", border: `1px solid ${profile.is_public ? "rgba(16,185,129,.35)" : "rgba(250,204,21,.3)"}`, color: profile.is_public ? "#6EE7B7" : "#FDE68A", fontSize: ".75rem", fontWeight: 850 }}>{profile.is_public ? "Perfil público" : "Perfil privado"}</span>
      </div>
      <form onSubmit={saveProfile} style={{ display: "grid", gap: "1rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: ".85rem" }}>
          <label style={labelStyle}>Nome completo *<input required minLength={2} maxLength={120} style={{ ...fieldStyle, display: "block", marginTop: ".4rem" }} value={profile.full_name} onChange={(e) => setProfile({ ...profile, full_name: e.target.value })} placeholder="O seu nome" /></label>
          <label style={labelStyle}>Profissão / função *<input required minLength={2} maxLength={120} style={{ ...fieldStyle, display: "block", marginTop: ".4rem" }} value={profile.professional_title} onChange={(e) => setProfile({ ...profile, professional_title: e.target.value })} placeholder="Ex.: Técnico de contabilidade" /></label>
          <label style={labelStyle}>Ilha<select style={{ ...fieldStyle, display: "block", marginTop: ".4rem" }} value={profile.island} onChange={(e) => setProfile({ ...profile, island: e.target.value })}><option value="">Escolher ilha</option>{islands.map((island) => <option key={island} value={island}>{island}</option>)}</select></label>
          <label style={labelStyle}>Concelho / localidade<input maxLength={80} style={{ ...fieldStyle, display: "block", marginTop: ".4rem" }} value={profile.municipality} onChange={(e) => setProfile({ ...profile, municipality: e.target.value })} placeholder="Ex.: Tarrafal" /></label>
        </div>
        <label style={labelStyle}>Apresentação profissional<textarea maxLength={1600} rows={4} style={{ ...fieldStyle, display: "block", marginTop: ".4rem", resize: "vertical" }} value={profile.professional_summary} onChange={(e) => setProfile({ ...profile, professional_summary: e.target.value })} placeholder="Fale brevemente sobre si, as suas qualidades e objetivos profissionais." /></label>
        <label style={labelStyle}>Experiência profissional<textarea maxLength={2400} rows={5} style={{ ...fieldStyle, display: "block", marginTop: ".4rem", resize: "vertical" }} value={profile.experience} onChange={(e) => setProfile({ ...profile, experience: e.target.value })} placeholder="Funções, empresas, períodos e principais responsabilidades." /></label>
        <label style={labelStyle}>Formação académica e cursos<textarea maxLength={1600} rows={3} style={{ ...fieldStyle, display: "block", marginTop: ".4rem", resize: "vertical" }} value={profile.education} onChange={(e) => setProfile({ ...profile, education: e.target.value })} placeholder="Escolas, cursos, certificações e formação profissional." /></label>
        <label style={labelStyle}>Competências (separadas por vírgulas)<input maxLength={1000} style={{ ...fieldStyle, display: "block", marginTop: ".4rem" }} value={skillsInput} onChange={(e) => setSkillsInput(e.target.value)} placeholder="Ex.: Excel, atendimento, eletricidade, gestão de equipa" /></label>
        <label style={labelStyle}>Disponibilidade<select style={{ ...fieldStyle, display: "block", marginTop: ".4rem" }} value={profile.availability} onChange={(e) => setProfile({ ...profile, availability: e.target.value as CandidateProfile["availability"] })}><option value="available">Disponível para oportunidades</option><option value="employed">Atualmente empregado(a)</option><option value="not_looking">Não procuro emprego neste momento</option></select></label>
        <label style={{ display: "flex", alignItems: "flex-start", gap: ".65rem", padding: ".9rem", borderRadius: 12, border: "1px solid rgba(148,163,184,.25)", background: "rgba(255,255,255,.04)", color: "#DCE7F5", lineHeight: 1.5, fontSize: ".84rem" }}>
          <input type="checkbox" checked={profile.is_public} onChange={(e) => setProfile({ ...profile, is_public: e.target.checked })} style={{ marginTop: ".2rem", accentColor: "#10B981" }} />
          <span><strong style={{ color: "#F8FAFC" }}>Autorizo a publicação do meu currículo.</strong> Ao ativar, qualquer pessoa com o link poderá consultar os dados profissionais acima. O meu telefone e email não são publicados.</span>
        </label>
        {feedback && <div role="status" style={{ padding: ".8rem .9rem", borderRadius: 10, background: feedback.includes("sucesso") ? "rgba(16,185,129,.12)" : "rgba(248,113,113,.1)", border: "1px solid rgba(148,163,184,.2)", color: "#E2E8F0" }}>{feedback}</div>}
        <div style={{ display: "flex", flexWrap: "wrap", gap: ".65rem" }}>
          <button type="submit" disabled={saving} style={{ ...primaryButton, opacity: saving ? .65 : 1 }}>{saving ? "A guardar…" : "Guardar currículo"}</button>
          {profile.profile_slug && profile.is_public && <button type="button" style={secondaryButton} onClick={() => window.open(publicUrl, "_blank", "noopener,noreferrer")}>Ver currículo digital</button>}
          {profile.profile_slug && <button type="button" style={secondaryButton} onClick={() => window.print()}>Guardar / imprimir PDF</button>}
          {profile.profile_slug && profile.is_public && <button type="button" style={secondaryButton} onClick={() => { void navigator.clipboard.writeText(publicUrl).then(() => setFeedback("Link do currículo copiado."), () => setFeedback("Não foi possível copiar automaticamente. Copie o endereço apresentado abaixo.")); }}>Copiar link</button>}
        </div>
        {profile.profile_slug && profile.is_public && <div style={{ padding: ".85rem", borderRadius: 10, background: "rgba(16,185,129,.08)", border: "1px solid rgba(16,185,129,.22)" }}><span style={{ display: "block", color: "#A7F3D0", fontSize: ".74rem", fontWeight: 850, marginBottom: ".35rem" }}>LINK PÚBLICO DO SEU CURRÍCULO</span><a href={publicUrl} target="_blank" rel="noreferrer" style={{ color: "#E2E8F0", overflowWrap: "anywhere", fontSize: ".86rem" }}>{publicUrl}</a></div>}
      </form>
      <style>{"@media print { body * { visibility: hidden !important; } .candidate-cv-print-only, .candidate-cv-print-only * { visibility: visible !important; } .candidate-cv-print-only { display: block !important; position: absolute !important; inset: 0 !important; width: 100% !important; } }"}</style>
      <div className="candidate-cv-print-only" style={{ display: "none" }}>
        <CandidatePublicCV profile={profile} />
      </div>
    </section>
  );
}
