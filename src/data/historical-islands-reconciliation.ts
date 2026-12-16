/**
 * Reconciliação dos 37 candidatos históricos fora do Registo Mestre de 20 linhas
 * e da primeira lista de 14 candidatos Boa Vista.
 *
 * Fonte: src/data/property-research-candidates.ts e histórico recuperado das conversas
 * de 15–16/12/2026. Sem pesquisa imobiliária nova.
 *
 * IMPORTANTE:
 * - Não representa 37 imóveis únicos confirmados.
 * - Não altera o total histórico provisório de 299.
 * - Não cria anúncios públicos nem altera dados Supabase.
 * - Valores, moedas e áreas são preservados tal como recuperados.
 */
export const historicalIslandsReconciliation = [
  // FOGO — 5
  { id:"CV-IMO-FGO-SFILIPE-MORADIA-F001-2026", island:"Fogo", locality:"São Filipe", type:"Moradia — tipologia por confirmar", area:"9.292 m² (natureza da área por confirmar)", price:"Sob consulta", source:"Island Homes", reference:"F001/2026", status:"pending_identity", issue:"Confirmar se 9.292 m² é terreno ou área total e recuperar tipologia. Não contar até validar identidade e natureza do imóvel." },
  { id:"CV-IMO-FGO-SFILIPE-EDIFICIO-NSCONCEICAO", island:"Fogo", locality:"Nossa Senhora da Conceição, São Filipe", type:"Prédio urbano", area:"163 m²", price:"Sob consulta", source:"Casa Sapo", reference:"CasaSAPO_EDI_750", status:"pending_source", issue:"URL individual não preservado; confirmar localização, fonte original e disponibilidade." },
  { id:"CV-IMO-FGO-SLOURENCO-CASAPENA-SLAG7-2025", island:"Fogo", locality:"Casa Pena, São Lourenço", type:"Terreno", area:"140 m² (ficha) / 1.400.000 m² (resumo divergente)", price:"Sob consulta", source:"Casa Sapo", reference:"SL AG 7/2025", status:"critical_area_conflict", issue:"Divergência de área extrema. Não corrigir por inferência nem contar como novo antes de recuperar a ficha original." },
  { id:"CV-IMO-FGO-XAGUATE-SLAG8-2025", island:"Fogo", locality:"Xaguate, São Filipe", type:"Terreno / projeto em quatro fases", area:"30.695,97 m²", price:"Sob consulta", source:"Casa Sapo", reference:"SL AG 8/2025", status:"pending_project_structure", issue:"Projeto inclui lotes de 135 m² e 148,5 m². Determinar se a oferta é terreno-mãe, parcelas ou venda conjunta; não contar projeto e lotes em duplicado." },
  { id:"CV-IMO-FGO-FRAGOSO-SLAG9-2025", island:"Fogo", locality:"Fragoso, São Filipe", type:"Terreno", area:"60.000 m²", price:"Sob consulta", source:"Casa Sapo", reference:"SL AG 9/2025", status:"pending_project_structure", issue:"Pode pertencer ao conjunto de parcelas relacionado com outras fichas do Fogo. Confirmar limites e se é vendido individualmente ou em conjunto." },

  // BOA VISTA — 11 candidatos históricos adicionais (não são os 14 já cruzados)
  { id:"CV-IMO-BOAVISTA-LESGEMMES-BRONZE-PJ10P1008", island:"Boa Vista", locality:"João Questão / Sal Rei", type:"Villa Bronze T2", area:"125 m²", price:"298.000 EUR", source:"NH21 Investment Real Estate Boavista", reference:"PJ10-P1008", status:"pending_availability", issue:"Unidade individual Les Gemmes. Confirmar disponibilidade e se a área/preço correspondem à ficha original; não confundir com as outras tipologias do empreendimento." },
  { id:"CV-IMO-BOAVISTA-LESGEMMES-SILVER-PJ10P1011", island:"Boa Vista", locality:"João Questão / Sal Rei", type:"Villa Silver T2", area:"141 m²; terraço 55 m²", price:"320.000 EUR", source:"NH21 Investment Real Estate Boavista", reference:"PJ10-P1011", status:"pending_availability", issue:"Unidade individual Les Gemmes. Manter distinta das villas Bronze, Golden e Diamond." },
  { id:"CV-IMO-BOAVISTA-LESGEMMES-GOLDEN-PJ10P1012", island:"Boa Vista", locality:"João Questão / Sal Rei", type:"Villa Golden T3", area:"168 m²; varanda 27 m²; terraço aprox. 66 m²", price:"370.000 EUR", source:"NH21 Investment Real Estate Boavista", reference:"PJ10-P1012", status:"pending_availability", issue:"Unidade individual Les Gemmes. Confirmar área e disponibilidade atual." },
  { id:"CV-IMO-BOAVISTA-LESGEMMES-DIAMOND-PJ10P1013", island:"Boa Vista", locality:"João Questão / Sal Rei", type:"Villa Diamond T3", area:"184 m²", price:"398.000 EUR", source:"NH21 Investment Real Estate Boavista", reference:"PJ10-P1013", status:"pending_availability", issue:"Unidade individual Les Gemmes. Confirmar área e disponibilidade atual." },
  { id:"CV-IMO-BOAVISTA-SALREI-LOTE-L663", island:"Boa Vista", locality:"Sal Rei", type:"Terreno — lote L663", area:"265 m²", price:"100.000 EUR", source:"Ocean Property", reference:"L663", status:"pending_plot_identity", issue:"Recuperar anúncio original e limites cadastrais; comparar com o conjunto de quatro lotes e outros lotes Sal Rei." },
  { id:"CV-IMO-BOAVISTA-SALREI-LOTE-L661", island:"Boa Vista", locality:"Sal Rei", type:"Terreno — lote L661", area:"297 m²", price:"110.000 EUR", source:"Ocean Property", reference:"L661", status:"pending_plot_identity", issue:"Recuperar anúncio original e limites cadastrais; comparar com o conjunto de quatro lotes e outros lotes Sal Rei." },
  { id:"CV-IMO-BOAVISTA-SALREI-LOTE-L664", island:"Boa Vista", locality:"Sal Rei", type:"Terreno — lote L664", area:"314 m²", price:"120.000 EUR", source:"Ocean Property", reference:"L664", status:"pending_plot_identity", issue:"Recuperar anúncio original e limites cadastrais; comparar com o conjunto de quatro lotes e outros lotes Sal Rei." },
  { id:"CV-IMO-BOAVISTA-RABIL-VILLA-P021", island:"Boa Vista", locality:"Rabil — Praia de Chaves", type:"Villa P021 T2", area:"130 m²; terreno 1.000 m²", price:"Não recuperado", source:"Ocean Property", reference:"P021", status:"pending_area_price", issue:"Confirmar se 1.000 m² corresponde ao terreno e recuperar preço. Não inferir valor." },
  { id:"CV-IMO-BOAVISTA-CALHETA-VIVENDA-4PISOS", island:"Boa Vista", locality:"Calheta", type:"Vivenda de quatro pisos, 8 quartos", area:"500 m²", price:"30.000.000 CVE", source:"Pesquisa histórica — fonte original por recuperar", reference:"", status:"pending_source", issue:"Confirmar se 500 m² é área construída e recuperar fonte, localização precisa e disponibilidade." },
  { id:"CV-IMO-BOAVISTA-CALHETA-TERRENO-261", island:"Boa Vista", locality:"Calheta", type:"Lote habitacional", area:"261 m²", price:"5.500.000 CVE", source:"Pesquisa histórica — fonte original por recuperar", reference:"", status:"pending_source", issue:"Recuperar fonte original, limites e documentação; não contar como único sem cruzar o histórico de terrenos." },
  { id:"CV-IMO-BOAVISTA-SALREI-LOTES-CONJUNTO-4", island:"Boa Vista", locality:"Sal Rei", type:"Conjunto de quatro lotes", area:"aprox. 419,77 m² cada", price:"85.000 EUR cada / 325.000 EUR conjunto", source:"Ocean Property", reference:"Quatro parcelas — IDs individuais não recuperados", status:"pending_subdivision", issue:"Não contar simultaneamente o conjunto e cada lote. Criar fichas individuais apenas após recuperar identificadores e limites." },

  // SAL — 6
  { id:"CV-IMO-SAL-SANTAMARIA-LEME-BEDJE-T2", island:"Sal", locality:"Lomba Branca / Santa Maria", type:"Apartamento T2", area:"77,5 m²", price:"317.250 EUR", source:"Fonte original por recuperar", reference:"Leme Bedje", status:"possible_duplicate", issue:"Comparar com ficha histórica T2 de 77,64 m². Diferença de 0,14 m² pode ser arredondamento, mas é necessária confirmação por fotos/referência." },
  { id:"CV-IMO-SAL-SANTAMARIA-MARCOPOLO-STUDIO", island:"Sal", locality:"Praia António Sousa / Santa Maria", type:"Estúdio T0", area:"30,85 m² + varanda 7,86 m²", price:"98.500 EUR", source:"Fonte original por recuperar", reference:"Marco Polo", status:"pending_source", issue:"Recuperar URL e confirmar se já está incluído no inventário histórico de 299." },
  { id:"CV-IMO-SAL-SANTAMARIA-CASAGIOGIO-T2", island:"Sal", locality:"Santa Maria", type:"Apartamento T2", area:"98 m²", price:"165.000 EUR", source:"Fonte original por recuperar", reference:"Casa Giogio (grafia por confirmar)", status:"pending_source", issue:"Confirmar grafia comercial, fonte original, disponibilidade e eventual correspondência no histórico." },
  { id:"CV-IMO-SAL-SANTAMARIA-IMOFLEX-IM-SAL-001", island:"Sal", locality:"Santa Maria", type:"Apartamento T2 com vista mar", area:"80 m²", price:"aprox. 20.619.555 CVE", source:"Imoflex", reference:"IM-SAL-001", status:"possible_duplicate", issue:"Comparar com Leme Bedje / ficha T2 histórica de 77,64–77,5 m². Não fundir: área, projeto e preço ainda não comprovam identidade." },
  { id:"CV-IMO-SAL-MURDEIRA-IMOFLEX-IM-SAL-002", island:"Sal", locality:"Murdeira", type:"Moradia T3", area:"170 m²", price:"aprox. 34.733.475 CVE", source:"Imoflex", reference:"IM-SAL-002", status:"pending_history_match", issue:"Confrontar com as fichas T3 de Murdeira já presentes no histórico; confirmar fotografias e localização exata." },
  { id:"CV-IMO-SAL-SANTAMARIA-BRANCOBAY-T0", island:"Sal", locality:"Santa Maria", type:"Apartamento T0", area:"35 m²", price:"Não recuperado", source:"Agentiz", reference:"Branco Bay", status:"pending_project_unit", issue:"Projeto com conclusão indicada para novembro de 2027. Confirmar se é uma fração individual anunciada para venda ou referência genérica do empreendimento." },

  // SÃO VICENTE — 10
  { id:"CV-IMO-SV-MINDELO-CHA-ALECRIM-T2-A", island:"São Vicente", locality:"Chã de Alecrim / Mindelo", type:"Apartamento T2", area:"92 m²", price:"aprox. 113.364 EUR", source:"Fonte original por recuperar", reference:"Unidade A", status:"possible_duplicate", issue:"Existe outra ficha T2 de 92 m² com preço aprox. 122.433 EUR. Confirmar se são frações distintas ou divergência de preço do mesmo anúncio." },
  { id:"CV-IMO-SV-MINDELO-CHA-ALECRIM-T2-B", island:"São Vicente", locality:"Chã de Alecrim / Mindelo", type:"Apartamento T2", area:"92 m²", price:"aprox. 122.433 EUR", source:"Fonte original por recuperar", reference:"Unidade B", status:"possible_duplicate", issue:"Possível segunda unidade ou preço atualizado da ficha T2 de 92 m²; não contar separadamente sem identificador de fração/fotos." },
  { id:"CV-IMO-SV-LAZARETO-TG01SV", island:"São Vicente", locality:"Lazareto", type:"Apartamento T0", area:"35 m²", price:"66.000 EUR", source:"Terra Cabo Verde", reference:"TG01SV", status:"pending_history_match", issue:"Comparar com o inventário anterior de unidades Terra no Lazareto; recuperar anúncio individual." },
  { id:"CV-IMO-SV-LAZARETO-TG02SV", island:"São Vicente", locality:"Lazareto", type:"Apartamento T0", area:"35 m²", price:"65.000 EUR", source:"Terra Cabo Verde", reference:"TG02SV", status:"pending_history_match", issue:"Unidade potencialmente distinta de TG01SV/TG04SV; confirmar fração, bloco e fotos antes de contar." },
  { id:"CV-IMO-SV-LAZARETO-TG03SV", island:"São Vicente", locality:"Lazareto", type:"Apartamento T2", area:"70 m²", price:"128.000 EUR", source:"Terra Cabo Verde", reference:"TG03SV", status:"possible_duplicate", issue:"Possível correspondência com Imoflex IM-SV-002 (T2, 70 m²). Cruzar fotos, bloco e fração." },
  { id:"CV-IMO-SV-LAZARETO-TG04SV", island:"São Vicente", locality:"Lazareto", type:"Apartamento T0", area:"35 m²", price:"65.000 EUR", source:"Terra Cabo Verde", reference:"TG04SV", status:"pending_history_match", issue:"Confirmar fração e distinção face a TG01SV/TG02SV, sem presumir que sejam a mesma unidade." },
  { id:"CV-IMO-SV-LAZARETO-IMOFLEX-IM-SV-002", island:"São Vicente", locality:"Lazareto", type:"Apartamento T2 mobilado com garagem", area:"70 m²", price:"aprox. 11.577.825 CVE", source:"Imoflex", reference:"IM-SV-002", status:"possible_duplicate", issue:"Mesma tipologia e área de TG03SV. Pode ser a mesma unidade anunciada por outra agência; não contar duas vezes." },
  { id:"CV-IMO-SV-LAZARETO-EDIFICIO-9-APTS", island:"São Vicente", locality:"Lazareto", type:"Edifício com nove apartamentos", area:"442,50 m²", price:"200.000 EUR", source:"Terra Cabo Verde — histórico", reference:"Edifício 9 apartamentos", status:"possible_duplicate", issue:"Descrição: seis T2 no primeiro piso, dois T2 e um T1 no segundo, estacionamento para 10 carros. Comparar com a referência antiga de edifício/casa de nove quartos; não decompor em nove anúncios." },
  { id:"CV-IMO-SV-MINDELO-CENTRO-HISTORICO-T2", island:"São Vicente", locality:"Centro Histórico / Mindelo", type:"Apartamento T2", area:"89,65 m²", price:"aprox. 130.000 EUR", source:"Fonte original por recuperar", reference:"", status:"pending_source", issue:"Recuperar URL, confirmar disponibilidade e confrontar com a base de 299." },
  { id:"CV-IMO-SV-MINDELO-IMOFLEX-IM-SV-001", island:"São Vicente", locality:"Mindelo (localização detalhada por confirmar)", type:"Apartamento T2", area:"113 m²", price:"11.798.355 CVE (aprox. 107.000 EUR, conforme página)", source:"Imoflex", reference:"IM-SV-001", status:"pending_history_match", issue:"Ficha pública recuperada: T2, 2 quartos, 1 casa de banho, 113 m². Confrontar com os T2 de Mindelo já existentes no histórico por endereço e fotografias; não contar como novo apenas por ter código de agência." },

  // SANTO ANTÃO — 2
  { id:"CV-IMO-SANTOANTAO-CHAIGREJA-T3", island:"Santo Antão", locality:"Chã de Igreja / Ribeira Grande", type:"Moradia T3", area:"134 m²", price:"150.000 EUR", source:"Fonte original por recuperar", reference:"", status:"pending_source", issue:"Confirmar freguesia, fonte, disponibilidade e se corresponde à ficha histórica de casa/guesthouse de Chã de Igreja." },
  { id:"CV-IMO-SANTOANTAO-PORTONOVO-TERRENO", island:"Santo Antão", locality:"Porto Novo", type:"Terreno / lote", area:"228 m²", price:"2.425.830 CVE", source:"Fonte original por recuperar", reference:"", status:"pending_source", issue:"Recuperar fonte, localização exata, documentação e correspondência com terrenos já registados no histórico." },

  // MAIO — 2
  { id:"CV-IMO-MAIO-MORRO-TERRENO-150", island:"Maio", locality:"Morro", type:"Terreno / lote", area:"150 m²", price:"Não recuperado", source:"Fonte original por recuperar", reference:"", status:"pending_source", issue:"Localização indicada a cerca de 50 m do mar. Recuperar preço, URL e confirmar se não coincide com outra ficha de terreno do Morro." },
  { id:"CV-IMO-MAIO-MORRO-VIVENDA-T3", island:"Maio", locality:"Morro", type:"Vivenda T3", area:"149 m²", price:"Não recuperado", source:"Fonte original por recuperar", reference:"", status:"pending_source", issue:"Construção indicada como 2014, com reparações necessárias. Recuperar preço e disponibilidade; confrontar com as fichas de moradia do Maio." },

  // SÃO NICOLAU — 1
  { id:"CV-IMO-SNICOLAU-RIBEIRABRAVA-TERRENO-815", island:"São Nicolau", locality:"Ribeira Brava", type:"Terreno / lote", area:"815 m²", price:"Sob consulta", source:"Fonte original por recuperar", reference:"", status:"pending_source", issue:"Recuperar localização precisa, documentação e fonte original; confirmar correspondência com o histórico." },
] as const;

export const historicalIslandsReconciliationSummary = {
  candidatesReviewed: 37,
  byIsland: {
    Fogo: 5,
    BoaVista: 11,
    Sal: 6,
    SaoVicente: 10,
    SantoAntao: 2,
    Maio: 2,
    SaoNicolau: 1,
  },
  exactUniqueMatchesConfirmed: 0,
  possibleDuplicateGroups: [
    "Sal: Leme Bedje T2 77,5 m² vs histórico T2 77,64 m²",
    "Sal: Imoflex IM-SAL-001 T2 80 m² vs referências T2 Santa Maria",
    "São Vicente: Chã de Alecrim T2 92 m² A/B",
    "São Vicente: Lazareto TG03SV vs Imoflex IM-SV-002",
    "São Vicente: edifício Lazareto 9 apartamentos vs referência antiga de edifício/casa com nove quartos",
    "Fogo: Casa Pena — conflito de área; Xaguate/Fragoso — estrutura de parcelas por confirmar",
    "Boa Vista: quatro lotes em conjunto vs L663/L661/L664; verificar identidade/limites",
  ],
  pendingIdentityOrSource: true,
  historical299Changed: false,
  publicListingsCreated: 0,
  supabaseMutations: 0,
  note: "37 candidatos de investigação não equivalem a 37 propriedades únicas. Nenhum foi acrescentado ao total provisório de 299 nesta reconciliação."
} as const;


/**
 * Reconciliação em lote de referências externas recuperadas em 16/12/2026.
 * Dados de páginas públicas; referências não equivalem a imóveis novos.
 */
export const batchAgencyCrosscheckDecember2026 = {
  imoflex: [
    {
      reference: "IM-SV-001",
      island: "São Vicente",
      locality: "Mindelo — localização detalhada por confirmar",
      type: "Apartamento T2",
      area: "113 m²",
      price: "11.798.355 CVE (aprox. 107.000 EUR, conforme página)",
      sourceUrl: "https://imoflexcv.com/imoveis.html",
      status: "historical_match_pending",
      note: "Ficha pública recuperada; confrontar com T2 de Mindelo já existentes, endereço e fotografias antes de decidir identidade."
    },
    {
      reference: "IM-SV-002",
      island: "São Vicente",
      locality: "Lazareto, Mindelo",
      type: "Apartamento T2 mobilado com garagem",
      area: "70 m²",
      price: "11.577.825 CVE (aprox. 105.000 EUR, conforme página)",
      sourceUrl: "https://imoflexcv.com/imoveis.html",
      status: "possible_duplicate_of_TG03SV",
      note: "Tipologia e área coincidem com TG03SV da Terra Cabo Verde. Manter um grupo de possível duplicado; confirmar bloco, fração e fotos."
    },
    {
      reference: "IM-SAL-001",
      island: "Sal",
      locality: "Santa Maria",
      type: "Apartamento T2 com vista mar",
      area: "80 m²",
      price: "20.619.555 CVE (aprox. 187.000 EUR, conforme página)",
      sourceUrl: "https://imoflexcv.com/imoveis.html",
      status: "possible_overlap_not_confirmed",
      note: "Comparação pendente com T2 de 77,5–77,64 m² em Santa Maria. Diferença de área e falta de identificação do projeto impedem fusão."
    },
    {
      reference: "IM-SAL-002",
      island: "Sal",
      locality: "Murdeira",
      type: "Moradia T3",
      area: "170 m²",
      price: "34.733.475 CVE (aprox. 315.000 EUR, conforme página)",
      sourceUrl: "https://imoflexcv.com/imoveis.html",
      status: "historical_match_pending",
      note: "Ficha pública recuperada; comparar com as moradias T3 de Murdeira no histórico por endereço, lote e fotografias."
    }
  ],
  fogo: [
    {
      reference: "S116.2.374",
      source: "SIGMA",
      locality: "São Filipe, Fogo",
      type: "Sobrado / moradia",
      area: "982 m²",
      price: "38.000.000 (símbolo monetário apresentado na página não normalizado)",
      sourceUrl: "https://www.sigma.cv/imovel/sobrado-em-sao-filipe-fogo/",
      status: "same_municipality_area_conflict",
      note: "Não fundir com F001/2026: esse candidato indica 9.292 m² e a natureza da área está por confirmar. A coincidência de município não prova identidade."
    }
  ],
  ribeiraDeJuliaoCrossListing: {
    locality: "Ribeira de Julião, São Vicente",
    type: "Terreno",
    area: "225 m²",
    sharedDescription: "Terreno com potencial para edifício de três pisos e até seis frações habitacionais; proximidades e texto descritivo coincidem.",
    references: [
      {
        source: "CVX Cabo Verde",
        url: "https://cvx.cv/ad/terreno-sao-vicente-225-m%C2%B2-6-fracoes/"
      },
      {
        source: "IMOAUTO",
        url: "https://www.imoauto.cv/listings/12840e4e-0d12-4967-bed3-af8b56d1cbbe"
      },
      {
        source: "Kasa Nobu",
        url: "https://kasanobu.com/imovel/terreno-sao-vicente-225-m-6-fracoes-um-grande-investimento-rtapgd"
      },
      {
        source: "Anúncios Cabo Verde",
        url: "https://www.anuncioscaboverde.com/real-estate-pt/land-pt/terreno-sao-vicente-225-m-6-fracoes-um-grande-investimento-i19"
      }
    ],
    priceEvidence: [
      "3.200.000 CVE — IMOAUTO e Kasa Nobu",
      "30.000 EUR — Anúncios Cabo Verde"
    ],
    status: "same_property_cross_listed_price_conflict",
    decision: "Tratar como um único terreno anunciado em várias plataformas; não somar as plataformas como imóveis separados. Preservar a divergência de preço e validar preço atual diretamente com o anunciante.",
    countEffect: "no_increase"
  },
  batchControl: {
    agencyReferencesReviewed: 5,
    crossListingGroupsIdentified: 1,
    possibleDuplicateGroups: 2,
    historicalIdentityChecksPending: 3,
    confirmedNewUniqueProperties: 0,
    confirmedDuplicatePairs: 0,
    historical299Changed: false,
    publicListingsCreated: 0,
    supabaseMutations: 0,
    note: "Pesquisa em lote recuperou cinco referências de agência e um grupo de anúncios sindicados. Os casos sem identidade física confirmada permanecem pendentes; nenhum registo foi acrescentado ao total provisório de 299."
  }
} as const;


/**
 * Segunda recuperação em lote — referências Imobisol 000374 e 000381.
 */
export const imobisolBatchCrosscheckDecember2026 = [
  {
    reference: "000374",
    property: "Moradia duplex",
    locality: "Ponta d'Atum, Tarrafal, Santiago",
    area: "200 m² (área bruta indicada)",
    price: "7.900.000 CVE",
    sources: [
      "https://imobisol.cv/pt/properties/vende-se-duplex-ponta-d-atum-tarrafal-vsocv",
      "https://www.homescapeverde.com/pt/properties/vende-se-moradia-em-ponta-d-atum-tarrafal-q69rt",
      "https://www.imobisolproperties.com/fr/properties/vende-se-duplex-ponta-d-atum-tarrafal-vsocv"
    ],
    status: "same_listing_syndicated_across_agency_sites",
    decision: "As páginas apresentam o mesmo texto, localização, área e preço. Tratar como uma única moradia anunciada em sites relacionados; não criar múltiplas fichas nem somar ao total 299 sem ligação individual à lista-mãe."
  },
  {
    reference: "000381",
    property: "Dois lotes de terreno",
    locality: "Achada Grande Trás, Praia, Santiago — em frente à Toyota/Caetano",
    area: "1.800 m² no total; duas parcelas indicadas de 900 m² cada",
    price: "37.000.000 CVE",
    sourceUrl: "https://imobisol.cv/fr/properties/vende-se-2-lotes-de-900m-achada-grande-traz-e067b",
    status: "grouped_two_parcels_identity_pending",
    decision: "A página descreve dois lotes num único anúncio. Não assumir automaticamente um único imóvel físico nem criar duas fichas sem identificação individual, limites e documentação de cada parcela. A correspondência com o histórico 299 continua por ligar a uma linha concreta."
  }
] as const;

export const imobisolBatchControl = {
  referencesRecovered: 2,
  syndicatedListingGroups: ["Imobisol 000374 ↔ Homescape Verde — mesma moradia duplex"],
  groupedMultiParcelListings: ["Imobisol 000381 — duas parcelas de 900 m² no mesmo anúncio"],
  confirmedNewUniqueProperties: 0,
  confirmedDuplicatesAgainstHistorical299: 0,
  historical299Changed: false,
  publicListingsCreated: 0,
  supabaseMutations: 0
} as const;


/**
 * Terceira passagem em lote — fontes públicas Imoflex e comparação parcelar
 * Imobisol 000381 / SIGMA S116.2.203.
 * Evidência de catálogo e comparação; não altera a contagem histórica.
 */
export const december2026BatchThreeSourceCrosscheck = {
  imoflexPortfolio: {
    sourceUrl: "https://imoflexcv.com/imoveis.html",
    sourceType: "portfolio_page",
    references: [
      {
        reference: "IM-SV-001",
        locality: "Mindelo, São Vicente",
        type: "Apartamento T2",
        area: "113 m²",
        price: "11.798.355 CVE (aprox. 107.000 EUR conforme a página)",
        sourceEvidence: "2 quartos; 1 casa de banho; anúncio com fotografias a pedido.",
        candidateId: "CV-IMO-SV-MINDELO-IMOFLEX-IM-SV-001",
        status: "source_confirmed_identity_vs_historical_299_pending"
      },
      {
        reference: "IM-SV-002",
        locality: "Lazareto, Mindelo, São Vicente",
        type: "Apartamento T2 mobilado com garagem",
        area: "70 m²",
        price: "11.577.825 CVE (aprox. 105.000 EUR conforme a página)",
        sourceEvidence: "2 quartos; 1 casa de banho; comparar com TG03SV de 70 m².",
        candidateId: "CV-IMO-SV-LAZARETO-IMOFLEX-IM-SV-002",
        status: "possible_same_unit_as_TG03SV_not_confirmed"
      },
      {
        reference: "IM-SAL-001",
        locality: "Santa Maria, Sal",
        type: "Apartamento T2 com vista mar",
        area: "80 m²",
        price: "20.619.555 CVE (aprox. 187.000 EUR conforme a página)",
        sourceEvidence: "2 quartos; 1 casa de banho.",
        candidateId: "CV-IMO-SAL-SANTAMARIA-IMOFLEX-IM-SAL-001",
        status: "possible_overlap_with_historical_T2_77_64m2_not_confirmed"
      },
      {
        reference: "IM-SAL-002",
        locality: "Murdeira, Sal",
        type: "Moradia T3",
        area: "170 m²",
        price: "34.733.475 CVE (aprox. 315.000 EUR conforme a página)",
        sourceEvidence: "3 quartos; 2 casas de banho.",
        candidateId: "CV-IMO-SAL-MURDEIRA-IMOFLEX-IM-SAL-002",
        status: "source_confirmed_identity_vs_historical_299_pending"
      }
    ],
    note: "A página de carteira confirma os dados publicados, mas não substitui uma ficha individual com endereço, fração e fotografias. Não inferir identidade física nem disponibilidade atual além do que a página apresenta."
  },
  achadaGrandeParcelComparison: [
    {
      reference: "Imobisol 000381",
      sourceUrl: "https://imobisol.cv/fr/properties/vende-se-2-lotes-de-900m-achada-grande-traz-e067b",
      crossListedSourceUrl: "https://www.homescapeverde.com/pt/properties/vende-se-2-lotes-de-900m-achada-grande-traz-e7f35",
      locality: "Achada Grande Trás, Praia, Santiago — em frente à Toyota/Caetano",
      area: "2 parcelas de 900 m²; total 1.800 m²",
      price: "37.000.000 CVE",
      status: "same_two_parcel_listing_syndicated"
    },
    {
      reference: "SIGMA S116.2.203",
      sourceUrl: "https://www.sigma.cv/imovel/terreno-em-achada-grande-tras/",
      locality: "Achada Grande Trás, Praia, Santiago",
      area: "900 m²",
      price: "9.000.000 (símbolo monetário apresentado na página; não normalizado)",
      status: "possible_parcel_overlap_not_confirmed",
      reason: "A área individual coincide com uma das duas parcelas do anúncio 000381 e a zona é a mesma. A página SIGMA descreve terreno industrial, mas não foi recuperado número cadastral, limites, confrontações ou fotografia que demonstre ser a mesma parcela. Manter como referência separada e não fundir."
    },
    {
      reference: "Porta Aberta PA 2026 007",
      sourceUrl: "https://imobiliariaportaaberta.cv/imovel-venda-terreno-6207062",
      locality: "Zona industrial de Achada Grande Trás, arredores do Armazém dos EUA",
      area: "2 terrenos de 2.250 m² cada; total indicado 2.250 m² (a descrição e a área total da ficha são inconsistentes)",
      price: "Sob consulta",
      status: "not_same_on_current_evidence",
      reason: "A dimensão de cada terreno indicada no texto (2.250 m²) e a área bruta da ficha (2.250 m²) entram em conflito quanto ao total; localização de referência também difere. Não associar ao anúncio 000381 sem planta ou identificação cadastral."
    }
  ],
  control: {
    imoflexReferencesSourceChecked: 4,
    agencyCrossListingGroups: 1,
    possibleParcelOverlapsRequiringProof: 1,
    conflictingAreaListingsKeptSeparate: 1,
    confirmedNewUniqueProperties: 0,
    confirmedDuplicatesAgainstHistorical299: 0,
    historical299Changed: false,
    publicListingsCreated: 0,
    supabaseMutations: 0,
    note: "Pesquisa documental e reconciliação interna apenas. Correspondências possíveis não foram convertidas em duplicados confirmados."
  }
} as const;


/**
 * Quarta passagem de reconciliação — São Vicente e Sal.
 * Fontes públicas consultadas em 16/12/2026. Evidência de anúncios e sindicância;
 * não comprova titularidade, disponibilidade atual ou identidade cadastral.
 */
export const december2026BatchFourSaoVicenteSal = {
  saoVicente: {
    chaAlecrimTwoUnits: [
      {
        source: "Casa Cabo Verde / CCore Investments",
        sourceUrl: "https://casacaboverde.com/listing/2-bedroom-apartment-mindelo-sao-vicente/ccore_913238",
        development: "Edifício residencial de quatro pisos, oito apartamentos",
        locality: "Chã de Alecrim, Mindelo",
        type: "Apartamento T2",
        area: "92 m² interiores",
        price: "113.364 EUR",
        floor: "Não indicado na ficha consultada",
        bedrooms: 2,
        bathrooms: 2,
        completion: "Prevista para maio de 2028",
        status: "individual_unit_source_checked_identity_pending",
        note: "A ficha descreve uma unidade em edifício com oito apartamentos; comparar fotografias, planta e fração com a referência histórica Chã de Alecrim Unidade A."
      },
      {
        source: "Casa Cabo Verde / CCore Investments",
        sourceUrl: "https://casacaboverde.com/listing/2-bedroom-apartment-mindelo-sao-vicente/ccore_916899",
        development: "Mesmo edifício residencial de quatro pisos, oito apartamentos",
        locality: "Chã de Alecrim, Mindelo",
        type: "Apartamento T2",
        area: "92 m² interiores",
        price: "122.433 EUR",
        floor: "Terceiro andar",
        bedrooms: 2,
        bathrooms: 2,
        completion: "Prevista para maio de 2028",
        status: "individual_unit_source_checked_identity_pending",
        note: "A ficha indica terceiro andar. A diferença de preço e piso face à outra unidade sugere frações distintas no mesmo empreendimento, mas falta planta/fração para confirmar a relação com as antigas Unidades A/B."
      }
    ],
    chaAlecrimAmicv: {
      sourceUrl: "https://www.imoveis.cv/property/qdajswng-apartamento",
      source: "AMICV, via imoveis.CV",
      locality: "Chã de Alecrim, Mindelo",
      type: "Dois apartamentos T2 no mesmo prédio",
      area: "Não indicada",
      price: "8.200.000 CVE / 74.366 EUR por referência publicada",
      floors: "Primeiro e segundo andar",
      bedrooms: 2,
      bathrooms: 1,
      status: "separate_development_or_listing_identity_pending",
      note: "Não confundir automaticamente com as duas unidades de 92 m² da CCore: preço, área não indicada e descrição não permitem provar que seja o mesmo edifício."
    },
    lazaretoTG01Syndication: {
      sourceUrls: [
        "https://www.terracaboverde.com/pt/imoveis/apartamento-novo-com-vista-para-o-mar-e-para-as-montanhas-no-lazareto-sao-vicente-2/",
        "https://www.terracaboverde.com/properties/brand-new-apartment-with-ocean-and-mountain-views-in-lazareto-sao-vicente-4/",
        "https://casacaboverde.com/listing/1-bedroom-apartment-mindelo-sao-vicente/tcv_539241997c9e",
        "https://casacaboverde.com/listing/1-bedroom-apartment-mindelo-sao-vicente/tcv_a2cc280c624a",
        "https://casacaboverde.com/listing/1-bedroom-apartment-mindelo-sao-vicente/tcv_afa68a1550f9"
      ],
      agencyReference: "TG01SV",
      locality: "Lazareto, Mindelo",
      type: "Estúdio T0 / 1 quarto conforme o campo de quartos da página",
      area: "35 m²",
      priceEvidence: [
        "66.000 EUR — página Terra Cabo Verde em português",
        "65.000 EUR — página Terra Cabo Verde em inglês",
        "66.000 EUR — agregador Casa Cabo Verde, ficha tcv_539241997c9e",
        "65.000 EUR — agregador Casa Cabo Verde, fichas tcv_a2cc280c624a e tcv_afa68a1550f9"
      ],
      developmentEvidence: "Edifício novo concluído em 2026; descrição, área, localização e características coincidem.",
      status: "same_source_listing_syndicated_price_conflict",
      decision: "Tratar as cinco páginas como sindicância da mesma referência TG01SV, não como cinco apartamentos. Preservar a divergência 65.000–66.000 EUR e confirmar preço atual com a agência. Não fundir TG01SV com TG02SV/TG04SV sem fração e fotografias."
    },
    lazaretoNineApartmentBuilding: {
      sourceUrl: "https://www.imoveis.cv/property/c402qsj8-moradia-mindelo-sao-vicente",
      source: "AMICV, via imoveis.CV",
      locality: "Lazareto, Mindelo",
      type: "Edifício em tosco para construir nove apartamentos",
      area: "442,50 m²",
      price: "200.000 EUR / 22.053.000 CVE",
      configuration: "6 T2 no primeiro piso; 2 T2 e 1 T1 no segundo; cave com estacionamento para 10 carros",
      status: "same_historical_project_reference_reconfirmed",
      decision: "Confirma a estrutura do edifício já registada nesta reconciliação. O anúncio vende o edifício/projeto como um conjunto; não o multiplicar por nove nem criar nove imóveis sem prova de venda individual das frações."
    }
  },
  sal: {
    lemeBedjeCurrentListing: {
      sourceUrl: "https://www.imoveis.cv/property/dvn6upgq-apartamento-santa-maria-sal",
      source: "imoveis.CV — anúncio indexado",
      locality: "Leme Bedje, Santa Maria",
      type: "Apartamento T2 com vista mar",
      area: "90 m²",
      price: "169.000 EUR",
      status: "not_same_as_77_5m2_candidate_on_current_evidence",
      decision: "O empreendimento coincide com o nome do candidato histórico de 77,5 m², mas a área atual de 90 m² e a ausência de fração/fotografias comparáveis impedem a fusão. Manter como referência distinta pendente."
    },
    lemeBedjeAgencyPortfolio: {
      sourceUrl: "https://www.ccoreinvestments.com/detalhe-propriedade/cabo-verde-ponta-preta-ilha-do-sal-apartamentos-para-venda-em-cabo-verde-santa-maria-comprar-casa-em-cabo-verde-ilha-do-sal/903180",
      source: "CCore Investments",
      reference: "LEMBJE_APPVENDA",
      locality: "Leme Bedje, Santa Maria",
      type: "Oferta genérica de apartamentos no empreendimento",
      price: "Desde 150.000 EUR",
      area: "Não especificada para uma fração individual",
      status: "development_portfolio_not_individual_unit",
      decision: "Não associar diretamente ao candidato T2 de 77,5 m² nem ao anúncio de 90 m². A página anuncia várias unidades disponíveis sem identificar fração, área ou tipologia única."
    },
    salOtherExamples: [
      {
        sourceUrl: "https://www.imoveis.cv/property/8z9sjo3b-apartamento-santa-maria-sal",
        locality: "Prestige, Santa Maria",
        type: "Apartamento T2 com terraço e vista mar",
        area: "Não indicada na ficha",
        price: "75.000 EUR",
        status: "new_reference_not_linked_to_historical_299",
        note: "A tipologia e a zona são insuficientes para ligar este anúncio a IM-SAL-001 ou às fichas T2 de 77,5–80 m²."
      },
      {
        sourceUrl: "https://www.imoveis.cv/property/whnopdls-estudio-santa-maria-sal",
        locality: "Porto Antigo 3, Santa Maria",
        type: "Estúdio (descrição do portal refere 2 quartos, inconsistência)",
        area: "41 m²",
        price: "104.000 EUR",
        status: "source_data_conflict",
        note: "O portal classifica como estúdio, mas a descrição indica dois quartos. Não associar ao candidato Marco Polo T0 de 30,85 m² + varanda 7,86 m²; projeto e áreas não coincidem de forma suficiente."
      },
      {
        sourceUrl: "https://www.imoveis.cv/property/7e3p1zjy-apartamento-santa-maria-sal",
        locality: "Vila de Santa Maria, Sal",
        type: "Apartamento T1",
        area: "64 m²",
        price: "80.000 EUR",
        status: "new_reference_not_linked_to_historical_299",
        note: "Referência útil para cruzamento futuro, mas não corresponde por tipologia/área aos candidatos T2 ou T0 atualmente em análise."
      }
    ]
  },
  control: {
    saoVicenteSourcePagesReviewed: 9,
    saoVicenteSyndicatedGroupsIdentified: 1,
    saoVicenteBuildingProjectsKeptGrouped: 1,
    salIndividualPagesReviewed: 4,
    salDevelopmentPortfolioPagesReviewed: 1,
    possibleDuplicateGroupsConfirmed: 0,
    confirmedNewUniqueProperties: 0,
    confirmedDuplicatesAgainstHistorical299: 0,
    historical299Changed: false,
    publicListingsCreated: 0,
    supabaseMutations: 0,
    note: "Esta passagem acrescenta evidência e conflitos de fonte ao dossiê interno. Não confirma novas propriedades únicas nem altera o total provisório de 299."
  }
} as const;


/**
 * Quinta passagem de reconciliação — referências individuais adicionais
 * em São Vicente e Sal, com comparação explícita ao histórico disponível.
 */
export const december2026BatchFiveSaoVicenteSal = {
  sal: {
    overseasId012: {
      sourceUrl: "https://www.overseascapeverde.com/detalhe-propriedade/apartamento-t2-em-%C3%A0-venda-em-santa-maria-apartamento-%C3%A0-venda-na-ilha-do-sal/781062",
      agencyReference: "ID_012",
      locality: "Santa Maria, Sal",
      type: "Apartamento T2",
      area: "77,64 m²",
      price: "155.000 EUR",
      bedrooms: 2,
      bathrooms: 1,
      sourceEvidence: "A ficha descreve três apartamentos T2 de cerca de 77 m²: rés-do-chão, primeiro e segundo andar.",
      status: "strong_match_to_historical_unnumbered_santa_maria_t2_reference",
      decision: "Correspondência forte com a referência histórica não numerada Santa Maria, Sal — T2, 77,64 m², aproximadamente 155.000 EUR. A página atual confirma a referência e a existência de três unidades, mas não permite concluir se o registo histórico representava uma unidade ou o conjunto. Manter um grupo de anúncio e identificar cada fração antes de qualquer contagem individual.",
      countEffect: "no_increase"
    }
  },
  saoVicente: {
    islandHomesB02d: {
      sourceUrl: "https://www.islandhomes.cv/pt/imoveis/apartamento-t2-ilha-de-sao-vicente-mindelo-venda-89",
      agencyReference: "B02/d",
      locality: "Ribeirinha, Mindelo",
      type: "Conjunto de apartamentos T2 no mesmo prédio",
      area: "75 m² por apartamento; ficha também mostra 100 m² num campo de área sem explicação",
      price: "68.182 EUR para o apartamento anunciado; terceiro andar em acabamento por 54.545 EUR",
      buildingComposition: "Dois apartamentos T2 de 75 m² no primeiro e segundo andares; um T2 de 75 m² no terceiro andar em acabamento; garagem de 35 m²; espaço comercial de 49 m².",
      status: "multi_unit_building_group_fraction_identity_pending",
      decision: "A ficha B02/d descreve três apartamentos no mesmo prédio e outros espaços autónomos. Não multiplicar nem fundir com outras referências de Mindelo sem morada/fotografias e identificação de fração. A discrepância entre 75 m² e o campo adicional de 100 m² fica preservada."
    },
    ayodeleSulCemiterio0014: {
      sourceUrl: "https://ayodele.cv/imobiliaria/property/apartamentos-t2-no-sul-do-cemiterio-sao-vicente/",
      agencyReference: "0014",
      locality: "Sul do Cemitério, São Vicente",
      type: "Vários apartamentos T2 e um estúdio",
      area: "Não indicada",
      price: "A partir de 6.000 contos ECV / 55.000 EUR (preço inicial publicado)",
      sourceEvidence: "A agência indica obra em fase final, três meses até conclusão à data da página e garagem para três viaturas.",
      status: "grouped_development_units_not_individually_identified",
      decision: "Tratar como oferta de várias unidades num empreendimento, não como um único apartamento nem como várias propriedades confirmadas. Faltam frações, áreas e fotografias individualizadas para comparação com o histórico."
    },
    ccoreAltFurt002P2VR: {
      sourceUrl: "https://www.ccoreinvestments.com/detail-de-la-propriete/appartements-%C3%A0-vendre-t2-sur-l%C3%AEle-de-mindelo-%C3%A0-s%C3%A3o-vicente-cap-vert-appartements-deux-chambres-%C3%A0-vendre-t2-mindelo-%C3%AEle-de-s%C3%A3o-vicente-cap-vert-achat-dune-maison/845315",
      agencyReference: "ALTFURT_002P2VR",
      locality: "Mindelo, São Vicente — zona a norte do centro",
      type: "Apartamento T2 novo",
      area: "95,15 m²",
      price: "150.000 EUR",
      floor: "Segundo piso",
      completion: "Prevista para o primeiro trimestre de 2028",
      status: "individual_source_checked_historical_identity_pending",
      decision: "A ficha individual identifica tipologia, área, piso, preço e previsão de conclusão. Não foi encontrada prova suficiente para o ligar a uma fração do inventário histórico; manter como candidato de investigação, sem somar ao total 299."
    }
  },
  control: {
    individualSourcePagesReviewed: 3,
    strongHistoricalReferenceMatches: 1,
    groupedMultiUnitDevelopments: 2,
    sourceDataConflictsPreserved: 1,
    confirmedNewUniqueProperties: 0,
    confirmedDuplicatesAgainstHistorical299: 0,
    historical299Changed: false,
    publicListingsCreated: 0,
    supabaseMutations: 0,
    note: "O match ID_012 recupera uma referência histórica já conhecida, mas a quantidade de frações e a representação original do anúncio continuam por determinar. Os restantes anúncios permanecem candidatos ou grupos de unidades sem identidade individual completa."
  }
} as const;


/**
 * Sexta passagem de reconciliação — seis fichas individuais/portfólio
 * consultadas em São Vicente em 16/12/2026. Sem confirmação de novidade
 * face ao inventário histórico de 299; manter pendente de cruzamento cadastral.
 */
export const december2026BatchSixSaoVicente = {
  amicvMonteSossegoT2: {
    sourceUrl: "https://amicv.cv/property/t2-monte-sossego-cha-de-cemiterio-liceu-lima/",
    source: "AMICV",
    locality: "Chã de Cemitério / Monte Sossego, Mindelo, São Vicente",
    type: "Apartamento T2",
    area: "82 m²",
    price: "13.231.800 CVE / 120.000 EUR",
    bedrooms: 2,
    bathrooms: 2,
    sourceEvidence: "A agência descreve-o como o último T2, junto ao Liceu Ludgero Lima; suíte, segundo quarto, duas varandas e lavandaria.",
    status: "individual_source_checked_historical_identity_pending",
    decision: "Referência individual bem descrita. Não fundir com o T3 Monte Sossego da CapoVerdeCase nem com outras referências da zona sem edifício, fração ou fotografias coincidentes."
  },
  capoverdeCaseMonteSossegoT3: {
    sourceUrl: "https://www.capoverdecase.com/pt/property/apartamento-monte-sossego/",
    source: "CapoVerdeCase",
    agencyReference: "RH-9109-property",
    locality: "Monte Sossego, Mindelo, São Vicente",
    type: "Apartamento T3, primeiro andar",
    area: "Não indicada",
    price: "130.000 EUR",
    bedrooms: 3,
    bathrooms: 3,
    sourceEvidence: "Duas suítes, uma casa de banho adicional, terraço privativo e garagem.",
    status: "individual_source_checked_historical_identity_pending",
    decision: "Manter separado do T2 AMICV: tipologia e descrição diferem. Falta área e identificação exata do edifício para cruzamento histórico."
  },
  capoverdeCaseCentroMindeloT2: {
    sourceUrl: "https://www.capoverdecase.com/pt/property/appartamento-t2-centro-citta-2/",
    source: "CapoVerdeCase",
    agencyReference: "RH-9061-property",
    locality: "Rua Eduardo Mondlane, Centro de Mindelo, São Vicente",
    type: "Apartamento T2 com varanda e terraço de uso privado",
    area: "Não indicada",
    price: "85.000 EUR",
    status: "individual_source_checked_historical_identity_pending",
    decision: "Morada de rua e referência de agência recuperadas, mas a ficha não apresenta área nem descrição interior. Não associar a outro T2 de Mindelo apenas pela tipologia."
  },
  capoverdeCaseLasRochasT2: {
    sourceUrl: "https://www.capoverdecase.com/pt/property/appartamento-t2-las-rochas-2/",
    source: "CapoVerdeCase",
    agencyReference: "RH-8958-property",
    locality: "Las Rochas, Mindelo, São Vicente",
    type: "Apartamento T2 mobilado",
    area: "75 m²",
    price: "129.000 EUR",
    status: "project_unit_identity_pending",
    decision: "A mesma agência mantém uma página de carteira RH-8971 para tipologias T1/T2 em Las Rochas desde 89.000 EUR. Tratar RH-8958 como ficha individual e RH-8971 como oferta genérica do empreendimento, não somar a carteira como outra unidade. Comparar ainda com referências históricas de Las Rochas."
  },
  capoverdeCasePedraRoladaT3: {
    sourceUrl: "https://www.capoverdecase.com/pt/property/appartamento-pedra-rolada-2/",
    source: "CapoVerdeCase",
    agencyReference: "RH-8966-property",
    locality: "Pedra Rolada, Mindelo, São Vicente",
    type: "Apartamento T3 triplex com garagem",
    area: "Não indicada",
    price: "16.000.000 $ (símbolo monetário da página preservado; não normalizado)",
    status: "individual_source_checked_historical_identity_pending",
    decision: "A página também apresenta 145.500 EUR no preço principal, enquanto o detalhe informa 16.000.000 $. Preservar divergência sem converter nem escolher uma moeda; recuperar área e confirmação escrita da agência."
  },
  capoverdeCaseMedicentroT3: {
    sourceUrl: "https://www.capoverdecase.com/pt/property/appartamento-predio-medicentro-dr-mario-2/",
    source: "CapoVerdeCase",
    agencyReference: "RH-8962-property",
    locality: "Madeiralzinho, Mindelo, São Vicente",
    type: "Apartamento T3 com suíte e varanda",
    area: "Não indicada",
    priceEvidence: [
      "14.500.000 $ — detalhe da ficha individual",
      "132 EUR — valor apresentado no cartão da página inicial"
    ],
    status: "source_price_conflict_historical_identity_pending",
    decision: "A ficha individual identifica tipologia, zona e preço em moeda não normalizada; o cartão de catálogo mostra 132 EUR, valor incompatível. Não corrigir por inferência. Pedir confirmação à agência e não contar como novo."
  },
  lasRochasPortfolio: {
    sourceUrl: "https://www.capoverdecase.com/pt/property/appartamenti-las-rochas-aparthotel-2/",
    source: "CapoVerdeCase",
    agencyReference: "RH-8971-property",
    locality: "Las Rochas, Mindelo, São Vicente",
    type: "Carteira de apartamentos T1 e T2 no empreendimento",
    area: "Não indicada por fração",
    price: "Desde 89.000 EUR",
    status: "development_portfolio_not_additional_unit",
    decision: "Referência de carteira/projeto; não somar ao T2 individual RH-8958 nem contar tipologias T1/T2 como unidades sem identificação de fração."
  },
  control: {
    individualPropertyPagesReviewed: 5,
    developmentPortfolioPagesReviewed: 1,
    sourcePriceConflictsPreserved: 2,
    possibleProjectGroupingCases: 1,
    confirmedNewUniqueProperties: 0,
    confirmedDuplicatesAgainstHistorical299: 0,
    historical299Changed: false,
    publicListingsCreated: 0,
    supabaseMutations: 0,
    note: "Seis páginas foram consultadas; cinco identificam anúncios individuais e uma descreve carteira de empreendimento. Nenhuma foi adicionada aos 299. A correspondência com o inventário histórico continua pendente de fração, morada, fotografias ou confirmação da agência."
  }
} as const;


/**
 * Sétima passagem de reconciliação — referências adicionais da ilha do Sal.
 * Pesquisa de páginas individuais em 16/12/2026. O número 299 permanece
 * provisório; páginas comerciais não comprovam novidade física no histórico.
 */
export const december2026BatchSevenSal = {
  muddaAtlanticoT1: {
    sourceUrl: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1283208",
    source: "MUDDA Sodade",
    agencyReference: "MUDDA.0024T1A.86",
    locality: "Edifício Atlântico, rua pedonal, Santa Maria, Sal",
    type: "Apartamento T1",
    area: "52 m²",
    price: "180.000 EUR",
    floorOrStatus: "Em planta",
    sourceEvidence: "A página identifica o Edifício Atlântico, no centro pedonal de Santa Maria, perto da praia, restaurantes e comércio.",
    status: "individual_source_checked_historical_identity_pending",
    decision: "Manter como referência individual; falta fração, piso e planta para cruzamento com o inventário histórico. Não associar a outros T1 do centro apenas pela tipologia."
  },
  muddaPuroSalT1: {
    sourceUrl: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1286019",
    source: "MUDDA Sodade",
    agencyReference: "MUDDA.0028A137.86",
    locality: "Puro Sal, Santa Maria, Sal",
    type: "Apartamento T1",
    area: "60,95 m²",
    price: "141.500 EUR",
    floorOrStatus: "Primeiro piso; em construção",
    sourceEvidence: "Mobilado e equipado, terraço com vista para piscina, varanda no quarto com vista mar, empreendimento com gestão hoteleira profissional a cerca de 200 m da Praia de Santa Maria.",
    status: "development_unit_identity_pending",
    decision: "Manter como referência individual do Puro Sal; não fundir com outros T1 do empreendimento sem número de fração. Não multiplicar por quartos/unidades do projeto."
  },
  muddaDjadSalT2: {
    sourceUrl: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1297022",
    source: "MUDDA Sodade",
    agencyReference: "MUDDA.0046.86",
    locality: "Moradias Djad’Sal, Santa Maria, Sal",
    type: "Apartamento T2",
    area: "101,98 m²",
    price: "160.000 EUR",
    floorOrStatus: "Rés do chão",
    sourceEvidence: "Condomínio fechado, piscina e vigilância 24 horas; mobilado; cerca de dois minutos da praia.",
    status: "individual_source_checked_historical_identity_pending",
    decision: "Não associar a outros T2 de Santa Maria por tipologia ou proximidade. Confirmar bloco e fração antes de considerar identidade física."
  },
  muddaFortyUnitProjectT2FirstFloor: {
    sourceUrl: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1289389",
    source: "MUDDA Sodade",
    agencyReference: "MUDDA.0032T.86",
    locality: "Santa Maria, Sal — duas ruas atrás do Centro de Saúde",
    type: "Apartamento T2",
    area: "85,72 m²",
    price: "129.000 EUR",
    floorOrStatus: "Primeiro andar; em construção",
    projectEvidence: "Empreendimento com 40 apartamentos T1 e T2, distribuídos por rés do chão e três andares.",
    status: "individual_unit_in_multiunit_project_identity_pending",
    decision: "A ficha representa uma oferta individual num projeto de 40 unidades. Não contar as 40 como imóveis identificados nem somar esta ficha à unidade T2 de rés do chão do mesmo projeto sem confirmar frações."
  },
  muddaFortyUnitProjectT2GroundFloor: {
    sourceUrl: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1289335",
    source: "MUDDA Sodade",
    agencyReference: "MUDDA.0032J.86",
    locality: "Santa Maria, Sal — duas ruas atrás do Centro de Saúde",
    type: "Apartamento T2",
    area: "56,85 m²",
    price: "129.000 EUR",
    floorOrStatus: "Rés do chão; em construção",
    projectEvidence: "A página declara o mesmo empreendimento de 40 apartamentos T1/T2, distribuídos por rés do chão e três andares.",
    status: "individual_unit_in_multiunit_project_identity_pending",
    decision: "Manter como referência diferente da MUDDA.0032T.86 devido à referência comercial, piso e área; a identidade de fração não está documentada. Ambas pertencem ao mesmo projeto e não justificam multiplicar o total de imóveis."
  },
  muddaSalinasResidenceT2: {
    sourceUrl: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1286166",
    source: "MUDDA Sodade",
    agencyReference: "MUDDA.0026F.86",
    locality: "Salinas Residence, entrada de Santa Maria, Sal",
    type: "Apartamento T2",
    area: "80,6 m²",
    price: "219.300 EUR",
    floorOrStatus: "Em planta; mobilado e equipado",
    sourceEvidence: "Empreendimento de conceito resort com receção, piscinas, spa e campos de padel; a página refere gestão hoteleira e localização a cerca de cinco minutos da praia.",
    status: "development_unit_identity_pending",
    decision: "Manter como ficha individual do Salinas Residence. A promessa de rendimento indicada pelo anunciante não foi validada e não é usada na reconciliação. Confirmar fração antes de cruzar com outros imóveis do empreendimento."
  },
  muddaT2CConstruction: {
    sourceUrl: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1289624",
    source: "MUDDA Sodade",
    agencyReference: "MUDDA.0034C.86",
    locality: "Santa Maria, Sal — proximidade do Centro de Saúde e da praia",
    type: "Apartamento T2C",
    area: "76,2 m²",
    price: "155.000 EUR",
    floorOrStatus: "Em planta; construção indicada para 2027",
    sourceEvidence: "Prédio em construção, rooftop com piscina; a página refere dois minutos a pé da Praia de Santa Maria e do Centro de Saúde.",
    status: "individual_source_checked_historical_identity_pending",
    decision: "Manter separado das unidades do projeto de 40 apartamentos: a página não identifica o mesmo empreendimento. Não associar ao T2 histórico de 77,64 m² sem prova de edifício/fração."
  },
  muddaT2DBlockA: {
    sourceUrl: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1292131",
    source: "MUDDA Sodade",
    agencyReference: "MUDDA.0035D.86",
    locality: "Santa Maria, Sal — Bloco A",
    type: "Apartamento T2D",
    area: "68,05 m²",
    price: "168.360 EUR",
    floorOrStatus: "Segundo piso; em planta; conclusão indicada para 2028",
    sourceEvidence: "Dois quartos, sendo uma suíte, duas varandas, elevador e piscina no rooftop; sete minutos a pé da praia.",
    status: "individual_source_checked_historical_identity_pending",
    decision: "A referência identifica o Bloco A e o piso, mas não o nome/endereço do empreendimento nem o número da fração. Manter independente do T2C e de outros T2 de Santa Maria até confirmação documental."
  },
  control: {
    individualSourcePagesReviewed: 8,
    sameFortyUnitProjectReferences: 2,
    otherNamedDevelopments: 3,
    sourcePriceConflictsPreserved: 0,
    confirmedNewUniqueProperties: 0,
    confirmedDuplicatesAgainstHistorical299: 0,
    historical299Changed: false,
    publicListingsCreated: 0,
    supabaseMutations: 0,
    note: "Oito páginas individuais foram recuperadas. Duas fichas pertencem ao mesmo empreendimento de 40 unidades e permanecem associadas ao projeto, sem multiplicação. Nenhuma ficha foi confirmada como nova propriedade única face à lista-mãe histórica ainda não recuperada."
  }
} as const;

/**
 * Nona passagem de reconciliação — páginas individuais AMICV em Mindelo.
 * Consulta de 16/12/2026. Referências comerciais não provam novidade face
 * ao inventário histórico de 299, cuja lista-mãe continua por recuperar.
 */
export const december2026BatchNineSaoVicente = {
  avenida12SetembroT2Penthouse: {
    sourceUrl: "https://amicv.cv/property/t2-penthouse-avenida-12-setembro/",
    source: "AMICV",
    agencyReference: "APT-0022-SX-06",
    locality: "Avenida 12 de Setembro / Fonte Cónego, Mindelo, São Vicente",
    type: "Apartamento T2 penthouse",
    area: "111 m²",
    price: "17.850.000 CVE / 161.883 EUR",
    floorOrStatus: "Sexto andar; prédio em construção; último T2 disponível segundo a página",
    sourceEvidence: "A página individual identifica a referência APT-0022-SX-06, dois quartos, duas casas de banho, varanda, elevador e terraço comum panorâmico. A página de categoria também descreve a mesma referência como T2 no sexto andar.",
    status: "individual_source_checked_historical_identity_pending",
    decision: "A ficha individual e a entrada na página de categoria são o mesmo anúncio, não duas propriedades. Não multiplicar os T2/T3 do edifício nem contar como novo face aos 299 sem cruzamento com a lista-mãe."
  },
  mindeloCentroT3Pedonal: {
    sourceUrl: "https://amicv.cv/property/t3-mindelocentro/",
    source: "AMICV",
    locality: "Centro da cidade, rua pedonal, Mindelo, São Vicente",
    type: "Apartamento T3",
    area: "180 m²",
    price: "29.771.550 CVE / 270.000 EUR",
    floorOrStatus: "Segundo andar; vendido sem mobília",
    sourceEvidence: "A ficha individual descreve uma suíte, dois quartos, três casas de banho e pequena varanda com vista mar. Não apresenta número de fração nem referência comercial visível.",
    status: "individual_source_checked_historical_identity_pending",
    decision: "Manter como referência individual, sem fundir com outros T3 do centro por tipologia. Confirmar rua/número, fração e fotografias para confronto com o inventário histórico."
  },
  madeiralzinhoDuplexLoft: {
    sourceUrl: "https://amicv.cv/property/duplex-t3-madeiralzinho/",
    source: "AMICV",
    locality: "Madeiralzinho, Mindelo, São Vicente",
    type: "Duplex loft, tipologia de anúncio T1",
    area: "119 m²",
    price: "18.150.000 CVE / 164.603 EUR",
    floorOrStatus: "Dois níveis; duas varandas",
    sourceEvidence: "A página descreve cozinha open space, duas salas (uma em cada piso), uma suíte e três casas de banho. O cartão da categoria apresenta um quarto, embora o título antigo/link contenha T3; preservar a divergência de tipologia sem a corrigir por inferência.",
    status: "individual_source_checked_type_conflict_historical_identity_pending",
    decision: "Manter a designação e o conflito de tipologia documentados; não o fundir com os T3 de Madeiralzinho de 140 m² ou 150 m² nem com outras unidades sem prova de identidade."
  },
  madeiralzinhoT3Terrace140: {
    sourceUrl: "https://amicv.cv/property/t3-madeiralzinho-com-amplo-terraco/",
    source: "AMICV",
    locality: "Madeiralzinho, Mindelo, São Vicente",
    type: "Apartamento T3",
    area: "140 m²",
    price: "20.399.025 CVE / 185.000 EUR",
    floorOrStatus: "Último andar; amplo terraço; sem mobília",
    sourceEvidence: "A página individual indica três quartos, duas casas de banho e varanda/terraço com vista para a cidade. É diferente, nos dados publicados, do T3 de 150 m², primeiro andar, 18.500.000 CVE e referência APT-0030-EX-05.",
    status: "separate_commercial_reference_physical_identity_pending",
    relatedResearch: "december2026BatchEightSaoVicente.madeiralzinhoT3Syndication",
    decision: "Não fundir com o T3 de 150 m²: áreas, piso e preço diferem. Também não declarar duas frações físicas confirmadas sem morada/fração ou confirmação da agência."
  },
  control: {
    individualAgencyPagesReviewed: 4,
    duplicateCategoryPageEntriesExcluded: 1,
    sourceTipologyConflictsPreserved: 1,
    sameLocalityDifferentListingReferencesKeptSeparate: 2,
    confirmedNewUniqueProperties: 0,
    confirmedDuplicatesAgainstHistorical299: 0,
    historical299Changed: false,
    publicListingsCreated: 0,
    supabaseMutations: 0,
    note: "Quatro páginas individuais foram verificadas. A página de categoria do T2 penthouse é uma repetição da ficha individual APT-0022-SX-06 e foi excluída como segunda unidade. O loft mantém divergência entre o título T3 e o detalhe de um quarto. O T3 de 140 m² é mantido separado da oferta T3 de 150 m², mas a distinção física ainda carece de confirmação de fração."
  }
} as const;

/**
 * Décima passagem — imóveis e empreendimentos AMICV em Chã de Alecrim,
 * Alto Fortim e Santa Filomena, Mindelo. Consulta de 16/12/2026.
 * As referências comerciais não provam novidade face ao histórico 299.
 */
export const december2026BatchTenSaoVicente = {
  chaAlecrimT2Garage91: {
    sourceUrl: "https://amicv.cv/property/t2-cha-de-alecrim-com-garagem/",
    source: "AMICV",
    agencyReference: "APT-0058-EX-05",
    locality: "Chã de Alecrim, Mindelo, São Vicente",
    type: "Apartamento T2 com garagem privativa",
    area: "91 m² + garagem de 19 m²",
    price: "14.885.775 CVE / 135.000 EUR",
    floorOrStatus: "Primeiro andar",
    sourceEvidence: "A ficha identifica duas varandas, suíte, segundo quarto e garagem privativa; endereço atrás da Padaria Alecrim.",
    status: "individual_source_checked_historical_identity_pending",
    decision: "Manter como ficha individual. Não fundir com os T2 de 92 m² anteriormente registados em Chã de Alecrim: área, preço e falta de fração não permitem confirmar identidade."
  },
  chaAlecrimT2ThirdFloorPriceRevision: {
    sourceUrl: "https://amicv.cv/property/t2-cha-de-alecrim-3andar/",
    source: "AMICV",
    locality: "Chã de Alecrim, Mindelo, São Vicente",
    type: "Apartamento T2",
    area: "101,5 m²",
    priceEvidence: [
      "Página individual consultada em 16/12/2026: 12.680.475 CVE / 115.000 EUR",
      "Resultado de pesquisa anterior para o mesmo URL: 13.231.800 CVE / 120.000 EUR"
    ],
    floorOrStatus: "Terceiro andar",
    sourceEvidence: "A descrição mantém suíte, segundo quarto, duas casas de banho e varanda. A página consultada apresenta agora 101,5 m² e preço 115.000 EUR.",
    status: "same_url_price_and_area_revision_history_pending",
    decision: "Tratar como uma única ficha comercial com alteração/divergência histórica de preço. Não criar uma segunda propriedade pela diferença entre resultados de pesquisa e página individual."
  },
  chaAlecrimLaginhaT2: {
    sourceUrl: "https://amicv.cv/property/t2-laginha-cha-de-alecrim/",
    source: "AMICV",
    locality: "Laginha / Chã de Alecrim, Mindelo, São Vicente",
    type: "Apartamento T2",
    area: "95,9 m² (detalhes apresentam 95 m²)",
    priceEvidence: [
      "Página antiga: 17.311.605 CVE / 157.000 EUR",
      "Preço atualizado antes de reserva: 15.437.100 CVE / 140.000 EUR",
      "Estado atual da página: RESERVADO / VENDIDO"
    ],
    floorOrStatus: "Primeiro andar; reservado/vendido",
    sourceEvidence: "Dois quartos, um closet, uma casa de banho e terraço comum.",
    status: "sold_historical_reference_identity_pending",
    decision: "Manter como referência histórica de oferta, não como anúncio atualmente disponível. Não confundir com o T2 do terceiro andar nem com o T2 de garagem."
  },
  chaAlecrimPlatoT2Garage: {
    sourceUrl: "https://amicv.cv/property/t2-cha-de-alecrim-plato-com-garagem/",
    source: "AMICV",
    locality: "Platô de Chã de Alecrim, Mindelo, São Vicente",
    type: "Apartamento T2 rés-do-chão com garagem e quintal",
    area: "143 m²",
    price: "7.000.000 CVE / 63.483 EUR",
    floorOrStatus: "Rés-do-chão",
    sourceEvidence: "A ficha descreve suíte, segundo quarto, duas casas de banho, arrecadação, quintal e garagem; endereço indica Platô.",
    status: "individual_source_checked_historical_identity_pending",
    decision: "Manter separado dos outros T2 de Chã de Alecrim: localização Platô, rés-do-chão, 143 m² e garagem tornam a descrição distinta. Ainda falta cruzamento cadastral com o histórico 299."
  },
  altoFortimT3Penthouse: {
    sourceUrl: "https://amicv.cv/property/t3-penthouse-alto-fortim/",
    source: "AMICV",
    locality: "Alto Fortim, Mindelo, São Vicente",
    type: "Apartamento T3 penthouse",
    area: "221 m²",
    price: "41.900.700 CVE / 380.000 EUR",
    floorOrStatus: "Topo de edifício em construção; disponibilidade anunciada para venda",
    sourceEvidence: "Três suítes, quatro casas de banho, piscina e área gourmet privadas no terraço, estacionamento fechado e possibilidade de arrecadação.",
    status: "individual_unit_in_multiunit_project_identity_pending",
    decision: "É uma unidade penthouse descrita individualmente dentro do empreendimento Alto Fortim. Não contar novamente como unidade separada da listagem genérica do prédio sem cruzar a fração e não multiplicar as restantes tipologias."
  },
  altoFortimBuildingInventory: {
    sourceUrl: "https://amicv.cv/property/predio-alto-fortim-t2-e-t3/",
    source: "AMICV",
    locality: "Alto Fortim, Mindelo, São Vicente",
    type: "Empreendimento residencial T2/T3 em construção",
    area: "Frações anunciadas entre 93 m² e 221 m²",
    priceEvidence: [
      "A página geral exibe preço de chamada 14.885.775 CVE / 135.000 EUR",
      "A tabela por piso discrimina frações T2/T3 com preços entre 135.000 EUR e 174.000 EUR; penthouse de 221 m² aparece como reservada"
    ],
    unitSchedule: [
      "2.º andar: T2 95,15 m²; T3 116,05 m²",
      "1.º andar: T2 95,15 m² reservado; T3 116,05 m²",
      "Rés-do-chão: T2 93 m² reservado; T2 101,20 m²",
      "-1: T2 101,05 m²; T2 110,35 m²",
      "-2: T2 117,40 m² vendido; T3 130,40 m² reservado",
      "Penthouse T3 221 m² reservada na tabela do edifício"
    ],
    status: "multiunit_development_not_additional_property_count",
    decision: "A página descreve um único empreendimento e várias frações, com estados e preços por piso. O penthouse tem também página própria. Não somar a página do projeto, o penthouse e cada linha da tabela como imóveis novos sem identificadores de fração e reconciliação individual."
  },
  santaFilomenaRosysApartments: {
    sourceUrl: "https://amicv.cv/property/t1-t2-t3-rosys-apartments-deluxe-santa-filomena/",
    source: "AMICV",
    locality: "Santa Filomena, Mindelo, São Vicente",
    type: "Empreendimento de apartamentos T1, T2 e T3",
    area: "T1 88 m²; T2 152 m²; T3 170 m²",
    priceEvidence: [
      "T1 desde 15.540.749 CVE / 140.940 EUR",
      "T2 desde 25.140.420 CVE / 228.000 EUR",
      "T3 desde 28.613.767 CVE / 259.500 EUR"
    ],
    status: "development_portfolio_not_individual_units",
    sourceEvidence: "Edifício em construção com elevador, estacionamento privado, segurança 24h, piscina e gestão de condomínio.",
    decision: "Tratar como carteira de um empreendimento, não como três imóveis confirmados nem como quantidade total de frações. A página não fornece números de unidade."
  },
  santaFilomenaPalau: {
    sourceUrl: "https://amicv.cv/property/t2-santa-filomena-edificio-palau/",
    source: "AMICV",
    locality: "Santa Filomena, Mindelo, São Vicente",
    type: "Apartamentos T2 no Edifício Palau",
    area: "73,50 m² a 93,30 m²",
    priceEvidence: [
      "Página individual consultada em pesquisa: rés-do-chão 11.026.500 CVE / 100.000 EUR",
      "Página individual: primeiro andar com vista mar 12.129.150 CVE / 110.000 EUR",
      "Resultados de categoria AMICV mostram 11.577.825 CVE / 105.000 EUR"
    ],
    status: "multiunit_development_price_conflict",
    sourceEvidence: "A página descreve várias unidades T2 ainda em construção, com última oferta de rés-do-chão e primeiro andar; inclui painéis solares e ar condicionado.",
    decision: "Não escolher um único preço nem somar os cartões de categoria como unidades. Preservar os preços por piso e o conflito do cartão de categoria; recuperar número de fração e confirmação da agência."
  },
  santaFilomenaLuxury19UnitProject: {
    sourceUrl: "https://amicv.cv/property/t2-t3-santa-filomena-luxury-apartment/",
    source: "AMICV",
    locality: "Santa Filomena, Mindelo, São Vicente",
    type: "Empreendimento de 19 apartamentos T2/T3",
    area: "Não discriminada por fração",
    price: "Sob consulta",
    status: "development_portfolio_not_individual_units",
    sourceEvidence: "Projeto com 19 apartamentos, garagens tipo box incluídas, dois elevadores, piscina partilhada e segurança 24h.",
    decision: "Registar como empreendimento separado de Rosy's Apartments e do Edifício Palau, pois o nome e a descrição do projeto diferem. Não contar 19 frações como imóveis individualmente identificados."
  },
  control: {
    individualListingPagesReviewed: 5,
    developmentPagesReviewed: 4,
    sameUrlPriceRevisionCases: 1,
    sourcePriceConflictsPreserved: 2,
    groupedDevelopmentsNotMultiplied: 4,
    confirmedNewUniqueProperties: 0,
    confirmedDuplicatesAgainstHistorical299: 0,
    historical299Changed: false,
    publicListingsCreated: 0,
    supabaseMutations: 0,
    note: "A décima passagem recuperou anúncios individuais e quatro páginas de empreendimentos. As frações do Alto Fortim, Rosy's Apartments, Palau e Luxury Apartment continuam sem identificação cadastral suficiente; nenhum registo foi adicionado ao total histórico provisório."
  }
} as const;

/**
 * Décima primeira passagem — mais anúncios e projetos em Santa Filomena
 * e Chã de Alecrim, Mindelo. Consulta de 16/12/2026.
 * Páginas agrupadas e frações vendidas/reservadas não são novas unidades
 * disponíveis nem devem ser multiplicadas no inventário histórico.
 */
export const december2026BatchElevenSaoVicente = {
  santaFilomenaT2PoolAndT3GroundFloor: {
    sourceUrl: "https://amicv.cv/property/t2-com-piscina-t3-rdc-santa-filomena/",
    source: "AMICV",
    locality: "Santa Filomena, Mindelo, São Vicente",
    type: "Página conjunta: apartamento T3 rés-do-chão e apartamento T2 com piscina privada",
    unitsDescribed: [
      "T3 rés-do-chão: 3 quartos, 2 casas de banho, 3 varandas; preço publicado 19.406.640 CVE / 176.000 EUR",
      "T2 primeiro andar: piscina privada de 36 m², pátio, 1 suíte e 1 quarto; preço publicado 27.566.250 CVE / 250.000 EUR"
    ],
    area: "Não indicada",
    status: "two_unit_grouped_listing_identity_pending",
    sourceEvidence: "A descrição afirma explicitamente que o prédio em construção tem um T3 no rés-do-chão e um T2 com piscina no primeiro andar, com vista para a Laginha, o ilhéu Djeu e o Monte Cara.",
    decision: "A página descreve duas ofertas distintas no mesmo prédio, mas não apresenta referências de fração, áreas nem identificação cadastral. Guardar como duas unidades descritas dentro de um único anúncio agrupado; não contar a página como terceira unidade nem confirmar identidade face ao histórico 299."
  },
  santaFilomenaT4ThirdFloor: {
    sourceUrl: "https://amicv.cv/property/t4-santa-filomena/",
    source: "AMICV",
    locality: "Santa Filomena, Mindelo, São Vicente",
    type: "Apartamento T4 mobilado",
    area: "309 m²",
    priceEvidence: [
      "Preço atual anunciado com mobília: 27.566.250 CVE / 250.000 EUR",
      "Preço anterior riscado na página: 33.079.500 CVE / 300.000 EUR"
    ],
    floorOrStatus: "Terceiro andar",
    sourceEvidence: "Quatro quartos, três casas de banho, duas suítes, garagem, escritório, varanda e terraço com vista mar. A página permite compra com ou sem mobília, com preço diferenciado.",
    status: "individual_source_checked_price_revision_historical_identity_pending",
    decision: "Manter como uma ficha individual e preservar o preço anterior como histórico, não como outra oferta. Sem número de fração/morada completa, não declarar nova propriedade única face ao histórico."
  },
  santaFilomenaT3Luxury329: {
    sourceUrl: "https://amicv.cv/property/t3-santa-filomena-3-2/",
    source: "AMICV",
    locality: "Santa Filomena, Mindelo, São Vicente",
    type: "Apartamento T3 de luxo",
    area: "329 m²",
    price: "Sob consulta",
    floorOrStatus: "Primeiro andar",
    sourceEvidence: "Três suítes, cozinha americana de 90 m², terraço de 91 m² e vista panorâmica para o Monte Cara; acabamentos de gama alta.",
    status: "individual_source_checked_historical_identity_pending",
    decision: "Manter como ficha individual distinta do T4 de 309 m²: tipologia, área, piso e configuração diferem. Falta fração e confirmação de disponibilidade/preço."
  },
  santaFilomenaNascerDoSolProject: {
    sourceUrl: "https://amicv.cv/property/t2-t3-nascer-do-sol-santa-filomena/",
    source: "AMICV",
    agencyReference: "APT-005-NX-07",
    locality: "Santa Filomena, Mindelo, São Vicente",
    type: "Empreendimento residencial T2/T3",
    projectSchedule: [
      "4 apartamentos T2 e 4 apartamentos T3, mais uma penthouse T3",
      "Penthouse T3 de 204 m²: vendido",
      "3.º andar: T3 135,50 m² vendido; T2 108,8 m² vendido",
      "2.º andar: T3 135,50 m² por 195.000 EUR; T2 108,8 m² por 160.000 EUR",
      "1.º andar: T3 135,50 m² por 195.000 EUR; T2 108,8 m² por 160.000 EUR",
      "Rés-do-chão: T3 198 m² por 220.000 EUR; T2 163 m² por 180.000 EUR"
    ],
    parking: "Estacionamento na cave; garagem box com entrada independente",
    status: "multiunit_development_with_unit_schedule",
    sourceEvidence: "A página discrimina oito apartamentos regulares e uma penthouse, com pisos, tipologias, áreas, preços e estados vendido/disponível.",
    decision: "O projeto apresenta nove unidades planeadas, mas a página de carteira não substitui identificadores de fração. Registar a tabela como evidência de projeto e não acrescentar nove propriedades ao total 299. Unidades já vendidas não devem ser apresentadas como disponíveis."
  },
  chaAlecrimEdificioPrincesinha: {
    sourceUrl: "https://amicv.cv/property/t2-cha-de-alecrim-edificio-princesinha/",
    source: "AMICV",
    locality: "Chã de Alecrim, Mindelo, São Vicente",
    type: "Edifício em construção com apartamentos T2 e cave de garagens",
    unitSchedule: [
      "1.º piso: T2 de 77 m², reservado",
      "2.º piso: T2 de 131,79 m², vendido",
      "3.º piso: T2 de 131,79 m², vendido",
      "4.º piso: T2 de 131,79 m², reservado",
      "Cave: garagem 1 de 76,98 m² reservada; garagem 2 de 24,87 m² vendida"
    ],
    status: "development_with_sold_reserved_units_not_current_inventory",
    sourceEvidence: "A ficha descreve um apartamento T2 por piso, quatro pisos residenciais e duas garagens independentes, com possibilidade de venda conjunta.",
    decision: "A página é uma carteira de edifício, não uma única unidade T2. Preservar estados vendido/reservado e não multiplicar as quatro frações como novas propriedades sem cruzamento cadastral. As garagens não são apartamentos adicionais."
  },
  control: {
    sourcePagesReviewed: 5,
    individuallyDescribedResidentialUnits: 4,
    groupedDevelopmentPages: 2,
    projectUnitSchedulesRecovered: 2,
    historicalPriceRevisionCases: 1,
    soldOrReservedFractionsMarked: true,
    confirmedNewUniqueProperties: 0,
    confirmedDuplicatesAgainstHistorical299: 0,
    historical299Changed: false,
    publicListingsCreated: 0,
    supabaseMutations: 0,
    note: "Cinco páginas foram examinadas. Duas descrevem projetos com tabelas de frações; uma página individual reúne duas ofertas no mesmo edifício. Unidades vendidas/reservadas foram assinaladas e não tratadas como disponíveis. Nenhuma unidade foi adicionada ao total histórico provisório."
  }
} as const;


/**
 * Décima segunda passagem — reconciliação cruzada de anúncios de São Vicente.
 * Consulta de 16/12/2026. Objetivo: distinguir páginas repetidas e possíveis
 * anúncios sindicados de propriedades novas.
 */
export const december2026BatchTwelveSaoVicente = {
  santaFilomenaT2DeluxeDuplicatePages: {
    sourceUrls: [
      "https://amicv.cv/property/t2-deluxe-santa-filomena/",
      "https://amicv.cv/property/t2-santa-filomena-compiscina/",
      "https://amicv.cv/en/property/t2-deluxe-santa-filomena-2/"
    ],
    source: "AMICV",
    locality: "Santa Filomena, Mindelo, São Vicente",
    type: "Apartamento T2 no primeiro andar",
    area: "133,03 m²",
    price: "22.604.325 CVE / 205.000 EUR",
    matchingCharacteristics: [
      "Mesmo piso, tipologia, área e preço",
      "Estacionamento e arrumo",
      "Dois pátios, um adaptado a biblioteca e outro a lazer/jardim",
      "Pequena piscina privada, ar condicionado e duas casas de banho",
      "Descrição e contacto do anunciante coincidentes"
    ],
    status: "probable_duplicate_agency_pages_same_physical_unit",
    decision: "Tratar as três páginas como representações linguísticas/comerciais da mesma oferta, não como três imóveis. O anúncio já foi descrito na passagem anterior; não criar novo registo nem somar ao total histórico."
  },
  altoFortimPenthouseCrossPortal: {
    sourceUrls: [
      "https://casacaboverde.com/pt/listings/sao-vicente",
      "https://amicv.cv/city/mindelo/"
    ],
    source: "Casa Cabo Verde / CCore Investments e AMICV",
    locality: "Alto Fortim, Mindelo, São Vicente",
    type: "Penthouse T3 com piscina privada",
    matchingCharacteristics: [
      "221 m² em ambos os portais",
      "Tipologia T3 e piscina privada",
      "Localização em Mindelo/Alto Fortim",
      "AMICV anuncia 380.000 EUR; Casa Cabo Verde/CCore apresenta 350.000 EUR"
    ],
    priceConflict: "Diferença de 30.000 EUR entre os preços pedidos publicados; não converter nem escolher um como preço confirmado.",
    status: "possible_cross_agency_match_not_confirmed",
    decision: "Possível anúncio da mesma penthouse já registada na décima passagem. A área, tipologia e piscina coincidem, mas falta morada completa, fração ou referência comum. Não criar uma nova propriedade nem declarar duplicado confirmado."
  },
  santaFilomenaT3CcoreCrossCheck: {
    sourceUrl: "https://casacaboverde.com/pt/listings/sao-vicente",
    source: "Casa Cabo Verde / CCore Investments",
    locality: "Santa Filomena, Mindelo, São Vicente",
    type: "Apartamento T3 com vista mar",
    area: "131 m²",
    price: "180.000 EUR",
    sourceEvidence: "A listagem agregada apresenta T3, 131 m², vista mar e preço de 180.000 EUR, indexada em 13 de outubro.",
    comparison: "A AMICV tem uma página agrupada T2/T3 em Santa Filomena, cujo T3 rés-do-chão tem preço de 176.000 EUR, mas a página AMICV não indica área nem uma fração que permita ligar os dois anúncios.",
    status: "possible_project_or_unit_overlap_unresolved",
    decision: "Não fundir com o T3 da AMICV nem criar uma unidade nova confirmada. Solicitar número de fração, piso, área oficial e morada completa para resolver a correspondência."
  },
  control: {
    sourcePagesReviewed: 6,
    likelyRepeatedPagesForSameAgencyOffer: 3,
    possibleCrossAgencyMatches: 2,
    confirmedNewUniqueProperties: 0,
    confirmedDuplicatesAgainstHistorical299: 0,
    possibleDuplicatesHeldForVerification: 2,
    historical299Changed: false,
    publicListingsCreated: 0,
    supabaseMutations: 0,
    note: "A décima segunda passagem identificou páginas repetidas da mesma oferta T2 e duas possíveis correspondências entre agências/portais. As diferenças de preço e a falta de fração/morada impedem confirmação cadastral. Nenhum registo foi somado ao total histórico provisório."
  }
} as const;


/**
 * Décima terceira passagem — Baía das Gatas, Norte de Baía e Centro do Mindelo.
 * Consulta de 16/12/2026. Páginas repetidas e empreendimentos são mantidos
 * separados de unidades individuais; nenhuma fração é presumida.
 */
export const december2026BatchThirteenSaoVicente = {
  altoSantoAntonioT3: {
    sourceUrl: "https://amicv.cv/property/t3-alto-santo-antonio/",
    source: "AMICV",
    locality: "Alto Santo António / Alto Miramar, Mindelo, São Vicente",
    type: "Apartamento T3",
    area: "127 m²",
    floor: "2.º andar",
    price: "110.000 EUR / 12.129.150 CVE",
    sourceEvidence: "Uma suíte, dois quartos, duas casas de banho e vista sobre a cidade do Mindelo.",
    status: "individual_listing_source_checked_identity_pending",
    decision: "Registar como uma ficha individual de referência. A lista agregada de imoveis.CV também mostra um T3 no Alto Santo António por 127.000 EUR, mas indica 103 m²; a divergência de área e preço impede confirmar se é a mesma propriedade ou outra unidade. Não fundir."
  },
  edificioLisboaRuaVeraCruz: {
    sourceUrl: "https://amicv.cv/property/t2-edificio-lisboa-centro-cidade-do-mindelo/",
    source: "AMICV",
    locality: "Rua Vera-Cruz, Centro da Cidade, Mindelo, São Vicente",
    type: "Empreendimento em construção com apartamentos T2 e uma loja",
    residentialSchedule: [
      "2.º andar: T2 de 107 m² por 145.100 EUR; T2 de 102 m² por 143.000 EUR",
      "3.º andar: T2 de 107 m² por 148.000 EUR; T2 de 102 m² por 146.000 EUR",
      "4.º andar: T2 de 107 m² por 151.000 EUR; T2 de 102 m² por 149.000 EUR",
      "5.º andar: T2 de 107 m² por 154.000 EUR; T2 de 102 m² por 152.500 EUR",
      "6.º andar: T2 de 107 m² por 162.000 EUR; T2 de 102 m² por 160.000 EUR",
      "7.º andar: indicado como vendido"
    ],
    commercialSchedule: "Loja de 102,40 m² por 150.000 EUR",
    status: "development_with_floor_and_price_schedule_no_fraction_ids",
    decision: "A página discrimina dez apartamentos T2 anunciados entre o 2.º e o 6.º andar e uma loja, mas não fornece números de fração nem prova cadastral. Registar como um empreendimento com tabela de oferta; não acrescentar onze imóveis únicos ao total histórico. A página do catálogo que repete o T2 de 102 m² por 143.000 EUR é a mesma ficha do edifício, não outra unidade."
  },
  norteDeBaiaDuplexT3Syndication: {
    sourceUrls: [
      "https://amicv.cv/en/property/duplex-t3-norte-de-baia-2/",
      "https://compraremcaboverde.com/propriedades/comprar-duplex-3-quartos-vista-mar-bairro-norte-de-baia"
    ],
    source: "AMICV / Comprar em Cabo Verde",
    locality: "Norte de Baía, Baía das Gatas, São Vicente",
    type: "Duplex T3",
    area: "70 m²",
    characteristics: [
      "Dois pisos, sala e cozinha em open space",
      "Uma suíte e dois quartos",
      "Duas casas de banho",
      "Varanda ampla com vista mar"
    ],
    priceEvidence: [
      "AMICV: 99.800 EUR / 11.000.000 CVE",
      "Comprar em Cabo Verde, referência São00290: 99.760 EUR"
    ],
    status: "probable_syndicated_same_physical_property_price_variation",
    decision: "A referência São00290 e a coincidência de área, tipologia, localização e descrição indicam provável republicação do mesmo duplex. Preservar os dois preços como divergência de anúncio e contar uma única oferta provisória, sem confirmar a identidade cadastral."
  },
  baiaDasGatasDuplexT3SecondOffer: {
    sourceUrl: "https://amicv.cv/property/duplex-t3-baia-das-gatas/",
    source: "AMICV",
    locality: "Baía das Gatas, São Vicente",
    type: "Duplex T3 novo",
    price: "108.828 EUR / 12.000.000 CVE",
    configuration: "Rés-do-chão com open space, despensa, WC, hall e pátio; primeiro andar com suíte e dois quartos; possibilidade de estacionamento interno.",
    area: "Não indicada",
    status: "individual_listing_source_checked_identity_pending",
    decision: "Manter separado do duplex T3 Norte de Baía: localização descrita de forma diferente, preço e descrição diferentes, sem área ou referência de fração para cruzamento."
  },
  baiaDasGatasT3UnderConstruction: {
    sourceUrl: "https://amicv.cv/city/baia-das-gatas/",
    source: "AMICV — página de zona",
    locality: "Baía das Gatas, São Vicente",
    type: "Vivenda T3 em construção",
    area: "320 m²",
    price: "127.000 EUR / 14.003.655 CVE",
    detailsAvailable: "A página de zona apresenta três quartos e três casas de banho, mas não foi recuperada uma ficha individual com morada ou referência.",
    status: "category_page_reference_details_incomplete",
    decision: "Manter como pista de pesquisa, não como imóvel único confirmado. Não inferir que é uma das outras moradias T3/T4 da Baía das Gatas."
  },
  baiaDasGatasT4PossibleCrossPortal: {
    sourceUrls: [
      "https://amicv.cv/property/vivenda-t4-baia-das-gatas/",
      "https://casacaboverde.com/pt/listings/sao-vicente"
    ],
    source: "AMICV / CCore Investments",
    locality: "Baía das Gatas, São Vicente",
    amicvEvidence: "Vivenda T3+1, 326 m², dois pisos, garagem, escritório, 3 casas de banho; referência VIV-0048-EX-05; 280.000 EUR.",
    otherPortalEvidence: "A listagem CCore apresenta uma vivenda T4 com piscina em Baía das Gatas por 800.000 EUR, sem área recuperada.",
    status: "possible_locality_type_overlap_not_confirmed",
    decision: "A coincidência de localidade e tipologia não basta para unir as fichas. A diferença de preço é elevada e faltam área, morada e características da piscina na ficha AMICV. Manter como possível correspondência a investigar, não como duplicado."
  },
  repeatedListingsExcluded: [
    {
      sourceUrl: "https://amicv.cv/property/t3-madeiralzinho-com-amplo-terraco/",
      reason: "T3 de 140 m² por 185.000 EUR já documentado na passagem anterior; repetição da mesma ficha."
    },
    {
      sourceUrl: "https://amicv.cv/property/t2-monte-sossego-cha-de-cemiterio-liceu-lima/",
      reason: "T2 de 82 m² por 120.000 EUR já documentado numa ronda anterior; não criar novo registo."
    }
  ],
  control: {
    sourcePagesReviewed: 7,
    individuallyDescribedListings: 4,
    groupedDevelopmentSchedules: 1,
    probableCrossPortalSyndicationGroups: 1,
    possibleCrossPortalMatchesHeld: 2,
    repeatedEarlierListingsExcluded: 2,
    confirmedNewUniqueProperties: 0,
    confirmedDuplicatesAgainstHistorical299: 0,
    historical299Changed: false,
    publicListingsCreated: 0,
    supabaseMutations: 0,
    note: "A passagem recuperou uma ficha T3 individual no Alto Santo António, um duplex T3 provávelmente republicado em dois portais, outro duplex T3 em Baía das Gatas e uma tabela de frações do Edifício Lisboa. A página de zona acrescenta uma vivenda T3 com detalhes incompletos. Duas fichas já existentes foram excluídas como repetições. Nenhuma nova propriedade única foi confirmada."
  }
} as const;


/**
 * Décima quarta passagem — Ribeira de Julião, Fonte Inês, Lazareto e Monte Sossego.
 * Consulta de 16/12/2026. Distingue empreendimentos, frações e republicações;
 * não presume identidade cadastral nem multiplica unidades de projetos.
 */
export const december2026BatchFourteenSaoVicente = {
  quintaSantAnnaRibeiraDeJuliao: {
    sourceUrl: "https://amicv.cv/property/edificio-quinta-santanna-de-ribeira-de-juliao/",
    source: "AMICV",
    locality: "Ribeira de Julião, Mindelo, São Vicente",
    type: "Edifício residencial em construção com apartamentos T2",
    developmentSchedule: [
      "Piso 0: T2 de 109,27 m²",
      "Piso 1: T2 de 104,04 m²",
      "Piso 2: T2 de 104,04 m²"
    ],
    price: "99.900 EUR / 11.015.474 CVE por apartamento, conforme página",
    characteristics: "Prédio de três pisos; possibilidade de varanda ou espaço exterior privado.",
    status: "grouped_development_schedule_no_fraction_ids",
    decision: "Registar como um empreendimento com tipologias/áreas por piso. A página não identifica números de fração nem quantidades exatas em cada piso; não multiplicar os T2 descritos como novas propriedades. O terreno AMICV de 200 m² na mesma localidade é uma ficha separada e não há prova de que seja o lote deste edifício."
  },
  ribeiraDeJuliaoLand200m2: {
    sourceUrl: "https://amicv.cv/property/terreno-ribeira-de-juliao-200m2/",
    source: "AMICV",
    locality: "Ribeira de Julião, Mindelo, São Vicente",
    type: "Terreno",
    area: "200 m²",
    price: "27.207 EUR / 3.000.000 CVE",
    status: "individual_land_listing_identity_pending",
    comparison: "Há um terreno histórico de Ribeira de Julião com 225 m², republicado em vários portais, com preço de 3.200.000 CVE em alguns e 30.000 EUR noutro. A área de 200 m² não coincide com 225 m².",
    decision: "Manter separado do terreno histórico de 225 m². A proximidade geográfica e semelhança de preço não superam a divergência de área e a ausência de morada, artigo matricial ou coordenadas."
  },
  fonteInesRibeirinhaT2: {
    sourceUrls: [
      "https://amicv.cv/property/t2-fonte-ines-ribeirinha/",
      "https://amicv.cv/en/property/t2-fonte-ines-ribeirinha-2/"
    ],
    source: "AMICV — páginas portuguesa e inglesa",
    locality: "Fonte Inês/Espia, Ribeirinha, Mindelo, São Vicente",
    type: "Apartamento T2, 1.º andar",
    area: "168 m²",
    price: "95.225 EUR / 10.500.000 CVE",
    characteristics: "Cozinha equipada em open space, sala de jantar e estar, dois quartos e uma casa de banho.",
    status: "same_agency_bilingual_duplicate_pages_one_offer",
    decision: "As duas páginas apresentam a mesma área, piso, tipologia, preço, descrição e contacto, sendo versões linguísticas da mesma oferta AMICV. Tratar como uma única referência, não duas propriedades. Não foi encontrada confirmação independente de outro portal nem identificação de fração."
  },
  lazaretoNineApartmentDevelopment: {
    sourceUrls: [
      "https://amicv.cv/property/moradia-9-apartamentos-lazareto/",
      "https://amicv.cv/en/property/housing-9-apartments-lazareto/",
      "https://amicv.cv/en/property/44350-2/",
      "https://www.imoveis.cv/property/c402qsj8-moradia-mindelo-sao-vicente"
    ],
    source: "AMICV / imoveis.CV",
    locality: "Lazareto, Mindelo, São Vicente",
    type: "Projeto/tosco de edifício com nove apartamentos",
    area: "442,50 m² (imoveis.CV arredonda para 443 m²)",
    price: "200.000 EUR / 22.053.000 CVE",
    developmentSchedule: [
      "1.º piso: seis T2, entre 55,2 m² e 65,8 m², cada um com espaço exterior privado",
      "2.º piso: dois T2, entre 59,9 m² e 74,9 m², e um T1 de 38,3 m²",
      "Cave: estacionamento fechado para dez carros"
    ],
    status: "same_project_cross_portal_and_bilingual_republication",
    decision: "As quatro páginas repetem a mesma área global, preço, composição de nove apartamentos, localização e descrição. Tratar como um único empreendimento/oferta, não quatro anúncios nem nove propriedades únicas confirmadas. A página descreve um projeto/tosco para construir; não converter as unidades previstas em imóveis existentes ou disponíveis individualmente."
  },
  monteSossegoT3_103m2: {
    sourceUrl: "https://amicv.cv/property/t3-monte-sossego-4/",
    source: "AMICV",
    locality: "Monte Sossego, atrás do correio, Mindelo, São Vicente",
    type: "Apartamento T3, 2.º andar",
    area: "103 m²",
    price: "81.621 EUR / 9.000.000 CVE",
    agencyReference: "APT-0028-EX-06",
    characteristics: "Sem mobília, três quartos, uma casa de banho, varanda frontal, terraço amplo e arrecadação.",
    status: "individual_listing_reference_price_crosscheck_pending",
    decision: "A ficha individual confirma a oferta AMICV de 103 m² por 9.000.000 CVE. Há referências anteriores a um T3 de 103 m² na zona com preço divergente de 9.500.000 CVE e a uma listagem agregada de 9.000.000 CVE; sem referência comum na fonte anterior, manter a variação como conflito a reconciliar, sem declarar duplicado confirmado ou novo imóvel."
  },
  monteSossegoT2_116m2: {
    sourceUrls: [
      "https://amicv.cv/en/property/t2-monte-sossego-lima-high-school/",
      "https://amicv.cv/property/t2-t3-monte-sossego-liceu-lima/"
    ],
    source: "AMICV",
    locality: "Chã de Cemitério/Monte Sossego, junto ao Liceu Ludgero Lima, Mindelo",
    type: "Apartamento T2 em edifício em fase final de construção",
    area: "116 m²",
    priceEvidence: [
      "Página individual inglesa: 120.000 EUR / 13.231.800 CVE",
      "Página de carteira T2-T3: apresenta unidades T2 de 116 m² com preços publicados de 110.000 EUR e 140.000 EUR"
    ],
    characteristics: "Uma suíte, um quarto, duas casas de banho, lavandaria, duas varandas e elevador no edifício.",
    status: "same_development_price_schedule_conflict_fraction_identity_missing",
    decision: "Não escolher um preço único nem presumir que as páginas representam frações distintas. Preservar a divergência de preços e exigir número de fração/piso para resolver. É diferente do T2 Monte Sossego de 82 m² por 120.000 EUR documentado anteriormente; a área e o edifício descrito não coincidem."
  },
  control: {
    sourcePagesReviewed: 12,
    groupedDevelopmentProjects: 2,
    bilingualOrCrossPortalDuplicateGroups: 2,
    individuallyDescribedListings: 3,
    priceOrFractionConflictsHeld: 2,
    historicalLandAreaMismatchCases: 1,
    confirmedNewUniqueProperties: 0,
    confirmedDuplicatesAgainstHistorical299: 0,
    historical299Changed: false,
    publicListingsCreated: 0,
    supabaseMutations: 0,
    note: "Foram examinadas páginas de quatro zonas. O Edifício Quinta Sant’Anna e o projeto de nove apartamentos de Lazareto permanecem como empreendimentos agrupados. As páginas multilingues e cross-portal de Lazareto/Fonte Inês foram consolidadas por oferta. O terreno de 200 m² não foi fundido com o terreno histórico de 225 m². Preços e frações ambíguos foram preservados. Nenhuma nova propriedade única foi confirmada."
  }
} as const;
