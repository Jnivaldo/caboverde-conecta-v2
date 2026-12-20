/**
 * Auditoria retroativa fase 1 — reclassificação de anúncios individuais
 * das rondas recentes de São Vicente (12–14) segundo o método de três níveis.
 *
 * "new_ficha_identified" significa oportunidade de ficha/anúncio identificada,
 * não prova cadastral nem confirmação de imóvel físico novo face à lista histórica
 * integral de 299, que ainda não foi recuperada.
 *
 * Não cria anúncios públicos, não altera Supabase e não altera o total 299.
 */
export const december2026RetroactiveClassificationAuditPhaseOne = {
  method: {
    newFichaIdentified: "Oferta individual suficientemente descrita para abrir uma ficha interna de investigação; a unicidade física continua pendente.",
    possibleDuplicate: "Há semelhanças ou republicação provável, mas a evidência não permite fundir com segurança.",
    confirmedDuplicate: "Mesma oferta/unidade demonstrada por referência, conteúdo e características coincidentes; não criar uma segunda ficha.",
    groupedDevelopment: "Página de empreendimento/carteira sem identificação individual suficiente; manter o conjunto, não multiplicar unidades.",
    insufficientData: "Informação insuficiente para uma ficha individual utilizável."
  },
  cases: [
    {
      batch: 14,
      key: "ribeiraDeJuliaoLand200m2",
      locality: "Ribeira de Julião, São Vicente",
      description: "Terreno de 200 m², 27.207 EUR / 3.000.000 CVE.",
      sourceUrls: ["https://amicv.cv/property/terreno-ribeira-de-juliao-200m2/"],
      classification: "new_ficha_identified",
      reason: "A área publicada (200 m²) difere da referência histórica de 225 m². A diferença é suficiente para manter uma ficha de oportunidade separada; não é necessário esperar por prova cadastral para registar a ficha de investigação.",
      countAsNewFicha: true,
      countAsConfirmedUniquePhysicalProperty: false,
      historicalComparison: "Possível relação geográfica com terreno de 225 m², mas sem prova de identidade."
    },
    {
      batch: 14,
      key: "fonteInesRibeirinhaT2",
      locality: "Fonte Inês/Espia, Ribeirinha, São Vicente",
      description: "Apartamento T2, 1.º andar, 168 m², 95.225 EUR / 10.500.000 CVE.",
      sourceUrls: [
        "https://amicv.cv/property/t2-fonte-ines-ribeirinha/",
        "https://amicv.cv/en/property/t2-fonte-ines-ribeirinha-2/"
      ],
      classification: "new_ficha_identified",
      reason: "As duas páginas são versões linguísticas da mesma oferta. Não foi encontrado um candidato coincidente no registo de investigação atualmente recuperado; deve existir uma ficha interna única para esta oferta, sem a contar como imóvel físico confirmado face aos 299.",
      countAsNewFicha: true,
      countAsConfirmedUniquePhysicalProperty: false,
      historicalComparison: "Sem correspondência individual recuperada; comparação com a lista integral dos 299 impossível até recuperar a lista-mãe."
    },
    {
      batch: 14,
      key: "monteSossegoT3_103m2",
      locality: "Monte Sossego, São Vicente",
      description: "Apartamento T3, 2.º andar, 103 m², 81.621 EUR / 9.000.000 CVE; ref. APT-0028-EX-06.",
      sourceUrls: ["https://amicv.cv/property/t3-monte-sossego-4/"],
      classification: "possible_duplicate",
      reason: "Já existe referência anterior a T3 de 103 m² em Monte Sossego, com divergência de preço de 9.000.000/9.500.000 CVE. A referência APT-0028-EX-06 deve ficar ligada ao candidato anterior até comparação de fotos/endereço.",
      countAsNewFicha: false,
      countAsConfirmedUniquePhysicalProperty: false,
      historicalComparison: "Possível correspondência com T3 de 103 m² já registado no trabalho anterior."
    },
    {
      batch: 14,
      key: "monteSossegoT2_116m2",
      locality: "Chã de Cemitério/Monte Sossego, junto ao Liceu Ludgero Lima",
      description: "Apartamento T2, 116 m², em edifício em fase final; página individual e carteira com tabela de preços divergente.",
      sourceUrls: [
        "https://amicv.cv/en/property/t2-monte-sossego-lima-high-school/",
        "https://amicv.cv/property/t2-t3-monte-sossego-liceu-lima/"
      ],
      classification: "new_ficha_identified",
      reason: "A área de 116 m² distingue esta oferta do T2 de 82 m² já documentado. A página individual permite abrir ficha de oportunidade; a tabela de preços e a falta de número de fração impedem confirmar quantas unidades existem ou se a oferta individual corresponde a uma fração específica.",
      countAsNewFicha: true,
      countAsConfirmedUniquePhysicalProperty: false,
      historicalComparison: "Não fundir com T2 de 82 m²; manter ligação ao mesmo desenvolvimento e o conflito de preços."
    },
    {
      batch: 14,
      key: "quintaSantAnnaRibeiraDeJuliao",
      locality: "Ribeira de Julião, São Vicente",
      description: "Edifício em construção com calendário de apartamentos T2 por piso.",
      sourceUrls: ["https://amicv.cv/property/edificio-quinta-santanna-de-ribeira-de-juliao/"],
      classification: "grouped_development",
      reason: "A página descreve um empreendimento e áreas por piso, mas não identifica frações individualizadas. Registar o projeto como grupo; não multiplicar os T2 previstos.",
      countAsNewFicha: false,
      countAsConfirmedUniquePhysicalProperty: false
    },
    {
      batch: 14,
      key: "lazaretoNineApartmentDevelopment",
      locality: "Lazareto, São Vicente",
      description: "Projeto/tosco de edifício de 442,50 m² com nove apartamentos previstos.",
      sourceUrls: [
        "https://amicv.cv/property/moradia-9-apartamentos-lazareto/",
        "https://amicv.cv/en/property/housing-9-apartments-lazareto/",
        "https://amicv.cv/en/property/44350-2/",
        "https://www.imoveis.cv/property/c402qsj8-moradia-mindelo-sao-vicente"
      ],
      classification: "confirmed_duplicate",
      reason: "As quatro páginas são republicações bilingues/cross-portal do mesmo projeto, com área global, preço e composição coincidentes. Confirmado como uma única oferta/projeto; não são quatro fichas nem nove imóveis confirmados.",
      countAsNewFicha: false,
      countAsConfirmedUniquePhysicalProperty: false
    },
    {
      batch: 13,
      key: "altoSantoAntonioT3_127m2",
      locality: "Alto Santo António/Alto Miramar, Mindelo",
      description: "Apartamento T3, 127 m², 2.º andar, 110.000 EUR.",
      sourceUrls: ["https://amicv.cv/property/t3-alto-santo-antonio/"],
      classification: "new_ficha_identified",
      reason: "A ficha individual está suficientemente descrita para abrir oportunidade própria. O resultado agregado T3 de 103 m² e 127.000 EUR tem área e preço diferentes; não deve bloquear esta ficha nem ser fundido sem evidência.",
      countAsNewFicha: true,
      countAsConfirmedUniquePhysicalProperty: false,
      historicalComparison: "Possível pesquisa paralela de Alto Santo António, mas os dados recuperados não demonstram que seja a mesma unidade."
    },
    {
      batch: 13,
      key: "norteDeBaiaDuplexT3Syndication",
      locality: "Norte de Baía, Baía das Gatas, São Vicente",
      description: "Duplex T3, 70 m²; AMICV 99.800 EUR e Comprar em Cabo Verde 99.760 EUR, ref. São00290.",
      sourceUrls: [
        "https://amicv.cv/en/property/duplex-t3-norte-de-baia-2/",
        "https://compraremcaboverde.com/propriedades/comprar-duplex-3-quartos-vista-mar-bairro-norte-de-baia"
      ],
      classification: "confirmed_duplicate",
      reason: "Referência São00290 e coincidência de tipologia, área, localização e descrição indicam republicação da mesma oferta. Manter uma ficha, com ambos os preços preservados.",
      countAsNewFicha: false,
      countAsConfirmedUniquePhysicalProperty: false
    },
    {
      batch: 13,
      key: "baiaDasGatasDuplexT3SecondOffer",
      locality: "Baía das Gatas, São Vicente",
      description: "Segundo anúncio de duplex T3, 108.828 EUR, configuração própria; área não indicada.",
      sourceUrls: ["https://amicv.cv/property/duplex-t3-baia-das-gatas/"],
      classification: "new_ficha_identified",
      reason: "É uma ficha individual com configuração e preço diferentes do duplex de Norte de Baía. Não há base para a fundir com aquele anúncio; abrir ficha de investigação separada, mantendo a identidade física pendente.",
      countAsNewFicha: true,
      countAsConfirmedUniquePhysicalProperty: false
    },
    {
      batch: 13,
      key: "baiaDasGatasT3UnderConstruction",
      locality: "Baía das Gatas, São Vicente",
      description: "Vivenda T3 em construção, 320 m², 127.000 EUR, identificada apenas numa página de zona.",
      sourceUrls: ["https://amicv.cv/city/baia-das-gatas/"],
      classification: "insufficient_data",
      reason: "Não foi recuperada ficha individual, morada nem referência. Manter como pista de pesquisa, não como ficha imobiliária individual já identificada.",
      countAsNewFicha: false,
      countAsConfirmedUniquePhysicalProperty: false
    },
    {
      batch: 12,
      key: "santaFilomenaT2DeluxeDuplicatePages",
      locality: "Santa Filomena, Mindelo",
      description: "T2 de 133,03 m², 205.000 EUR, repetido em três páginas AMICV.",
      sourceUrls: [
        "https://amicv.cv/property/t2-deluxe-santa-filomena/",
        "https://amicv.cv/property/t2-santa-filomena-compiscina/",
        "https://amicv.cv/en/property/t2-deluxe-santa-filomena-2/"
      ],
      classification: "confirmed_duplicate",
      reason: "Mesmo piso, tipologia, área, preço, características e contacto. Uma única ficha/oferta, não três.",
      countAsNewFicha: false,
      countAsConfirmedUniquePhysicalProperty: false
    },
    {
      batch: 12,
      key: "altoFortimPenthouseCrossPortal",
      locality: "Alto Fortim, Mindelo",
      description: "Penthouse T3 com piscina, 221 m²; preços publicados de 350.000 e 380.000 EUR.",
      sourceUrls: [
        "https://casacaboverde.com/pt/listings/sao-vicente",
        "https://amicv.cv/city/mindelo/"
      ],
      classification: "possible_duplicate",
      reason: "Área, tipologia e piscina coincidem, mas falta fração/morada completa e existe diferença de preço. Manter as duas referências ligadas como possível correspondência, sem fundir definitivamente.",
      countAsNewFicha: false,
      countAsConfirmedUniquePhysicalProperty: false
    }
  ],
  summary: {
    casesReclassified: 12,
    newFichasIdentified: 5,
    possibleDuplicates: 2,
    confirmedDuplicateGroups: 3,
    groupedDevelopments: 1,
    insufficientDataLeads: 1,
    confirmedNewUniquePhysicalProperties: 0,
    historical299Changed: false,
    historical299ListRecovered: false,
    note: "Contagem parcial da fase 1: inclui apenas os 12 casos discriminados das rondas 12–14. Não representa ainda a auditoria integral das 14 rondas nem os 71 registos internos."
  },
  controls: {
    publicListingsCreated: 0,
    supabaseMutations: 0,
    automaticDuplicateMerges: 0,
    historicalBaselinePreserved: 299
  }
} as const;
