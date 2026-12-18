/**
 * CaboVerde Conecta V2 — historical property research audit.
 *
 * Internal reconciliation data only. This file is intentionally NOT imported by
 * public listing pages and does not create, publish, or seed marketplace listings.
 * The 299 baseline and 41 working fichas were recorded in conversation history;
 * the full itemized baseline was never saved as a separate file.
 */

export const propertyResearchHistoricalControl = {
  historicalProvisionalBaseline: 299,
  historicalWorkingFichas: 41,
  internalResearchEntriesInPr100: 71,
  internalResearchBreakdown: {
    masterWorkbookV2Rows: 20,
    boaVistaResearch15Dec2026: 14,
    otherHistoricalCandidates: 37,
  },
  confirmedNewUniquePropertiesFromThisReconciliation: 0,
  portalListingsCreated: 0,
  baselineStatus: "provisional_not_itemized_not_reconciled",
  workingFichasStatus: "historical_reference_set_not_fully_recovered",
  implementationStatus: "internal_audit_only",
  notes: [
    "299 é uma contagem histórica provisória feita durante a conversa; não existe lista-mãe integral guardada em ficheiro.",
    "41 fichas são um conjunto de trabalho referido no histórico, não 41 imóveis adicionais a somar aos 299.",
    "71 entradas internas constam do Draft PR #100: 20 linhas do Registo Mestre v2, 14 candidatos da pesquisa Boa Vista de 15/12/2026 e 37 candidatos históricos.",
    "As 71 entradas não significam 71 imóveis novos nem 71 imóveis únicos confirmados.",
    "A fonte de dados property-research-candidates.ts mantém os candidatos em modo de investigação; não são anúncios públicos.",
    "Nenhum anúncio fictício, conta, pagamento, reserva ou registo de cliente foi criado."
  ],
} as const;

export type HistoricalLeadStatus =
  | "user_provided_pending_validation"
  | "historical_candidate_pending_deduplication"
  | "possible_duplicate"
  | "excluded_not_counted"
  | "project_not_individual_property";

export type UserSubmittedPropertyLead = {
  id: string;
  island: string;
  municipality: string;
  locality: string;
  category: string;
  type: string;
  area: string;
  price: string;
  source: string;
  contact: string;
  status: HistoricalLeadStatus;
  details: string;
  countInHistorical299: "unknown_not_to_add";
  publicListing: false;
};

const facebookContact = "Tavares Tavares — +238 987 8250";

/**
 * Four property leads supplied directly by the user in the conversation.
 * They are kept separate from the historical 299 until matched against it.
 */
export const userSubmittedPropertyLeads: UserSubmittedPropertyLead[] = [
  {
    id: "USER-FB-PRAIA-COVA-MINHOTO-T3-164",
    island: "Santiago",
    municipality: "Praia",
    locality: "Cidadela / Cova Minhoto",
    category: "Imóvel para venda",
    type: "Apartamento T3",
    area: "164 m²",
    price: "Não divulgado",
    source: "Facebook — lead fornecido pelo utilizador",
    contact: facebookContact,
    status: "user_provided_pending_validation",
    details: "Primeiro andar; vista mar a partir da sala e cozinha; divisões amplas. Confirmar endereço exato, disponibilidade, preço e documentação.",
    countInHistorical299: "unknown_not_to_add",
    publicListing: false,
  },
  {
    id: "USER-FB-PRAIA-VILA-ESPERANCA-LOTE-210",
    island: "Santiago",
    municipality: "Praia",
    locality: "Vila Esperança",
    category: "Terreno para venda",
    type: "Lote residencial",
    area: "210 m²",
    price: "Não divulgado",
    source: "Facebook — lead fornecido pelo utilizador",
    contact: facebookContact,
    status: "user_provided_pending_validation",
    details: "Indicação de construção de dois pisos mais um piso recuado. Não fundir com referências históricas a lotes de 200 m² em Vila Esperança sem prova de identidade.",
    countInHistorical299: "unknown_not_to_add",
    publicListing: false,
  },
  {
    id: "USER-FB-PRAIA-FUNDU-KOBON-T0-T1-RENT",
    island: "Santiago",
    municipality: "Praia",
    locality: "Fundu Kobon / Achada de Santo António",
    category: "Imóvel para arrendamento",
    type: "Apartamentos T0/T1 — número de unidades por confirmar",
    area: "Não divulgada",
    price: "Não divulgado",
    source: "Facebook — lead fornecido pelo utilizador",
    contact: facebookContact,
    status: "user_provided_pending_validation",
    details: "Localização indicada na rua principal; anúncio dirigido a estudantes, jovens profissionais, casais e pequenas famílias. Não assumir que T0 e T1 correspondem a uma única unidade.",
    countInHistorical299: "unknown_not_to_add",
    publicListing: false,
  },
  {
    id: "USER-FB-PRAIA-CIDADELA-LOTE-250",
    island: "Santiago",
    municipality: "Praia",
    locality: "Cidadela, avenida principal, junto ao MTCV / zona da Aviação",
    category: "Terreno para venda",
    type: "Lote com duas frentes",
    area: "250 m²",
    price: "Não divulgado",
    source: "Facebook — lead fornecido pelo utilizador",
    contact: facebookContact,
    status: "user_provided_pending_validation",
    details: "Potencial residencial/comercial sujeito a confirmação da viabilidade urbanística. Confirmar localização, limites, documentação e preço.",
    countInHistorical299: "unknown_not_to_add",
    publicListing: false,
  },
];

/**
 * References from the later Boa Vista audit. They are cross-reference keys,
 * not extra property counts. Blank details are deliberately left blank.
 */
export const boaVistaHistoricalReferenceCodes = [
  "AL09V",
  "AL052V",
  "AL46V",
  "AL016PV",
  "AL33V",
  "AL041V",
  "AL043V",
  "AL042V",
  "AL022V",
  "AL044V",
  "AL35V",
  "S116.2.093",
  "S116.2.361",
  "S116.2.360",
  "S116.2.284",
  "S116.2.358",
] as const;

export const historicalDuplicateAndExclusionDecisions = [
  {
    reference: "AL015V / AL057V / B1",
    status: "excluded_not_counted" as const,
    reason: "Duplicações identificadas durante a comparação da pesquisa Boa Vista.",
  },
  {
    reference: "AL066V",
    status: "historical_candidate_pending_deduplication" as const,
    reason: "Ficou sob análise; não contar como novo sem comparação final.",
  },
  {
    reference: "Ca’ Celeste / Ca’ Marta / Cá Boteto / ATP 10",
    status: "possible_duplicate" as const,
    reason: "Sal Rei T0/T1/penthouses; excluídos da contagem enquanto possíveis duplicados.",
  },
  {
    reference: "Tassel — 198 m²",
    status: "excluded_not_counted" as const,
    reason: "Possível duplicação de Villa Verde/Canna; não somar sem prova de identidade distinta.",
  },
  {
    reference: "Arrendamento T3 Santa Maria / Chã de Areia",
    status: "excluded_not_counted" as const,
    reason: "Localização contraditória entre fontes; excluído da contagem.",
  },
  {
    reference: "T10 Lazareto / espaço comercial Che Guevara-Laginha",
    status: "historical_candidate_pending_deduplication" as const,
    reason: "Pistas para comparação com o inventário histórico; não contar como novos.",
  },
  {
    reference: "Carvoeiros — 200.000 m²",
    status: "excluded_not_counted" as const,
    reason: "Área e identidade não confirmadas no histórico recuperado.",
  },
] as const;

export const boaVistaDevelopmentProjectsNotToCountAsIndividualHomes = [
  {
    name: "Tropical Retreat",
    status: "project_not_individual_property" as const,
    note: "Projeto imobiliário; não contar como uma unidade residencial individual.",
  },
  {
    name: "Pedra Encantada",
    status: "project_not_individual_property" as const,
    note: "Projeto de cinco villas, referência global de €690.000; recuperar as unidades individualizadas antes de criar fichas.",
  },
  {
    name: "Turquoise Bay",
    status: "project_not_individual_property" as const,
    note: "Projeto com 41 apartamentos; não contar o empreendimento como um único imóvel nem somar 41 unidades sem prova de oferta individual.",
  },
  {
    name: "Tropical Bliss",
    status: "project_not_individual_property" as const,
    note: "Seis lotes futuros; excluídos da contagem de imóveis disponíveis.",
  },
] as const;

export const historicalReconciliationRules = [
  "Uma propriedade física corresponde a uma ficha principal.",
  "Uma fonte nova para um imóvel existente atualiza a ficha; não cria automaticamente um imóvel novo.",
  "Fração/unidade individual identificável pode ter ficha própria, ligada ao empreendimento.",
  "Um empreendimento ou projeto não é contado como uma moradia; contar unidades apenas quando individualizadas.",
  "Áreas, preços e moedas divergentes são preservados lado a lado, sem conversão ou escolha arbitrária.",
  "Candidatos com identidade incerta permanecem separados e marcados como pendentes; não fundir apenas por tipologia ou área semelhante.",
  "Disponibilidade permanece por confirmar até validação com proprietário/agência.",
  "Leads fornecidos pelo utilizador ficam separados do inventário histórico até deduplicação.",
  "Nada nesta auditoria é publicado no marketplace.",
] as const;
