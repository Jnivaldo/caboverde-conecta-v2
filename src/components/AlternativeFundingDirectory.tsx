import React from "react";

type FundingRoute = {
  id: string;
  title: string;
  kind: string;
  audience: string;
  summary: string;
  conditions: string[];
  status: string;
  statusTone: "confirmed" | "check" | "institutional";
  sourceLabel: string;
  sourceUrl: string;
  verifiedAt: string;
};

const routes: FundingRoute[] = [
  {
    id: "progarante-pge",
    title: "Protocolo de Garantias Empresariais — Pró-Garante",
    kind: "Garantia de crédito",
    audience: "Micro, pequenas, médias e grandes empresas; instituições de microfinanças, conforme os limites publicados.",
    summary: "Facilita o acesso ao financiamento junto de instituições credoras, através da cobertura parcial do risco de crédito. A garantia não é um empréstimo nem dinheiro entregue diretamente à empresa.",
    conditions: [
      "Microempresa: crédito até 2.500.000 CVE; cobertura de garantia até 80%.",
      "Pequena empresa: crédito até 20.000.000 CVE; cobertura até 80%.",
      "Média empresa: crédito até 70.000.000 CVE; cobertura até 50%.",
      "Grande empresa: crédito até 75.000.000 CVE; cobertura até 70% (possível reforço sujeito a confirmação).",
      "Prazo de reembolso até 10 anos; carência de capital até 12 meses, conforme condições do protocolo."
    ],
    status: "Protocolo publicado em 03/12/2026. Elegibilidade, instituição aderente e disponibilidade da linha devem ser confirmadas antes de qualquer candidatura.",
    statusTone: "check",
    sourceLabel: "Pró-Garante — protocolo oficial",
    sourceUrl: "https://progarante.cv/produtos/protocolo-garantias-empresariais/",
    verifiedAt: "Pesquisa: 19/12/2026"
  },
  {
    id: "morabi-agro",
    title: "Microcrédito Agropecuário — MORABI",
    kind: "Microcrédito agrícola",
    audience: "Agricultores e criadores com atividade legal e viável, cabo-verdianos ou residentes estrangeiros autorizados.",
    summary: "Financiamento para preparação de terrenos, reforço da produção, equipamentos, reservatórios e cercas de proteção.",
    conditions: [
      "Montante publicado: até 1.500.000 CVE; prazo máximo: 60 meses.",
      "Taxa publicada: 1% a 1,5% ao mês. A página não esclarece se o método é flat ou efetivo; não comparar diretamente com TAN/TAEG bancárias.",
      "Comissão de crédito: 5,5% do valor; seguro de crédito: 1%.",
      "Carência entre 30 e 90 dias; pagamentos mensais, trimestrais ou semestrais, conforme o ciclo de produção.",
      "Exige fiador e seguro de crédito; há critérios de capacidade de pagamento e histórico de crédito."
    ],
    status: "Condições publicadas no site da MORABI. Confirmar disponibilidade, cálculo efetivo do custo total, documentos e condições atualizadas antes da candidatura.",
    statusTone: "check",
    sourceLabel: "MORABI — Microcrédito Agropecuário",
    sourceUrl: "https://morabicooperativa.cv/servico/microcredito/agropecuaria/",
    verifiedAt: "Pesquisa: 25/12/2026"
  },
  {
    id: "agrobusiness-progarante",
    title: "Agro Business — Plano Retoma / Pró-Garante",
    kind: "Linha de crédito com garantia",
    audience: "Empresas e projetos do setor agrícola elegíveis, mediante instituição financeira participante.",
    summary: "Linha específica para apoiar o desenvolvimento e a modernização agrícola. A Pró-Garante publica cobertura de garantia e comparticipação institucional, não um empréstimo direto ao agricultor.",
    conditions: [
      "Financiamento indicado até 10.000 contos (10.000.000 CVE).",
      "Cobertura de garantia publicada: 80% pela Pró-Garante.",
      "Comparticipação publicada: 10% do Ministério da Agricultura e Ambiente.",
      "A taxa, prazo, garantias restantes, banco operador e forma de candidatura dependem da operacionalização da linha."
    ],
    status: "A linha consta da página institucional do Plano Retoma. A página consultada não confirma se há candidaturas abertas ou fundos disponíveis neste momento; confirmar com a Pró-Garante e o banco operador.",
    statusTone: "check",
    sourceLabel: "Pró-Garante — Plano Retoma",
    sourceUrl: "https://progarante.cv/produtos/plano-retoma/",
    verifiedAt: "Pesquisa: 25/12/2026"
  },
  {
    id: "microcredito-bi",
    title: "Linha Especial de Microcrédito — BI / Pró-Garante",
    kind: "Microcrédito bancário",
    audience: "Microempreendedores e pequenos negócios que cumpram os critérios da linha.",
    summary: "Produto divulgado pela Pró-Garante e operado através do Banco Interatlântico (BI).",
    conditions: [
      "Montante até 550.000 CVE.",
      "Prazo até 60 meses.",
      "Taxa fixa publicada de 4,5% ao ano.",
      "Carência de capital até 6 meses, mediante análise.",
      "A página indica livrança em branco e pacto de preenchimento; é necessário confirmar requisitos e custos atuais com o BI."
    ],
    status: "Condições publicadas, mas a página consultada não confirma se a linha continua aberta ou com fundos disponíveis. Confirmar diretamente com o BI.",
    statusTone: "check",
    sourceLabel: "Pró-Garante — linha especial",
    sourceUrl: "https://progarante.cv/produtos/linha-especial-de-microcredito/",
    verifiedAt: "Pesquisa: 19/12/2026"
  },
  {
    id: "microfinancas",
    title: "Instituições de microcrédito registadas",
    kind: "Microfinanças",
    audience: "Pequenos empreendedores, incluindo atividades formais ou informais, de acordo com as regras de cada instituição.",
    summary: "O Banco de Cabo Verde indica sete instituições de microcrédito registadas. Esta via pode ser relevante para negócios de pequena dimensão que não se enquadram facilmente no crédito bancário tradicional.",
    conditions: [
      "Instituições identificadas pelo BCV: ASDIS, CITI.COOP, OM Crédito, SOLMI-COOP, SOLDIFOGO COOP, MORABI e FAMI-PICOS.",
      "Contactos e endereços constam do registo oficial do BCV; confirme sempre a inscrição e os dados antes de iniciar um pedido.",
      "Montantes, taxas, prazos, garantias e método de cálculo variam por instituição.",
      "Não comparar taxas mensais em método flat diretamente com TAN/TAEG bancárias sem calcular o custo total."
    ],
    status: "Registo institucional confirmado pelo BCV. As condições comerciais de cada instituição devem ser obtidas diretamente; não há uma candidatura única nacional.",
    statusTone: "confirmed",
    sourceLabel: "Banco de Cabo Verde — Supervisão de Microfinanças",
    sourceUrl: "https://www.bcv.cv/pt/Supervisao/MicroPrudencial/SupervisaoMicroFinancas/Paginas/SupervisaodeMicro.aspx",
    verifiedAt: "Pesquisa: 19/12/2026"
  },
  {
    id: "bvc",
    title: "Bolsa de Valores de Cabo Verde — financiamento empresarial",
    kind: "Mercado de capitais",
    audience: "Empresas privadas ou públicas, cotadas ou não cotadas, que cumpram os requisitos aplicáveis ao mercado.",
    summary: "As empresas podem estudar a emissão de obrigações para captar dívida de médio/longo prazo ou, quando adequado, a emissão de ações para captar capital. Não é um empréstimo bancário nem um programa de candidatura subsidiada.",
    conditions: [
      "A emissão de obrigações implica condições de remuneração e reembolso definidas na ficha técnica.",
      "A emissão de ações implica participação no capital e diluição dos atuais acionistas.",
      "Existem requisitos legais, documentação, custos e análise de elegibilidade; iniciar o processo com a BVC e intermediários autorizados."
    ],
    status: "Via de financiamento institucional publicada pela BVC. Não significa que exista uma oferta ou emissão aberta neste momento.",
    statusTone: "confirmed",
    sourceLabel: "BVC — soluções para empresas",
    sourceUrl: "https://bvc.cv/vem-para-bolsa-empresa",
    verifiedAt: "Pesquisa: 19/12/2026"
  },
  {
    id: "procapital",
    title: "Pró-Capital / Fundo Pró-Impacto",
    kind: "Capital de risco e investimento de impacto",
    audience: "PME e projetos com potencial de crescimento e impacto, sujeitos aos critérios de investimento do fundo.",
    summary: "Instrumento de participação no capital e investimento, distinto de crédito tradicional. A estrutura pode envolver entrada de um investidor no capital da empresa.",
    conditions: [
      "A avaliação depende do setor, modelo de negócio, equipa, sustentabilidade e potencial de crescimento.",
      "Critérios e disponibilidade atuais devem ser confirmados diretamente com a Pró-Capital.",
      "Critérios publicados em documentos antigos não devem ser tratados como regras atuais."
    ],
    status: "Instrumento institucional identificado. Critérios, montantes e disponibilidade atuais por confirmar; não apresentar como candidatura aberta.",
    statusTone: "check",
    sourceLabel: "Pró-Capital — informação institucional",
    sourceUrl: "https://procapital.cv/",
    verifiedAt: "Pesquisa: 19/12/2026"
  },
  {
    id: "afreximbank-iib",
    title: "Linha de financiamento PME — Afreximbank / iib West Africa",
    kind: "Linha de crédito institucional",
    audience: "PME elegíveis que obtenham financiamento através do iib West Africa, de acordo com os critérios acordados entre o banco e o Afreximbank.",
    summary: "Em 14/12/2026, o Afreximbank anunciou o desembolso de uma facilidade de EUR 5 milhões ao iib West Africa, que deverá canalizar os fundos para PME elegíveis em Cabo Verde.",
    conditions: [
      "Finalidades divulgadas: reforço da capacidade produtiva, competitividade empresarial e participação no comércio regional e internacional.",
      "A facilidade integra o Export SME Development Programme (ESDP) do Afreximbank.",
      "O montante por empresa, taxa, prazo, garantias, documentos e critérios detalhados não foram publicados no comunicado consultado.",
      "A empresa deve contactar o iib West Africa para confirmar se já recebe pedidos e quais as condições de subfinanciamento."
    ],
    status: "Desembolso institucional anunciado em 14/12/2026. Não significa que candidaturas estejam abertas nem que os fundos estejam disponíveis sem restrições; confirmar diretamente com o iib.",
    statusTone: "check",
    sourceLabel: "Comunicado Afreximbank — 14/12/2026",
    sourceUrl: "https://www.financialinsight.africa/fiz/articles/465/banking-finance/afreximbank-disburses-eur-5-million-small-and-medium-sized-enterprises-smes-finance-facility-to-intercontinental-investment-bank-iib-west-africa-expanding-its-footprint-in-the-country",
    verifiedAt: "Pesquisa: 19/12/2026"
  },
  {
    id: "tradeinvest",
    title: "Cabo Verde TradeInvest — facilitação do investimento",
    kind: "Apoio ao investidor e incentivos",
    audience: "Investidores e empresas que pretendam implementar, expandir ou exportar a partir de Cabo Verde.",
    summary: "Apoia processos de investimento, licenciamento, incentivos aplicáveis, exportação e ligação a parceiros. A instituição esclarece que não concede financiamento direto aos projetos.",
    conditions: [
      "Serviços incluem Balcão Único do Investidor e acompanhamento after-care.",
      "Os incentivos dependem do enquadramento legal e da aprovação do projeto.",
      "Confirmar os requisitos atuais diretamente com a agência."
    ],
    status: "Serviço institucional de facilitação. Não é crédito, subsídio automático nem financiamento direto.",
    statusTone: "institutional",
    sourceLabel: "Cabo Verde TradeInvest — FAQ oficial",
    sourceUrl: "https://cvtradeinvest.com/faqs",
    verifiedAt: "Pesquisa: 19/12/2026"
  },
  {
    id: "gef-blue-green",
    title: "Projetos de economia azul e verde — GEF / FAO",
    kind: "Programa institucional e subvenção",
    audience: "Entidades executoras, parceiros e beneficiários definidos no desenho do projeto; não presumir acesso individual direto.",
    summary: "O GEF aprovou um projeto para acelerar a transição azul e verde de Cabo Verde, abrangendo agricultura, pescas e turismo. O financiamento é canalizado através da estrutura do projeto e das entidades executoras.",
    conditions: [
      "Projeto aprovado para implementação em 20/12/2024.",
      "Subvenção GEF indicada: USD 10.024.158; cofinanciamento total indicado: USD 31.188.895.",
      "A existência do projeto não prova que haja candidaturas abertas para empresas ou particulares."
    ],
    status: "Projeto institucional aprovado. Não publicar como linha de crédito nem como candidatura aberta sem anúncio específico de oportunidades.",
    statusTone: "institutional",
    sourceLabel: "Global Environment Facility — ficha do projeto",
    sourceUrl: "https://www.thegef.org/projects-operations/projects/11255",
    verifiedAt: "Pesquisa: 19/12/2026"
  }
];

const toneStyles = {
  confirmed: { color: "#6EE7B7", border: "rgba(56,214,160,.36)", background: "rgba(16,185,129,.09)" },
  check: { color: "#FCD98A", border: "rgba(251,191,36,.32)", background: "rgba(245,158,11,.08)" },
  institutional: { color: "#93C5FD", border: "rgba(96,165,250,.32)", background: "rgba(59,130,246,.08)" }
};

export default function AlternativeFundingDirectory() {
  return (
    <section aria-labelledby="alternative-funding-title" style={{ display: "grid", gap: "1rem" }}>
      <style>{`
        section[aria-labelledby="alternative-funding-title"] article {
          border:1px solid rgba(148,163,184,.28) !important; border-radius:18px !important;
          padding:1.15rem !important; background:linear-gradient(155deg,rgba(25,43,67,.98),rgba(12,26,44,.98)) !important;
          box-shadow:0 14px 32px rgba(2,8,23,.18),inset 0 1px 0 rgba(255,255,255,.035);
          transition:transform .2s ease,border-color .2s ease,box-shadow .2s ease;
        }
        section[aria-labelledby="alternative-funding-title"] article:hover {
          transform:translateY(-2px); border-color:rgba(94,234,212,.5) !important;
          box-shadow:0 20px 38px rgba(2,8,23,.25);
        }
        section[aria-labelledby="alternative-funding-title"] article ul {
          padding:.9rem .9rem .9rem 1.9rem !important; border-radius:12px; background:rgba(4,15,29,.32);
        }
        section[aria-labelledby="alternative-funding-title"] article a { text-underline-offset:3px; }
        section[aria-labelledby="alternative-funding-title"] article a:focus-visible { outline:3px solid #67E8F9; outline-offset:3px; }
        @media(max-width:640px) {
          section[aria-labelledby="alternative-funding-title"] article { padding:1rem !important; border-radius:15px !important; }
          section[aria-labelledby="alternative-funding-title"] article ul { padding:.75rem .7rem .75rem 1.65rem !important; }
        }
        @media(prefers-reduced-motion:reduce) {
          section[aria-labelledby="alternative-funding-title"] article { transition:none !important; }
          section[aria-labelledby="alternative-funding-title"] article:hover { transform:none; }
        }
      `}</style>
      <div>
        <div style={{ color: "#6EE7B7", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".13em", textTransform: "uppercase" }}>PARA ALÉM DOS BANCOS</div>
        <h2 id="alternative-funding-title" style={{ margin: ".35rem 0 0", color: "#F8FAFC", fontSize: "clamp(1.35rem,3vw,1.9rem)", lineHeight: 1.15, fontWeight: 850, letterSpacing: "-.035em" }}>Outras fontes de financiamento e apoio</h2>
        <p style={{ margin: ".5rem 0 0", color: "#AFC0D6", lineHeight: 1.65, maxWidth: 850 }}>Compare também garantias, microcrédito, investimento de capital, mercado de capitais e programas institucionais. Cada modalidade tem regras diferentes e nem todas disponibilizam dinheiro diretamente ao empresário.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,285px),1fr))", gap: ".85rem" }}>
        {routes.map((route) => {
          const tone = toneStyles[route.statusTone];
          return (
            <article key={route.id} style={{ border: "1px solid rgba(148,163,184,.22)", borderRadius: 15, padding: "1rem", background: "linear-gradient(145deg,rgba(18,32,53,.96),rgba(13,25,43,.96))", display: "flex", flexDirection: "column", gap: ".7rem" }}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: ".45rem" }}>
                <span style={{ border: "1px solid rgba(110,231,183,.25)", borderRadius: 999, padding: ".28rem .58rem", color: "#6EE7B7", fontSize: ".69rem", fontWeight: 800 }}>{route.kind}</span>
              </div>
              <h3 style={{ margin: 0, color: "#F8FAFC", fontSize: "1rem", lineHeight: 1.35, fontWeight: 850 }}>{route.title}</h3>
              <p style={{ margin: 0, color: "#C3D0E0", fontSize: ".84rem", lineHeight: 1.55 }}>{route.summary}</p>
              <div style={{ color: "#CBD5E1", fontSize: ".78rem", lineHeight: 1.5 }}><strong style={{ color: "#F8FAFC" }}>A quem se destina:</strong> {route.audience}</div>
              <ul style={{ margin: 0, paddingLeft: "1.15rem", display: "grid", gap: ".35rem", color: "#BFCBDD", fontSize: ".78rem", lineHeight: 1.5 }}>
                {route.conditions.map((condition) => <li key={condition}>{condition}</li>)}
              </ul>
              <div style={{ marginTop: "auto", border: `1px solid ${tone.border}`, background: tone.background, borderRadius: 10, padding: ".7rem", color: "#D8E3EF", fontSize: ".76rem", lineHeight: 1.5 }}>
                <strong style={{ display: "block", color: tone.color, marginBottom: ".2rem" }}>Estado da informação</strong>
                {route.status}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: ".5rem", borderTop: "1px solid rgba(148,163,184,.16)", paddingTop: ".6rem" }}>
                <span style={{ color: "#94A3B8", fontSize: ".68rem" }}>{route.verifiedAt}</span>
                <a href={route.sourceUrl} target="_blank" rel="noreferrer" style={{ color: "#6EE7B7", fontSize: ".75rem", fontWeight: 800, textDecoration: "none" }}>{route.sourceLabel} ↗</a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
