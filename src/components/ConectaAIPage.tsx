import React from "react";
import ConectaAIHub from "./ConectaAIHub";

export default function ConectaAIPage() {
  return (
    <main style={{ display: "grid", gap: 22, color: "#EAF2FC" }}>
      <section style={{ borderRadius: 22, padding: "clamp(20px,4vw,34px)", border: "1px solid rgba(56,214,160,.28)", background: "linear-gradient(135deg,#10283B,#0C1728 72%)" }}>
        <span style={{ color: "#6EE7B7", fontWeight: 850, letterSpacing: ".12em", fontSize: ".74rem" }}>FERRAMENTAS DIGITAIS · CABOVERDE CONECTA</span>
        <h1 style={{ color: "#F8FAFC", fontSize: "clamp(1.7rem,4vw,2.5rem)", margin: "9px 0" }}>Conecta IA</h1>
        <p style={{ color: "#CBD5E1", lineHeight: 1.65, maxWidth: 720, margin: 0 }}>Ferramentas práticas para planear o seu negócio, preparar conteúdos, criar instruções úteis e aprender a aplicar inteligência artificial no mercado cabo-verdiano.</p>
      </section>
      <ConectaAIHub />
    </main>
  );
}
