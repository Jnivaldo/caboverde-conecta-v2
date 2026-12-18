/**
 * CaboVerde Conecta V2 — auditoria de recuperação das fichas históricas 1–20.
 *
 * Resultado da pesquisa no histórico de conversas em 16/12/2026:
 * a numeração original e o conteúdo ficha-a-ficha de 1–20 não foram recuperados.
 * Não atribuir números originais às linhas do Registo Mestre v2 nem às referências AL.
 */
export const historicalFichas1to20Recovery = {
  checkedOn: "2026-12-16",
  requestedOriginalRange: "fichas 1–20",
  recoveryStatus: "not_recovered_from_available_history",
  originalFicheIdsRecovered: [],
  originalFicheDetailsRecovered: 0,
  knownRelatedRecords: [
    {
      label: "Vila Beta 24 — Cidadela",
      category: "Registo Mestre v2",
      details: "T3; 289,40 m² (referência oficial) / 265 m² (Expo); lote 200 m²; €387.500 oficial / €394.748 Expo.",
      originalFicheNumber: "unknown",
      warning: "Não há prova de que seja a ficha histórica 1, 2, ... ou qualquer número entre 1 e 20.",
    },
    {
      label: "Vila Gamma 14 — Cidadela",
      category: "Registo Mestre v2",
      details: "T3; 278,04 m² (referência oficial) / 265 m² (Expo); lote 200 m²; cerca de €381.000 / €355.465.",
      originalFicheNumber: "unknown",
      warning: "Não há prova de que seja a ficha histórica 1, 2, ... ou qualquer número entre 1 e 20.",
    },
    {
      label: "Duplex + apartamento T2 — Palmarejo",
      category: "Registo Mestre v2",
      details: "240 m² (Expo) / 130 m² (anúncio do utilizador); 30.000.000 CVE; uma propriedade física com duas unidades.",
      originalFicheNumber: "unknown",
      warning: "Não há prova de que seja uma das fichas históricas 1–20.",
    },
  ],
  explicitlyNotEquivalent: [
    "As 20 linhas do Registo Mestre v2 não são automaticamente as fichas originais 1–20.",
    "Os 16 códigos de Boa Vista guardados em historical-fichas-recovery.ts não são números de ficha.",
    "As 41 fichas são referências de trabalho e não devem ser adicionadas aos 299.",
  ],
  controls: {
    historicalGrossProvisionalCount: 299,
    historicalCountChanged: false,
    newUniquePropertiesConfirmed: 0,
    publicListingsCreated: 0,
    supabaseOrProductionMutations: 0,
    nextEvidenceRequired: [
      "mensagens ou ficheiro original contendo as fichas 1–20",
      "IDs/códigos originais e a correspondência entre código e número de ficha",
      "campos originais: ilha, município, localidade, tipo, preço, área, fonte e estado",
    ],
  },
} as const;
