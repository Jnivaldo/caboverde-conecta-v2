import React, { useState } from "react";
import ConectaAIHub from "./ConectaAIHub";

type Message = { role: "user" | "assistant"; content: string };

export default function ConectaAIPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Olá! Sou o Conecta IA. Posso ajudar a encontrar funcionalidades no CaboVerde Conecta, preparar anúncios e esclarecer dúvidas sobre negócios e serviços em Cabo Verde. Como posso ajudar?" }
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(event: React.FormEvent) {
    event.preventDefault();
    const content = input.trim();
    if (!content || busy) return;
    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setInput("");
    setError("");
    setBusy(true);
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-10) }),
        signal: AbortSignal.timeout(30000),
      });
      const result = await response.json().catch(() => ({})) as { reply?: string; error?: string };
      if (!response.ok || !result.reply?.trim()) throw new Error(result.error || "O assistente está temporariamente indisponível. Tente novamente.");
      setMessages((current) => [...current, { role: "assistant", content: result.reply!.trim() }]);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível contactar o Conecta IA.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main style={{ display: "grid", gap: 22, color: "#EAF2FC" }}>
      <section style={{ borderRadius: 22, padding: "clamp(20px,4vw,34px)", border: "1px solid rgba(56,214,160,.28)", background: "linear-gradient(135deg,#10283B,#0C1728 72%)" }}>
        <span style={{ color: "#6EE7B7", fontWeight: 850, letterSpacing: ".12em", fontSize: ".74rem" }}>INTELIGÊNCIA ARTIFICIAL · CABOVERDE CONECTA</span>
        <h1 style={{ color: "#F8FAFC", fontSize: "clamp(1.7rem,4vw,2.5rem)", margin: "9px 0" }}>Conecta IA</h1>
        <p style={{ color: "#CBD5E1", lineHeight: 1.65, maxWidth: 720, margin: 0 }}>O seu assistente digital para esclarecer dúvidas, preparar anúncios, desenvolver ideias e encontrar oportunidades no mercado cabo-verdiano.</p>
      </section>
      <section aria-label="Conversa com Conecta IA" style={{ border: "1px solid rgba(148,163,184,.24)", borderRadius: 18, overflow: "hidden", background: "#101B2B" }}>
        <div style={{ padding: "14px 18px", borderBottom: "1px solid rgba(148,163,184,.18)", display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 10, height: 10, borderRadius: 99, background: "#34D399" }} />
          <strong style={{ color: "#F8FAFC" }}>Conversa com o assistente</strong>
          <span style={{ marginLeft: "auto", color: "#86EFAC", fontSize: ".75rem", fontWeight: 750 }}>ONLINE QUANDO DISPONÍVEL</span>
        </div>
        <div aria-live="polite" style={{ display: "grid", gap: 12, maxHeight: 420, overflowY: "auto", padding: 16 }}>
          {messages.map((message, index) => (
            <div key={index} style={{ justifySelf: message.role === "user" ? "end" : "start", maxWidth: "min(88%, 680px)", borderRadius: 14, padding: "11px 14px", background: message.role === "user" ? "#075E52" : "#1B2A3D", color: "#F8FAFC", lineHeight: 1.55, whiteSpace: "pre-wrap" }}>{message.content}</div>
          ))}
          {busy && <div role="status" style={{ color: "#AFC0D6", fontSize: ".88rem" }}>Conecta IA está a preparar a resposta…</div>}
        </div>
        <form onSubmit={sendMessage} style={{ display: "flex", gap: 9, padding: 12, borderTop: "1px solid rgba(148,163,184,.18)" }}>
          <input value={input} onChange={(event) => setInput(event.target.value)} aria-label="Escreva a sua mensagem" placeholder="Escreva a sua pergunta…" maxLength={3000} style={{ flex: 1, minWidth: 0, border: "1px solid #475569", borderRadius: 11, padding: "12px 13px", background: "#0B1422", color: "#F8FAFC", font: "inherit" }} />
          <button type="submit" disabled={busy || !input.trim()} style={{ border: 0, borderRadius: 11, padding: "0 18px", minHeight: 46, background: busy || !input.trim() ? "#475569" : "#087F70", color: "#fff", fontWeight: 800, cursor: busy ? "wait" : "pointer" }}>Enviar</button>
        </form>
        {error && <p role="alert" style={{ margin: "0 14px 14px", color: "#FCA5A5", fontSize: ".86rem" }}>{error}</p>}
        <p style={{ margin: "0 14px 14px", color: "#94A3B8", fontSize: ".75rem" }}>Não partilhe palavras-passe, códigos de autenticação ou dados bancários confidenciais. Confirme informações importantes antes de tomar decisões.</p>
      </section>
      <ConectaAIHub />
    </main>
  );
}
