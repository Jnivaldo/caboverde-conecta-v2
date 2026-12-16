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
    historicalFicha:"Ficha 37 (referência histórica recuperada como T2 Santa Maria, 77,64 m²)",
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
    historicalFicha:"Ficha 27 (referência geral a edifícios Lazareto/Espia no resumo)",
    historicalDescription:"Edifícios em Lazareto/Espia, sem área ou tipologia preservada no resumo",
    matchAssessment:"unresolved",
    reason:"A localidade Lazareto aparece, mas não há prova de identidade com o edifício de 442,50 m² e nove apartamentos."
  }
] as const;

export const historical41RecoveryStatus = {
  historicalWorkingFichasClaimed:41,
  individuallyRecoveredInCurrentContext:"partial",
  recoveredRangesOrDetails:["21–25 (resumo parcial)","26–31 (resumo parcial)","32–40 (resumo parcial)","41 (descrição mais completa)"],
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
