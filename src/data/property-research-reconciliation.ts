/**
 * CaboVerde Conecta V2 — first reconciliation pass.
 *
 * Internal research only. No public listing, seed, migration or production data.
 * This file links the 20 Registo Mestre v2 rows to the corresponding records
 * in property-research-candidates.ts. It does NOT add them to the historical
 * 299 provisional count.
 */

export type ReconciliationDecision =
  | "matched_to_master"
  | "probable_match_to_master"
  | "pending_historical_299"
  | "pending_identity_or_unit_split"
  | "project_not_counted_as_single_property";

export type MasterCandidateMatch = {
  masterRow: number;
  masterLabel: string;
  candidateIds: string[];
  decision: ReconciliationDecision;
  confidence: "high" | "medium" | "low";
  rationale: string;
  countEffect: "no_increase";
};

export const masterV2Reconciliation: MasterCandidateMatch[] = [
  {
    masterRow: 1,
    masterLabel: "Vila Beta 24 — Cidadela — T3",
    candidateIds: ["CV-IMO-SANTIAGO-PRAIA-HOD-BETA24"],
    decision: "matched_to_master",
    confidence: "high",
    rationale: "Mesmo imóvel/unidade; manter as áreas e preços divergentes das fontes na mesma ficha.",
    countEffect: "no_increase",
  },
  {
    masterRow: 2,
    masterLabel: "Vila Gamma 14 — Cidadela — T3",
    candidateIds: ["CV-IMO-SANTIAGO-PRAIA-HOD-GAMMA14"],
    decision: "matched_to_master",
    confidence: "high",
    rationale: "Mesmo imóvel/unidade; catálogo oficial e anúncio secundário divergem em preço e área.",
    countEffect: "no_increase",
  },
  {
    masterRow: 3,
    masterLabel: "Duplex + apartamento T2 — Palmarejo",
    candidateIds: ["CV-IMO-SANTIAGO-PRAIA-EXPO-XB14"],
    decision: "matched_to_master",
    confidence: "high",
    rationale: "Uma propriedade física com duas unidades residenciais; não separar em dois imóveis principais.",
    countEffect: "no_increase",
  },
  {
    masterRow: 4,
    masterLabel: "Apartamento T2 — Platô — 75 m²",
    candidateIds: ["CV-IMO-SANTIAGO-PRAIA-PLATO-T2-75"],
    decision: "matched_to_master",
    confidence: "high",
    rationale: "Correspondência por tipologia, área, localização e fonte Homescape Verde.",
    countEffect: "no_increase",
  },
  {
    masterRow: 5,
    masterLabel: "Apartamento T3 — Palmarejo Centro — 120 m²",
    candidateIds: ["CV-IMO-SANTIAGO-PRAIA-PALMAREJO-T3-120"],
    decision: "matched_to_master",
    confidence: "high",
    rationale: "Correspondência por tipologia, área, localização e preço de referência.",
    countEffect: "no_increase",
  },
  {
    masterRow: 6,
    masterLabel: "Apartamento T3 — Palmarejo Grande — 128 m²",
    candidateIds: ["CV-IMO-SANTIAGO-PRAIA-PALMAREJO-GRANDE-T3-128"],
    decision: "matched_to_master",
    confidence: "high",
    rationale: "Correspondência por tipologia, área, localização e preço de referência.",
    countEffect: "no_increase",
  },
  {
    masterRow: 7,
    masterLabel: "Terreno — Chão Bom / Lém Mendes — 135,90 m²",
    candidateIds: ["CV-IMO-SANTIAGO-TARRAFAL-CHAO-BOM-LOTE9378"],
    decision: "matched_to_master",
    confidence: "high",
    rationale: "Mesmo lote 9378, mesma área e preço; o próprio candidato já assinala possível duplicação anterior.",
    countEffect: "no_increase",
  },
  {
    masterRow: 8,
    masterLabel: "Terreno — Tarrafal — 158 m²",
    candidateIds: ["CV-IMO-SANTIAGO-TARRAFAL-TERR-158"],
    decision: "matched_to_master",
    confidence: "high",
    rationale: "Mesmo registo Homescape Verde, tipologia, área e preço.",
    countEffect: "no_increase",
  },
  {
    masterRow: 9,
    masterLabel: "Terreno — Tarrafal — 187,50/188 m²",
    candidateIds: ["CV-IMO-SANTIAGO-TARRAFAL-TERR-1875"],
    decision: "matched_to_master",
    confidence: "high",
    rationale: "Mesmo registo Homescape Verde; conservar 187,50 m² e 188 m² como valores de origem.",
    countEffect: "no_increase",
  },
  {
    masterRow: 10,
    masterLabel: "Lote Achada Galego — L01",
    candidateIds: ["CV-IMO-SANTIAGO-SANTACATARINA-ACHADAGALEGO-L01"],
    decision: "probable_match_to_master",
    confidence: "medium",
    rationale: "Provável correspondência com o conjunto Imobisol 000260; confirmar identidade lote a lote porque a fonte Homescape e os valores '$00' diferem.",
    countEffect: "no_increase",
  },
  {
    masterRow: 11,
    masterLabel: "Lote Achada Galego — L02",
    candidateIds: ["CV-IMO-SANTIAGO-SANTACATARINA-ACHADAGALEGO-L02"],
    decision: "probable_match_to_master",
    confidence: "medium",
    rationale: "Provável correspondência com o conjunto Imobisol 000260; confirmar identidade lote a lote.",
    countEffect: "no_increase",
  },
  {
    masterRow: 12,
    masterLabel: "Lote Achada Galego — L03",
    candidateIds: ["CV-IMO-SANTIAGO-SANTACATARINA-ACHADAGALEGO-L03"],
    decision: "probable_match_to_master",
    confidence: "medium",
    rationale: "Provável correspondência com o conjunto Imobisol 000260; confirmar identidade lote a lote.",
    countEffect: "no_increase",
  },
  {
    masterRow: 13,
    masterLabel: "Lote Achada Galego — L04",
    candidateIds: ["CV-IMO-SANTIAGO-SANTACATARINA-ACHADAGALEGO-L04"],
    decision: "probable_match_to_master",
    confidence: "medium",
    rationale: "Provável correspondência com o conjunto Imobisol 000260; confirmar identidade lote a lote.",
    countEffect: "no_increase",
  },
  {
    masterRow: 14,
    masterLabel: "Lote Achada Galego — L05",
    candidateIds: ["CV-IMO-SANTIAGO-SANTACATARINA-ACHADAGALEGO-L05"],
    decision: "probable_match_to_master",
    confidence: "medium",
    rationale: "Provável correspondência com o conjunto Imobisol 000260; confirmar identidade lote a lote.",
    countEffect: "no_increase",
  },
  {
    masterRow: 15,
    masterLabel: "Lote Achada Galego — L06",
    candidateIds: ["CV-IMO-SANTIAGO-SANTACATARINA-ACHADAGALEGO-L06"],
    decision: "probable_match_to_master",
    confidence: "medium",
    rationale: "Provável correspondência com o conjunto Imobisol 000260; confirmar identidade lote a lote.",
    countEffect: "no_increase",
  },
  {
    masterRow: 16,
    masterLabel: "Lote Achada Galego — L07",
    candidateIds: ["CV-IMO-SANTIAGO-SANTACATARINA-ACHADAGALEGO-L07"],
    decision: "probable_match_to_master",
    confidence: "medium",
    rationale: "Provável correspondência com o conjunto Imobisol 000260; confirmar identidade lote a lote.",
    countEffect: "no_increase",
  },
  {
    masterRow: 17,
    masterLabel: "Tarrafal Bay IV — T1, frações E/F/I/J — 48,19 m²",
    candidateIds: ["CV-IMO-SANTIAGO-TARRAFALBAYIV-T1-4819"],
    decision: "matched_to_master",
    confidence: "high",
    rationale: "Mesmas quatro frações agrupadas no anúncio de origem; confirmar disponibilidade de cada fração antes de publicar.",
    countEffect: "no_increase",
  },
  {
    masterRow: 18,
    masterLabel: "Tarrafal Bay IV — loja fração A — 214,17 m²",
    candidateIds: ["CV-IMO-SANTIAGO-TARRAFALBAYIV-LOJA-A-21417"],
    decision: "matched_to_master",
    confidence: "high",
    rationale: "Correspondência por empreendimento, fração e área.",
    countEffect: "no_increase",
  },
  {
    masterRow: 19,
    masterLabel: "Tarrafal Bay IV — loja fração B — 225,99 m²",
    candidateIds: ["CV-IMO-SANTIAGO-TARRAFALBAYIV-LOJA-B-22599"],
    decision: "matched_to_master",
    confidence: "high",
    rationale: "Correspondência por empreendimento, fração e área.",
    countEffect: "no_increase",
  },
  {
    masterRow: 20,
    masterLabel: "Apartamento T3 — Vila Acácia II / Palha C",
    candidateIds: ["CV-IMO-SANTIAGO-PRAIA-PALHAC-VILAACACIAII-T3"],
    decision: "matched_to_master",
    confidence: "high",
    rationale: "Mesmo imóvel, localização, tipologia e preço de 7.700.000 CVE; o histórico já o identificava como repetido.",
    countEffect: "no_increase",
  },
];

/**
 * Next historical review queue. These entries remain research candidates and
 * must be reconciled against the conversation's provisional 299 before count.
 */
export const historicalReviewQueue = {
  boaVista: {
    candidateCount: 14,
    knownEarlierProvisionalInclusion: 7,
    inclusionIdentity: "not individually mapped yet",
    action: "compare each candidate ID and source reference against the historical 299",
  },
  otherHistoricalCandidates: {
    candidateCount: 37,
    action: "reconcile by source reference, development, exact location, unit/fraction and area",
  },
  workingFichas: {
    historicalReferenceCount: 41,
    recoveredInFull: false,
    action: "recover remaining ficha details from conversation history; do not treat as 41 additional properties",
  },
  historicalBaseline299: {
    status: "provisional_not_itemized",
    action: "reconstruct from dated conversation milestones and recovered fichas; never infer missing rows",
  },
} as const;

export const firstPassReconciliationSummary = {
  masterRowsReviewed: 20,
  highConfidenceMatches: 13,
  probableMatches: 7,
  unresolvedMasterRows: 0,
  confirmedNewUniqueProperties: 0,
  historical299Changed: false,
  portalListingsCreated: 0,
  publicDataChanged: false,
} as const;
