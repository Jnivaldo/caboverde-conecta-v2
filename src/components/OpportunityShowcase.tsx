import React, { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";

type OpportunityListing = {
  category: string;
  subcategory: string;
  listingStatus: string;
};

type ProcurementOpportunity = { id: string; title: string; island: string | null; municipality: string | null; description: string | null; expires_at: string | null };

type OpportunityShowcaseProps = {
  listings: OpportunityListing[];
  onSelectOpportunity: (subcategory: string) => void;
  onSelectProcurement: (requestId: string) => void;
};

const OPPORTUNITY_TYPES = [
  { label: "Emprego", subcategory: "Emprego", icon: "↗", description: "Vagas e oportunidades profissionais" },
  { label: "Ofertas de trabalho", subcategory: "Ofertas de trabalho", icon: "▤", description: "Empresas à procura de colaboradores" },
  { label: "Procura de emprego", subcategory: "Procura de emprego", icon: "⌕", description: "Pessoas disponíveis para trabalhar" },
  { label: "Trabalho temporário", subcategory: "Trabalho temporário", icon: "◷", description: "Serviços pontuais e contratos temporários" },
  { label: "Estágios", subcategory: "Estágios", icon: "✳", description: "Primeiras experiências profissionais" },
  { label: "Formação e bolsas", subcategory: "Formação e bolsas", icon: "◇", description: "Cursos, capacitação e bolsas" },
  { label: "Voluntariado", subcategory: "Voluntariado", icon: "♡", description: "Projetos e iniciativas para participar" },
];

export default function OpportunityShowcase({ listings, onSelectOpportunity, onSelectProcurement }: OpportunityShowcaseProps) {
  const [procurementOpportunities, setProcurementOpportunities] = useState<ProcurementOpportunity[]>([]);

  useEffect(() => {
    let active = true;
    async function loadProcurementOpportunities() {
      const { data, error } = await supabase
        .from("public_procurement_requests")
        .select("id,title,island,municipality,description,expires_at")
        .eq("category", "Oportunidades")
        .eq("status", "active")
        .gt("expires_at", new Date().toISOString())
        .order("created_at", { ascending: false })
        .limit(6);
      if (!active) return;
      if (error) {
        console.error("Não foi possível carregar oportunidades de Procuro & Ofereço:", error.message);
        return;
      }
      setProcurementOpportunities((data ?? []) as ProcurementOpportunity[]);
    }
    void loadProcurementOpportunities();
    return () => { active = false; };
  }, []);

  const normalizeOpportunityText = (value: string) =>
    value.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").trim().toLocaleLowerCase("pt-PT");

  const isOpportunityCategory = (value: string) => {
    const normalized = normalizeOpportunityText(value);
    return normalized.includes("oportun") || normalized === "emprego";
  };

  const published = useMemo(
    () => listings.filter((item) =>
      normalizeOpportunityText(item.listingStatus) === "published" && isOpportunityCategory(item.category)
    ),
    [listings]
  );

  const countFor = (subcategory: string) => {
    const listingCount = published.filter((item) => normalizeOpportunityText(item.subcategory) === normalizeOpportunityText(subcategory)).length;
    // Procuro & Ofereço stores active job requests separately from ordinary listings.
    // These two records have no subcategory column, so count them under job offers,
    // the category their titles/descriptions represent, without fabricating other types.
    const requestCount = normalizeOpportunityText(subcategory) === normalizeOpportunityText("Ofertas de trabalho")
      ? procurementOpportunities.length
      : 0;
    return listingCount + requestCount;
  };

  return (
    <section className="opportunity-showcase" aria-labelledby="opportunity-showcase-title">
      <style>{`
        .opportunity-showcase {
          margin: 0 auto 1.5rem;
          padding: clamp(1rem, 2.8vw, 1.55rem);
          border: 1px solid rgba(56,214,160,.25);
          border-radius: 18px;
          background: linear-gradient(145deg,#10182A 0%,#14243A 58%,#102B35 100%);
          box-shadow: 0 16px 38px rgba(0,0,0,.2);
        }
        .opportunity-showcase-head {
          display:flex; justify-content:space-between; align-items:flex-end;
          flex-wrap:wrap; gap:.8rem; margin-bottom:1rem;
        }
        .opportunity-showcase-kicker {
          color:#6EE7B7; font-size:.7rem; font-weight:850;
          letter-spacing:.14em; text-transform:uppercase;
        }
        .opportunity-showcase-title {
          margin:.28rem 0 0; color:#F8FAFC;
          font-size:clamp(1.2rem,2.7vw,1.65rem);
          font-weight:850; letter-spacing:-.035em; line-height:1.15;
        }
        .opportunity-showcase-intro {
          margin:.4rem 0 0; color:#B5C3D8; font-size:.84rem; line-height:1.5;
        }
        .opportunity-showcase-all {
          min-height:40px; padding:.55rem .85rem; border-radius:10px;
          border:1px solid rgba(56,214,160,.4); background:rgba(16,185,129,.12);
          color:#A7F3D0; font-size:.78rem; font-weight:800; cursor:pointer;
        }
        .opportunity-showcase-grid {
          display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:.65rem;
        }
        .opportunity-showcase-card {
          display:flex; align-items:flex-start; gap:.7rem; min-width:0;
          min-height:104px; padding:.85rem; border:1px solid rgba(181,195,216,.18);
          border-radius:13px; background:rgba(7,11,24,.35); color:#F8FAFC;
          text-align:left; cursor:pointer; transition:border-color .18s ease,background .18s ease,transform .18s ease;
        }
        .opportunity-showcase-card:hover {
          border-color:rgba(56,214,160,.7); background:rgba(16,185,129,.09);
          transform:translateY(-2px);
        }
        .opportunity-showcase-icon {
          flex:0 0 34px; width:34px; height:34px; display:grid; place-items:center;
          border-radius:10px; background:rgba(56,214,160,.13); color:#6EE7B7;
          font-size:1.1rem; font-weight:850;
        }
        .opportunity-showcase-name { display:block; color:#F8FAFC; font-size:.88rem; font-weight:850; line-height:1.3; }
        .opportunity-showcase-description { display:block; margin-top:.28rem; color:#AFC0D6; font-size:.72rem; line-height:1.4; }
        .opportunity-showcase-count { display:block; margin-top:.55rem; color:#6EE7B7; font-size:.7rem; font-weight:800; }
        @media(max-width:760px) {
          .opportunity-showcase-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:.5rem; }
          .opportunity-showcase-card { min-height:100px; padding:.72rem; }
        }
        @media(max-width:390px) {
          .opportunity-showcase-grid { grid-template-columns:1fr 1fr; }
          .opportunity-showcase-description { font-size:.68rem; }
        }
      `}</style>

      <div className="opportunity-showcase-head">
        <div>
          <div className="opportunity-showcase-kicker">Oportunidades em Cabo Verde</div>
          <h2 className="opportunity-showcase-title" id="opportunity-showcase-title">Emprego &amp; Oportunidades</h2>
          <p className="opportunity-showcase-intro">Encontre trabalho, divulgue vagas, descubra estágios e invista no seu futuro.</p>
        </div>
        <button type="button" className="opportunity-showcase-all" onClick={() => onSelectOpportunity("")}>
          Ver todas as oportunidades →
        </button>
      </div>

      <div className="opportunity-showcase-grid">
        {OPPORTUNITY_TYPES.map((item) => {
          const count = countFor(item.subcategory);
          return (
            <button
              key={item.subcategory}
              type="button"
              className="opportunity-showcase-card"
              onClick={() => {
                if (normalizeOpportunityText(item.subcategory) === normalizeOpportunityText("Ofertas de trabalho") && procurementOpportunities.length > 0) {
                  document.getElementById("opportunity-procurement-list")?.scrollIntoView({ behavior: "smooth", block: "center" });
                  return;
                }
                onSelectOpportunity(item.subcategory);
              }}
              aria-label={item.label + ": " + count + (count === 1 ? " anúncio publicado" : " anúncios publicados")}
            >
              <span className="opportunity-showcase-icon" aria-hidden="true">{item.icon}</span>
              <span style={{ minWidth: 0 }}>
                <span className="opportunity-showcase-name">{item.label}</span>
                <span className="opportunity-showcase-description">{item.description}</span>
                <span className="opportunity-showcase-count">{count} {count === 1 ? "oportunidade publicada" : "oportunidades publicadas"}</span>
              </span>
            </button>
          );
        })}
      </div>

      {procurementOpportunities.length > 0 && (
        <div id="opportunity-procurement-list" style={{ marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid rgba(181,195,216,.18)" }}>
          <style>{`
            @keyframes opportunity-alert-pulse {
              0%, 100% { opacity: 1; box-shadow: 0 0 0 2px rgba(255, 190, 0, .34), 0 0 14px 4px rgba(255, 190, 0, .62), 0 0 28px 8px rgba(255, 170, 0, .28); transform: scale(1.04); filter: brightness(1.16); }
              50% { opacity: .9; box-shadow: 0 0 0 5px rgba(255, 190, 0, .2), 0 0 22px 7px rgba(255, 190, 0, .82), 0 0 38px 12px rgba(255, 170, 0, .42); transform: scale(1); filter: brightness(1.28); }
            }
            .opportunity-alert-badge {
              display: inline-flex; align-items: center; gap: .35rem;
              padding: .28rem .58rem; border-radius: 999px;
              border: 1px solid #FFD000;
              background: linear-gradient(135deg,#FFE45C 0%,#FFC000 48%,#F5A900 100%);
              color: #382000; font-size: .68rem; font-weight: 950;
              letter-spacing: .12em; line-height: 1;
              animation: opportunity-alert-pulse 1.8s ease-in-out infinite;
            }
            .opportunity-alert-dot {
              width: 6px; height: 6px; border-radius: 50%;
              background: #7C2D12; box-shadow: 0 0 0 2px rgba(124,45,18,.22), 0 0 8px rgba(255,255,255,.65);
            }
            @media (prefers-reduced-motion: reduce) {
              .opportunity-alert-badge { animation: none; }
            }
          `}</style>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: ".6rem", flexWrap: "wrap", marginBottom: ".65rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: ".6rem", flexWrap: "wrap" }}>
              <strong style={{ color: "#F8FAFC", fontSize: ".9rem" }}>Vagas e pedidos publicados em Procuro &amp; Ofereço</strong>
              <span className="opportunity-alert-badge" role="status" aria-label="Alerta: existem oportunidades ativas">
                <span className="opportunity-alert-dot" aria-hidden="true" /> ALERTA
              </span>
            </div>
            <span style={{ color: "#6EE7B7", fontSize: ".72rem", fontWeight: 800 }}>{procurementOpportunities.length} {procurementOpportunities.length === 1 ? "oportunidade ativa" : "oportunidades ativas"}</span>
          </div>
          <div style={{ display: "grid", gap: ".55rem" }}>
            {procurementOpportunities.map((request) => (
              <button key={request.id} type="button" onClick={() => onSelectProcurement(request.id)} style={{ display: "grid", gap: ".3rem", width: "100%", padding: ".8rem .9rem", borderRadius: 11, border: "1px solid rgba(56,214,160,.28)", background: "rgba(7,11,24,.38)", color: "#F8FAFC", textAlign: "left", cursor: "pointer" }}>
                <span style={{ fontWeight: 850, fontSize: ".86rem" }}>{request.title}</span>
                <span style={{ color: "#AFC0D6", fontSize: ".74rem" }}>{[request.municipality, request.island].filter(Boolean).join(", ") || "Cabo Verde"} · Ver oportunidade e contacto</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
