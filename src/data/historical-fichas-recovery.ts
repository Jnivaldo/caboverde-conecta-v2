/**
 * CaboVerde Conecta V2 — recuperação documental de referências históricas Boa Vista.
 *
 * Este registo preserva referências recuperadas nas conversas de 15/12/2026.
 * NÃO atribui números de ficha 1–20: a correspondência entre estas sequências de
 * códigos e a numeração original das 41 fichas não foi recuperada.
 * Não cria anúncios nem altera o total histórico bruto provisório de 299.
 */
export const boaVistaRecoveredReferenceSequences = {
  recoveryDate: "2026-12-16",
  historicalBaseline: 299,
  originalFicheNumbering: "not_recovered",
  sequences: [
    {
      label: "Sequência de oito referências mencionada por volta das 22:37",
      codes: [
        "AL12V", "AL15V", "AL003V", "AL09V",
        "AL034V", "CDG035V", "CDG036V", "AL037V",
      ],
      note: "Não presumir que correspondem às fichas originais 1–8; são códigos de referência de Boa Vista.",
    },
    {
      label: "Segunda sequência de oito referências mencionada por volta das 22:38",
      codes: [
        "AL066V", "AL70V", "AL05V", "AL022V",
        "AL35V", "AL073V", "AL016PV", "AL042V",
      ],
      note: "Não presumir que correspondem às fichas originais 9–16; são códigos de referência de Boa Vista.",
    },
  ],
  knownReferenceDetails: [
    { code: "AL034V", project: "Blue Luxury Tower", locality: "Sal Rei", type: "T2", area: "96,12 m²", price: "134.600 EUR", status: "candidate_pending_deduplication" },
    { code: "CDG035V", project: "Blue Luxury Tower", locality: "Sal Rei", type: "T1", area: "70 m²", price: "99.400 EUR", status: "candidate_pending_deduplication" },
    { code: "AL066V", project: "Praia de Cabral", locality: "Boa Vista", type: "T2", area: "86 m²", price: "165.000 EUR", status: "candidate_pending_deduplication" },
    { code: "AL042V", project: "Praia de Cabral", locality: "Boa Vista", type: "T3", area: "140 m²", price: "265.000 EUR", status: "candidate_pending_deduplication" },
    { code: "AL12V", project: "B1 Residences", locality: "João Questão", type: "T1", area: "61,40 m²", price: "not_recovered", status: "candidate_pending_deduplication" },
    { code: "AL15V", project: "B1 Residences", locality: "João Questão", type: "Penthouse T2", area: "204,32 m²", price: "not_recovered", status: "candidate_pending_deduplication" },
    { code: "AL003V", project: "not_recovered", locality: "Boa Vista", type: "not_recovered", area: "not_recovered", price: "not_recovered", status: "reference_only_details_missing" },
    { code: "AL09V", project: "not_recovered", locality: "Boa Vista", type: "not_recovered", area: "not_recovered", price: "not_recovered", status: "reference_only_details_missing" },
    { code: "CDG036V", project: "not_recovered", locality: "Boa Vista", type: "not_recovered", area: "not_recovered", price: "not_recovered", status: "reference_only_details_missing" },
    { code: "AL037V", project: "not_recovered", locality: "Boa Vista", type: "not_recovered", area: "not_recovered", price: "not_recovered", status: "reference_only_details_missing" },
    { code: "AL70V", project: "not_recovered", locality: "Boa Vista", type: "not_recovered", area: "not_recovered", price: "not_recovered", status: "reference_only_details_missing" },
    { code: "AL05V", project: "not_recovered", locality: "Boa Vista", type: "not_recovered", area: "not_recovered", price: "not_recovered", status: "reference_only_details_missing" },
    { code: "AL022V", project: "not_recovered", locality: "Boa Vista", type: "not_recovered", area: "not_recovered", price: "not_recovered", status: "reference_only_details_missing" },
    { code: "AL35V", project: "not_recovered", locality: "Boa Vista", type: "not_recovered", area: "not_recovered", price: "not_recovered", status: "reference_only_details_missing" },
    { code: "AL073V", project: "not_recovered", locality: "Boa Vista", type: "not_recovered", area: "not_recovered", price: "not_recovered", status: "reference_only_details_missing" },
    { code: "AL016PV", project: "not_recovered", locality: "Boa Vista", type: "not_recovered", area: "not_recovered", price: "not_recovered", status: "reference_only_details_missing" },
  ],
  crossChecks: [
    "AL034V T2 96,12 m² não deve ser fundido automaticamente com o candidato Blue Luxury T2 108 m².",
    "CDG035V identifica Blue Luxury T1 70 m² por 99.400 EUR; comparar como provável correspondência do candidato de mesma tipologia e área.",
    "AL066V T2 86 m² Praia de Cabral não deve ser fundido com candidatos de 199,55 m² ou 111,75 m².",
    "AL042V T3 140 m² Praia de Cabral não tem correspondência exata recuperada.",
    "AL12V e AL15V pertencem ao conjunto de referências B1 recuperadas; manter distintas das unidades AL14V e AL16V.",
  ],
  control: {
    historical299Changed: false,
    confirmedNewUniqueProperties: 0,
    portalListingsCreated: 0,
    productionOrSupabaseMutations: 0,
    fichas1to20Recovered: false,
    nextMissingEvidence: [
      "recuperar a sequência original e os IDs das fichas 1–20",
      "recuperar os campos completos das referências sem detalhes",
      "obter fonte primária ou documento original para validar cada correspondência",
    ],
  },
} as const;
