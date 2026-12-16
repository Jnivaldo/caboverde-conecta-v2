/**
 * Auditoria retroativa fase 2 — rondas históricas 4–11 e cruzamento
 * com referências de agência / fichas históricas já recuperadas.
 *
 * A classificação "new_ficha_identified" abre uma ficha de investigação
 * no inventário interno. NÃO prova imóvel físico novo face à lista integral
 * histórica de 299, que continua indisponível.
 *
 * As contagens abaixo são de oportunidades/fichas e grupos de referências
 * reclassificados nesta fase; não são contagens de imóveis únicos.
 */
export const december2026RetroactiveClassificationAuditPhaseTwo = {
  method: {
    newFichaIdentified: "Oferta/unidade descrita individualmente, com fonte ou referência suficiente para uma ficha de investigação, mesmo que falte prova cadastral.",
    possibleDuplicate: "Há semelhanças concretas com outra referência; manter ambas ligadas até prova de identidade.",
    confirmedDuplicate: "Mesma oferta comprovada por referência e características coincidentes; conservar uma ficha e as fontes alternativas.",
    groupedDevelopment: "Projeto, edifício ou carteira sem identificação suficiente de cada fração; não multiplicar o número anunciado de unidades.",
    insufficientData: "Pista sem dados suficientes para ficha individual."
  },
  batches: [
    {
      batch: 11,
      area: "Santa Filomena e Chã de Alecrim, Mindelo",
      cases: [
        {key:"santaFilomenaT3GroundFloor",type:"T3 rés-do-chão",area:"Área não indicada",sourceUrl:"https://amicv.cv/property/t2-com-piscina-t3-rdc-santa-filomena/",classification:"new_ficha_identified",reason:"A página agrupada descreve uma unidade T3 específica no rés-do-chão, com 3 quartos, 2 casas de banho e 3 varandas. Abrir ficha própria; não contar a página como outra unidade."},
        {key:"santaFilomenaT2PrivatePool",type:"T2 primeiro andar com piscina privada",area:"Área não indicada; piscina 36 m²",sourceUrl:"https://amicv.cv/property/t2-com-piscina-t3-rdc-santa-filomena/",classification:"new_ficha_identified",reason:"A mesma página descreve uma segunda unidade concreta, com suíte, segundo quarto, pátio e piscina privada. Ficha distinta do T3 do rés-do-chão; fração ainda por confirmar."},
        {key:"santaFilomenaT4ThirdFloor",type:"T4 mobilado",area:"309 m²",sourceUrl:"https://amicv.cv/property/t4-santa-filomena/",classification:"new_ficha_identified",reason:"Anúncio individual com piso, tipologia, área, garagem e características. O preço riscado é revisão histórica da mesma oferta, não uma segunda unidade."},
        {key:"santaFilomenaT3Luxury329",type:"T3 de luxo",area:"329 m²",sourceUrl:"https://amicv.cv/property/t3-santa-filomena-3-2/",classification:"new_ficha_identified",reason:"Anúncio individual com três suítes, terraço de 91 m² e primeiro andar. Tipologia, área e configuração diferem do T4 de 309 m²; manter fichas separadas."},
        {key:"nascerDoSolProject",type:"Empreendimento T2/T3",area:"4 T2 + 4 T3 + penthouse T3",sourceUrl:"https://amicv.cv/property/t2-t3-nascer-do-sol-santa-filomena/",classification:"grouped_development",reason:"Tabela de frações e estados vendido/disponível, mas não se deve transformar a página do projeto em nove novas fichas nem apresentar unidades vendidas como disponíveis."},
        {key:"edificioPrincesinha",type:"Edifício com quatro T2 e duas garagens",area:"77 m² e 131,79 m² nas frações descritas",sourceUrl:"https://amicv.cv/property/t2-cha-de-alecrim-edificio-princesinha/",classification:"grouped_development",reason:"A página discrimina pisos e estados reservado/vendido, mas é uma carteira de edifício. As garagens não são apartamentos; manter grupo até individualizar frações e disponibilidade."}
      ]
    },
    {
      batch: 10,
      area: "Chã de Alecrim, Alto Fortim e Santa Filomena, Mindelo",
      cases: [
        {key:"chaAlecrimT2Garage91",type:"T2 com garagem",area:"91 m² + garagem 19 m²",sourceUrl:"https://amicv.cv/property/t2-cha-de-alecrim-com-garagem/",classification:"new_ficha_identified",reason:"Ficha individual com referência APT-0058-EX-05, primeiro andar e descrição própria. Manter separada dos T2 de 92 m² do projeto CCore; não há fração coincidente."},
        {key:"chaAlecrimT2ThirdFloor",type:"T2 terceiro andar",area:"101,5 m²",sourceUrl:"https://amicv.cv/property/t2-cha-de-alecrim-3andar/",classification:"new_ficha_identified",reason:"Uma única ficha individual. O preço de 115.000/120.000 EUR corresponde a revisão/conflito do mesmo URL, não a duas ofertas. A ligação a outros T2 de Chã de Alecrim continua por verificar."},
        {key:"chaAlecrimLaginhaT2",type:"T2 primeiro andar, reservado/vendido",area:"95,9 m²",sourceUrl:"https://amicv.cv/property/t2-laginha-cha-de-alecrim/",classification:"new_ficha_identified",reason:"Ficha histórica de oportunidade individual, apesar de já reservada/vendida. As revisões de 157.000 para 140.000 EUR são histórico comercial, não unidades distintas."},
        {key:"chaAlecrimPlatoT2Garage",type:"T2 rés-do-chão com garagem e quintal",area:"143 m²",sourceUrl:"https://amicv.cv/property/t2-cha-de-alecrim-plato-com-garagem/",classification:"new_ficha_identified",reason:"Descrição individual, piso, garagem, quintal e área distintos dos restantes T2 conhecidos de Chã de Alecrim. Abrir ficha própria; identidade física por confirmar."},
        {key:"altoFortimT3Penthouse",type:"Penthouse T3",area:"221 m²",sourceUrl:"https://amicv.cv/property/t3-penthouse-alto-fortim/",classification:"new_ficha_identified",reason:"Página individual de penthouse com três suítes, piscina e terraço privado. A página geral do edifício é o mesmo projeto, não uma segunda unidade."},
        {key:"altoFortimBuildingInventory",type:"Empreendimento T2/T3",area:"Frações anunciadas entre 93 m² e 221 m²",sourceUrl:"https://amicv.cv/property/predio-alto-fortim-t2-e-t3/",classification:"grouped_development",reason:"Tabela por piso com estados vendido/reservado/disponível. Não somar a página geral à penthouse de 221 m² nem multiplicar as restantes frações sem identificadores."},
        {key:"rosysApartments",type:"Empreendimento T1/T2/T3",area:"88 m², 152 m² e 170 m² por tipologia",sourceUrl:"https://amicv.cv/property/t1-t2-t3-rosys-apartments-deluxe-santa-filomena/",classification:"grouped_development",reason:"Página de carteira sem números de fração; não contar três tipologias como três unidades físicas nem inferir o total de apartamentos."},
        {key:"edificioPalau",type:"Edifício com apartamentos T2",area:"73,50–93,30 m²",sourceUrl:"https://amicv.cv/property/t2-santa-filomena-edificio-palau/",classification:"grouped_development",reason:"A página descreve várias frações e apresenta preços diferentes por piso e cartão de categoria. Preservar os valores e não criar unidades por cada preço até obter fração."},
        {key:"santaFilomenaLuxury19",type:"Empreendimento de 19 apartamentos T2/T3",area:"Não discriminada por fração",sourceUrl:"https://amicv.cv/property/t2-t3-santa-filomena-luxury-apartment/",classification:"grouped_development",reason:"Projeto diferente dos outros edifícios, mas sem frações individualizadas. Não contar as 19 unidades como fichas individuais."}
      ]
    },
    {
      batch: 9,
      area: "Mindelo Centro, Avenida 12 de Setembro e Madeiralzinho",
      cases: [
        {key:"avenida12SetembroT2Penthouse",type:"T2 penthouse",area:"111 m²",sourceUrl:"https://amicv.cv/property/t2-penthouse-avenida-12-setembro/",classification:"new_ficha_identified",reason:"Referência individual APT-0022-SX-06. A entrada na página de categoria é republicação da mesma oferta, não uma segunda propriedade."},
        {key:"mindeloCentroT3Pedonal",type:"T3 segundo andar",area:"180 m²",sourceUrl:"https://amicv.cv/property/t3-mindelocentro/",classification:"new_ficha_identified",reason:"Anúncio individual com localização em rua pedonal, suíte, dois quartos e varanda. Falta número de fração para confronto final."},
        {key:"madeiralzinhoDuplexLoft",type:"Duplex loft; tipologia conflituosa T1/T3",area:"119 m²",sourceUrl:"https://amicv.cv/property/duplex-t3-madeiralzinho/",classification:"new_ficha_identified",reason:"Anúncio individual de dois níveis; a descrição refere uma suíte e três casas de banho, enquanto o título/cartão aponta T3. Preservar a divergência e abrir ficha sem corrigir por inferência."},
        {key:"madeiralzinhoT3Terrace140",type:"T3 último andar",area:"140 m²",sourceUrl:"https://amicv.cv/property/t3-madeiralzinho-com-amplo-terraco/",classification:"new_ficha_identified",reason:"Área, piso e preço diferentes do T3 de 150 m²/primeiro andar com referência APT-0030-EX-05. Manter duas oportunidades separadas; não declarar ainda duas unidades físicas confirmadas."}
      ]
    },
    {
      batch: 7,
      area: "Santa Maria, Sal",
      cases: [
        {key:"muddaAtlanticoT1",type:"T1",area:"52 m²",sourceUrl:"https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1283208",classification:"new_ficha_identified",reason:"Referência MUDDA.0024T1A.86, Edifício Atlântico. Oferta individual identificada; falta fração/piso para cruzamento histórico."},
        {key:"muddaPuroSalT1",type:"T1",area:"60,95 m²",sourceUrl:"https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1286019",classification:"new_ficha_identified",reason:"Referência MUDDA.0028A137.86, primeiro piso do Puro Sal. Ficha individual; unidade física ainda por identificar."},
        {key:"muddaDjadSalT2",type:"T2",area:"101,98 m²",sourceUrl:"https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1297022",classification:"new_ficha_identified",reason:"Referência MUDDA.0046.86, rés-do-chão nas Moradias Djad’Sal. Não fundir com outros T2 de Santa Maria só pela tipologia."},
        {key:"muddaFortyUnitFirstFloor",type:"T2 primeiro andar",area:"85,72 m²",sourceUrl:"https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1289389",classification:"new_ficha_identified",reason:"Referência MUDDA.0032T.86. Oferta individual dentro de projeto de 40 apartamentos; não multiplicar o projeto."},
        {key:"muddaFortyUnitGroundFloor",type:"T2 rés-do-chão",area:"56,85 m²",sourceUrl:"https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1289335",classification:"new_ficha_identified",reason:"Referência MUDDA.0032J.86, piso e área diferentes da referência MUDDA.0032T.86. Manter duas fichas de oportunidade, associadas ao mesmo projeto, sem confirmar a identidade de fração."},
        {key:"muddaSalinasResidenceT2",type:"T2",area:"80,6 m² (página individual); 81 m² (tabela do empreendimento)",sourceUrl:"https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1286166",classification:"new_ficha_identified",reason:"Referência MUDDA.0026F.86 no bloco turístico do Salinas Residence. A página individual apresenta 80,6 m² e a tabela do empreendimento arredonda para 81 m²; conservar a discrepância de área e a referência comercial. O projeto também lista outras referências T2 (0026BT e 0026BO) com pisos diferentes, que devem ser registadas como oportunidades separadas se ainda não constarem do inventário, sem multiplicar todas as unidades do empreendimento."},
        {key:"muddaT2CConstruction",type:"T2C",area:"76 m²",sourceUrl:"https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1289624",classification:"new_ficha_identified",reason:"Referência MUDDA.0034C.86, T2 de 76 m² no 1.º piso do empreendimento Edifício Art II, em Santa Maria. A página do empreendimento identifica nove apartamentos (três T1 e seis T2) e distingue a referência 0034C das restantes frações; manter como oportunidade individual, ligada ao projeto Art II, sem multiplicar as nove unidades."},
        {key:"muddaT2DBlockA",type:"T2D Bloco A",area:"68,05 m²",sourceUrl:"https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1292131",classification:"new_ficha_identified",reason:"Referência MUDDA.0035D.86, segundo piso, Bloco A. Manter independente do T2C até identificar empreendimento e fração."}
      ]
    },
    {
      batch: 6,
      area: "Mindelo, São Vicente",
      cases: [
        {key:"amicvMonteSossegoT2",type:"T2",area:"82 m²",sourceUrl:"https://amicv.cv/property/t2-monte-sossego-cha-de-cemiterio-liceu-lima/",classification:"new_ficha_identified",reason:"Oferta individual junto ao Liceu Ludgero Lima, com duas varandas e lavandaria. Não confundir com o T2 de 116 m² nem com T3 da mesma zona."},
        {key:"capoverdeCaseMonteSossegoT3",type:"T3 primeiro andar",area:"Área não indicada",sourceUrl:"https://www.capoverdecase.com/pt/property/apartamento-monte-sossego/",classification:"possible_duplicate",reason:"Referência RH-9109, T3 em Monte Sossego. A mesma zona e tipologia do T3 de 103 m² recuperado noutra ronda levantam possível sobreposição, mas faltam área, morada e fotos para decidir."},
        {key:"capoverdeCaseCentroMindeloT2",type:"T2 com varanda e terraço",area:"Área não indicada",sourceUrl:"https://www.capoverdecase.com/pt/property/appartamento-t2-centro-citta-2/",classification:"new_ficha_identified",reason:"Referência RH-9061 e Rua Eduardo Mondlane identificadas. Abrir ficha individual; falta área e descrição interior."},
        {key:"capoverdeCaseLasRochasT2",type:"T2 mobilado",area:"75 m²",sourceUrl:"https://www.capoverdecase.com/pt/property/appartamento-t2-las-rochas-2/",classification:"new_ficha_identified",reason:"Referência RH-8958 e área individual recuperadas. A carteira RH-8971 do empreendimento é grupo, não uma segunda unidade."},
        {key:"capoverdeCasePedraRoladaT3",type:"T3 triplex com garagem",area:"Área não indicada",sourceUrl:"https://www.capoverdecase.com/pt/property/appartamento-pedra-rolada-2/",classification:"new_ficha_identified",reason:"Referência RH-8966 e tipologia descritas. Preservar divergência entre 145.500 EUR e 16.000.000 $, sem conversão ou escolha de moeda."},
        {key:"capoverdeCaseMedicentroT3",type:"T3 com suíte e varanda",area:"Área não indicada",sourceUrl:"https://www.capoverdecase.com/pt/property/appartamento-predio-medicentro-dr-mario-2/",classification:"new_ficha_identified",reason:"Referência RH-8962. O valor 14.500.000 $ diverge do cartão de 132 EUR; abrir ficha com conflito explícito e pedir confirmação à agência."},
        {key:"lasRochasPortfolio",type:"Carteira de T1/T2",area:"Não discriminada",sourceUrl:"https://www.capoverdecase.com/pt/property/appartamenti-las-rochas-aparthotel-2/",classification:"grouped_development",reason:"Carteira RH-8971 desde 89.000 EUR; não somar à ficha individual RH-8958 nem multiplicar tipologias."}
      ]
    },
    {
      batch: 5,
      area: "São Vicente e Sal",
      cases: [
        {key:"salOverseasT2ID012",type:"T2",area:"77,64 m²",sourceUrl:"https://www.overseascapeverde.com/detalhe-propriedade/apartamento-t2-em-%C3%A0-venda-em-santa-maria-apartamento-%C3%A0-venda-na-ilha-do-sal/781062",classification:"possible_duplicate",reason:"Referência ID_012 e área 77,64 m² aproximam-se do candidato histórico Leme Bedje T2 de 77,5 m². Diferença pequena pode ser arredondamento; confirmar projeto, fotos e fração antes de fundir."},
        {key:"islandHomesB02dRibeirinha",type:"Três T2 no mesmo edifício",area:"75 m² por unidade segundo a ficha",sourceUrl:"https://www.islandhomes.cv/pt/imoveis/apartamento-t2-ilha-de-sao-vicente-mindelo-venda-89",classification:"grouped_development",reason:"A página B02/d descreve três T2 em Ribeirinha e espaço comercial/garagem. Não criar três fichas sem identificar cada fração e esclarecer a área global de 100 m²."},
        {key:"ayodeleSulCemiterio",type:"Projeto de T2 e estúdios",area:"Não indicada",sourceUrl:"https://ayodele.cv/imobiliaria/property/apartamentos-t2-no-sul-do-cemiterio-sao-vicente/",classification:"grouped_development",reason:"Página de empreendimento sem áreas ou frações individualizadas. Manter projeto como grupo."},
        {key:"ccoreAltoFortimT2",type:"T2",area:"95,15 m²",sourceUrl:"https://www.ccoreinvestments.com/detail-de-la-propriete/appartements-%C3%A0-vendre-t2-sur-l%C3%AEle-de-mindelo-%C3%A0-s%C3%A3o-vicente-cap-vert-appartements-deux-chambres-%C3%A0-vendre-t2-mindelo-%C3%AEle-de-s%C3%A3o-vicente-cap-vert-achat-dune-maison/845315",classification:"new_ficha_identified",reason:"Referência ALTFURT_002P2VR, unidade T2 individual de 95,15 m² e 150.000 EUR, com conclusão prevista para 2028. Manter ligada ao projeto, sem multiplicar o empreendimento."}
      ]
    },
    {
      batch: 4,
      area: "Chã de Alecrim, Lazareto, Mindelo e Santa Maria, Sal",
      cases: [
        {key:"ccoreChaAlecrimT2First",type:"T2",area:"92 m²",sourceUrl:"https://casacaboverde.com/listing/2-bedroom-apartment-mindelo-sao-vicente/ccore_913238",classification:"new_ficha_identified",reason:"Referência CCore distinta, oferta no edifício de oito apartamentos. Manter ficha individual separada da referência do terceiro andar; ligação às antigas Unidades A/B ainda por confirmar."},
        {key:"ccoreChaAlecrimT2Third",type:"T2 terceiro andar",area:"92 m²",sourceUrl:"https://casacaboverde.com/listing/2-bedroom-apartment-mindelo-sao-vicente/ccore_916899",classification:"new_ficha_identified",reason:"Referência CCore diferente, terceiro andar e preço distinto. Manter como segunda ficha de oportunidade, mas não declarar fração física distinta sem planta/número de fração."},
        {key:"amicvChaAlecrimTwoT2",type:"Dois T2, primeiro e segundo andar",area:"Não indicada",sourceUrl:"https://www.imoveis.cv/property/qdajswng-apartamento",classification:"grouped_development",reason:"A página agrega dois apartamentos com preços por referência, mas não fornece áreas nem prova que sejam o edifício CCore de 92 m². Manter como grupo de duas ofertas descritas."},
        {key:"lazaretoTG01SV",type:"Estúdio/T0",area:"35 m²",sourceUrl:"https://www.terracaboverde.com/pt/imoveis/apartamento-novo-com-vista-para-o-mar-e-para-as-montanhas-no-lazareto-sao-vicente-2/",classification:"confirmed_duplicate",reason:"Referência TG01SV republicada em português/inglês e em Casa Cabo Verde; coincidência de área, descrição e localização. Uma oferta, com preço 65.000–66.000 EUR preservado."},
        {key:"lazaretoNineApartmentBuilding",type:"Edifício para nove apartamentos",area:"442,50 m²",sourceUrl:"https://www.imoveis.cv/property/c402qsj8-moradia-mindelo-sao-vicente",classification:"grouped_development",reason:"Venda do edifício/projeto como conjunto; não multiplicar pelos nove apartamentos previstos."},
        {key:"salLemeBedjeT2_90",type:"T2 com vista mar",area:"90 m²",sourceUrl:"https://www.imoveis.cv/property/dvn6upgq-apartamento-santa-maria-sal",classification:"new_ficha_identified",reason:"Oferta individual com área e preço de 169.000 EUR. Não fundir com o T2 de 77,5/77,64 m² apenas pelo nome Leme Bedje; manter relação possível para revisão."},
        {key:"salPrestigeT2",type:"T2 com terraço e vista mar",area:"Não indicada",sourceUrl:"https://www.imoveis.cv/property/8z9sjo3b-apartamento-santa-maria-sal",classification:"new_ficha_identified",reason:"Anúncio individual em Prestige, Santa Maria, por 75.000 EUR. Tipologia e zona não bastam para ligar a candidatos T2 de 77–80 m²."},
        {key:"salPortoAntigoStudio",type:"Estúdio (descrição do portal refere dois quartos)",area:"41 m²",sourceUrl:"https://www.imoveis.cv/property/whnopdls-estudio-santa-maria-sal",classification:"new_ficha_identified",reason:"Oferta individual de 104.000 EUR com conflito de tipologia no próprio portal. Não associar ao T0 Marco Polo de 30,85 m² + varanda."},
        {key:"salVilaSantaMariaT1",type:"T1",area:"64 m²",sourceUrl:"https://www.imoveis.cv/property/7e3p1zjy-apartamento-santa-maria-sal",classification:"new_ficha_identified",reason:"Oferta individual de 80.000 EUR em Vila de Santa Maria; não coincide em tipologia/área com os candidatos T0/T2 já recuperados."},
        {key:"salLemeBedjePortfolio",type:"Carteira de apartamentos no empreendimento",area:"Não individualizada",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/cabo-verde-ponta-preta-ilha-do-sal-apartamentos-para-venda-em-cabo-verde-santa-maria-comprar-casa-em-cabo-verde-ilha-do-sal/903180",classification:"grouped_development",reason:"Referência LEMBJE_APPVENDA, oferta desde 150.000 EUR sem fração/área individual. Não contar como unidade adicional."}
      ]
    }
  ],
  recoveredReferenceCrosswalk: {
    historical41: {
      numberedDetailsRecovered: [21,22,23,24,25,26,27,28,29,30,31,32,33,38,39,40,41],
      numberingUnresolved: [34,35,36,37],
      note: "A sequência 34–37 não foi ligada a referências individuais. Os seis anúncios recuperados no lote de 15/12 continuam sem numeração atribuída; não usar a ordem de extração como número de ficha."
    },
    boaVista: {
      agencyReferencesWithRecoveredDetails: 17,
      individualSourceRecoveryAdditional: 4,
      status: "reference recovered; unit identity / historical-299 match pending",
      notableChecks: [
        "AL10V e AL11V no B1 Residences: mesma área interior, terraços e preços diferentes; manter duas referências ligadas, sem confirmar duas frações.",
        "AL12V no B1 Residences: área interior diferente; manter separado no mesmo empreendimento, fração pendente.",
        "CDG036V e AL037V no Blue Luxury Tower: pisos e áreas diferentes; não fundir, mas não contar como unidades físicas confirmadas sem fração.",
        "AL70V, AL066V e AL042V: referências de Praia de Cabral com áreas/tipologias diferentes; não fundir por localidade.",
        "PDC005V já aparece em comparação histórica anterior; tratar como recuperação de referência, não como novo anúncio."
      ]
    },
    additionalAgencyReferences: [
      {source:"IMOR",reference:"0124",locality:"Praia Baixo, São Domingos",type:"Terreno",area:"180 m²",classification:"new_ficha_identified",reason:"Referência individual recuperada; confronto com os 299 ainda impossível."},
      {source:"IMOR",reference:"1.1.024",locality:"Cidadela, Praia",type:"T3",area:"120 m²",classification:"possible_duplicate",reason:"Existe candidato histórico/agregado T3 Cidadela de 180 m²; diferença de área impede fusão."},
      {source:"Imobisol",reference:"000367",locality:"Palmarejo, Praia",type:"T3",area:"120 m²",classification:"possible_duplicate",reason:"Coincide com linha do Registo Mestre v2 em localização, tipologia, área e preço de 13.750.000 CVE. É uma correspondência forte, mas falta confirmar fotografias/endereço antes de declarar duplicado."},
      {source:"Imobisol",reference:"000384",locality:"Palmarejo, Praia",type:"Espaço comercial",area:"102 m²",classification:"new_ficha_identified",reason:"Referência individual e descrição recuperadas; não há candidato idêntico no inventário interno consultável."}
    ],
    sixUnnumberedHistoricalAds: {
      recovered: 6,
      crosscheck: {
        possibleOverlap: 1,
        clearlyDifferentFromCurrentCandidates: 1,
        noExactMatchInCurrentCandidateFile: 3,
        insufficientLocationOrDetails: 1
      },
      note: "Ausência de correspondência no ficheiro atual não prova novidade perante a lista integral histórica de 299."
    }
  },
  summary: {
    batchesReviewed: [4,5,6,7,9,10,11],
    newFichasIdentified: 35,
    possibleDuplicates: 4,
    confirmedDuplicateGroups: 1,
    groupedDevelopmentRecords: 12,
    insufficientDataCases: 0,
    sourceOrPriceConflictsPreserved: true,
    historicalFicheNumbering34to37Resolved: false,
    boaVistaAgencyReferencesWithDetails: 17,
    additionalAgencyReferencesReviewed: 4,
    confirmedNewUniquePhysicalProperties: 0,
    historical299Changed: false,
    note: "Contagem desta fase apenas. As 35 fichas são oportunidades de registo interno identificadas nas rondas 4–11, antes de uma reconciliação completa com a lista histórica 299. Não devem ser somadas ao total 299 nem tratadas como imóveis físicos únicos."
  },
  controls: {
    publicListingsCreated: 0,
    supabaseMutations: 0,
    automaticDuplicateMerges: 0,
    historicalBaselinePreserved: 299
  }
} as const;
