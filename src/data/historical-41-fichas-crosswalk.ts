/**
 * Crosswalk entre candidatos das ilhas e as fichas de trabalho históricas 21–41
 * que foram recuperadas parcialmente do histórico da conversa.
 *
 * Esta tabela não declara duplicados confirmados. É uma lista de pares a validar.
 * As fichas 1–20 e o conteúdo integral das 41 ainda não foram recuperados.
 * Nenhuma alteração ao total provisório de 299 nem ao portal.
 */
export const historical41Crosswalk = [
  {
    candidateId:"CV-IMO-MAIO-MORRO-TERRENO-150",
    historicalFicha:"Ficha 21",
    historicalDescription:"Terreno no Morro, Maio, 150 m², indicado a cerca de 50 m do mar",
    matchAssessment:"strong_possible_match",
    reason:"Localidade e área coincidem exatamente. Recuperar preço, fonte e limites para confirmar se é a mesma parcela."
  },
  {
    candidateId:"CV-IMO-MAIO-MORRO-VIVENDA-T3",
    historicalFicha:"Ficha 23",
    historicalDescription:"Vivenda T3 no Morro, Maio, 149 m²",
    matchAssessment:"strong_possible_match",
    reason:"Localidade, tipologia e área coincidem. Confirmar descrição de construção/reparações e fonte."
  },
  {
    candidateId:"CV-IMO-SAL-SANTAMARIA-BRANCOBAY-T0",
    historicalFicha:"Ficha 22",
    historicalDescription:"Apartamento T0 no Branco Bay, Santa Maria, Sal, 35 m²",
    matchAssessment:"strong_possible_match",
    reason:"Empreendimento, tipologia e área coincidem. Confirmar fração e se é a mesma unidade."
  },
  {
    candidateId:"CV-IMO-SAL-SANTAMARIA-LEME-BEDJE-T2",
    historicalFicha:"Ficha não atribuída (lote histórico sem numeração individual)",
    historicalDescription:"Apartamento T2 em Santa Maria, Sal, 77,64 m², cerca de 155.000 EUR",
    matchAssessment:"possible_match",
    reason:"Área muito próxima (77,5 vs 77,64 m²), mas o projeto indicado é Leme Bedje e a ficha histórica não preserva com segurança o empreendimento."
  },
  {
    candidateId:"CV-IMO-SANTOANTAO-CHAIGREJA-T3",
    historicalFicha:"Ficha 39",
    historicalDescription:"Propriedade com casas de hóspedes em Chã de Igreja, 172 m²",
    matchAssessment:"not_same_on_current_evidence",
    reason:"Localidade coincide, mas a ficha candidata é T3 de 134 m² e a ficha histórica descreve propriedade com casas de hóspedes de 172 m². Manter separadas."
  },
  {
    candidateId:"CV-IMO-SANTOANTAO-PORTONOVO-TERRENO",
    historicalFicha:"Ficha 38",
    historicalDescription:"Apartamento T3 em Porto Novo, Santo Antão, 96 m²",
    matchAssessment:"not_same_on_current_evidence",
    reason:"A tipologia e natureza são diferentes (terreno vs apartamento)."
  },
  {
    candidateId:"CV-IMO-BOAVISTA-SALREI-LOTES-CONJUNTO-4",
    historicalFicha:"Fichas 26–31 (referências de terrenos em Boa Vista não individualizadas no resumo recuperado)",
    historicalDescription:"O resumo das fichas 26–31 inclui pistas de terrenos em Ponta do Sol e outros locais, sem identificação suficiente de quatro lotes em Sal Rei",
    matchAssessment:"unresolved",
    reason:"Não há detalhe recuperado que permita afirmar correspondência. Não fundir."
  },
  {
    candidateId:"CV-IMO-SV-LAZARETO-EDIFICIO-9-APTS",
    historicalFicha:"Não corresponde à ficha 27 recuperada",
    historicalDescription:"A ficha 27 recuperada é uma propriedade em São Filipe, Fogo: terreno de 3.041 m² com moradia de 192 m² (IMOR ref. 1.3.030).",
    matchAssessment:"not_same_on_recovered_location",
    reason:"O candidato de Lazareto/Espia não corresponde à localização e descrição da ficha 27. A referência geral a edifícios Lazareto/Espia pertence a outro resumo e não deve ser associada à ficha 27."
  }
] as const;

export const historical41RecoveryStatus = {
  historicalWorkingFichasClaimed:41,
  individuallyRecoveredInCurrentContext:"partial",
  recoveredRangesOrDetails:["21–25 (resumo parcial)","26–31 (resumo parcial)","32–37 (seis anúncios recuperados em lote, sem numeração individual comprovada)","38–40 (detalhes parciais)","41 (descrição mais completa)"],
  missingOrNotIndividuallyRecovered:"1–20 e vários campos das fichas 21–40",
  candidateCrosswalkPairs:8,
  possibleSamePropertyPairs:4,
  clearlyDifferentOnAvailableEvidence:2,
  unresolvedPairs:2,
  confirmedDuplicatePairs:0,
  confirmedNewUniqueProperties:0,
  historical299Changed:false,
  publicListingsCreated:0,
  note:"Os 41 números são referências de trabalho, não 41 imóveis a adicionar aos 299. Os pares assinalados são pistas de auditoria, não deduplicações confirmadas."
} as const;


/**
 * Detalhes recuperados das fichas 40–41 que ainda não tinham correspondência
 * individual segura no crosswalk. São registos históricos, não novos anúncios.
 */
export const historicalFicha40And41Details = [
  {
    historicalFicha: "Ficha 40",
    island: "Boa Vista",
    locality: "Sal Rei",
    development: "Azul Tower",
    type: "Apartamento T2",
    area: "87 m² úteis / 107 m² brutos",
    features: "Dois quartos; rooftop com piscina infinity; empreendimento indicado com cerca de 42 unidades.",
    source: "Grupo Marranas",
    price: "Sob consulta no registo recuperado",
    status: "historical_detail_recovered_candidate_match_pending",
    note: "Não decompor o empreendimento em 42 anúncios. Confirmar fração e se a referência corresponde a algum candidato já registado."
  },
  {
    historicalFicha: "Ficha 41",
    island: "São Nicolau",
    locality: "Fajã de Cima",
    type: "Propriedade rural com casa tradicional T2",
    area: "Quase 4 km² de propriedade; 139 m² de construção autorizada",
    features: "Árvores de fruto, reservatório de água e eletricidade; casa tradicional de dois quartos.",
    source: "Homes Casa Verde",
    reference: "HCV_5963",
    price: "Não recuperado",
    status: "historical_detail_recovered_candidate_match_pending",
    note: "A área de 139 m² é autorização de construção, não deve ser confundida com área total construída. Confirmar limites e situação documental."
  }
] as const;


/**
 * Lote de seis anúncios recuperados em 15/12/2026 às 21:58:52Z.
 * O histórico preserva a ordem da extração, mas não associa os anúncios
 * individualmente às fichas 32–37. A ordem NÃO deve ser usada como numeração.
 * Campos ausentes permanecem ausentes; preços/moedas são preservados.
 */
export const historicalBatchSixUnnumbered = [
  {
    batchOrder: 1,
    historicalFicha: null,
    island: "Santiago",
    locality: "Terra Branca, Praia",
    type: "Moradia T4",
    area: "129 m²",
    price: "36.850.000 CVE",
    source: "VM Consultoria",
    status: "historical_candidate_number_unassigned",
    note: "Não atribuir automaticamente à ficha 32."
  },
  {
    batchOrder: 2,
    historicalFicha: null,
    island: "Santiago",
    locality: "Cidadela, Praia",
    type: "Penthouse T3",
    area: "240 m²",
    price: "45.000.000 CVE",
    source: null,
    status: "historical_candidate_number_unassigned",
    note: "Confirmar fonte original e identidade da fração."
  },
  {
    batchOrder: 3,
    historicalFicha: null,
    island: "Santiago",
    locality: "Cidadela, Praia",
    type: "Apartamento T2",
    area: null,
    price: "9.800.000 CVE",
    source: "Porta Aberta",
    status: "historical_candidate_number_unassigned",
    note: "Área não recuperada; não preencher por inferência."
  },
  {
    batchOrder: 4,
    historicalFicha: null,
    island: "Santiago",
    locality: "Praia",
    type: "Apartamento T3",
    area: null,
    price: "14.500.000 CVE",
    source: "Porta Aberta",
    status: "historical_candidate_number_unassigned",
    note: "Localidade mais específica, área e referência individual não recuperadas."
  },
  {
    batchOrder: 5,
    historicalFicha: null,
    island: "Sal",
    locality: "Soleado, Santa Maria",
    type: "Penthouse",
    area: "67,65 m²",
    price: "aproximadamente 91.000 EUR",
    source: "Cabo House / agência mencionada no histórico, associação por confirmar",
    status: "historical_candidate_number_unassigned",
    note: "Preço aproximado preservado; tipologia não recuperada."
  },
  {
    batchOrder: 6,
    historicalFicha: null,
    island: "Sal",
    locality: "Santa Maria",
    type: "Apartamento T2",
    area: "77,64 m²",
    price: "aproximadamente 155.000 EUR",
    source: "Cabo House / agência mencionada no histórico, associação por confirmar",
    status: "historical_candidate_number_unassigned",
    note: "Não atribuir à ficha 37; projeto e fração não confirmados."
  }
] as const;

export const historicalBatchSixControl = {
  batchTimestamp: "2026-12-15T21:58:52Z",
  recordsRecovered: 6,
  individuallyAssignedFicheNumbers: 0,
  newUniquePropertiesConfirmed: 0,
  historical299Changed: false,
  publicListingsCreated: 0,
  supabaseMutations: 0,
  note: "Seis registos recuperados como lote de extração. A ordem do lote não prova correspondência às fichas 32–37. Exigir fonte/URL, identidade da fração e comparação com a base histórica antes de deduplicar ou contar."
} as const;


/**
 * Cruzamento inicial do lote de seis registos com os candidatos atualmente
 * preservados em property-research-candidates.ts. A ausência de match exato
 * nesta lista não prova que o imóvel nunca esteve na base histórica 299.
 */
export const historicalBatchSixCandidateCrosscheck = [
  {
    batchOrder: 1,
    property: "Terra Branca, Praia — T4, 129 m²",
    candidateIds: [],
    assessment: "no_exact_match_found_in_current_candidate_file",
    reason: "Não foi identificado candidato com a mesma localização, tipologia e área nos 71 registos internos consultados."
  },
  {
    batchOrder: 2,
    property: "Cidadela, Praia — penthouse T3, 240 m²",
    candidateIds: ["CV-IMO-SANTIAGO-PRAIA-HOD-BETA24", "CV-IMO-SANTIAGO-PRAIA-HOD-GAMMA14"],
    assessment: "not_same_on_current_evidence",
    reason: "Os dois candidatos Cidadela existentes são moradias/vilas T3 House of Diaspora, com áreas oficiais de 278,04 m² e 289,40 m². Tipologia de edifício e áreas não coincidem com penthouse T3 de 240 m²."
  },
  {
    batchOrder: 3,
    property: "Cidadela, Praia — apartamento T2, 9.800.000 CVE",
    candidateIds: [],
    assessment: "no_exact_match_found_in_current_candidate_file",
    reason: "Não foi identificado candidato T2 na Cidadela com correspondência de área, fonte ou referência. Área não recuperada no lote."
  },
  {
    batchOrder: 4,
    property: "Praia — apartamento T3, 14.500.000 CVE",
    candidateIds: [],
    assessment: "unresolved_location_too_broad",
    reason: "Praia e tipologia T3 são insuficientes para identificar unidade; falta bairro, área e referência do anúncio."
  },
  {
    batchOrder: 5,
    property: "Soleado, Santa Maria, Sal — penthouse, 67,65 m²",
    candidateIds: [],
    assessment: "no_exact_match_found_in_current_candidate_file",
    reason: "Não foi identificado candidato com o mesmo empreendimento, tipologia e área; a fonte original e a tipologia exata devem ser recuperadas."
  },
  {
    batchOrder: 6,
    property: "Santa Maria, Sal — T2, 77,64 m², cerca de 155.000 EUR",
    candidateIds: ["CV-IMO-SAL-SANTAMARIA-LEME-BEDJE-T2", "CV-IMO-SAL-SANTAMARIA-IMOFLEX-IM-SAL-001"],
    assessment: "possible_overlap_not_confirmed",
    reason: "Há candidatos T2 em Santa Maria de 77,5 m² (Leme Bedje, 317.250 EUR) e 80 m² (Imoflex IM-SAL-001, aprox. 20.619.555 CVE). A proximidade de área sugere investigação, mas a diferença de preço, localização/projeto e fonte impede fundir. Exigir URL original, fração e fotos."
  }
] as const;

export const historicalBatchSixCandidateCrosscheckControl = {
  batchRecords: 6,
  exactMatchesConfirmed: 0,
  possibleOverlapsRequiringEvidence: 1,
  clearlyDifferentFromNamedCandidates: 1,
  noExactCandidateFound: 3,
  insufficientLocationForDecision: 1,
  confirmedNewUniqueProperties: 0,
  historical299Changed: false,
  publicListingsCreated: 0,
  note: "Resultados limitados à comparação com o ficheiro atual de candidatos; não substituem a reconciliação completa da base histórica 299."
} as const;


/**
 * Recuperação documental das fichas 26–31.
 * A numeração 26–31 aparece explicitamente na recuperação do registo de
 * 15/12/2026 às 20:40:08Z. Campos não recuperados mantêm null.
 */
export const historicalFichas26To31Details = [
  {
    historicalFicha: 26,
    island: "São Nicolau",
    locality: "Cabeça de Vaca / Chã Norte",
    type: "Terreno urbano para construção",
    area: "10.000 m²",
    price: null,
    source: "BCA Imobiliário",
    sourceContact: "+238 436 30 54 / +238 436 32 25",
    sourceEmail: "bcaimobiliario@bca.cv",
    details: "Área parcialmente construída; infraestruturas de água, eletricidade e comunicações mencionadas.",
    status: "historical_detail_recovered_price_missing",
    note: "Confirmar área efetivamente edificada, limites, licença e preço. Não inferir preço."
  },
  {
    historicalFicha: 27,
    island: "Fogo",
    locality: "São Filipe",
    type: "Terreno com moradia",
    landArea: "3.041 m²",
    builtArea: "192 m²",
    rooms: "3 quartos",
    price: "30.000.000 CVE (referência recuperada em resumo posterior; confirmar anúncio original)",
    source: "IMOR",
    sourceReference: "1.3.030",
    details: "Moradia com piscina, churrasqueira e estacionamento; água, eletricidade e licença mencionadas.",
    status: "historical_detail_recovered_price_requires_source_confirmation",
    note: "Uma propriedade com terreno e casa, não dois imóveis. Confirmar se o preço de 30.000.000 CVE corresponde à ficha original."
  },
  {
    historicalFicha: 28,
    island: "Santo Antão",
    locality: "Ribeira Grande",
    development: "Edifício Del Vale",
    type: "Edifício de uso misto",
    details: "Edifício de seis pisos com elevador, apartamentos T2/T3 entre 95,95 e 129,29 m², quatro lojas e cave/estacionamento.",
    price: "T2 cerca de 7.725.000 CVE; T3 cerca de 9.012.500 CVE",
    source: "AMICV",
    sourceContact: "+238 952 27 47",
    status: "project_with_individual_units_not_fully_identified",
    note: "Não contar o edifício como uma única unidade residencial nem criar anúncios separados sem identificar frações e disponibilidade. Preços indicativos recuperados."
  },
  {
    historicalFicha: 29,
    island: "Santo Antão",
    locality: "Lombo Branco, Ribeira Grande",
    type: "Terreno com projeto aprovado",
    area: "3.000 m²",
    price: "90.000 EUR (referência posterior; confirmar moeda/preço original)",
    source: "AMICV",
    details: "Projeto aprovado para construção de oito villas com estacionamento.",
    status: "historical_detail_recovered_project_not_eight_existing_homes",
    note: "É um terreno/projeto, não oito moradias existentes. Não multiplicar em oito imóveis."
  },
  {
    historicalFicha: 30,
    island: "Santo Antão",
    locality: "Ponta do Sol",
    type: "Dois lotes de terreno",
    area: "196 m² cada",
    price: "35.000 EUR por lote (referência posterior; confirmar anúncio original)",
    source: "AMICV",
    status: "two_individual_lots_identity_pending",
    note: "A ficha descreve dois lotes; só manter duas propriedades se cada lote tiver identificação individual e limites confirmados."
  },
  {
    historicalFicha: 31,
    island: "Fogo",
    locality: "Centro de São Filipe",
    type: "Sobrado",
    area: "982 m²",
    price: "aproximadamente 38.000.000 CVE (resumo posterior; confirmação pendente)",
    source: "SIGMA",
    details: "Três quartos e duas casas de banho; em frente à Garantia.",
    status: "historical_detail_recovered_possible_duplicate_review",
    note: "Foi anteriormente deixado pendente para verificar possível duplicação. Confirmar área, localização exata e fonte SIGMA antes de contar."
  }
] as const;

export const historicalFichas26To31Control = {
  fichasWithRecoveredNumberAndDescription: 6,
  exactOriginalSourcePagesRecovered: 0,
  pricesRequiringOriginalSourceConfirmation: [27, 29, 30, 31],
  priceNotRecovered: [26],
  projectOrUnitIdentityPending: [28, 29, 30],
  possibleDuplicateReview: [31],
  confirmedNewUniqueProperties: 0,
  historical299Changed: false,
  publicListingsCreated: 0,
  supabaseMutations: 0,
  note: "A sequência 26–31 foi recuperada explicitamente, mas esta recuperação ainda é um resumo documental, não substitui os anúncios originais nem confirma disponibilidade ou unicidade."
} as const;
