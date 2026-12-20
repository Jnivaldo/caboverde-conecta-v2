import React, { useMemo, useState } from "react";

type Props = { sector: string; challenge: string; goal: string; context: string };

const recommendations: Record<string, { focus: string; actions: string[]; metrics: string[] }> = {
  "Tenho poucas vendas": { focus: "Tornar a oferta mais clara e facilitar a decisão de compra.", actions: ["Escolhe um serviço ou produto principal e descreve o benefício concreto para o cliente.", "Cria três versões de uma oferta: essencial, recomendada e completa, sem baixar o preço automaticamente.", "Contacta antigos clientes com uma mensagem útil e personalizada, sem insistência."], metrics: ["Contactos recebidos", "Propostas enviadas", "Vendas fechadas e valor médio"] },
  "Não consigo atrair novos clientes": { focus: "Aumentar a descoberta do negócio e gerar contactos qualificados.", actions: ["Define dois perfis de cliente e os problemas que procuram resolver.", "Publica conteúdos úteis que mostrem o serviço, o processo e a localização.", "Pede recomendações a clientes satisfeitos e facilita o contacto por WhatsApp."], metrics: ["Novos contactos por semana", "Origem dos contactos", "Percentagem de contactos que pedem orçamento"] },
  "Estou a perder clientes para a concorrência": { focus: "Compreender por que os clientes escolhem alternativas e reforçar a proposta de valor.", actions: ["Conversa com cinco clientes recentes e pergunta o que valorizam e o que falta.", "Compara apenas aspetos verificáveis: prazo, qualidade, atendimento e clareza da oferta.", "Escolhe uma melhoria visível e comunica-a com exemplos verdadeiros."], metrics: ["Clientes que regressam", "Motivos de perda registados", "Satisfação após o serviço"] },
  "Quero melhorar a qualidade dos serviços": { focus: "Criar uma experiência consistente antes, durante e depois da venda.", actions: ["Desenha um processo simples com etapas e responsável por cada etapa.", "Cria uma lista de verificação de qualidade antes de entregar o serviço.", "Pede feedback após cada trabalho e regista correções necessárias."], metrics: ["Reclamações por período", "Serviços concluídos sem correção", "Avaliação dos clientes"] },
  "Tenho custos elevados": { focus: "Perceber quais despesas pesam mais sem comprometer a qualidade.", actions: ["Regista receitas e despesas por categoria durante quatro semanas.", "Identifica desperdícios, compras urgentes e tarefas duplicadas.", "Testa uma redução de custo de baixo risco e compara o resultado."], metrics: ["Custo por serviço ou venda", "Despesas por categoria", "Margem estimada"] },
  "Quero expandir o negócio": { focus: "Validar a procura antes de assumir novos custos fixos.", actions: ["Define uma hipótese concreta de expansão e o cliente que a compraria.", "Fala com potenciais clientes e recolhe sinais reais de interesse.", "Faz um teste pequeno, com orçamento e critério de sucesso definidos."], metrics: ["Potenciais clientes entrevistados", "Pedidos ou pré-encomendas reais", "Custo e retorno do teste"] },
  "Não sei como utilizar IA": { focus: "Começar com tarefas pequenas, repetitivas e fáceis de verificar.", actions: ["Escolhe uma tarefa semanal: rascunhos, ideias de conteúdo ou organização de tarefas.", "Usa um prompt com contexto, objetivo, público e formato pretendido.", "Confirma factos e remove dados pessoais antes de partilhar qualquer texto."], metrics: ["Tempo gasto na tarefa", "Número de revisões necessárias", "Utilidade do resultado"] },
};

const goalGuidance: Record<string, { focus: string; firstStep: string; metric: string }> = {
  "Atrair mais clientes e aumentar receitas": { focus: "Aquisição de clientes", firstStep: "Escolhe um canal para testar durante duas semanas e regista de onde vem cada novo contacto.", metric: "Novos contactos qualificados por canal" },
  "Melhorar a qualidade dos serviços": { focus: "Qualidade e consistência", firstStep: "Define um padrão mínimo de qualidade e uma lista de verificação antes de concluir cada serviço.", metric: "Serviços concluídos sem reclamação ou retrabalho" },
  "Aumentar as vendas": { focus: "Conversão comercial", firstStep: "Regista os pedidos recebidos, propostas enviadas e vendas fechadas para perceber onde os clientes desistem.", metric: "Percentagem de propostas convertidas em vendas" },
  "Reduzir custos e poupar tempo": { focus: "Eficiência operacional", firstStep: "Identifica uma tarefa repetitiva e mede o tempo e o custo que consome antes de a alterar.", metric: "Horas e custos poupados por semana" },
  "Destacar-me da concorrência": { focus: "Diferenciação comprovável", firstStep: "Pergunta a clientes atuais por que escolheram a tua empresa e transforma respostas reais numa mensagem clara.", metric: "Clientes que referem espontaneamente o diferencial" },
  "Criar novas fontes de rendimento": { focus: "Validação de novas ofertas", firstStep: "Apresenta uma ideia simples a potenciais clientes e recolhe manifestações concretas de interesse antes de investir.", metric: "Pedidos reais de informação ou intenção de compra" },
};

export default function ConectaAIAdvisor({ sector, challenge, goal, context }: Props) {
  const [show, setShow] = useState(false);
  const [notes, setNotes] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const plan = useMemo(() => recommendations[challenge] ?? recommendations["Tenho poucas vendas"], [challenge]);
  const goalPlan = useMemo(() => goalGuidance[goal] ?? goalGuidance["Atrair mais clientes e aumentar receitas"], [goal]);
  const sectorHint = sector.includes("Hotel") || sector.includes("Hospedagem")
    ? "Regista pedidos de informação, épocas de maior procura, origem dos contactos e motivos de desistência. Não prometas disponibilidade sem confirmação."
    : sector.includes("Restaurante")
    ? "Acompanha pratos mais pedidos, desperdício, tempo de espera e avaliações. Confirma custos dos ingredientes antes de alterar preços."
    : sector.includes("Transporte")
    ? "Acompanha pedidos, rotas, tempos, custos de combustível e pontualidade. Não partilhes dados pessoais de passageiros."
    : sector.includes("Comércio")
    ? "Acompanha produtos mais procurados, rotação de stock, margem e motivos de devolução."
    : sector.includes("Construção")
    ? "Regista horas, materiais, alterações ao orçamento e prazos por trabalho. Confirma medições e custos antes de apresentar propostas."
    : sector.includes("Agricultura") || sector.includes("Pesca")
    ? "Acompanha produção ou capturas, perdas, custos de transporte, sazonalidade e procura. Compara períodos equivalentes antes de tirar conclusões."
    : "Regista pedidos, prazos, qualidade entregue e feedback por tipo de serviço.";

  const planText = [
    "DIAGNÓSTICO PRÁTICO — CONECTA IA",
    "Atividade: " + sector,
    "Desafio indicado: " + challenge,
    "Objetivo prioritário: " + goal,
    "",
    "FOCO DO DESAFIO",
    plan.focus,
    "",
    "FOCO DO OBJETIVO",
    goalPlan.focus,
    "Primeiro passo recomendado: " + goalPlan.firstStep,
    "",
    "3 AÇÕES PRIORITÁRIAS",
    ...plan.actions.map((action, index) => (index + 1) + ". " + action),
    "",
    "PLANO DE 30 DIAS",
    "Semana 1 — Observar e medir: regista a situação atual, reúne dados básicos e fala com clientes.",
    "Semana 2 — Implementar: escolhe uma melhoria prioritária, define responsável e coloca-a em prática.",
    "Semana 3 — Testar: testa a mensagem, oferta ou processo com um grupo pequeno e recolhe feedback.",
    "Semana 4 — Avaliar: compara os indicadores, identifica o que funcionou e decide o próximo passo.",
    "",
    "INDICADORES A ACOMPANHAR",
    ...Array.from(new Set([...plan.metrics, goalPlan.metric])).map((metric) => "• " + metric),
    "",
    "ORIENTAÇÃO PARA ESTA ATIVIDADE",
    sectorHint,
    "",
    "CONTEXTO FORNECIDO",
    context.trim() || "Não foi acrescentada informação adicional. Recolhe dados antes de tomar decisões.",
    "",
    "NOTAS DO UTILIZADOR",
    notes.trim() || "Nenhuma nota adicional.",
    "",
    "NOTA DE RESPONSABILIDADE",
    "Este roteiro usa orientações predefinidas. Não é uma análise de IA em tempo real nem substitui dados contabilísticos, aconselhamento jurídico ou validação no terreno. Ajusta as ações à realidade e aos recursos da empresa."
  ].join("\n");

  const copyPlan = async () => {
    try {
      await navigator.clipboard.writeText(planText);
      setCopyStatus("Plano copiado. Já podes colá-lo onde precisares.");
    } catch {
      setCopyStatus("Não foi possível copiar automaticamente neste dispositivo. Seleciona o texto do plano e copia manualmente.");
    }
  };

  return (
    <section className="ai-card" style={{ marginTop: 18 }} aria-labelledby="ai-diagnostic-title">
      <div className="ai-kicker">MÓDULO 04 • PLANO DE CRESCIMENTO</div>
      <h2 id="ai-diagnostic-title" style={{ color: "#F8FAFC", fontSize: "1.45rem", margin: "7px 0" }}>Diagnóstico e plano de ação</h2>
      <p className="ai-muted">Transforma as tuas respostas num roteiro prático de 30 dias. Esta análise é gerada no dispositivo com orientações predefinidas — não é uma resposta de um modelo de IA.</p>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        <button type="button" className="ai-primary" style={{ border: "1px solid #8AF0C6", borderRadius: 12, background: "linear-gradient(135deg,#13A889,#075B60)", color: "#fff", fontWeight: 900, padding: "12px 17px", minHeight: 46, cursor: "pointer" }} onClick={() => { setShow(v => !v); setCopyStatus(""); }}>{show ? "Ocultar diagnóstico" : "Gerar diagnóstico e plano"}</button>
        <span className="ai-muted">Com base na atividade, no desafio e no objetivo selecionados.</span>
      </div>
      {show && <div className="ai-result-enter" style={{ marginTop: 18 }}>
        <div style={{ border: "1px solid rgba(110,231,183,.35)", borderRadius: 13, padding: 15, background: "rgba(4,18,31,.48)" }}>
          <div className="ai-kicker">FOCO RECOMENDADO PARA O DESAFIO</div>
          <h3 style={{ color: "#F8FAFC", margin: "7px 0" }}>{plan.focus}</h3>
          <div className="ai-kicker" style={{ marginTop: 14 }}>OBJETIVO PRIORITÁRIO • {goalPlan.focus.toUpperCase()}</div>
          <p style={{ color: "#DCE8F5", lineHeight: 1.6, margin: "7px 0" }}>{goalPlan.firstStep}</p>
          <p className="ai-muted" style={{ marginBottom: 0 }}>{sectorHint}</p>
        </div>
        <h3 style={{ color: "#F8FAFC", margin: "18px 0 9px" }}>3 ações prioritárias</h3>
        <ol style={{ color: "#DCE8F5", lineHeight: 1.65, paddingLeft: 22 }}>{plan.actions.map((action, index) => <li key={index} style={{ marginBottom: 7 }}>{action}</li>)}</ol>
        <h3 style={{ color: "#F8FAFC", margin: "18px 0 9px" }}>Plano de execução — 30 dias</h3>
        <div className="ai-grid">
          {[["Semana 1","Observar e medir","Regista a situação atual, reúne dados básicos e fala com alguns clientes."],["Semana 2","Implementar","Escolhe uma melhoria prioritária, define responsável e coloca-a em prática."],["Semana 3","Testar","Testa a mensagem, oferta ou processo com um grupo pequeno e recolhe feedback."],["Semana 4","Avaliar","Compara os indicadores, identifica o que funcionou e decide o próximo passo."]].map(([week, title, detail]) => <article key={week} className="ai-card" style={{ padding: 14 }}><span className="ai-kicker">{week}</span><h3 style={{ marginTop: 7 }}>{title}</h3><p className="ai-muted" style={{ marginBottom: 0 }}>{detail}</p></article>)}
        </div>
        <h3 style={{ color: "#F8FAFC", margin: "18px 0 9px" }}>Indicadores a acompanhar</h3>
        <ul style={{ color: "#DCE8F5", lineHeight: 1.7, paddingLeft: 22 }}>{Array.from(new Set([...plan.metrics, goalPlan.metric])).map(metric => <li key={metric}>{metric}</li>)}</ul>
        <div className="ai-field" style={{ marginTop: 14 }}><label htmlFor="ai-plan-notes">Notas e dados que queres acrescentar (opcional)</label><textarea id="ai-plan-notes" value={notes} onChange={event => { setNotes(event.target.value); setCopyStatus(""); }} placeholder="Ex.: orçamento disponível, número de clientes, ilha ou prazo..." style={{ width: "100%", minHeight: 85, borderRadius: 11, border: "1px solid rgba(148,177,211,.35)", background: "#0D1B2D", color: "#F8FAFC", padding: "11px 13px", font: "inherit" }} /></div>
        <button type="button" className="ai-primary" style={{ border: "1px solid #8AF0C6", borderRadius: 12, background: "linear-gradient(135deg,#13A889,#075B60)", color: "#fff", fontWeight: 900, padding: "11px 15px", marginTop: 12, cursor: "pointer" }} onClick={() => void copyPlan()}>⧉ Copiar diagnóstico e plano</button>
        {copyStatus && <p className="ai-muted" role="status" aria-live="polite" style={{ marginTop: 9 }}>{copyStatus}</p>}
      </div>}
    </section>
  );
}
