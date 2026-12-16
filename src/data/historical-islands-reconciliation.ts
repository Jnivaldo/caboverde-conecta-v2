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
