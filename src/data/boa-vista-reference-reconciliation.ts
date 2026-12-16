/**
 * CaboVerde Conecta V2 — Boa Vista reference reconciliation, pass 1.
 * Crosswalk between the 14 candidates recovered from 15/12 and the later
 * agency reference codes. This is internal research only, not public listings.
 * "same project" is not sufficient proof of same unit; keep uncertain matches open.
 */

export type BoaVistaMatchStatus =
  | "strong_match_same_type_area_reference"
  | "probable_match_needs_source_confirmation"
  | "possible_same_project_different_unit"
  | "no_direct_match_in_recovered_reference_set"
  | "classification_or_identity_pending";

export const boaVistaCandidateReferenceCrosswalk = [
  {
    candidateId: "CV-IMO-BOAVISTA-BV-BLUE-LUXURY-T2-108",
    candidate: "Blue Luxury Tower — T2 — 108 m²",
    relatedReferences: ["AL034V"],
    referenceDetails: "AL034V — Blue Luxury Tower — T2 — 96,12 m² — 134.600 EUR",
    status: "possible_same_project_different_unit",
    decision: "Não fundir. Mesmo empreendimento e tipologia, mas diferença de área de 11,88 m². Confirmar fração/planta e anúncio de origem.",
    countEffect: "no_automatic_change",
  },
  {
    candidateId: "CV-IMO-BOAVISTA-BV-NOS-KASA-BB-190",
    candidate: "Nos Kasa B&B — unidade por classificar — 190 m²",
    relatedReferences: [],
    referenceDetails: "Nenhuma correspondência direta no conjunto de códigos recuperados.",
    status: "classification_or_identity_pending",
    decision: "Confirmar se é propriedade anunciada para venda ou alojamento turístico/negócio em funcionamento. Não criar ficha pública de alojamento sem clarificar a categoria e finalidade.",
    countEffect: "no_automatic_change",
  },
  {
    candidateId: "CV-IMO-BOAVISTA-BV-CA-JINNY-T2-99",
    candidate: "Ca' Jinny — T2 — 99 m² — João Questão",
    relatedReferences: ["AL031V"],
    referenceDetails: "AL031V — João Questão — T2 — 99 m² + terraço 24 m²",
    status: "probable_match_needs_source_confirmation",
    decision: "Provável correspondência por localidade, tipologia e área interior. Confirmar nome do empreendimento, fotos, terraço e referência original antes de fundir.",
    countEffect: "no_automatic_change",
  },
  {
    candidateId: "CV-IMO-BOAVISTA-BV-BLUE-LUXURY-T1-70",
    candidate: "Blue Luxury Tower — T1 — 70 m² — 99.400 EUR",
    relatedReferences: ["CDG035V"],
    referenceDetails: "CDG035V — Blue Luxury Tower — T1 — 70 m² — 99.400 EUR",
    status: "strong_match_same_type_area_reference",
    decision: "Correspondência forte entre candidato e código posterior. Manter uma única unidade, conservando CDG035V como referência de agência.",
    countEffect: "no_automatic_change",
  },
  {
    candidateId: "CV-IMO-BOAVISTA-BV-TAMBRA-T3-195",
    candidate: "Tambra — T3 — 195 m² — Sal Rei",
    relatedReferences: [],
    referenceDetails: "O histórico recuperado menciona Tambra Residence T3 — 195 m² — €295.000, mas não preserva o código de agência.",
    status: "probable_match_needs_source_confirmation",
    decision: "Provável correspondência com a ficha Tambra Residence T3 de 195 m². Confirmar preço, fotos e localização exata; não somar como duas unidades.",
    countEffect: "no_automatic_change",
  },
  {
    candidateId: "CV-IMO-BOAVISTA-BV-B1-PENTHOUSE-T2-183",
    candidate: "B1 Residences — penthouse T2 — 183 m²",
    relatedReferences: ["AL13V", "AL15V"],
    referenceDetails: "AL13V — penthouse T2 — 174 m²; AL15V — penthouse T2 — 204,32 m²",
    status: "possible_same_project_different_unit",
    decision: "Não fundir. O mesmo empreendimento tem pelo menos duas referências de penthouse T2 com áreas diferentes. O candidato de 183 m² pode ser outra unidade ou uma medição divergente.",
    countEffect: "no_automatic_change",
  },
  {
    candidateId: "CV-IMO-BOAVISTA-BV-ROSA-DEI-VENTI-T2-71",
    candidate: "Rosa Dei Venti — T2 — 71 m² — Sal Rei",
    relatedReferences: [],
    referenceDetails: "Sem código correspondente no conjunto recuperado.",
    status: "no_direct_match_in_recovered_reference_set",
    decision: "Manter candidato separado e pendente de comparação com a base histórica de 299.",
    countEffect: "no_automatic_change",
  },
  {
    candidateId: "CV-IMO-BOAVISTA-BV-ROTXINHA-T1-77",
    candidate: "Rotxinha — T1 — 77 m² — Sal Rei",
    relatedReferences: [],
    referenceDetails: "Sem código correspondente no conjunto recuperado.",
    status: "no_direct_match_in_recovered_reference_set",
    decision: "Manter candidato separado e pendente de comparação com a base histórica de 299.",
    countEffect: "no_automatic_change",
  },
  {
    candidateId: "CV-IMO-BOAVISTA-BV-B1-T1-73",
    candidate: "B1 Residences — T1 — 73 m²",
    relatedReferences: ["AL06V"],
    referenceDetails: "AL06V — B1 Residences — T1 — 72,35 m²",
    status: "probable_match_needs_source_confirmation",
    decision: "Provável correspondência por empreendimento, tipologia e proximidade de área (0,65 m²). Confirmar fração e planta.",
    countEffect: "no_automatic_change",
  },
  {
    candidateId: "CV-IMO-BOAVISTA-BV-B1-T1-77",
    candidate: "B1 Residences — T1 — 77 m²",
    relatedReferences: ["AL08V"],
    referenceDetails: "AL08V — B1 Residences — T1 — 76,70 m²",
    status: "probable_match_needs_source_confirmation",
    decision: "Provável correspondência por empreendimento, tipologia e proximidade de área (0,30 m²). Confirmar fração e planta.",
    countEffect: "no_automatic_change",
  },
  {
    candidateId: "CV-IMO-BOAVISTA-BV-WHITE-HOTEL-T1-40",
    candidate: "White Hotel — unidade T1 — 40 m²",
    relatedReferences: [],
    referenceDetails: "Sem código correspondente no conjunto recuperado.",
    status: "classification_or_identity_pending",
    decision: "Confirmar se é uma fração autónoma para venda ou parte integrante de uma unidade hoteleira/atividade turística.",
    countEffect: "no_automatic_change",
  },
  {
    candidateId: "CV-IMO-BOAVISTA-BV-SUMA-SPORT-T1-90",
    candidate: "Suma Sport — T1 — 90 m²",
    relatedReferences: [],
    referenceDetails: "Sem código correspondente no conjunto recuperado.",
    status: "no_direct_match_in_recovered_reference_set",
    decision: "Manter candidato separado e pendente de comparação com a base histórica de 299.",
    countEffect: "no_automatic_change",
  },
  {
    candidateId: "CV-IMO-BOAVISTA-BV-B1-T2-104",
    candidate: "B1 Residences — T2 — 104 m²",
    relatedReferences: ["AL14V", "AL16V"],
    referenceDetails: "AL14V — T2 — 166,58 m² + terraço 69,6 m²; AL16V — T2 — 166,62 m² + terraço 68,11 m²",
    status: "possible_same_project_different_unit",
    decision: "Não fundir. As áreas interiores das referências são substancialmente superiores. Confirmar se o candidato de 104 m² é outra unidade ou se a medição original excluía áreas.",
    countEffect: "no_automatic_change",
  },
  {
    candidateId: "CV-IMO-BOAVISTA-BV-BLUE-LUXURY-T2-90",
    candidate: "Blue Luxury Tower — T2 — 90 m² — Sal Rei",
    relatedReferences: ["AL034V"],
    referenceDetails: "AL034V — Blue Luxury Tower — T2 — 96,12 m² — 134.600 EUR",
    status: "possible_same_project_different_unit",
    decision: "Não fundir automaticamente. Mesmo empreendimento e tipologia, mas diferença de 6,12 m². Verificar fração, varanda e área bruta/útil.",
    countEffect: "no_automatic_change",
  },
] as const;

export const boaVistaAdditionalAuditReferenceQueue = [
  { code: "AL04V", type: "T2", area: "85 m²", locality: "Sal Rei", status: "unmatched_reference_pending_historical_299" },
  { code: "AL041V", type: "T2", area: "85 m² + terraço 18 m²", locality: "Estoril", status: "unmatched_reference_pending_historical_299" },
  { code: "AL066V", type: "T2", area: "86 m²", locality: "Praia de Cabral", status: "unmatched_reference_pending_historical_299" },
  { code: "AL042V", type: "T3", area: "140 m²", locality: "Praia de Cabral", status: "unmatched_reference_pending_historical_299" },
  { code: "AL10V", type: "T1", area: "69,28 m²", locality: "B1 Residences — João Questão", status: "unmatched_reference_pending_historical_299" },
  { code: "AL11V", type: "T1", area: "69,28 m²", locality: "B1 Residences — João Questão", status: "unmatched_reference_pending_historical_299" },
  { code: "AL12V", type: "T1", area: "61,40 m²", locality: "B1 Residences — João Questão", status: "unmatched_reference_pending_historical_299" },
  { code: "AL14V", type: "T2", area: "166,58 m² + terraço 69,6 m²", locality: "B1 Residences — João Questão", status: "unmatched_reference_pending_historical_299" },
  { code: "AL16V", type: "T2", area: "166,62 m² + terraço 68,11 m²", locality: "B1 Residences — João Questão", status: "unmatched_reference_pending_historical_299" },
  { code: "AL003V", type: "", area: "", locality: "Boa Vista", status: "source_details_not_recovered" },
  { code: "AL09V", type: "", area: "", locality: "Boa Vista", status: "source_details_not_recovered" },
  { code: "CDG036V", type: "", area: "", locality: "Boa Vista", status: "source_details_not_recovered" },
  { code: "AL037V", type: "", area: "", locality: "Boa Vista", status: "source_details_not_recovered" },
  { code: "AL70V", type: "", area: "", locality: "Boa Vista", status: "source_details_not_recovered" },
  { code: "AL05V", type: "", area: "", locality: "Boa Vista", status: "source_details_not_recovered" },
  { code: "AL022V", type: "", area: "", locality: "Boa Vista", status: "source_details_not_recovered" },
  { code: "AL35V", type: "", area: "", locality: "Boa Vista", status: "source_details_not_recovered" },
  { code: "AL073V", type: "", area: "", locality: "Boa Vista", status: "source_details_not_recovered" },
  { code: "AL016PV", type: "", area: "", locality: "Boa Vista", status: "source_details_not_recovered" },
] as const;

export const boaVistaFirstPassSummary = {
  candidatesReviewed: 14,
  strongMatches: 1,
  probableMatches: 3,
  sameProjectDifferentUnitOrArea: 3,
  noDirectMatchInRecoveredReferenceSet: 3,
  identityOrClassificationPending: 2,
  unmatchedAdditionalAuditReferences: 19,
  confirmedNewUniqueProperties: 0,
  historical299Changed: false,
  publicListingsCreated: 0,
} as const;
