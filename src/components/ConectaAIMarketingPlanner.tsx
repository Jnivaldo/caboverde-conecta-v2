import React, { useState } from "react";

const sectors = ["Hotel / Hospedagem", "Restaurante / Bar", "Comércio / Loja", "Construção / Imobiliária", "Transporte / Táxi", "Agricultura / Pesca", "Serviços profissionais", "Outra atividade"];
const goals = ["Atrair novos clientes", "Aumentar vendas", "Divulgar um novo serviço", "Promover uma oferta", "Fidelizar clientes", "Aumentar mensagens e pedidos de orçamento"];
const themes = [
  { title: "Apresenta o negócio", format: "Fotografia real", text: "Conheça o nosso negócio em {local}. Descubra os produtos e serviços que temos disponíveis. Fale connosco para saber mais." },
  { title: "Mostra um produto ou serviço", format: "Foto ou vídeo curto", text: "Hoje destacamos {oferta}. Explicamos o que inclui, como funciona e como pode ajudar. Envie-nos uma mensagem para mais informações." },
  { title: "Responde a uma dúvida frequente", format: "Pergunta e resposta", text: "Tem dúvidas sobre preços, disponibilidade ou funcionamento? Envie a sua pergunta. Teremos todo o gosto em esclarecer com informação atualizada." },
  { title: "Mostra o processo de trabalho", format: "Bastidores / vídeo curto", text: "Veja um pouco do cuidado e da atenção que colocamos no nosso trabalho. Partilhamos apenas imagens reais e autorizadas." },
  { title: "Partilha uma recomendação útil", format: "Dica em imagem ou texto", text: "Uma dica útil: informe-se sobre as opções, confirme os detalhes e escolha a solução adequada às suas necessidades." },
  { title: "Apresenta uma oferta real", format: "Imagem simples da campanha", text: "{oferta} — consulte as condições, o preço e a disponibilidade. Contacte-nos para confirmar os detalhes." },
  { title: "Convida à ação", format: "Publicação com chamada para ação", text: "Está à procura dos nossos serviços em {local}? Fale connosco: {contacto}. Estamos disponíveis para esclarecer as suas questões." },
];

export default function ConectaAIMarketingPlanner() {
  const [sector, setSector] = useState(sectors[0]);
  const [goal, setGoal] = useState(goals[0]);
  const [audience, setAudience] = useState("");
  const [location, setLocation] = useState("");
  const [offer, setOffer] = useState("");
  const [contact, setContact] = useState("");
  const [channels, setChannels] = useState("Facebook, Instagram e WhatsApp");
  const [period, setPeriod] = useState("7");
  const [frequency, setFrequency] = useState("3 publicações por semana");
  const [plan, setPlan] = useState("");
  const [copied, setCopied] = useState(false);

  const inputStyle: React.CSSProperties = { width: "100%", minHeight: 44, borderRadius: 10, border: "1px solid rgba(148,177,211,.35)", background: "#0B1B2B", color: "#F8FAFC", padding: "10px 12px", font: "inherit" };
  const fieldStyle: React.CSSProperties = { display: "flex", flexDirection: "column", gap: 7, minWidth: 0 };
  const labelStyle: React.CSSProperties = { color: "#E7F0FA", fontSize: 13, fontWeight: 800 };
  const buttonStyle: React.CSSProperties = { border: "1px solid rgba(110,231,183,.5)", background: "linear-gradient(135deg,#087F62,#0D9B78)", color: "#FFFFFF", borderRadius: 10, padding: "11px 16px", minHeight: 44, fontWeight: 800, cursor: "pointer" };

  const generate = () => {
    const count = period === "30" ? 30 : 7;
    const fill = (value: string, key: string) => value.trim() || "[" + key + "]";
    const lines = [
      "PLANO DE MARKETING — CONECTA AI",
      "Atividade: " + sector,
      "Objetivo: " + goal,
      "Duração: " + count + " dias | Frequência escolhida: " + frequency,
      "Canais: " + channels,
      "Público-alvo: " + fill(audience, "definir público"),
      "Localização: " + fill(location, "localização"),
      "Produto/serviço/oferta: " + fill(offer, "produto ou serviço"),
      "",
      "CALENDÁRIO EDITORIAL",
      "",
    ];
    for (let i = 0; i < count; i += 1) {
      const item = themes[i % themes.length];
      const message = item.text
        .replace(/\{local\}/g, fill(location, "localização"))
        .replace(/\{oferta\}/g, fill(offer, "produto ou serviço"))
        .replace(/\{contacto\}/g, fill(contact, "contacto"));
      lines.push("DIA " + (i + 1) + " — " + item.title);
      lines.push("Formato sugerido: " + item.format);
      lines.push("Canal: " + channels);
      lines.push("Texto-base: " + message);
      lines.push("Ação complementar: " + (i % 2 === 0 ? "Responder às mensagens e registar as perguntas frequentes." : "Acompanhar comentários e fazer seguimento cordial dos contactos."));
      lines.push("");
    }
    lines.push("ACOMPANHAMENTO");
    lines.push("- Regista alcance, comentários, mensagens recebidas e pedidos de orçamento.");
    lines.push("- Revê os resultados semanalmente e ajusta os conteúdos.");
    lines.push("- Confirma preços, datas, stock, disponibilidade e condições antes de publicar.");
    lines.push("- Usa fotografias próprias ou autorizadas e não inventes testemunhos, descontos ou escassez.");
    setPlan(lines.join("\n"));
    setCopied(false);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(plan);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="ai-card" aria-labelledby="ai-marketing-title">
      <div className="ai-section-head"><span className="ai-section-icon">▦</span><div><div className="ai-kicker">MÓDULO 07 • PLANEAMENTO E CONTEÚDO</div><h2 id="ai-marketing-title" style={{ color: "#F8FAFC", margin: "4px 0 0" }}>Planeia as tuas próximas publicações</h2></div></div>
      <p className="ai-muted">Cria um calendário prático com ideias e textos-base para Facebook, Instagram e WhatsApp. O planeador funciona localmente, sem enviar os teus dados para serviços externos.</p>
      <div className="ai-grid">
        <div style={fieldStyle}><label style={labelStyle} htmlFor="ai-mkt-sector">Atividade</label><select id="ai-mkt-sector" style={inputStyle} value={sector} onChange={e => setSector(e.target.value)}>{sectors.map(item => <option key={item}>{item}</option>)}</select></div>
        <div style={fieldStyle}><label style={labelStyle} htmlFor="ai-mkt-goal">Objetivo principal</label><select id="ai-mkt-goal" style={inputStyle} value={goal} onChange={e => setGoal(e.target.value)}>{goals.map(item => <option key={item}>{item}</option>)}</select></div>
        <div style={fieldStyle}><label style={labelStyle} htmlFor="ai-mkt-audience">Público-alvo (opcional)</label><input id="ai-mkt-audience" style={inputStyle} value={audience} onChange={e => setAudience(e.target.value)} placeholder="Ex.: famílias, turistas, empresas..." /></div>
        <div style={fieldStyle}><label style={labelStyle} htmlFor="ai-mkt-location">Localização / ilha</label><input id="ai-mkt-location" style={inputStyle} value={location} onChange={e => setLocation(e.target.value)} placeholder="Ex.: Tarrafal, Santiago" /></div>
        <div style={fieldStyle}><label style={labelStyle} htmlFor="ai-mkt-offer">Produto, serviço ou oferta</label><input id="ai-mkt-offer" style={inputStyle} value={offer} onChange={e => setOffer(e.target.value)} placeholder="O que pretendes divulgar?" /></div>
        <div style={fieldStyle}><label style={labelStyle} htmlFor="ai-mkt-contact">Contacto (opcional)</label><input id="ai-mkt-contact" style={inputStyle} value={contact} onChange={e => setContact(e.target.value)} placeholder="Telefone, WhatsApp ou página" /></div>
        <div style={fieldStyle}><label style={labelStyle} htmlFor="ai-mkt-channels">Canais de divulgação</label><select id="ai-mkt-channels" style={inputStyle} value={channels} onChange={e => setChannels(e.target.value)}><option>Facebook, Instagram e WhatsApp</option><option>Facebook e Instagram</option><option>WhatsApp</option><option>Facebook</option><option>Instagram</option></select></div>
        <div style={fieldStyle}><label style={labelStyle} htmlFor="ai-mkt-period">Duração do plano</label><select id="ai-mkt-period" style={inputStyle} value={period} onChange={e => setPeriod(e.target.value)}><option value="7">7 dias</option><option value="30">30 dias</option></select></div>
        <div style={fieldStyle}><label style={labelStyle} htmlFor="ai-mkt-frequency">Frequência pretendida</label><select id="ai-mkt-frequency" style={inputStyle} value={frequency} onChange={e => setFrequency(e.target.value)}><option>2 publicações por semana</option><option>3 publicações por semana</option><option>5 publicações por semana</option><option>1 publicação por dia</option></select></div>
      </div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", marginTop: 17 }}>
        <button type="button" className="ai-primary" style={buttonStyle} onClick={generate}>▦ Criar calendário de marketing</button>
        <span className="ai-muted">Os textos são rascunhos editáveis; nada é publicado automaticamente.</span>
      </div>
      {plan && <div className="ai-result-enter" aria-live="polite" style={{ marginTop: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 9 }}><h3 style={{ margin: 0, color: "#F8FAFC" }}>O teu calendário está pronto</h3><button type="button" className="ai-primary" style={buttonStyle} onClick={() => void copy()}>{copied ? "✓ Copiado" : "⧉ Copiar calendário"}</button></div>
        <pre className="ai-prompt" style={{ whiteSpace: "pre-wrap" }}>{plan}</pre>
        <p className="ai-muted">A frequência é uma orientação; o calendário apresenta uma ideia por dia para poderes selecionar as publicações adequadas. Revê e adapta tudo antes de publicar.</p>
      </div>}
    </section>
  );
}
