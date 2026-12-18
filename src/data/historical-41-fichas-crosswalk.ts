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


/**
 * Recuperação detalhada das fichas 21–25 a partir do resumo histórico
 * datado de 15/12/2026 às 20:39:43Z. Preços e referências ausentes
 * permanecem null; não são inferidos a partir de anúncios semelhantes.
 */
export const historicalFichas21To25Details = [
  {
    historicalFicha: 21,
    island: "Maio",
    locality: "Morro",
    type: "Terreno com construção parcialmente destruída",
    area: "150 m²",
    distanceToSea: "Cerca de 50 m",
    details: "Construção parcialmente destruída por incêndio; escritura pública mencionada.",
    source: "Mariano Capoverde",
    price: null,
    sourceReference: null,
    status: "historical_detail_recovered_candidate_match_pending",
    note: "Coincide em localidade e área com CV-IMO-MAIO-MORRO-TERRENO-150. Confirmar limites, documentação e identidade da parcela."
  },
  {
    historicalFicha: 22,
    island: "Sal",
    locality: "Santa Maria",
    development: "Branco Bay",
    type: "Apartamento T0",
    area: "35 m²",
    details: "Unidade nova; conclusão indicada para novembro de 2027; mobilado, com piscina e ginásio.",
    source: "Alona via Agentiz",
    price: null,
    sourceReference: null,
    status: "historical_detail_recovered_candidate_match_pending",
    note: "Coincide em empreendimento, tipologia e área com CV-IMO-SAL-SANTAMARIA-BRANCOBAY-T0. Falta identificar a fração e recuperar o anúncio original."
  },
  {
    historicalFicha: 23,
    island: "Maio",
    locality: "Morro",
    type: "Vivenda T3",
    area: "149 m²",
    yearBuilt: "2014",
    distanceToSea: "Cerca de 50 m",
    details: "Sistema fotovoltaico, garagem e água privada; foram referidas reparações necessárias.",
    source: "Mariano Schicchi",
    price: null,
    sourceReference: null,
    status: "historical_detail_recovered_candidate_match_pending",
    note: "Coincide em localidade, tipologia e área com CV-IMO-MAIO-MORRO-VIVENDA-T3. Confirmar identidade da moradia e estado atual."
  },
  {
    historicalFicha: 24,
    island: "Boa Vista",
    locality: "Sal Rei",
    address: "Avenida 4 de Julho",
    type: "Apartamento T2 com vista mar",
    area: "93 m²",
    floor: "3.º andar",
    details: "Varanda, elevador e ar condicionado; edifício indicado como construído em 2023.",
    source: null,
    price: null,
    sourceReference: null,
    status: "historical_detail_recovered_no_exact_candidate_match",
    note: "Não foi encontrado candidato com correspondência exata de T2, 93 m² e Avenida 4 de Julho no ficheiro atual. Não associar aos T2 de Sal Rei com áreas/projetos diferentes."
  },
  {
    historicalFicha: 25,
    island: "Santiago",
    locality: "Achada São Filipe, Praia",
    development: "IFH Vila Norte",
    type: "Apartamento T3",
    area: "148 m²",
    rooms: "3 quartos",
    bathrooms: "2",
    details: "Condomínio fechado; estado de conservação indicado como bom.",
    source: "Contacto via anunciante; identidade da agência não recuperada",
    price: null,
    sourceReference: null,
    status: "historical_detail_recovered_no_exact_candidate_match",
    note: "Não foi encontrado candidato com correspondência exata de IFH Vila Norte, T3 e 148 m² no ficheiro atual. Recuperar anúncio original e identidade da fração."
  }
] as const;

export const historicalFichas21To25CandidateCrosscheck = [
  {
    historicalFicha: 21,
    candidateIds: ["CV-IMO-MAIO-MORRO-TERRENO-150"],
    assessment: "strong_possible_match_not_confirmed",
    reason: "Morro, Maio e 150 m² coincidem; a descrição da construção danificada/incêndio não está preservada no candidato. Confirmar limites e escritura."
  },
  {
    historicalFicha: 22,
    candidateIds: ["CV-IMO-SAL-SANTAMARIA-BRANCOBAY-T0"],
    assessment: "strong_possible_match_not_confirmed",
    reason: "Branco Bay, Santa Maria, T0 e 35 m² coincidem. Falta identificar a fração e confirmar que se trata da mesma unidade."
  },
  {
    historicalFicha: 23,
    candidateIds: ["CV-IMO-MAIO-MORRO-VIVENDA-T3"],
    assessment: "strong_possible_match_not_confirmed",
    reason: "Morro, Maio, T3 e 149 m² coincidem. Confirmar ano, características e identidade física da moradia."
  },
  {
    historicalFicha: 24,
    candidateIds: [],
    assessment: "no_exact_match_found_in_current_candidate_file",
    reason: "Não foi encontrado candidato que reúna Sal Rei, Avenida 4 de Julho, T2 e 93 m². Os candidatos de Sal Rei consultados têm outras áreas, tipologias ou projetos."
  },
  {
    historicalFicha: 25,
    candidateIds: [],
    assessment: "no_exact_match_found_in_current_candidate_file",
    reason: "Não foi encontrado candidato identificado como IFH Vila Norte, Achada São Filipe, T3 e 148 m² no ficheiro atual."
  }
] as const;

export const historicalFichas21To25Control = {
  fichasWithRecoveredNumberAndDescription: 5,
  strongPossibleMatchesNotConfirmed: [21, 22, 23],
  noExactCandidateMatchFound: [24, 25],
  originalPricesRecovered: 0,
  originalSourceUrlsOrReferenceIdsRecovered: 0,
  confirmedDuplicatePairs: 0,
  confirmedNewUniqueProperties: 0,
  historical299Changed: false,
  publicListingsCreated: 0,
  supabaseMutations: 0,
  note: "Recuperação baseada em resumo histórico; preços, URLs e IDs originais não estavam disponíveis. Correspondências 21–23 são pistas fortes, não deduplicações confirmadas. Ausência de match no ficheiro atual não prova novidade face à base histórica completa de 299."
} as const;


/**
 * Segunda passagem de reconciliação das fichas 26–31 com o ficheiro atual
 * de candidatos. A comparação usa apenas campos recuperados; proximidade
 * geográfica isolada não confirma identidade.
 */
export const historicalFichas26To31CandidateCrosscheck = [
  {
    historicalFicha: 26,
    candidateIds: [],
    assessment: "no_exact_match_found_in_current_candidate_file",
    reason: "Cabeça de Vaca / Chã Norte, São Nicolau, terreno urbano de 10.000 m². O candidato de Ribeira Brava, 815 m², tem localidade e área diferentes; não associar."
  },
  {
    historicalFicha: 27,
    candidateIds: ["CV-IMO-FGO-SFILIPE-MORADIA-F001-2026"],
    assessment: "same_municipality_but_not_enough_to_match",
    reason: "Ambos referem São Filipe, Fogo, mas o candidato Island Homes tem área indicada de 9.292 m² (natureza da área por confirmar), enquanto a ficha descreve terreno de 3.041 m² com moradia de 192 m². Sem endereço, fotos ou referência comum, não fundir."
  },
  {
    historicalFicha: 28,
    candidateIds: [],
    assessment: "no_exact_match_found_in_current_candidate_file",
    reason: "Edifício Del Vale, Ribeira Grande, uso misto, seis pisos e frações T2/T3. Não foi localizado candidato com o mesmo empreendimento ou características no ficheiro atual."
  },
  {
    historicalFicha: 29,
    candidateIds: [],
    assessment: "no_exact_match_found_in_current_candidate_file",
    reason: "Terreno de 3.000 m² em Lombo Branco, Ribeira Grande, com projeto para oito villas. O candidato de Chã de Igreja é uma moradia T3 de 134 m²; localidade, natureza e dimensão não coincidem."
  },
  {
    historicalFicha: 30,
    candidateIds: [],
    assessment: "no_exact_match_found_in_current_candidate_file",
    reason: "Dois lotes de 196 m² em Ponta do Sol. O candidato de Porto Novo é um lote de 228 m² noutra localidade; não associar."
  },
  {
    historicalFicha: 31,
    candidateIds: ["CV-IMO-FGO-SFILIPE-MORADIA-F001-2026"],
    assessment: "same_municipality_but_not_enough_to_match",
    reason: "O sobrado de 982 m² no centro de São Filipe e a moradia candidata F001/2026 em São Filipe (área indicada de 9.292 m², ainda ambígua) não têm identidade física demonstrada. A coincidência municipal é insuficiente; manter separados até obter endereço/fotos/referência."
  }
] as const;

export const historicalFichas26To31CandidateCrosscheckControl = {
  fichasCompared: 6,
  exactMatchesConfirmed: 0,
  sameMunicipalityOnlyRequiringEvidence: [27, 31],
  noExactCandidateMatchFound: [26, 28, 29, 30],
  confirmedDuplicatePairs: 0,
  confirmedNewUniqueProperties: 0,
  historical299Changed: false,
  publicListingsCreated: 0,
  supabaseMutations: 0,
  note: "A ausência de correspondência no ficheiro atual de candidatos não prova novidade perante a base histórica completa de 299. Nenhuma ficha foi fundida ou contada como nova."
} as const;


/**
 * Recuperação complementar de fichas históricas 32–33 e de oito referências
 * adicionais encontradas no histórico. A associação numérica das oito
 * referências adicionais não foi recuperada com segurança.
 *
 * Os preços são transcritos como encontrados nos resumos históricos e
 * exigem validação no anúncio original. Não alteram a contagem 299.
 */
export const historicalFichas32To33Details = [
  {
    historicalFicha: 32,
    sourceReference: "ID_073",
    island: "Boa Vista",
    locality: "Ponta de Banco / Povoação Velha",
    type: "Terreno rústico junto à praia",
    area: "292,194 m² (também apresentado como 292,19 m²)",
    details: "Possibilidade de divisão em três parcelas, conforme resumo recuperado.",
    price: "32.141.340 EUR (valor transcrito; validação obrigatória no anúncio original)",
    source: "Overseas Cape Verde",
    originalUrl: null,
    status: "historical_detail_recovered_original_source_pending",
    note: "A diferença entre 292,194 e 292,19 m² parece arredondamento. O preço é invulgarmente elevado para a área descrita e deve ser conferido no original; não corrigir nem converter por inferência."
  },
  {
    historicalFicha: 33,
    sourceReference: "ID_048",
    island: "Boa Vista",
    locality: "João Questão / Sal Rei",
    type: "Prédio urbano habitacional",
    area: "299,51 m²",
    price: "Aproximadamente 89.000 EUR",
    source: "Overseas Cape Verde",
    originalUrl: null,
    status: "historical_detail_recovered_original_source_pending",
    note: "Preço aproximado conforme resumo recuperado. Endereço exato, descrição interna e URL original ainda não recuperados."
  }
] as const;

export const historicalFichas32To33CandidateCrosscheck = [
  {
    historicalFicha: 32,
    sourceReference: "ID_073",
    candidateIds: ["BV-NOS-KASA-BB-190"],
    assessment: "not_same_on_current_evidence",
    reason: "O candidato Nos Kasa B&B em Povoação Velha é uma unidade de alojamento com 190 m²; a ficha 32 é um terreno rústico junto à praia com 292,194 m². A localidade próxima não prova identidade física."
  },
  {
    historicalFicha: 33,
    sourceReference: "ID_048",
    candidateIds: ["BV-CA-JINNY-T2-99"],
    assessment: "not_same_on_current_evidence",
    reason: "O candidato Ca' Jinny em João Questão é um apartamento T2 de 99 m²; a ficha 33 descreve um prédio urbano habitacional de 299,51 m². A coincidência de localidade não basta para fundir."
  }
] as const;

export const historicalFichas34To40ReferenceQueue = [
  { sourceReference: "AL46V", recoveredFields: "Referência apenas; descrição, área, preço e URL não recuperados com segurança." },
  { sourceReference: "TRT001V", recoveredFields: "Referência apenas; descrição, área, preço e URL não recuperados com segurança." },
  { sourceReference: "PDC005V", recoveredFields: "Referência apenas; descrição, área, preço e URL não recuperados com segurança." },
  { sourceReference: "SUE011V", recoveredFields: "Referência apenas; descrição, área, preço e URL não recuperados com segurança." },
  { sourceReference: "CLA047V", recoveredFields: "Referência apenas; descrição, área, preço e URL não recuperados com segurança." },
  { sourceReference: "DEN001V", recoveredFields: "Referência apenas; descrição, área, preço e URL não recuperados com segurança." },
  {
    sourceReference: "CLA061V",
    recoveredFields: "Área publicada de 5,64 m²; preço publicado de 11.000 EUR.",
    source: "Morabeza / Boavista2000 (associação de agência ainda por confirmar)",
    originalUrl: null
  },
  {
    sourceReference: "CLA052V",
    recoveredFields: "Área interior publicada de 44 m², terraço de 9,2 m²; preço publicado de 55.000 EUR.",
    source: "Morabeza / Boavista2000 (associação de agência ainda por confirmar)",
    originalUrl: null
  }
] as const;

export const historicalFichas32To40RecoveryControl = {
  fichas32To33RecoveredWithNumber: 2,
  additionalReferencesRecoveredWithoutSecureNumbering: 8,
  originalSourceUrlsRecovered: 0,
  candidatePairsReviewed: 2,
  confirmedMatches: 0,
  confirmedDuplicates: 0,
  confirmedNewUniqueProperties: 0,
  historical299Changed: false,
  publicListingsCreated: 0,
  supabaseMutations: 0,
  note: "A recuperação disponível ainda não permite atribuir com segurança as oito referências AL46V–CLA052V às fichas 34–40. Não usar a ordem da lista como numeração. O preço de ID_073 requer validação prioritária no original."
} as const;


/**
 * Reforço de fontes originais e recuperação completa disponível das fichas
 * 38–40. Referências adicionais sem numeração segura ficam em fila separada.
 * URLs são fontes de pesquisa; não representam confirmação de disponibilidade.
 */
export const historicalFichas38To40Details = [
  {
    historicalFicha: 38,
    island: "Santo Antão",
    locality: "Porto Novo",
    type: "Apartamento T3",
    area: "96 m²",
    rooms: "3 quartos",
    bathrooms: "2 casas de banho",
    floor: "3.º andar",
    features: "Vista para o mar.",
    source: "AMICV",
    sourceContact: "+238 952 27 47 (contacto AMICV recuperado no contexto)",
    originalUrl: null,
    status: "historical_detail_recovered_original_url_missing",
    note: "Não confundir com o candidato de terreno em Porto Novo; tipologia e natureza do imóvel são diferentes."
  },
  {
    historicalFicha: 39,
    island: "Santo Antão",
    locality: "Chã de Igreja, Ribeira Grande",
    type: "Propriedade com casas de hóspedes",
    area: "172 m²",
    features: "Jardim, terraço e vista para o mar; número de unidades de alojamento por confirmar.",
    source: null,
    originalUrl: null,
    status: "historical_detail_recovered_original_source_missing",
    note: "O candidato T3 de 134 m² em Chã de Igreja não foi considerado o mesmo imóvel; área e descrição divergem."
  },
  {
    historicalFicha: 40,
    island: "Boa Vista",
    locality: "Sal Rei",
    development: "Azul Tower",
    type: "Apartamento T2",
    area: "87 m² úteis / 107 m² brutos",
    rooms: "2 quartos",
    bathrooms: "2 casas de banho",
    features: "Varanda, dois elevadores e rooftop com piscina infinity; empreendimento indicado com cerca de 42 unidades; em construção.",
    source: "Grupo Marranas",
    price: "Sob consulta",
    originalUrl: null,
    status: "historical_detail_recovered_fraction_identity_pending",
    note: "Não multiplicar as cerca de 42 unidades do empreendimento em anúncios. Não associar aos candidatos Blue Luxury Tower: o nome do empreendimento é diferente."
  }
] as const;

export const boaVistaOriginalReferenceRecovery = [
  {
    sourceReference: "AL46V",
    property: "Apartamento T3",
    locality: "Sal Rei — Riba de Alto",
    area: "125 m²",
    price: "265.000 EUR",
    source: "Boavista2000",
    originalUrl: "https://boavista2000.com/pt/immobili/apartamento-espacoso-com-vista-mar-e-janelas-panoramicas-sal-rei/",
    assessment: "reference_recovered_candidate_match_pending",
    note: "Três quartos, duas casas de banho e vista panorâmica. A referência também aparece em páginas de catálogo; usar AL46V como chave para evitar duplicar cópias do mesmo anúncio."
  },
  {
    sourceReference: "TRT001V",
    property: "Moradia T3",
    locality: "Sal Rei",
    area: "177,25 m²",
    price: "210.000 EUR",
    source: "Boa Vista Cabo Verde / BoavistaOfficial",
    originalUrl: "https://www.boavistaofficial.com/it/property_category/villa/",
    assessment: "reference_recovered_candidate_match_pending",
    note: "O catálogo confirma referência, preço, localização, área e tipologia. A página de categoria é fonte de catálogo, não URL individual."
  },
  {
    sourceReference: "PDC005V",
    property: "Apartamento T2 — Pérola da Cruz",
    locality: "Praia da Cruz, Sal Rei",
    area: "111,75 m² de venda; 94 m² úteis brutos; terraço 20 m²",
    price: "230.000 EUR",
    source: "Boa Vista Cabo Verde / BoavistaOfficial",
    originalUrl: "https://www.boavistaofficial.com/it/property/pdc005v/",
    assessment: "reference_recovered_candidate_match_pending",
    note: "Dois quartos, duas casas de banho, mobilado, piscina comum e vista mar. Não confundir com outros T2 da Praia da Cruz de áreas/preços diferentes."
  },
  {
    sourceReference: "SUE011V",
    property: "Terreno para construção",
    locality: "Entrada de Sal Rei, zona EN-BV-01",
    area: "2.712,1 m²",
    price: "283.500 EUR",
    source: "Morabeza Real Estate",
    originalUrl: "https://morabezarealestate.com/properties/land-for-sale-sal-rei-boa-vista/",
    assessment: "reference_recovered_candidate_match_pending",
    note: "Próximo da estrada principal e Praia de Estoril. Confirmar limites, registo e disponibilidade."
  },
  {
    sourceReference: "CLA047V",
    property: "Terreno urbano",
    locality: "Rochinha, Sal Rei",
    area: "250 m²",
    price: "Não recuperado na página consultada",
    source: "Morabeza Real Estate (anúncio distribuído no Rightmove)",
    originalUrl: "https://www.rightmove.co.uk/properties/92608482",
    assessment: "reference_recovered_candidate_match_pending",
    note: "Lote com duas frentes, próximo de Praia da Cruz. Não associar ao lote de 261 m² em Calheta; localidade e área diferem."
  },
  {
    sourceReference: "DEN001V",
    property: "Terreno",
    locality: "Entrada de Estância de Baixo, Boa Vista",
    area: "Aproximadamente 200 m²",
    price: "11.000 EUR",
    source: "Morabeza Real Estate (anúncio distribuído no Rightmove)",
    originalUrl: "https://www.rightmove.co.uk/properties/94562604",
    assessment: "reference_recovered_candidate_match_pending",
    note: "O anúncio identifica a referência DEN001V. Não confundir com CLA047V (Rochinha, 250 m²): são localidades e áreas diferentes."
  },
  {
    sourceReference: "CLA061V",
    property: "Mini box / espaço de arrumação",
    locality: "Zona Industrial de Sal Rei, junto à Emicela",
    area: "5,64 m²",
    price: "11.000 EUR",
    source: "Morabeza Real Estate",
    originalUrl: "https://morabezarealestate.com/properties/mini-box-for-sale-sal-rei-industrial-zone/",
    assessment: "reference_recovered_candidate_match_pending",
    note: "Espaço de armazenamento/apoio comercial, não habitação. Classificar como imóvel comercial/arrumos, não como apartamento."
  },
  {
    sourceReference: "CLA052V",
    property: "Estúdio T0 — empreendimento CA TO",
    locality: "João Questão / Praia do Estoril, Sal Rei",
    area: "44 m² interiores + terraço 9,2 m²",
    price: "55.000 EUR",
    source: "Morabeza Real Estate",
    originalUrl: "https://morabezarealestate.com/properties/new-development-ca-to-joao-questao-boa-vista/",
    assessment: "reference_recovered_candidate_match_pending",
    note: "Projeto em desenvolvimento; disponibilidade e fração concreta devem ser confirmadas. Não confundir com o candidato Ca' Jinny T2 de 99 m² em João Questão."
  }
] as const;

export const boaVistaOriginalReferenceCrosscheck = [
  {
    sourceReference: "AL46V",
    candidateIds: [],
    assessment: "no_exact_match_found_in_current_candidate_file",
    reason: "O ficheiro atual não contém candidato T3 em Riba de Alto/Sal Rei de 125 m² com a referência AL46V. Não prova novidade perante a base histórica 299."
  },
  {
    sourceReference: "TRT001V",
    candidateIds: [],
    assessment: "no_exact_match_found_in_current_candidate_file",
    reason: "Não foi localizado candidato com referência, moradia T3 e área 177,25 m² em Sal Rei."
  },
  {
    sourceReference: "PDC005V",
    candidateIds: [],
    assessment: "reference_already_present_in_historical_comparison_not_new",
    reason: "A reconciliação histórica de Boa Vista já menciona PDC005V como T2 de 111,75 m² na Praia de Cabral, embora sem um candidateId associado. A página original recuperada confirma a referência e os detalhes do anúncio; tratar como recuperação/complemento de um registo histórico existente, não como imóvel novo. Confirmar a identidade da fração antes de qualquer fusão de fichas."
  },
  {
    sourceReference: "SUE011V",
    candidateIds: [],
    assessment: "no_exact_match_found_in_current_candidate_file",
    reason: "Não foi localizado terreno em Sal Rei com 2.712,1 m². Os lotes L661/L663/L664 e o conjunto de quatro lotes são outros candidatos, com áreas e identidades diferentes."
  },
  {
    sourceReference: "CLA047V",
    candidateIds: ["CV-IMO-BOAVISTA-CALHETA-TERRENO-261"],
    assessment: "not_same_on_current_evidence",
    reason: "O candidato em Calheta tem 261 m² e localidade diferente; CLA047V é um lote de 250 m² em Rochinha, Sal Rei."
  },
  {
    sourceReference: "DEN001V",
    candidateIds: [],
    assessment: "no_exact_match_found_in_current_candidate_file",
    reason: "Não foi localizado candidato com referência DEN001V, entrada de Estância de Baixo e cerca de 200 m²."
  },
  {
    sourceReference: "CLA061V",
    candidateIds: [],
    assessment: "no_exact_match_found_in_current_candidate_file",
    reason: "Não foi localizado mini box de 5,64 m² na zona industrial/Emicela. A natureza comercial/arrumos também difere dos candidatos habitacionais."
  },
  {
    sourceReference: "CLA052V",
    candidateIds: ["CV-IMO-BOAVISTA-CA-JINNY-T2-99"],
    assessment: "not_same_on_current_evidence",
    reason: "CLA052V é estúdio T0 de 44 m² no empreendimento CA TO; o candidato Ca' Jinny é T2 de 99 m². João Questão é insuficiente para fundir."
  }
] as const;

export const historicalFichas34To40RecoveryControl = {
  ficha38To40DetailsRecovered: 3,
  originalUrlsRecoveredForFichas38To40: 0,
  additionalBoaVistaReferencesWithSourceEvidence: 8,
  exactMatchesConfirmed: 0,
  possibleMatchesConfirmed: 0,
  sameLocalityOnlyOrDifferentCandidate: ["CLA047V", "CLA052V"],
  noExactCandidateFound: ["AL46V", "TRT001V", "PDC005V", "SUE011V", "DEN001V", "CLA061V"],
  confirmedNewUniqueProperties: 0,
  confirmedDuplicates: 0,
  historical299Changed: false,
  publicListingsCreated: 0,
  supabaseMutations: 0,
  note: "As referências foram recuperadas em fontes públicas e comparadas com o ficheiro atual de candidatos. A ausência de correspondência neste ficheiro não demonstra novidade perante a lista histórica integral de 299. As referências adicionais não foram atribuídas a números de ficha sem prova."
} as const;


/**
 * Auditoria específica da atribuição numérica das fichas 34–37.
 * O histórico recuperado não contém uma ligação explícita entre estes números
 * e as referências de agência; não usar ordem de extração como numeração.
 */
export const historicalFichas34To37NumberingAudit = {
  individuallyAssignedFichas34To37: 0,
  confirmedNumberToReferenceLinks: [],
  unnumberedBoaVistaReferences: ["AL46V", "TRT001V", "PDC005V", "SUE011V", "CLA047V", "DEN001V", "CLA061V", "CLA052V"],
  otherRecoveredBoaVistaCodesWithoutFicheNumber: ["P1231", "P1230", "P1219", "AL033P", "AL33V"],
  historicalAuditAlsoMentions: ["AL46V", "AL33V"],
  PDC005VHistoricalStatus: "reference_already_present_in_prior_historical_comparison; do_not_count_as_new",
  recoveredBatchSixStillUnnumbered: true,
  confirmedNewUniqueProperties: 0,
  confirmedDuplicates: 0,
  historical299Changed: false,
  publicListingsCreated: 0,
  supabaseMutations: 0,
  note: "As fontes recuperadas não provam que qualquer destas referências corresponda especificamente às fichas 34, 35, 36 ou 37. PDC005V já aparece numa comparação histórica anterior como T2 de 111,75 m²; AL46V e AL33V também constam de um controlo de referências. A presença de um código não prova por si só a identidade da fração nem a duplicação física."
} as const;


/**
 * Recuperação adicional de quatro referências de agências, 16/12/2026.
 * Não são atribuídas às fichas 34–37: a numeração original continua sem prova.
 * As referências 000367/000384 são de Santiago e entram apenas na reconciliação
 * do inventário de pesquisa; não alteram o conjunto de fichas Boa Vista.
 */
export const additionalAgencyReferenceRecovery = [
  {
    source: "IMOR",
    sourceReference: "0124",
    property: "Lote de terreno",
    locality: "Praia Baixo, São Domingos, Santiago",
    area: "180 m²",
    price: "Sob consulta",
    originalUrl: "https://www.imor.cv/imovel/terreno-moradia/venda/sao-domingos-santiago/?id=4420072",
    assessment: "reference_recovered_historical_candidate_match_pending",
    note: "Três vistas e proximidade da praia. Recuperação confirma a referência e a área; ainda não há prova de correspondência com uma ficha específica da base 299."
  },
  {
    source: "IMOR",
    sourceReference: "1.1.024",
    property: "Apartamento T3",
    locality: "Cidadela, Praia, Santiago",
    area: "120 m² brutos",
    price: "14.000.000 CVE",
    originalUrl: "https://www.imor.cv/imovel/apartamento/t3-3-quartos/venda/usado/nossa-senhora-da-graca-praia-santiago/?id=3803944",
    assessment: "possible_historical_overlap_area_conflict",
    note: "Três quartos, duas casas de banho, varanda e estacionamento. Há uma referência histórica/agregada a T3 Cidadela com 180 m²; a diferença de área impede fusão. Preservar 120 m² da IMOR separadamente até confirmar endereço, fotografias e identidade."
  },
  {
    source: "Imobisol",
    sourceReference: "000367",
    property: "Apartamento T3",
    locality: "Palmarejo, Praia, Santiago — perto da Praça Center",
    area: "120 m²",
    price: "13.750.000 CVE",
    originalUrl: "https://imobisol.cv/pt/properties/apartamento-t3-418617",
    assessment: "strong_possible_match_to_master_workbook_row_5",
    note: "Quarto andar, três quartos, duas casas de banho. O Registo Mestre v2 já contém T3 Palmarejo de 120 m² por 13.750.000 CVE; provável correspondência de fonte/referência para a mesma propriedade, mas confirmar endereço e fotos antes de deduplicar."
  },
  {
    source: "Imobisol",
    sourceReference: "000384",
    property: "Espaço comercial",
    locality: "Palmarejo, Praia, Santiago — perto da Avenida Santiago e atrás do Meu Super",
    area: "102 m²",
    price: "11.900.000 CVE",
    originalUrl: "https://imobisol.cv/fr/properties/espaco-comercial-com-102m2-no-centro-de-palmarejo-a-venda-8pbxv",
    assessment: "reference_recovered_candidate_match_pending",
    note: "Espaço open-space com uma casa de banho e duas fachadas. Não foi identificado candidato idêntico nos registos pesquisados; a ausência de correspondência não prova ser novo face à lista histórica integral de 299."
  }
] as const;

export const additionalAgencyReferenceControl = {
  referencesRecovered: 4,
  exactHistoricalFichaNumbersAssigned: 0,
  strongPossibleMatches: ["Imobisol 000367 ↔ Registo Mestre v2 T3 Palmarejo 120 m² / 13.750.000 CVE"],
  possibleOverlapsWithConflictingArea: ["IMOR 1.1.024 ↔ referência agregada T3 Cidadela 180 m²; não fundir"],
  referenceOnlyPendingHistorical299Comparison: ["IMOR 0124", "Imobisol 000384"],
  confirmedNewUniqueProperties: 0,
  confirmedDuplicates: 0,
  historical299Changed: false,
  publicListingsCreated: 0,
  supabaseMutations: 0,
  note: "As páginas públicas confirmam as referências e os dados acima, mas não identificam as fichas 34–37. Não somar estas referências ao total 299 nem as numerar por ordem de pesquisa."
} as const;
