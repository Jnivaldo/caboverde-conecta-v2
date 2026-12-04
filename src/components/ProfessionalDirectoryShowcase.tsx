import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { useLanguage } from "../lib/i18n";

type ProfessionalPage = {
  id: string;
  business_name: string;
  slug: string;
  description: string | null;
  island: string;
  municipality: string;
  services: string[] | null;
  gallery_urls: string[] | null;
};

export default function ProfessionalDirectoryShowcase() {
  const { t } = useLanguage();
  const [pages, setPages] = useState<ProfessionalPage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function loadPages() {
      const { data, error } = await supabase
        .from("professional_pages")
        .select("id,business_name,slug,description,island,municipality,services,gallery_urls")
        .eq("status", "active")
        .order("updated_at", { ascending: false })
        .limit(6);
      if (!active) return;
      if (error) console.error("Não foi possível carregar a montra profissional:", error.message);
      setPages((data || []) as ProfessionalPage[]);
      setLoading(false);
    }
    void loadPages();
    return () => { active = false; };
  }, []);

  return (
    <section aria-label={t("Empresas e profissionais em destaque")} style={{ margin: "0 auto 1.7rem", padding: "clamp(1rem,3vw,1.4rem)", border: "1px solid rgba(56,214,160,.28)", borderRadius: 18, background: "linear-gradient(125deg,#10182A 0%,#14233D 62%,#102A35 100%)", boxShadow: "0 14px 34px rgba(0,0,0,.18)" }}>
      <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
        <div>
          <span style={{ color: "#5EEAD4", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".13em" }}>{t("CONHEÇA QUEM PRESTA SERVIÇOS EM CABO VERDE")}</span>
          <h2 style={{ margin: ".3rem 0", color: "#FACC15", fontSize: "clamp(1.35rem,3vw,1.85rem)" }}>{t("Empresas e Profissionais em Destaque")}</h2>
          <p style={{ margin: 0, color: "#B5C3D8", fontSize: ".88rem", lineHeight: 1.5 }}>{t("Descubra empresas, especialistas e os serviços que oferecem.")}</p>
        </div>
        <a href="/profissional" style={{ color: "#A7F3D0", fontWeight: 800, textDecoration: "none", fontSize: ".88rem" }}>{t("Criar página profissional ↗")}</a>
      </div>
      {loading ? <p role="status" style={{ color: "#B5C3D8" }}>{t("A carregar empresas e profissionais…")}</p> :
        pages.length === 0 ? (
          <div style={{ border: "1px dashed rgba(148,163,184,.34)", borderRadius: 13, padding: "1.1rem", background: "rgba(7,11,24,.22)" }}>
            <strong style={{ color: "#F8FAFC" }}>{t("A montra está pronta para receber os primeiros profissionais.")}</strong>
            <p style={{ color: "#B5C3D8", margin: ".4rem 0 .8rem", fontSize: ".88rem" }}>{t("Crie uma página profissional para apresentar a sua atividade, fotografias, serviços e contacto.")}</p>
            <a href="/profissional" style={{ display: "inline-flex", padding: ".65rem .9rem", borderRadius: 9, background: "#2563EB", color: "white", fontWeight: 800, textDecoration: "none" }}>{t("Criar a minha página")}</a>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,245px),1fr))", gap: 12 }}>
            {pages.map(page => (
              <a key={page.id} href={"/profissional/" + encodeURIComponent(page.slug)} style={{ display: "flex", flexDirection: "column", minWidth: 0, overflow: "hidden", border: "1px solid rgba(148,163,184,.22)", borderRadius: 13, background: "#0B1424", color: "inherit", textDecoration: "none" }}>
                {page.gallery_urls?.[0] ? <img src={page.gallery_urls[0]} alt={"Fotografia de " + page.business_name} loading="lazy" style={{ width: "100%", height: 145, objectFit: "cover" }} /> : <div style={{ height: 145, display: "grid", placeItems: "center", background: "linear-gradient(135deg,#172554,#0F766E)", color: "#D1FAE5", fontSize: "2.3rem" }}>✦</div>}
                <div style={{ padding: 13, display: "grid", gap: 7 }}>
                  <strong style={{ color: "#F8FAFC", fontSize: "1rem", overflowWrap: "anywhere" }}>{page.business_name}</strong>
                  <span style={{ color: "#93C5FD", fontSize: ".78rem" }}>📍 {page.municipality}{page.island ? ", " + page.island : ""}</span>
                  <p style={{ color: "#B5C3D8", fontSize: ".84rem", lineHeight: 1.5, margin: 0, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" } as React.CSSProperties}>{page.description || t("Conheça os serviços e a atividade deste profissional.")}</p>
                  {(page.services || []).length > 0 && <span style={{ color: "#A7F3D0", fontSize: ".77rem", fontWeight: 700 }}>{(page.services || []).slice(0,3).join(" · ")}</span>}
                  <span style={{ color: "#5EEAD4", fontSize: ".82rem", fontWeight: 850, marginTop: 2 }}>{t("Ver página profissional →")}</span>
                </div>
              </a>
            ))}
          </div>
        )
      }
    </section>
  );
}
