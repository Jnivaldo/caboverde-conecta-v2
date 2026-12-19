import React, { useMemo, useState } from "react";
import ConectaAIAdvisor from "./ConectaAIAdvisor";

type HubTab = "consultor" | "prompts" | "academia" | "modelos" | "identidade";

const promptIdeas = [
  { id: "marketing", title: "Marketing e redes sociais", description: "Atrair clientes e criar conteúdos", icon: "✦", prompt: "Cria uma estratégia de marketing digital para o meu negócio, com calendário de publicações, ideias de vídeos curtos, textos de anúncios e chamadas para ação. Adapta as propostas ao mercado de Cabo Verde e a um orçamento realista." },
  { id: "vendas", title: "Aumentar vendas", description: "Converter mais contactos em clientes", icon: "↗", prompt: "Analisa o meu processo comercial e propõe melhorias para atrair potenciais clientes, responder a objeções, aumentar a conversão e fidelizar compradores. Inclui exemplos de mensagens comerciais." },
  { id: "atendimento", title: "Atendimento ao cliente", description: "Melhorar respostas e experiência", icon: "◎", prompt: "Desenha um padrão de atendimento ao cliente para o meu negócio. Cria respostas para perguntas frequentes, reclamações e pedidos de informação, com linguagem profissional, humana e clara." },
  { id: "gestao", title: "Gestão e produtividade", description: "Organizar tarefas e poupar tempo", icon: "▦", prompt: "Identifica tarefas repetitivas no meu negócio que podem ser simplificadas com ferramentas digitais e IA. Propõe um fluxo de trabalho prático, económico e seguro, por etapas." },
  { id: "concorrencia", title: "Diferenciar da concorrência", description: "Encontrar vantagens competitivas", icon: "◇", prompt: "Ajuda-me a analisar o posicionamento do meu negócio face à concorrência. Faz perguntas para recolher dados, identifica possíveis diferenciais e propõe experiências e serviços que valorizem a minha oferta. Não inventes dados sobre concorrentes." },
  { id: "negocio", title: "Criar ou expandir negócio", description: "Avaliar ideias e oportunidades", icon: "＋", prompt: "Avalia a minha ideia de negócio ou expansão. Identifica clientes-alvo, proposta de valor, custos a investigar, riscos, fontes de receita e um plano de validação de baixo custo antes de investir." },
];

const lessons = [
  { category: "Marketing", title: "Transforma uma ideia numa semana de conteúdos", detail: "Pede à IA sete publicações com objetivos diferentes: apresentar a empresa, mostrar o serviço, responder a dúvidas, partilhar prova social autorizada e convidar à compra.", action: "Prompt: Cria um calendário de 7 dias para as minhas redes sociais, com texto, formato, objetivo e chamada para ação." },
  { category: "Vendas", title: "Responde melhor e mais depressa", detail: "Cria modelos de resposta para perguntas frequentes, pedidos de preço e clientes indecisos. Revê sempre os textos antes de os enviar.", action: "Prompt: Cria 5 respostas curtas e humanas para clientes que perguntam pelo preço do meu serviço." },
  { category: "Gestão", title: "Descobre onde perdes tempo", detail: "Lista tarefas repetidas, frequência e tempo gasto. A IA pode ajudar a organizar prioridades e sugerir automatizações simples.", action: "Prompt: Ajuda-me a mapear as tarefas semanais da minha empresa e a encontrar 3 formas de poupar tempo." },
  { category: "Qualidade", title: "Transforma reclamações em melhorias", detail: "Agrupa reclamações por tema, procura causas recorrentes e define uma ação corretiva. Nunca partilhes dados pessoais de clientes.", action: "Prompt: Cria um processo para registar, classificar e resolver reclamações de clientes." },
  { category: "Estratégia", title: "Testa uma ideia antes de gastar", detail: "Pede hipóteses, perguntas para clientes e um pequeno teste. Não confundas previsões da IA com resultados comprovados.", action: "Prompt: Cria um teste de mercado de baixo custo para validar esta ideia de negócio." },
  { category: "Produtividade", title: "Usa a IA como assistente, não como decisor", detail: "A IA pode preparar rascunhos, resumos e listas. Confirma sempre números, obrigações legais, preços e informações importantes.", action: "Prompt: Organiza esta lista de tarefas por urgência, impacto e esforço, explicando os critérios." },
];

const businessTemplates = [
  { id: "orcamento", category: "Orçamentos", title: "Proposta de orçamento", description: "Apresenta um serviço com clareza e profissionalismo.", body: "PROPOSTA DE ORÇAMENTO\n\nEmpresa: [nome da empresa]\nCliente: [nome do cliente]\nData: [data]\n\nSERVIÇO / PRODUTO\n[Descrição clara do que será fornecido]\n\nDETALHE DOS CUSTOS\n- [Item 1]: [valor] CVE\n- [Item 2]: [valor] CVE\nTotal: [valor] CVE\n\nPrazo estimado: [prazo]\nCondições de pagamento: [condições]\nValidade desta proposta: [número] dias\n\nObservações: [o que está incluído e excluído]\n\nAgradecemos a oportunidade e ficamos disponíveis para esclarecer qualquer questão.\n[Contacto da empresa]" },
  { id: "proposta", category: "Vendas", title: "Apresentação comercial", description: "Explica a oferta e o valor para o potencial cliente.", body: "ASSUNTO: Proposta de colaboração — [empresa]\n\nExmo.(a) Sr.(a) [nome],\n\nSomos [nome da empresa] e ajudamos [tipo de cliente] a [benefício concreto] através de [produto ou serviço].\n\nA nossa proposta para si consiste em [descrever a solução], tendo como principais vantagens [vantagem 1] e [vantagem 2].\n\nGostaríamos de compreender melhor as suas necessidades e apresentar uma solução adequada, sem compromisso.\n\nPodemos combinar uma conversa em [sugestão de dia/período]?\n\nCom os melhores cumprimentos,\n[nome e contacto]" },
  { id: "whatsapp", category: "WhatsApp", title: "Primeira resposta a um cliente", description: "Responde a um pedido de informação de forma cordial.", body: "Olá, [nome]! Obrigado pelo contacto e pelo interesse nos nossos serviços.\n\nSerá um prazer ajudar. Para lhe dar uma informação correta, pode indicar-nos [pergunta essencial sobre o pedido]?\n\nAssim conseguimos apresentar-lhe a opção mais adequada. Estamos disponíveis para esclarecer qualquer dúvida.\n[Nome da empresa]" },
  { id: "seguimento", category: "WhatsApp", title: "Acompanhamento de orçamento", description: "Faz seguimento sem pressionar o cliente.", body: "Olá, [nome]. Esperamos que esteja tudo bem.\n\nEstamos a entrar em contacto para saber se teve oportunidade de analisar a proposta que enviámos sobre [serviço/produto].\n\nSe precisar de algum esclarecimento ou de ajustar algum detalhe, teremos todo o gosto em ajudar.\n\nObrigado pela atenção.\n[Nome / Empresa]" },
  { id: "campanha", category: "Marketing", title: "Campanha promocional", description: "Comunica uma oferta sem promessas enganosas.", body: "✨ [NOME DA CAMPANHA]\n\nConheça [produto/serviço] e aproveite [benefício real da oferta].\n\n✔ [Vantagem concreta 1]\n✔ [Vantagem concreta 2]\n📍 Localização: [local]\n📅 Válido até: [data, se aplicável]\n\nPara informações e condições, contacte-nos: [telefone/WhatsApp].\n\n[Nome da empresa]" },
  { id: "reclamacao", category: "Atendimento", title: "Resposta a uma reclamação", description: "Reconhece a preocupação e encaminha a resolução.", body: "Olá, [nome].\n\nLamentamos a situação que nos descreveu e agradecemos por nos ter dado conhecimento. Levamos o seu comentário a sério.\n\nPara analisarmos corretamente o sucedido, gostaríamos de confirmar [informação necessária], através de um canal privado.\n\nVamos verificar o caso e dar-lhe um retorno até [prazo realista].\n\nObrigado pela oportunidade de melhorar o nosso serviço.\n[Nome / Empresa]" },
  { id: "parceria", category: "Parcerias", title: "Pedido de parceria", description: "Abre uma conversa profissional com outra empresa.", body: "ASSUNTO: Proposta de parceria — [nome da empresa]\n\nExmos. Senhores,\n\nO nosso nome é [nome] e representamos [empresa/atividade], com atuação em [localização/mercado].\n\nEstamos a contactar-vos porque identificamos uma possível oportunidade de colaboração na área de [área]. Acreditamos que uma parceria poderá [benefício mútuo concreto].\n\nGostaríamos de apresentar melhor a ideia e perceber se existe interesse numa conversa inicial.\n\nAgradecemos a atenção.\n[Nome, função e contacto]" },
  { id: "cobranca", category: "Pagamentos", title: "Lembrete de pagamento", description: "Envia um lembrete educado e objetivo.", body: "Olá, [nome]. Esperamos que esteja bem.\n\nEste é um lembrete cordial relativo ao pagamento de [serviço/fatura], no valor de [valor] CVE, com vencimento em [data].\n\nSe o pagamento já foi efetuado, agradecemos que desconsidere esta mensagem. Caso necessite de confirmar os dados ou esclarecer alguma questão, estamos disponíveis através de [contacto].\n\nMuito obrigado.\n[Nome / Empresa]" },
];

const sectors = ["Hotel / Hospedagem", "Restaurante / Bar", "Comércio / Loja", "Construção / Imobiliária", "Transporte / Táxi", "Agricultura / Pesca", "Serviços profissionais", "Outra atividade"];
const challenges = ["Tenho poucas vendas", "Não consigo atrair novos clientes", "Estou a perder clientes para a concorrência", "Quero melhorar a qualidade dos serviços", "Tenho custos elevados", "Quero expandir o negócio", "Não sei como utilizar IA"];
const goals = ["Atrair mais clientes e aumentar receitas", "Melhorar a qualidade dos serviços", "Aumentar as vendas", "Reduzir custos e poupar tempo", "Destacar-me da concorrência", "Criar novas fontes de rendimento"];

export default function ConectaAIHub() {
  const [activeTab, setActiveTab] = useState<HubTab>("consultor");
  const [sector, setSector] = useState(sectors[0]);
  const [years, setYears] = useState("3 anos");
  const [challenge, setChallenge] = useState(challenges[0]);
  const [goal, setGoal] = useState(goals[0]);
  const [context, setContext] = useState("");
  const [generated, setGenerated] = useState("");
  const [selectedPrompt, setSelectedPrompt] = useState(promptIdeas[0].id);
  const [selectedTemplate, setSelectedTemplate] = useState(businessTemplates[0].id);
  const [templateValues, setTemplateValues] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const [brandName, setBrandName] = useState("");
  const [brandSector, setBrandSector] = useState(sectors[0]);
  const [brandLocation, setBrandLocation] = useState("");
  const [brandServices, setBrandServices] = useState("");
  const [brandAudience, setBrandAudience] = useState("");
  const [brandDifference, setBrandDifference] = useState("");
  const [brandPromise, setBrandPromise] = useState("");
  const [brandExperience, setBrandExperience] = useState("");
  const [brandServiceArea, setBrandServiceArea] = useState("");
  const [brandContact, setBrandContact] = useState("");
  const [brandTone, setBrandTone] = useState("Profissional e próximo");
  const [brandGenerated, setBrandGenerated] = useState("");
  const selectedIdea = useMemo(() => promptIdeas.find((item) => item.id === selectedPrompt) ?? promptIdeas[0], [selectedPrompt]);
  const selectedBusinessTemplate = useMemo(() => businessTemplates.find((item) => item.id === selectedTemplate) ?? businessTemplates[0], [selectedTemplate]);
  const renderedTemplate = useMemo(() => selectedBusinessTemplate.body.replace(/\[([^\]]+)\]/g, (match, key: string) => templateValues[key] || match), [selectedBusinessTemplate, templateValues]);

  const buildBrandIdentity = () => {
    const name = brandName.trim() || "[Nome da empresa / profissional]";
    const services = brandServices.trim() || "[Descrever os serviços principais]";
    const location = brandLocation.trim() || "[Localização / ilha]";
    const audience = brandAudience.trim() || "[Clientes que pretende alcançar]";
    const difference = brandDifference.trim() || "[Diferencial a confirmar]";
    const promise = brandPromise.trim() || "[Benefício principal para o cliente]";
    const experience = brandExperience.trim() || "[Experiência, qualificações ou especialização — se aplicável]";
    const serviceArea = brandServiceArea.trim() || location;
    const contact = brandContact.trim() || "[Telefone, WhatsApp, email ou forma de contacto]";
    const result = `IDENTIDADE COMERCIAL — ${name}

1. APRESENTAÇÃO DA EMPRESA
${name} atua na área de ${brandSector.toLowerCase()}, com presença em ${location}. Trabalhamos com ${audience}, disponibilizando ${services}. Procuramos oferecer ${promise}, com atenção às necessidades de cada cliente.

2. O QUE FAZEMOS
Os nossos principais serviços incluem:
${services}
Zona de atuação: ${serviceArea}.
Experiência e qualificações: ${experience}.

3. PROPOSTA DE VALOR
O benefício que queremos proporcionar: ${promise}.
O que distingue o negócio: ${difference}.
Estas afirmações devem ser confirmadas e sustentadas pela experiência real da empresa.

4. SLOGANS — TRÊS DIREÇÕES
• Foco no benefício: ${promise}.
• Foco na confiança: ${name} — compromisso com as necessidades de cada cliente.
• Foco na diferenciação: ${name} — ${difference}.

5. BIOGRAFIA PROFISSIONAL / PERFIL CURTO
${name} | ${brandSector} em ${location}. Apoiamos ${audience} com ${services}. Conheça a nossa oferta e fale connosco.

6. TEXTO PARA REDES SOCIAIS
Procura ${services}? A ${name} está em ${location} e trabalha para servir ${audience}. O nosso compromisso é ${promise}. Entre em contacto para saber mais: ${contact}.

7. CHAMADA PARA AÇÃO
Para informações, disponibilidade ou pedido de orçamento, contacte-nos através de ${contact}.

8. ORIENTAÇÃO DE COMUNICAÇÃO
Estilo: ${brandTone}.
• Utilizar frases claras e concretas.
• Mostrar benefícios reais e explicar os serviços sem exageros.
• Manter o mesmo tom nos anúncios, redes sociais, propostas e atendimento.
• Não afirmar certificações, anos de experiência, garantias ou resultados que não tenham sido confirmados.

REVISÃO ANTES DE PUBLICAR
Confirme o nome, localização, serviços, zona de atuação, contactos, qualificações e diferenciais. Substitua todos os campos entre parênteses retos que ainda estejam por preencher.`;
    setBrandGenerated(result);
    setCopied(false);
  };

  const buildBusinessPrompt = () => {
    const result = `Assume o papel de consultor sénior especializado em estratégia empresarial, marketing, vendas, experiência do cliente e transformação digital, com atenção à realidade de Cabo Verde.

CONTEXTO DO NEGÓCIO
- Atividade: ${sector}
- Antiguidade: ${years}
- Principal desafio: ${challenge}
- Objetivo prioritário: ${goal}
- Informação adicional: ${context.trim() || "Ainda não fornecida."}

A TUA MISSÃO
1. Começa por identificar o que ainda precisas de saber. Faz até 5 perguntas essenciais antes de apresentar conclusões quando os dados forem insuficientes.
2. Elabora um diagnóstico, separando factos fornecidos, hipóteses e informação em falta.
3. Identifica oportunidades concretas de crescimento e melhoria da qualidade.
4. Propõe ações prioritárias de baixo custo e ações de médio prazo.
5. Cria um plano de execução de 30 dias, dividido por semanas, com tarefas e responsáveis sugeridos.
6. Define indicadores mensuráveis para acompanhar vendas, clientes, satisfação, custos e produtividade, conforme aplicável.
7. Sugere como utilizar ferramentas de IA de forma prática, segura e económica.
8. Dá exemplos de mensagens, campanhas ou processos que possam ser aplicados imediatamente.

REGRAS
- Adapta as recomendações ao mercado cabo-verdiano, sem presumir dados que não foram fornecidos.
- Não inventes estatísticas, preços, concorrentes ou resultados garantidos.
- Explica os custos e riscos que precisam de ser confirmados.
- Prioriza ações realistas para uma pequena ou média empresa.
- Usa português claro, profissional e orientado para a execução.

FORMATO DA RESPOSTA
A. Resumo executivo
B. Diagnóstico e perguntas em falta
C. Cinco oportunidades prioritárias
D. Plano de ação de 30 dias
E. Estratégia de marketing e aquisição de clientes
F. Melhorias de qualidade e atendimento
G. Indicadores de sucesso
H. Próximos três passos concretos`;
    setGenerated(result);
    setCopied(false);
    setActiveTab("consultor");
  };

  const copyText = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const pageStyle: React.CSSProperties = { color: "#EAF2FC" };
  const inputStyle: React.CSSProperties = { width: "100%", minHeight: 46, borderRadius: 11, border: "1px solid rgba(148,177,211,.35)", background: "#0D1B2D", color: "#F8FAFC", padding: "11px 13px", font: "inherit", fontSize: 14, outlineColor: "#38D6A0" };
  const cardStyle: React.CSSProperties = { border: "1px solid rgba(148,177,211,.22)", borderRadius: 17, background: "linear-gradient(150deg,rgba(31,54,82,.92),rgba(15,30,49,.98))", boxShadow: "0 12px 28px rgba(0,0,0,.18)" };
  const primaryButton: React.CSSProperties = { border: "1px solid #6EE7B7", borderRadius: 11, background: "linear-gradient(135deg,#0F9B78,#087F70)", color: "#FFFFFF", fontWeight: 850, padding: "12px 17px", cursor: "pointer", minHeight: 46 };

  return (
    <div className="conecta-ai-hub" style={pageStyle}>
      <style>{`
        .conecta-ai-hub *{box-sizing:border-box}
        .conecta-ai-hub .ai-hero{position:relative;overflow:hidden;border:1px solid rgba(110,231,183,.3);border-radius:24px;padding:clamp(22px,4vw,42px);background:radial-gradient(circle at 85% 15%,rgba(20,184,166,.24),transparent 32%),linear-gradient(120deg,#0A1728 0%,#102A42 55%,#0D3B42 100%);box-shadow:0 20px 48px rgba(0,0,0,.26)}
        .conecta-ai-hub .ai-live{display:inline-flex;align-items:center;gap:10px;margin-top:18px;padding:9px 13px;border:1px solid rgba(110,231,183,.3);border-radius:999px;background:rgba(3,18,30,.48);color:#D9FBEA;font-size:12px;font-weight:800;letter-spacing:.02em;box-shadow:inset 0 1px 0 rgba(255,255,255,.06)}
        .conecta-ai-hub .ai-live-dot{width:8px;height:8px;border-radius:50%;background:#6EE7B7;box-shadow:0 0 0 0 rgba(110,231,183,.55);animation:ai-live-pulse 2s infinite}
        .conecta-ai-hub .ai-live-orb{position:absolute;right:7%;top:22%;width:112px;height:112px;border-radius:50%;border:1px solid rgba(110,231,183,.25);background:radial-gradient(circle,rgba(110,231,183,.16),rgba(20,184,166,.035) 58%,transparent 70%);box-shadow:0 0 55px rgba(20,184,166,.12);animation:ai-orb 5s ease-in-out infinite;pointer-events:none}
        .conecta-ai-hub .ai-live-orb:before,.conecta-ai-hub .ai-live-orb:after{content:"";position:absolute;inset:13px;border:1px solid rgba(110,231,183,.2);border-radius:50%;animation:ai-orbit 8s linear infinite}
        .conecta-ai-hub .ai-live-orb:after{inset:27px;border-color:rgba(110,231,183,.32);animation-direction:reverse;animation-duration:6s}
        .conecta-ai-hub .ai-result-enter{animation:ai-result-enter .48s cubic-bezier(.2,.75,.25,1) both}
        .conecta-ai-hub .ai-core{position:absolute;right:5%;top:18%;display:grid;place-items:center;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,rgba(56,214,160,.18) 0 17%,rgba(17,86,105,.16) 34%,transparent 70%);filter:drop-shadow(0 0 28px rgba(45,212,191,.18));pointer-events:none}
        .conecta-ai-hub .ai-core:before,.conecta-ai-hub .ai-core:after{content:"";position:absolute;inset:8px;border:1px solid rgba(110,231,183,.4);border-radius:50%;transform:rotateX(68deg) rotate(-22deg);animation:ai-core-spin 13s linear infinite}
        .conecta-ai-hub .ai-core:after{inset:25px;border-color:rgba(125,211,252,.38);transform:rotateY(68deg) rotate(25deg);animation-direction:reverse;animation-duration:10s}
        .conecta-ai-hub .ai-core-center{display:grid;place-items:center;width:66px;height:66px;border:1px solid rgba(167,243,208,.65);border-radius:22px;background:linear-gradient(145deg,rgba(20,184,166,.34),rgba(15,37,61,.92));box-shadow:0 0 35px rgba(45,212,191,.25);color:#D1FAE5;font-size:28px}
        .conecta-ai-hub .ai-core-label{position:absolute;bottom:-5px;padding:6px 10px;border:1px solid rgba(125,211,252,.25);border-radius:999px;background:rgba(4,19,34,.9);color:#CFFAFE;font-size:10px;font-weight:900;letter-spacing:.18em}
        .conecta-ai-hub .ai-hero-metrics{display:flex;gap:9px;flex-wrap:wrap;margin-top:22px}
        .conecta-ai-hub .ai-metric{padding:8px 11px;border:1px solid rgba(148,211,220,.22);border-radius:10px;background:rgba(4,18,31,.36);color:#D5F5EE;font-size:12px;font-weight:800}
        .conecta-ai-hub .ai-section-head{display:flex;align-items:center;gap:10px;margin-bottom:14px}
        .conecta-ai-hub .ai-section-icon{display:grid;place-items:center;width:38px;height:38px;border:1px solid rgba(110,231,183,.3);border-radius:12px;background:linear-gradient(145deg,rgba(20,184,166,.22),rgba(14,37,59,.8));color:#A7F3D0;font-size:18px}
        @keyframes ai-core-spin{to{transform:rotate(338deg) rotateX(68deg)}}
        @keyframes ai-live-pulse{0%{box-shadow:0 0 0 0 rgba(110,231,183,.5)}70%{box-shadow:0 0 0 8px rgba(110,231,183,0)}100%{box-shadow:0 0 0 0 rgba(110,231,183,0)}}
        @keyframes ai-orb{0%,100%{transform:translateY(0) scale(.96);opacity:.72}50%{transform:translateY(-8px) scale(1.04);opacity:1}}
        @keyframes ai-orbit{to{transform:rotate(360deg)}}
        @keyframes ai-result-enter{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        .conecta-ai-hub .ai-kicker{color:#6EE7B7;font-size:.72rem;font-weight:900;letter-spacing:.16em;text-transform:uppercase}
        .conecta-ai-hub .ai-title{margin:10px 0 12px;color:#F8FAFC;font-size:clamp(2rem,5vw,3.45rem);line-height:1.02;letter-spacing:-.055em;font-weight:950;max-width:780px}
        .conecta-ai-hub .ai-subtitle{color:#D4E2F1;line-height:1.65;max-width:740px;font-size:1rem}
        .conecta-ai-hub .ai-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:22px 0}
        .conecta-ai-hub .ai-tab{border:1px solid rgba(148,177,211,.32);border-radius:999px;background:linear-gradient(180deg,#1B3552,#12263D);color:#E5EFFB;padding:11px 17px;font-weight:850;cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 5px 14px rgba(0,0,0,.16);transition:transform .2s ease,border-color .2s ease,background .2s ease,box-shadow .2s ease}
        .conecta-ai-hub .ai-tab:hover{transform:translateY(-2px);border-color:rgba(110,231,183,.65);box-shadow:0 9px 20px rgba(0,0,0,.22)}
        .conecta-ai-hub .ai-tab[aria-pressed=true]{background:linear-gradient(135deg,#147D70,#0D5F59);border-color:#8AF0C6;color:#FFFFFF;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 0 2px rgba(110,231,183,.13),0 9px 22px rgba(0,0,0,.24)}
        .conecta-ai-hub .ai-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:17px}
        .conecta-ai-hub .ai-field{display:grid;gap:7px;min-width:0}
        .conecta-ai-hub .ai-field label{color:#EAF2FC;font-size:.84rem;font-weight:800}
        .conecta-ai-hub .ai-card{border:1px solid rgba(148,177,211,.28);border-radius:19px;background:linear-gradient(145deg,rgba(35,62,92,.96),rgba(13,29,48,.99));padding:20px;box-shadow:inset 0 1px 0 rgba(255,255,255,.055),0 13px 30px rgba(0,0,0,.22);transition:transform .22s ease,border-color .22s ease,box-shadow .22s ease,background .22s ease}
        .conecta-ai-hub .ai-card h3{color:#F8FAFC;margin:0 0 7px;font-size:1.08rem}
        .conecta-ai-hub .ai-idea:hover{border-color:rgba(110,231,183,.82);background:linear-gradient(145deg,rgba(40,79,105,.99),rgba(13,39,53,.99));box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 18px 36px rgba(0,0,0,.3),0 0 0 1px rgba(110,231,183,.12)}
        .conecta-ai-hub .ai-idea[aria-pressed=true]{border-color:#8AF0C6!important;background:linear-gradient(145deg,rgba(21,103,91,.52),rgba(13,35,52,.99));box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 0 0 2px rgba(110,231,183,.18),0 15px 32px rgba(0,0,0,.28)}
        .conecta-ai-hub .ai-primary{position:relative;overflow:hidden;border:1px solid #8AF0C6!important;border-radius:12px!important;background:linear-gradient(135deg,#13A889 0%,#087B70 55%,#075B60 100%)!important;color:#FFFFFF!important;font-weight:900!important;letter-spacing:.01em;box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 8px 20px rgba(0,0,0,.24),0 0 0 1px rgba(110,231,183,.08);transition:transform .2s ease,box-shadow .2s ease,filter .2s ease}
        .conecta-ai-hub .ai-primary:hover{transform:translateY(-2px);filter:brightness(1.08);box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 13px 25px rgba(0,0,0,.3),0 0 0 2px rgba(110,231,183,.15)}
        .conecta-ai-hub .ai-primary:active{transform:translateY(0);filter:brightness(.98)}
        .conecta-ai-hub .ai-card:focus-within{border-color:rgba(110,231,183,.48)}
        .conecta-ai-hub .ai-muted{color:#B9C9DB;line-height:1.55;font-size:.9rem}
        .conecta-ai-hub .ai-prompt{white-space:pre-wrap;overflow-wrap:anywhere;max-height:560px;overflow:auto;background:#091522;border:1px solid rgba(110,231,183,.28);border-radius:13px;padding:16px;color:#E6F2FF;font:13px/1.65 ui-monospace,SFMono-Regular,Menlo,monospace}
        .conecta-ai-hub .ai-idea{display:flex;flex-direction:column;gap:8px;min-height:160px;text-align:left;width:100%;color:#EAF2FC;cursor:pointer}
        .conecta-ai-hub .ai-idea:hover{border-color:rgba(110,231,183,.7);transform:translateY(-2px)}
        .conecta-ai-hub button:focus-visible,.conecta-ai-hub select:focus-visible,.conecta-ai-hub textarea:focus-visible{outline:3px solid #38D6A0;outline-offset:3px}
        @media(max-width:680px){.conecta-ai-hub .ai-grid{grid-template-columns:minmax(0,1fr)}.conecta-ai-hub .ai-hero{border-radius:18px}.conecta-ai-hub .ai-card{padding:15px}.conecta-ai-hub .ai-tabs{display:grid;grid-template-columns:1fr}.conecta-ai-hub .ai-tab{width:100%;text-align:left}}
        @media(max-width:680px){.conecta-ai-hub .ai-live-orb{right:-22px;top:12%;width:86px;height:86px;opacity:.65}.conecta-ai-hub .ai-core{right:4%;top:auto;bottom:10px;width:90px;height:90px;opacity:.65}.conecta-ai-hub .ai-core-center{width:42px;height:42px;border-radius:14px;font-size:20px}}
        @media(prefers-reduced-motion:reduce){.conecta-ai-hub *, .conecta-ai-hub *:before,.conecta-ai-hub *:after{animation:none!important;scroll-behavior:auto!important;transition:none!important}.conecta-ai-hub .ai-result-enter{opacity:1;transform:none}}
      `}</style>

      <section className="ai-hero">
        <div className="ai-live-orb" aria-hidden="true" />
        <div className="ai-kicker">Inteligência artificial para negócios</div>
        <div className="ai-live"><span className="ai-live-dot" /><span>CONECTA INTELLIGENCE</span><span style={{ color: "#A9C4D7", fontWeight: 600 }}>• Centro de estratégia</span></div>
        <h1 className="ai-title">Transforma ideias em crescimento.</h1>
        <div className="ai-core" aria-hidden="true"><div className="ai-core-center">✳</div><span className="ai-core-label">AI • HUB</span></div>
        <p className="ai-subtitle">Ferramentas práticas para empresários e profissionais que querem atrair clientes, melhorar serviços, poupar tempo e descobrir novas oportunidades — com a realidade de Cabo Verde em mente.</p>
        <div className="ai-hero-metrics"><span className="ai-metric">✦ Estratégia empresarial</span><span className="ai-metric">↗ Marketing & vendas</span><span className="ai-metric">⌘ Produtividade</span></div>
      </section>

      <div className="ai-tabs" role="tablist" aria-label="Ferramentas Conecta AI">
        <button className="ai-tab" type="button" role="tab" aria-selected={activeTab === "consultor"} aria-pressed={activeTab === "consultor"} onClick={() => setActiveTab("consultor")}>✦ Consultor IA</button>
        <button className="ai-tab" type="button" role="tab" aria-selected={activeTab === "prompts"} aria-pressed={activeTab === "prompts"} onClick={() => setActiveTab("prompts")}>⌘ Gerador de Prompts</button>
        <button className="ai-tab" type="button" role="tab" aria-selected={activeTab === "academia"} aria-pressed={activeTab === "academia"} onClick={() => setActiveTab("academia")}>▤ Academia IA</button>\n        <button className="ai-tab" type="button" role="tab" aria-selected={activeTab === "modelos"} aria-pressed={activeTab === "modelos"} onClick={() => setActiveTab("modelos")}>▧ Modelos comerciais</button>
        <button className="ai-tab" type="button" role="tab" aria-selected={activeTab === "identidade"} aria-pressed={activeTab === "identidade"} onClick={() => setActiveTab("identidade")}>✧ Identidade comercial</button>
      </div>

      {activeTab === "consultor" && (
        <section className="ai-card" aria-labelledby="ai-consult-title">
          <div className="ai-kicker">Diagnóstico orientado</div>
          <h2 id="ai-consult-title" style={{ color: "#F8FAFC", fontSize: "1.55rem", margin: "7px 0" }}>Conta-nos sobre o teu negócio</h2>
          <p className="ai-muted" style={{ marginTop: 0 }}>Preenche os campos essenciais. Vamos construir um prompt completo para obter uma análise empresarial mais útil numa ferramenta de IA.</p>
          <div className="ai-grid">
            <div className="ai-field"><label htmlFor="ai-sector">Atividade</label><select id="ai-sector" style={inputStyle} value={sector} onChange={(e) => setSector(e.target.value)}>{sectors.map((item) => <option key={item}>{item}</option>)}</select></div>
            <div className="ai-field"><label htmlFor="ai-years">Antiguidade do negócio</label><select id="ai-years" style={inputStyle} value={years} onChange={(e) => setYears(e.target.value)}>{["Menos de 1 ano","1–2 anos","3 anos","4–5 anos","Mais de 5 anos"].map((item) => <option key={item}>{item}</option>)}</select></div>
            <div className="ai-field"><label htmlFor="ai-challenge">Principal desafio</label><select id="ai-challenge" style={inputStyle} value={challenge} onChange={(e) => setChallenge(e.target.value)}>{challenges.map((item) => <option key={item}>{item}</option>)}</select></div>
            <div className="ai-field"><label htmlFor="ai-goal">Objetivo prioritário</label><select id="ai-goal" style={inputStyle} value={goal} onChange={(e) => setGoal(e.target.value)}>{goals.map((item) => <option key={item}>{item}</option>)}</select></div>
          </div>
          <div className="ai-field" style={{ marginTop: 15 }}><label htmlFor="ai-context">Descreve melhor a situação (opcional)</label><textarea id="ai-context" style={{ ...inputStyle, minHeight: 112, resize: "vertical" }} value={context} onChange={(e) => setContext(e.target.value)} placeholder="Ex.: Tenho um restaurante, quero melhorar a presença nas redes sociais e aumentar as reservas..."/></div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center", marginTop: 17 }}>
            <button type="button" className="ai-primary" style={primaryButton} onClick={buildBusinessPrompt}>✦ Preparar a minha estratégia</button>
            <span className="ai-muted">Gera um prompt profissional, sem enviar os teus dados para um serviço externo.</span>
          </div>
          {generated && <div className="ai-result-enter" aria-live="polite" style={{ marginTop: 22 }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 9 }}><h3 style={{ margin: 0, color: "#F8FAFC" }}>O teu prompt estratégico está pronto</h3><button type="button" className="ai-primary" style={{ ...primaryButton, minHeight: 40, padding: "8px 12px" }} onClick={() => void copyText(generated)}>⧉ {copied ? "Copiado" : "Copiar prompt"}</button></div><div className="ai-prompt">{generated}</div><p className="ai-muted">Cola este texto no ChatGPT, Gemini, Claude ou noutra ferramenta de IA. A primeira versão do Conecta AI prepara prompts; a ligação direta a um modelo de IA será uma etapa posterior.</p></div>}
        </section>
        <ConectaAIAdvisor sector={sector} challenge={challenge} goal={goal} context={context} />
      )}

      {activeTab === "prompts" && (
        <section>
          <div className="ai-section-head"><span className="ai-section-icon">⌘</span><div><div className="ai-kicker">MÓDULO 02 • BIBLIOTECA</div><h2 style={{ color: "#F8FAFC", margin: "4px 0 0" }}>O que queres melhorar hoje?</h2></div></div><div style={{ marginBottom: 15 }}><p className="ai-muted">Escolhe uma necessidade e recebe uma instrução profissional que podes adaptar ao teu negócio.</p></div>
          <div className="ai-grid">
            {promptIdeas.map((item) => <button key={item.id} type="button" className="ai-card ai-idea" onClick={() => { setSelectedPrompt(item.id); setCopied(false); }} aria-pressed={selectedPrompt === item.id} style={{ borderColor: selectedPrompt === item.id ? "#6EE7B7" : undefined }}><span style={{ color: "#6EE7B7", fontSize: 24 }}>{item.icon}</span><h3>{item.title}</h3><span className="ai-muted">{item.description}</span></button>)}
          </div>
          <div className="ai-card" style={{ marginTop: 16 }}><h3>{selectedIdea.title}</h3><p className="ai-muted">Prompt base — personaliza os campos entre parênteses antes de utilizar.</p><div className="ai-prompt">{selectedIdea.prompt + "\n\nInformações do meu negócio: [descreve a atividade, os clientes, a localização, o orçamento e o objetivo].\nAdapta a resposta à realidade de Cabo Verde. Não inventes dados; pergunta quando faltar informação."}</div><button type="button" className="ai-primary" style={{ ...primaryButton, marginTop: 12 }} onClick={() => void copyText(selectedIdea.prompt + "\n\nInformações do meu negócio: [descreve a atividade, os clientes, a localização, o orçamento e o objetivo].\nAdapta a resposta à realidade de Cabo Verde. Não inventes dados; pergunta quando faltar informação.")}>⧉ {copied ? "Copiado" : "Copiar este prompt"}</button></div>
        </section>
      )}

      {activeTab === "academia" && (
        <section>
          <div className="ai-section-head"><span className="ai-section-icon">▤</span><div><div className="ai-kicker">MÓDULO 03 • ACADEMIA</div><h2 style={{ color: "#F8FAFC", margin: "4px 0 0" }}>Pequenas ideias. Melhor trabalho.</h2></div></div><div style={{ marginBottom: 15 }}><p className="ai-muted">Dicas curtas para aplicar a IA com critério no dia a dia da empresa.</p></div>
          <div className="ai-grid">
            {lessons.map((item) => <article key={item.title} className="ai-card"><span className="ai-kicker">{item.category}</span><h3 style={{ marginTop: 9 }}>{item.title}</h3><p className="ai-muted">{item.detail}</p><div style={{ borderLeft: "3px solid #38D6A0", padding: "9px 11px", background: "rgba(4,18,31,.45)", borderRadius: "0 9px 9px 0", color: "#D9E6F5", fontSize: 13, lineHeight: 1.5 }}>{item.action}</div></article>)}
          </div>
        </section>
      )}


      {activeTab === "modelos" && (
        <section>
          <div className="ai-section-head"><span className="ai-section-icon">▧</span><div><div className="ai-kicker">MÓDULO 05 • FERRAMENTAS COMERCIAIS</div><h2 style={{ color: "#F8FAFC", margin: "4px 0 0" }}>Modelos prontos para o teu negócio</h2></div></div>
          <p className="ai-muted">Escolhe um modelo, preenche os campos e copia uma versão pronta a rever e enviar. Os valores e condições são da tua responsabilidade.</p>
          <div className="ai-grid">
            {businessTemplates.map(item => <button key={item.id} type="button" className="ai-card ai-idea" aria-pressed={selectedTemplate === item.id} onClick={() => { setSelectedTemplate(item.id); setTemplateValues({}); setCopied(false); }}><span className="ai-kicker">{item.category}</span><h3>{item.title}</h3><span className="ai-muted">{item.description}</span></button>)}
          </div>
          <div className="ai-card" style={{ marginTop: 16 }}>
            <div className="ai-kicker">{selectedBusinessTemplate.category}</div><h3 style={{ marginTop: 7 }}>{selectedBusinessTemplate.title}</h3>
            <p className="ai-muted">Substitui os campos entre parênteses retos. Os campos não preenchidos permanecem assinalados no texto.</p>
            <div className="ai-field"><label htmlFor="ai-template-values">Personalizações (uma por linha, no formato campo = valor)</label><textarea id="ai-template-values" value={Object.entries(templateValues).map(([k,v]) => k + " = " + v).join("\n")} onChange={e => { const next: Record<string,string> = {}; e.target.value.split("\n").forEach(line => { const idx = line.indexOf("="); if (idx > -1) next[line.slice(0,idx).trim()] = line.slice(idx+1).trim(); }); setTemplateValues(next); }} placeholder={"nome da empresa = Exemplo Lda\nnome do cliente = Maria\nvalor = 5000"} style={{ ...inputStyle, minHeight: 90, resize: "vertical" }} /></div>
            <div className="ai-prompt" style={{ marginTop: 13 }}>{renderedTemplate}</div>
            <button type="button" className="ai-primary" style={{ ...primaryButton, marginTop: 12 }} onClick={() => void copyText(renderedTemplate)}>⧉ {copied ? "Copiado" : "Copiar modelo preenchido"}</button>
          </div>
        </section>
      )}

      {activeTab === "identidade" && (
        <section className="ai-card" aria-labelledby="ai-brand-title">
          <div className="ai-section-head"><span className="ai-section-icon">✧</span><div><div className="ai-kicker">MÓDULO 06 • MARCA E POSICIONAMENTO</div><h2 id="ai-brand-title" style={{ color: "#F8FAFC", margin: "4px 0 0" }}>Dá uma identidade profissional ao teu negócio</h2></div></div>
          <p className="ai-muted">Cria uma apresentação da empresa, descrição dos serviços, slogan, biografia curta e texto para redes sociais. Preenche os dados reais para obter uma primeira versão coerente com o teu negócio.</p>
          <div className="ai-grid">
            <div className="ai-field"><label htmlFor="ai-brand-name">Nome da empresa / profissional</label><input id="ai-brand-name" style={inputStyle} value={brandName} onChange={e => setBrandName(e.target.value)} placeholder="Ex.: Oficina Santiago" /></div>
            <div className="ai-field"><label htmlFor="ai-brand-sector">Área de atividade</label><select id="ai-brand-sector" style={inputStyle} value={brandSector} onChange={e => setBrandSector(e.target.value)}>{sectors.map(item => <option key={item}>{item}</option>)}</select></div>
            <div className="ai-field"><label htmlFor="ai-brand-location">Localização / ilha</label><input id="ai-brand-location" style={inputStyle} value={brandLocation} onChange={e => setBrandLocation(e.target.value)} placeholder="Ex.: Tarrafal, Santiago" /></div>
            <div className="ai-field"><label htmlFor="ai-brand-audience">Quem são os teus clientes?</label><input id="ai-brand-audience" style={inputStyle} value={brandAudience} onChange={e => setBrandAudience(e.target.value)} placeholder="Ex.: famílias, empresas, turistas..." /></div>
            <div className="ai-field"><label htmlFor="ai-brand-services">Produtos ou serviços principais</label><textarea id="ai-brand-services" style={{ ...inputStyle, minHeight: 90, resize: "vertical" }} value={brandServices} onChange={e => setBrandServices(e.target.value)} placeholder="Descreve os serviços que realmente prestas." /></div>
            <div className="ai-field"><label htmlFor="ai-brand-difference">O que distingue o teu negócio?</label><textarea id="ai-brand-difference" style={{ ...inputStyle, minHeight: 90, resize: "vertical" }} value={brandDifference} onChange={e => setBrandDifference(e.target.value)} placeholder="Ex.: rapidez, experiência, atendimento, especialização..." /></div>
            <div className="ai-field"><label htmlFor="ai-brand-promise">Que benefício ofereces ao cliente?</label><textarea id="ai-brand-promise" style={{ ...inputStyle, minHeight: 90, resize: "vertical" }} value={brandPromise} onChange={e => setBrandPromise(e.target.value)} placeholder="Ex.: facilitar o transporte, refeições caseiras, reparações cuidadas..." /></div>
            <div className="ai-field"><label htmlFor="ai-brand-experience">Experiência, qualificações ou especialização (opcional)</label><input id="ai-brand-experience" style={inputStyle} value={brandExperience} onChange={e => setBrandExperience(e.target.value)} placeholder="Indica apenas informação que possas comprovar." /></div>
            <div className="ai-field"><label htmlFor="ai-brand-area">Zona onde prestas serviços</label><input id="ai-brand-area" style={inputStyle} value={brandServiceArea} onChange={e => setBrandServiceArea(e.target.value)} placeholder="Ex.: Tarrafal e Santa Catarina" /></div>
            <div className="ai-field"><label htmlFor="ai-brand-contact">Contacto para clientes</label><input id="ai-brand-contact" style={inputStyle} value={brandContact} onChange={e => setBrandContact(e.target.value)} placeholder="Telefone, WhatsApp ou email" /></div>
            <div className="ai-field"><label htmlFor="ai-brand-tone">Estilo de comunicação</label><select id="ai-brand-tone" style={inputStyle} value={brandTone} onChange={e => setBrandTone(e.target.value)}><option>Profissional e próximo</option><option>Elegante e premium</option><option>Moderno e dinâmico</option><option>Simples e familiar</option><option>Técnico e especializado</option></select></div>
          </div>
          <button type="button" className="ai-primary" style={{ ...primaryButton, marginTop: 17 }} onClick={buildBrandIdentity}>✧ Criar identidade comercial</button>
          {brandGenerated && <div className="ai-result-enter" aria-live="polite" style={{ marginTop: 20 }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 9 }}><h3 style={{ margin: 0, color: "#F8FAFC" }}>A identidade da tua marca está preparada</h3><button type="button" className="ai-primary" style={{ ...primaryButton, minHeight: 40, padding: "8px 12px" }} onClick={() => void copyText(brandGenerated)}>⧉ {copied ? "Copiado" : "Copiar identidade"}</button></div><div className="ai-prompt">{brandGenerated}</div><p className="ai-muted">Esta é uma primeira versão gerada localmente a partir dos teus campos, não uma análise de IA em tempo real. Revê e confirma tudo antes de publicar.</p></div>}
        </section>
      )}

      <section style={{ ...cardStyle, padding: 18, marginTop: 24, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 14 }}>
        <div><div className="ai-kicker">Utiliza com responsabilidade</div><h3 style={{ color: "#F8FAFC", margin: "7px 0" }}>A IA ajuda. A decisão continua a ser tua.</h3><p className="ai-muted" style={{ margin: 0 }}>Confirma informações importantes, protege dados de clientes e funcionários e não introduzas palavras-passe, dados bancários ou informação confidencial.</p></div>
        <div style={{ borderLeft: "1px solid rgba(148,177,211,.2)", paddingLeft: 15 }}><h3 style={{ color: "#F8FAFC", margin: "4px 0 7px" }}>Feito para negócios em Cabo Verde</h3><p className="ai-muted" style={{ margin: 0 }}>As sugestões devem considerar a dimensão da empresa, os clientes, a ilha, o orçamento e os recursos disponíveis. Quando faltarem dados, a ferramenta deve perguntar em vez de inventar.</p></div>
      </section>
    </div>
  );
}
