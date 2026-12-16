/**
 * Reconciliação transversal — auditorias retroativas fase 1 e fase 2.
 *
 * Este ficheiro compara as rondas 4–14 e as referências internas que estão
 * efetivamente recuperadas no branch. "Sem correspondência encontrada" significa
 * apenas que não foi localizado par nos registos de trabalho acessíveis; NÃO prova
 * novidade face à lista histórica integral de 299, que continua por recuperar.
 *
 * Não altera o total histórico 299, não cria anúncios públicos e não altera Supabase.
 */
export const crossPhasePropertyReconciliation = {
  scope: {
    branch: "feat/national-core-five-categories",
    phaseOneFile: "src/data/historical-retroactive-classification-audit.ts",
    phaseTwoFile: "src/data/historical-retroactive-classification-audit-phase-two.ts",
    comparedWorkingSources: [
      "src/data/property-research-candidates.ts",
      "src/data/historical-41-fichas-crosswalk.ts",
      "src/data/historical-fichas-recovery.ts",
      "src/data/boa-vista-second-pass-reconciliation.ts",
      "src/data/historical-fichas-1-20-gap-audit.ts",
      "src/data/historical-islands-reconciliation.ts",
      "Registo Mestre Imobiliário v2 — 20 linhas, conforme inventário de trabalho"
    ],
    phaseOne: {
      casesReviewed: 12,
      newFichasIdentified: 5,
      possibleDuplicates: 2,
      confirmedDuplicateGroups: 3,
      groupedDevelopments: 1,
      insufficientData: 1
    },
    phaseTwo: {
      newFichasIdentified: 35,
      possibleDuplicates: 4,
      confirmedDuplicateGroups: 1,
      groupedDevelopments: 12,
      insufficientData: 0
    },
    countingRule: "As contagens de cada fase não podem ser somadas para obter fichas transversais únicas antes de resolver os cruzamentos abaixo."
  },
  crossReferences: [
    {
      id: "X01",
      records: ["fase 1: monteSossegoT3_103m2", "fase 2: capoverdeCaseMonteSossegoT3"],
      decision: "possible_duplicate",
      reason: "Ambos apontam para T3 em Monte Sossego. A fase 1 contém referência APT-0028-EX-06 e área 103 m²; a referência CapoVerdeCase RH-9109 tem descrição compatível, mas a área/endereço/fração não foram recuperados de forma suficiente para confirmar identidade.",
      action: "Manter uma ligação de possível duplicado; não abrir segunda ficha autónoma nem fundir definitivamente até comparar fotografias, morada e fração.",
      sources: [
        "https://amicv.cv/property/t3-monte-sossego-4/",
        "https://www.capoverdecase.com/pt/property/apartamento-monte-sossego/"
      ]
    },
    {
      id: "X02",
      records: ["fase 1: altoFortimPenthouseCrossPortal", "fase 2: altoFortimT3Penthouse"],
      decision: "same_offer_likely_single_research_ficha",
      reason: "Tipologia T3, área 221 m², piscina e terraço coincidem. A fase 1 já ligava as referências AMICV e Casa Cabo Verde com preços divergentes de 350.000/380.000 EUR; a fase 2 recuperou a página individual AMICV. A página geral do edifício é um grupo, não uma segunda penthouse.",
      action: "Tratar como um único núcleo de oferta/ficha de investigação, preservando os preços e fontes em conflito. Não somar como duas fichas novas.",
      sources: [
        "https://amicv.cv/property/t3-penthouse-alto-fortim/",
        "https://casacaboverde.com/pt/listings/sao-vicente",
        "https://amicv.cv/city/mindelo/",
        "https://amicv.cv/property/predio-alto-fortim-t2-e-t3/"
      ]
    },
    {
      id: "X03",
      records: ["fase 2: salOverseasT2ID012", "candidato interno: CV-IMO-SAL-SANTAMARIA-LEME-BEDJE-T2", "crosswalk: lote histórico não numerado — T2 77,64 m²"],
      decision: "possible_duplicate",
      reason: "A página primária Overseas ID_012 indica apenas Santa Maria, 77,64 m², €155.000 e descreve três apartamentos no mesmo edifício (rés-do-chão, 1.º e 2.º pisos). Não identifica Leme Bedje. O candidato interno de 77,5 m² menciona Leme Bedje, mas a fonte original desse candidato não foi recuperada. A proximidade de área e município permite investigação, não prova que pertençam ao mesmo empreendimento.",
      action: "Reclassificar como possível sobreposição geográfica, não como correspondência de projeto. Manter ID_012 e o candidato Leme Bedje separados até obter endereço, fotos ou planta. A página ID_012 representa um conjunto de três apartamentos descritos por piso; não multiplicar automaticamente em três imóveis novos face ao histórico dos 299.",
      sources: [
        "https://www.overseascapeverde.com/detalhe-propriedade/apartamento-t2-em-%C3%A0-venda-em-santa-maria-apartamento-%C3%A0-venda-na-ilha-do-sal/781062"
      ]
    },
    {
      id: "X04",
      records: ["fase 2: salLemeBedjeT2_90", "candidato interno: CV-IMO-SAL-SANTAMARIA-LEME-BEDJE-T2"],
      decision: "not_same_on_current_evidence",
      reason: "O T2 de 90 m² tem área materialmente diferente do candidato de 77,5 m². O nome do empreendimento, por si só, não identifica a mesma fração.",
      action: "Manter ficha de oportunidade separada; identidade física continua pendente face ao histórico dos 299.",
      sources: ["https://www.imoveis.cv/property/dvn6upgq-apartamento-santa-maria-sal"]
    },
    {
      id: "X05",
      records: ["fase 2: ccoreChaAlecrimT2First", "fase 2: ccoreChaAlecrimT2Third", "candidatos internos: CV-IMO-SV-MINDELO-CHA-ALECRIM-T2-A e CV-IMO-SV-MINDELO-CHA-ALECRIM-T2-B", "referência agrupada: amicvChaAlecrimTwoT2"],
      decision: "same_project_possible_unit_links",
      reason: "As páginas CCore 913238 (€113.364; 92 m²) e 916899/ref. SINCHALCRM_02P3TR (€122.433; 91,68 m²; 3.º andar traseiro) são duas ofertas individualizadas no mesmo empreendimento de Chã de Alecrim. A página primária de 913238 identifica a referência SINCHALCRM_02P2TR (2.º piso traseiro) e liga expressamente a referência SINCHALCRM_02P3TR no 3.º piso traseiro, com a mesma área interior de 91,68 m²; ambas são ofertas individuais, não mera revisão de preço. O texto do projeto descreve oito T2 no edifício de quatro pisos, áreas de 88–98 m² e conclusão prevista para maio de 2028. As duas referências são, portanto, oportunidades comerciais distintas no mesmo projeto, mas a identidade das frações e a correspondência exata com os dois candidatos internos A/B ainda exigem planta/fração.",
      action: "Manter duas fichas de oportunidade distintas, ligadas ao mesmo empreendimento; não as fundir como variação de preço de uma única oferta. Não contar as oito unidades do projeto como novas propriedades nem afirmar que as duas frações estão confirmadas cadastralmente.",
      sources: [
        "https://casacaboverde.com/listing/2-bedroom-apartment-mindelo-sao-vicente/ccore_913238",
        "https://casacaboverde.com/listing/2-bedroom-apartment-mindelo-sao-vicente/ccore_916899",
        "https://www.imoveis.cv/property/qdajswng-apartamento"
      ]
    },
    {
      id: "X06",
      records: ["fase 2: chaAlecrimT2Garage91", "candidatos internos: T2 Chã de Alecrim 92 m²"],
      decision: "not_same_on_current_evidence",
      reason: "O anúncio APT-0058-EX-05 descreve T2 de 91 m² mais garagem de 19 m² e primeiro andar. Os candidatos CCore são 92 m² sem a mesma referência de garagem; não há fração coincidente.",
      action: "Manter separado dos T2 de 92 m²; não fundir apenas pela proximidade da área.",
      sources: ["https://amicv.cv/property/t2-cha-de-alecrim-com-garagem/"]
    },
    {
      id: "X07",
      records: ["referência adicional Imobisol 000367 — Palmarejo T3 120 m²", "Registo Mestre v2: CV-IMO-SANTIAGO-PRAIA-PALMAREJO-T3-120"],
      decision: "strong_possible_duplicate",
      reason: "Tipologia T3, área 120 m² e preço 13.750.000 CVE coincidem com o registo mestre. Falta comparação de fotografias, morada completa e identificador da fração.",
      action: "Ligar como possível duplicado forte; manter uma única contagem provisória até validação visual/documental.",
      sources: ["https://www.homescapeverde.com/pt/properties/apartamento-t3-418617"]
    },
    {
      id: "X08",
      records: ["fase 1: fonteInesRibeirinhaT2", "registos internos consultados: T2 de São Vicente/Fonte Inês"],
      decision: "no_exact_match_in_accessible_working_records",
      reason: "A oferta AMICV T2 de 168 m² não tem correspondência exata recuperada nos candidatos acessíveis. A proximidade geográfica a outros T2 não é suficiente para fundir.",
      action: "Manter uma ficha interna identificada; marcar confronto com a lista histórica integral de 299 como pendente, não como imóvel novo confirmado.",
      sources: [
        "https://amicv.cv/property/t2-fonte-ines-ribeirinha/",
        "https://amicv.cv/en/property/t2-fonte-ines-ribeirinha-2/"
      ]
    },
    {
      id: "X09",
      records: ["fase 1: monteSossegoT2_116m2", "fase 2: amicvMonteSossegoT2 82 m²"],
      decision: "not_same_on_current_evidence",
      reason: "As áreas publicadas são 116 m² e 82 m², respetivamente. A localização alargada e a tipologia T2 coincidem, mas as áreas e descrições não demonstram identidade.",
      action: "Manter fichas de oportunidade separadas, ligadas ao mesmo bairro para revisão; não fundir.",
      sources: [
        "https://amicv.cv/en/property/t2-monte-sossego-lima-high-school/",
        "https://amicv.cv/property/t2-monte-sossego-cha-de-cemiterio-liceu-lima/"
      ]
    },
    {
      id: "X10",
      records: ["fase 1: santaFilomenaT2DeluxeDuplicatePages", "fase 2: páginas/unidades de Santa Filomena"],
      decision: "distinct_offer_groups_on_current_evidence",
      reason: "O T2 Deluxe de 133,03 m² e 205.000 EUR é uma oferta repetida em três páginas AMICV e já consolidada numa só ficha. As ofertas T3 rés-do-chão, T2 com piscina privada, T4 de 309 m² e T3 de 329 m² têm configurações próprias; os projetos Nascer do Sol, Princesinha, Palau e Rosy's continuam agrupados.",
      action: "Conservar uma ficha para o T2 Deluxe repetido; manter as outras ofertas individualizadas apenas quando a descrição identifica a unidade e manter os projetos como grupos.",
      sources: [
        "https://amicv.cv/property/t2-deluxe-santa-filomena/",
        "https://amicv.cv/property/t2-santa-filomena-compiscina/",
        "https://amicv.cv/en/property/t2-deluxe-santa-filomena-2/",
        "https://amicv.cv/property/t2-com-piscina-t3-rdc-santa-filomena/"
      ]
    },
    {
      id: "X11",
      records: ["fase 1: norteDeBaiaDuplexT3Syndication"],
      decision: "confirmed_syndication_single_offer",
      reason: "A referência São00290, tipologia T3, área 70 m² e descrição coincidem entre AMICV e Comprar em Cabo Verde.",
      action: "Manter uma única ficha de oferta com duas fontes e preservar ambos os preços.",
      sources: [
        "https://amicv.cv/en/property/duplex-t3-norte-de-baia-2/",
        "https://compraremcaboverde.com/propriedades/comprar-duplex-3-quartos-vista-mar-bairro-norte-de-baia"
      ]
    },
    {
      id: "X12",
      records: ["Boa Vista: AL10V", "Boa Vista: AL11V", "Boa Vista: AL12V", "Boa Vista: AL05V", "Boa Vista: AL15V"],
      decision: "same_development_distinct_references_unit_identity_pending",
      reason: "AL10V e AL11V têm a mesma área interior (69,28 m²), mas terraços e preços ligeiramente diferentes; AL12V e AL05V têm áreas interiores diferentes. AL15V é uma penthouse T2 de 204,32 m²; o candidato interno BV-B1-PENTHOUSE-T2-183 descreve 183 m², pelo que a correspondência também não está provada. Todas pertencem ao B1 Residences. Não há planta/número de fração que prove a identidade física das referências.",
      action: "Preservar as cinco referências ligadas ao projeto; não fundir AL10V/AL11V nem contá-las como unidades físicas confirmadas sem planta ou fração.",
      sources: []
    },
    {
      id: "X17",
      records: ["candidato interno: BV-BLUE-LUXURY-T1-70", "Boa Vista: CDG035V"],
      decision: "strong_same_reference_candidate",
      reason: "Tipologia T1, área 70 m² e preço 99.400 EUR coincidem exatamente no resumo recuperado. O candidato interno já assinala CDG035V como a referência correspondente. A página individual/fração deve ser confrontada antes de eliminar a referência duplicada.",
      action: "Tratar como um único núcleo de investigação com duas referências ligadas; não criar uma segunda ficha nem contar duas unidades.",
      sources: []
    },
    {
      id: "X18",
      records: ["candidato interno: BV-BLUE-LUXURY-T2-90", "Boa Vista: AL037V"],
      decision: "strong_possible_duplicate",
      reason: "Ambos são T2 no Blue Luxury Tower e a área coincide praticamente: candidato 90 m²; AL037V 90,04 m² interiores + terraço 19,7 m². Falta comparar fotografias e fração.",
      action: "Manter uma correspondência provável e uma só ficha de investigação; não fundir definitivamente sem confirmação da unidade.",
      sources: []
    },
    {
      id: "X19",
      records: ["candidato interno: BV-BLUE-LUXURY-T2-108", "Boa Vista: CDG036V"],
      decision: "strong_possible_duplicate",
      reason: "O candidato de 108 m² corresponde aproximadamente aos 107,69 m² interiores de CDG036V, T2 no 5.º piso do Blue Luxury Tower. A referência AL037V é outra oferta T2 de 90,04 m² no 6.º piso; não deve ser confundida com este par.",
      action: "Ligar candidato e CDG036V como provável mesma oferta; manter AL037V separado. Confirmar fotografias/fração antes da fusão final.",
      sources: []
    },
    {
      id: "X20",
      records: ["Boa Vista: AL034V", "candidato interno: BV-BLUE-LUXURY-T2-108"],
      decision: "not_same_on_current_evidence",
      reason: "AL034V é T2 de 96,12 m² e o candidato Blue Luxury T2 é de 108 m², que tem correspondência mais forte com CDG036V (107,69 m²). Não fundir AL034V com o candidato de 108 m² apenas pelo nome do edifício.",
      action: "Manter AL034V como referência separada, pendente de comparação própria.",
      sources: []
    },
    {
      id: "X21",
      records: ["candidato interno: BV-CA-JINNY-T2-99", "referência histórica: AL031V"],
      decision: "possible_duplicate",
      reason: "Ambas as referências descrevem T2 de 99 m² em João Questão. O nome do imóvel/candidato Ca' Jinny e a referência AL031V precisam de confirmação por endereço e fotografias.",
      action: "Manter ligadas como possível correspondência; não contar duas fichas nem confirmar identidade física.",
      sources: []
    },
    {
      id: "X22",
      records: ["candidato interno: BV-B1-PENTHOUSE-T2-183", "Boa Vista: AL15V"],
      decision: "possible_duplicate",
      reason: "Ambas são penthouses T2 no B1 Residences, mas as áreas recuperadas divergem: 183 m² no candidato interno e 204,32 m² em AL15V. A diferença pode refletir critérios de medição distintos, mas não há prova.",
      action: "Manter uma ligação de possível correspondência; não fundir nem contar como duas unidades até obter planta, fração e discriminação entre área interior e terraços.",
      sources: []
    },
    {
      id: "X13",
      records: ["Boa Vista: CDG036V", "Boa Vista: AL037V"],
      decision: "same_development_different_floor_and_area_unit_identity_pending",
      reason: "Ambas são T2 em Blue Luxury Tower, mas CDG036V é descrita no 5.º piso com 107,69 m² + terraço 23,1 m²; AL037V no 6.º piso com 90,04 m² + terraço 19,7 m². Manter referências distintas, sem prova cadastral de duas frações.",
      action: "Não fundir; também não declarar duas propriedades físicas confirmadas até obter os números das frações.",
      sources: []
    },
    {
      id: "X14",
      records: ["Boa Vista: AL066V", "Boa Vista: AL70V", "Boa Vista: AL042V"],
      decision: "locality_only_no_merge",
      reason: "As referências de Praia de Cabral têm tipologias/áreas distintas: AL066V T2 86 m², AL70V T2 66 m² e AL042V T3 140 m². A localidade comum não demonstra que sejam a mesma unidade.",
      action: "Manter referências separadas e pendentes de endereço/fração/fotografias; não fundir por localidade.",
      sources: []
    },
    {
      id: "X15",
      records: ["fase 1: ribeiraDeJuliaoLand200m2", "histórico recuperado: terreno Ribeira de Julião 225 m²"],
      decision: "possible_duplicate",
      reason: "A localidade coincide, mas a área publicada é 200 m² face a 225 m² no registo histórico. A diferença justifica ficha de oportunidade separada; não prova parcela distinta.",
      action: "Manter possível relação; comparar limites, localização precisa e documento do terreno antes de confirmar ou fundir.",
      sources: ["https://amicv.cv/property/terreno-ribeira-de-juliao-200m2/"]
    },
    {
      id: "X16",
      records: ["fase 2: salPortoAntigoStudio"],
      decision: "individual_ficha_with_source_conflict",
      reason: "O anúncio apresenta 41 m² e título de estúdio, mas o detalhe do portal menciona dois quartos. É uma oportunidade individual identificada, com conflito de tipologia que não deve ser resolvido por inferência.",
      action: "Manter ficha com tipologia em validação; não contar como unidade nova confirmada face aos 299.",
      sources: ["https://www.imoveis.cv/property/whnopdls-estudio-santa-maria-sal"]
    }
  ],

  sourceVerificationUpdates: [
    {
      id: "SV-01",
      crossReference: "X05",
      status: "two_individual_offers_same_development",
      verifiedSources: [
        "https://casacaboverde.com/listing/2-bedroom-apartment-mindelo-sao-vicente/ccore_913238",
        "https://www.ccoreinvestments.com/detalhe-propriedade/apartamentos-para-venda-novos-t1-em-mindelo-ilha-de-sao-vicente-cabo-verde-apartamento-t1-t2-t3-para-venda-nova-constru%C3%A7%C3%A3o-em-mindelo-vista-mar-ilha-de-sao-vice/916899",
        "https://casacaboverde.com/pt/listings/sao-vicente"
      ],
      evidence: [
        "CCore 913238/ref. SINCHALCRM_02P2TR: T2, 91,68 m², €113.364, 2.º piso traseiro, edifício de oito apartamentos em quatro pisos, Chã de Alecrim.",
        "CCore ref. SINCHALCRM_02P3TR: T2, 91,68 m², €122.433, 3.º piso traseiro, mesma planta e projeto, previsão de conclusão maio de 2028.",
        "A listagem de carteira mostra duas ofertas no mesmo empreendimento, com intervalo de preço €113.364–€122.433."
      ],
      decision: "Manter duas oportunidades comerciais separadas no mesmo projeto. A identificação das frações e a correspondência com os candidatos internos A/B continuam pendentes; não multiplicar as oito unidades do empreendimento."
    },
    {
      id: "SV-02",
      crossReference: "X03",
      status: "location_overlap_only_project_not_verified",
      verifiedSource: "https://www.overseascapeverde.com/en/property-detail/2-bedroom-apartments-for-sale-in-santa-maria-ilha-do-sal/781062",
      evidence: [
        "Overseas ID_012: T2, 77,64 m², €155.000; três apartamentos descritos por piso no mesmo edifício.",
        "A página não identifica o empreendimento como Leme Bedje.",
        "O candidato interno Leme Bedje 77,5 m² não conserva URL de origem."
      ],
      decision: "Não afirmar que ID_012 pertence a Leme Bedje. Manter a relação como possível sobreposição geográfica em Santa Maria, com projeto e identidade física por confirmar."
    }
  ],

  salSourceRecoveryUpdates: [
    {
      id: "SAL-01",
      agencyReferences: ["MUDDA.0034C.86"],
      project: "Edifício Art II, Santa Maria",
      evidence: "A página do empreendimento lista nove apartamentos: três T1 e seis T2. MUDDA.0034C.86 é um T2 de 76 m² no 1.º piso, individualizado na tabela de unidades.",
      source: "https://www.mudda.me/pt-PT/Empreendimento/EDIFICIO-ART-II/2129",
      decision: "Manter a oportunidade individual ligada ao Edifício Art II. Não a associar ao projeto de 40 apartamentos nem multiplicar as nove unidades."
    },
    {
      id: "SAL-02",
      agencyReferences: ["MUDDA.0026F.86", "MUDDA.0026BT.86", "MUDDA.0026BO.86"],
      project: "Salinas Residence — Bloco Turístico",
      evidence: "A página individual de 0026F indica T2 com 80,6 m²; a tabela do bloco turístico apresenta 0026F com 81 m², 0026BT com 81 m² no 2.º piso e 0026BO com 81 m² no 1.º piso. Os códigos e pisos distinguem ofertas comerciais, embora a área seja arredondada na tabela.",
      sources: [
        "https://www.mudda.me/pt-PT/Empreendimento/Salinas-Residence--Bloco-Turistico/2081",
        "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1286166",
        "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1286181",
        "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1286173"
      ],
      decision: "Preservar as três referências como oportunidades comerciais individualizadas no mesmo bloco; não tratar a diferença 80,6/81 m² como conflito material e não inferir o total de unidades físicas sem correspondência de fração."
    },
    {
      id: "SAL-03",
      agencyReferences: ["MUDDA.0035D.86"],
      project: "Empreendimento residencial em Santa Maria, Bloco A",
      evidence: "A página identifica T2D, 68,05 m², 2.º piso do Bloco A, a sete minutos a pé da praia. A fonte não fornece nome comercial inequívoco do empreendimento.",
      source: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1292131",
      decision: "Manter como oferta individual e não a ligar ao projeto de 40 apartamentos nem ao Edifício Art II sem prova adicional."
    },
    {
      id: "SAL-04",
      agencyReferences: ["MUDDA.0028A137.86"],
      project: "Puro Sal",
      evidence: "A página individual confirma T1 de 60,95 m², 1.º piso, preço 141.500 €. A página do empreendimento lista várias unidades T1 e T2 com referências distintas.",
      sources: [
        "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1286019",
        "https://www.mudda.me/pt-PT/Empreendimento/PURO-SAL/2082"
      ],
      decision: "Manter a referência como ficha de oportunidade individual. Não multiplicar a lista inteira do empreendimento; só acrescentar outras referências após comparação com os candidatos existentes e com o histórico dos 299."
    },
    {
      id: "SAL-05",
      project: "Puro Sal, Santa Maria — MUDDA.0028.86",
      source: "https://www.mudda.me/pt-PT/Empreendimento/PURO-SAL/2082",
      classification: "16_new_ficha_opportunities_identified",
      evidence: "A tabela oficial do empreendimento identifica 17 referências comerciais T1/T2 com tipologia, área e preço. A referência MUDDA.0028A137.86 já consta em SAL-04; as 16 referências abaixo não constam do ficheiro atual property-research-candidates.ts. A tabela associa as unidades ao Puro Sal, em construção, a cerca de 200 m da Praia de Santa Maria. A página do projeto não comprova disponibilidade atual nem identidade cadastral/fração.",
      additionalIndividualReferences: [
        { reference: "MUDDA.0028A002.86", type: "T1", area: "59 m²", floor: "Não indicado", price: "127.500 EUR" },
        { reference: "MUDDA.0028A112.86", type: "T1", area: "61 m² na tabela; 60,95 m² na página individual", floor: "1.º", price: "132.500 EUR", detailSource: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1286033" },
        { reference: "MUDDA.0028A217.86", type: "T1", area: "60 m² na tabela; 59,95 m² na página individual", floor: "2.º", price: "136.500 EUR", detailSource: "https://www.mudda.me/en-US/Imovel/For-sale/Apartment/-/-/-/1286069" },
        { reference: "MUDDA.0028A228.86", type: "T1", area: "59 m² na tabela; 58,5 m² na página individual", floor: "2.º", price: "137.500 EUR", detailSource: "https://www.mudda.me/en-US/Imovel/For-sale/Apartment/-/-/-/1286070" },
        { reference: "MUDDA.0028B125.86", type: "T1", area: "62 m² na tabela; 62,45 m² na página individual", floor: "1.º", price: "140.000 EUR", detailSource: "https://www.mudda.me/en-US/Imovel/For-sale/Apartment/-/-/-/1286034" },
        { reference: "MUDDA.0028C010.86", type: "T1", area: "71 m² na tabela; 70,75 m² na página individual", floor: "Não indicado na tabela", price: "150.000 EUR", detailSource: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1286008" },
        { reference: "MUDDA.0028A237.86", type: "T1", area: "61 m² na tabela; 60,95 m² na página individual", floor: "2.º na tabela; descrição individual refere 1.º", price: "150.000 EUR", detailSource: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1286067" },
        { reference: "MUDDA.0028A243.86", type: "T1", area: "59 m² na tabela; 58,65 m² na página individual", floor: "2.º na tabela; descrição individual refere 1.º", price: "150.000 EUR", detailSource: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1286068" },
        { reference: "MUDDA.0028C1135.86", type: "T1", area: "83 m² na tabela; 82,9 m² na página individual", floor: "1.º", price: "171.000 EUR", detailSource: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1286018" },
        { reference: "MUDDA.0028A001.86", type: "T2", area: "88 m² na tabela; 87,95 m² na página individual", floor: "Não indicado na tabela", price: "190.000 EUR", detailSource: "https://www.mudda.me/en-US/Imovel/For-sale/Apartment/-/-/-/1286010" },
        { reference: "MUDDA.0028A126.86", type: "T2", area: "87 m² na tabela; 86,8 m² na página individual", floor: "1.º na tabela; descrição individual refere rés-do-chão", price: "195.000 EUR", detailSource: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1286035" },
        { reference: "MUDDA.0028A226.86", type: "T2", area: "87 m² na tabela; 86,8 m² na página individual", floor: "2.º na tabela; descrição individual refere rés-do-chão", price: "202.500 EUR", detailSource: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1286071" },
        { reference: "MUDDA.0028B009.86", type: "T2", area: "97 m² na tabela; 96,7 m² na página individual", floor: "Não indicado na tabela", price: "215.000 EUR", detailSource: "https://www.mudda.me/en-US/Imovel/For-sale/Apartment/-/-/-/1286013" },
        { reference: "MUDDA.0028B1148.86", type: "T2", area: "123 m² na tabela; 122,5 m² na página individual", floor: "1.º", price: "245.000 EUR", detailSource: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1286032" },
        { reference: "MUDDA.0028B1209.86", type: "T2", area: "127 m² na tabela; 127,15 m² na página individual", floor: "2.º na tabela; descrição individual refere 1.º", price: "250.000 EUR", detailSource: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1286072" },
        { reference: "MUDDA.0028C147.86", type: "T2", area: "129 m²", floor: "1.º", price: "270.000 EUR" }
      ],
      reconciliation: {
        currentCandidateFileExactReferenceMatches: 0,
        previouslyRecordedPuroSalReference: "MUDDA.0028A137.86 (SAL-04)",
        newFichaOpportunitiesIdentified: 16,
        confirmedNewUniquePhysicalProperties: 0,
        historical299Comparison: "Pendente — a lista-mãe histórica dos 299 continua por recuperar.",
        availability: "Por confirmar diretamente com a agência.",
        unitIdentity: "Referências comerciais individualizadas; não constituem prova cadastral autónoma."
      },
      qualityNotes: [
        "A tabela do empreendimento apresenta áreas arredondadas; várias páginas individuais apresentam áreas com casas decimais. Preservar ambos os valores.",
        "Há divergências entre o piso na tabela do projeto e a descrição de algumas páginas individuais (A237, A243, A126, A226 e B1209). Não normalizar o piso sem confirmação da agência/planta.",
        "As páginas individuais consultadas incluem descrições muito semelhantes e imagens assinaladas como geradas por IA; não usar imagens como prova de identidade física.",
        "Não multiplicar as unidades totais do empreendimento nem assumir que todas permanecem disponíveis."
      ],
      decision: "Abrir 16 fichas de investigação/oportunidades individuais, cada uma ligada ao projeto Puro Sal e à sua referência MUDDA. Não somar 16 imóveis únicos aos 299, não confirmar disponibilidade e não fundir com fichas históricas sem confronto documental."
    },
    {
      id: "SAL-06",
      project: "Salinas Residence — Bloco Residencial, Santa Maria",
      source: "https://www.mudda.me/pt-PT/Empreendimento/Salinas-Residence--Bloco-Residencial/2078",
      classification: "8_new_ficha_opportunities_identified",
      evidence: "A tabela oficial do Bloco Residencial identifica oito referências comerciais individualizadas: sete T1 e um T2. Não foram encontrados códigos MUDDA correspondentes no ficheiro atual property-research-candidates.ts. Este bloco é distinto do Bloco Turístico registado em SAL-02; não fundir referências entre blocos apenas por pertencerem ao mesmo Salinas Residence.",
      additionalIndividualReferences: [
        { reference: "MUDDA.0026Z.86", type: "T1", area: "49 m² na tabela; 49,28 m² na página individual", price: "156.600 EUR", detailSource: "https://www.mudda.me/en-US/Imovel/For-sale/Apartment/-/-/-/1285240", state: "Em planeamento" },
        { reference: "MUDDA.0026AC.86", type: "T1", area: "49 m² na tabela; 49,28 m² na página individual", price: "156.600 EUR", detailSource: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1285243" },
        { reference: "MUDDA.0026Y.86", type: "T1", area: "57 m² na tabela; 56,55 m² na página individual", price: "180.100 EUR", detailSource: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1285208", state: "Em planeamento" },
        { reference: "MUDDA.0026AD.86", type: "T1", area: "57 m²", price: "180.100 EUR" },
        { reference: "MUDDA.0026AL.86", type: "T1", area: "57 m² na tabela; 56,55 m² na página individual", price: "183.900 EUR", detailSource: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1285245" },
        { reference: "MUDDA.0026AO.86", type: "T1", area: "57 m² na tabela; 56,55 m² na página individual", price: "187.600 EUR", detailSource: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1285256" },
        { reference: "MUDDA.0026AT.86", type: "T1", area: "57 m² na tabela; 56,55 m² na página individual", price: "187.600 EUR", detailSource: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1285258" },
        { reference: "MUDDA.0026AB.86", type: "T2", area: "110 m² na tabela; 110,11 m² na página individual", price: "288.100 EUR", detailSource: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1285241" }
      ],
      reconciliation: {
        currentCandidateFileExactReferenceMatches: 0,
        newFichaOpportunitiesIdentified: 8,
        confirmedNewUniquePhysicalProperties: 0,
        relationToTouristBlock: "Bloco residencial distinto do Bloco Turístico SAL-02; não fundir as referências.",
        historical299Comparison: "Pendente — a lista-mãe histórica dos 299 continua por recuperar.",
        availability: "Por confirmar diretamente com a agência; algumas páginas indicam estado em planeamento.",
        unitIdentity: "Referências comerciais individualizadas; sem prova cadastral autónoma."
      },
      qualityNotes: [
        "As áreas de projeto são arredondadas; páginas individuais indicam 49,28 m² e 56,55 m², e 110,11 m² no T2.",
        "As referências 0026Z e 0026AC têm a mesma tipologia, área e preço; 0026Y e 0026AD também. Não as fundir sem confirmação de fração, pois os códigos comerciais são distintos.",
        "As referências 0026AO e 0026AT partilham tipologia, área, preço e texto semelhante, mas continuam separadas até confirmação documental.",
        "Não inferir a quantidade total de apartamentos do bloco nem disponibilidade atual a partir desta tabela."
      ],
      decision: "Abrir oito fichas de investigação/oportunidades comerciais ligadas especificamente ao Bloco Residencial. Não somar oito imóveis físicos confirmados aos 299 e não confundir com as referências do Bloco Turístico."
    },
    {
      id: "SAL-07",
      project: "Outras ofertas MUDDA em Santa Maria, Ilha do Sal",
      classification: "5_new_ficha_opportunities_identified",
      evidence: "Pesquisa de páginas individuais MUDDA encontrou cinco referências que não constam do ficheiro atual property-research-candidates.ts e não aparecem nos registos SAL-01 a SAL-06: MUDDA.0042.86, MUDDA.0043B.86, MUDDA.0043U.86, MUDDA.0031A.86 e MUDDA.0032S.86. A última pertence ao empreendimento de 40 apartamentos já identificado na pesquisa anterior; é uma referência individual adicional, não motivo para multiplicar as 40 unidades.",
      additionalIndividualReferences: [
        { reference: "MUDDA.0042.86", type: "T1 usado", area: "63,72 m²", locality: "Entrada de Santa Maria", distance: "400 m da praia", price: "120.000 EUR", source: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1296140" },
        { reference: "MUDDA.0043B.86", type: "T1", area: "52,94 m²", floor: "1.º", locality: "Santa Maria; empreendimento não nomeado na página", distance: "400 m da praia", price: "143.000 EUR", source: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1296435" },
        { reference: "MUDDA.0043U.86", type: "T1", area: "55,69 m²", floor: "5.º", locality: "Santa Maria; empreendimento não nomeado na página", distance: "400 m da praia", price: "162.000 EUR", source: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1296743" },
        { reference: "MUDDA.0031A.86", type: "T0", area: "30,98 m²", locality: "Atrás do Mercado Municipal, Santa Maria", distance: "700 m da praia", price: "89.000 EUR", source: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1286914", note: "Página usa título plural e descreve o empreendimento; manter apenas uma oportunidade associada à referência 0031A, sem inferir o total de unidades do projeto." },
        { reference: "MUDDA.0032S.86", type: "T1", area: "65,69 m²", floor: "1.º", locality: "Duas ruas atrás do Centro de Saúde, Santa Maria", price: "99.000 EUR (preço atual apresentado; 119.000 EUR riscado)", source: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1289358", project: "Empreendimento em construção com 40 apartamentos T1/T2", note: "Oferta individual adicional às referências 0032T e 0032J já registadas; não multiplicar as 40 unidades." }
      ],
      reconciliation: {
        currentCandidateFileExactReferenceMatches: 0,
        newFichaOpportunitiesIdentified: 5,
        confirmedNewUniquePhysicalProperties: 0,
        projectUnitLinks: "0032S ligado ao projeto de 40 apartamentos; 0043B e 0043U podem pertencer ao mesmo edifício, mas a página não fornece nome/fração.",
        historical299Comparison: "Pendente — a lista-mãe histórica dos 299 continua por recuperar.",
        availability: "Por confirmar diretamente com a agência."
      },
      qualityNotes: [
        "0043B e 0043U têm tipologia T1 e comodidades/descrição muito semelhantes, mas referências, áreas, pisos e preços diferentes; manter como oportunidades separadas, sem afirmar identidade cadastral.",
        "0032S apresenta preço atual de 99.000 EUR e preço anterior riscado de 119.000 EUR; é uma revisão comercial da mesma referência, não duas ofertas.",
        "0031A deve ser confirmada com a agência para esclarecer se a referência corresponde a uma fração individual ou a um anúncio genérico do empreendimento.",
        "Não usar a proximidade de 400 m ou 700 m à praia como prova de que os imóveis pertencem ao mesmo projeto."
      ],
      decision: "Abrir cinco fichas de investigação associadas às referências comerciais. Manter separadas as referências 0043B e 0043U até obter planta/fração; ligar 0032S ao projeto já conhecido; não alterar o total histórico 299 nem declarar novas propriedades físicas confirmadas."
    },
    {
      id: "SAL-08",
      project: "Ofertas individuais adicionais — Santa Maria, Ilha do Sal",
      classification: "5_new_ficha_opportunities_identified",
      evidence: "Cinco referências comerciais MUDDA foram localizadas em páginas individuais e não aparecem nos ficheiros atuais de candidatos, reconciliação cruzada, auditoria fase dois, reconciliação de ilhas ou cruzamento das 41 fichas. São oportunidades de ficha de investigação, não cinco imóveis físicos novos confirmados face ao histórico 299.",
      additionalIndividualReferences: [
        { reference: "MUDDA.0034G.86", type: "T1", area: "49 m²", price: "Não indicado", state: "Em planta", location: "Santa Maria; 2 minutos a pé da Praia de Santa Maria, Centro de Saúde e Polícia", source: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1289636", note: "Página individual não revela preço nem nome inequívoco do edifício; não associar automaticamente a Edifício Art II apenas pelo prefixo 0034." },
        { reference: "MUDDA.0035E.86", type: "T2", area: "68,05 m²", floor: "3.º piso, Bloco A", price: "168.360 EUR", state: "Em construção", location: "Santa Maria, 7 minutos a pé da praia", source: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1292132", note: "Manter separado de MUDDA.0035D.86: a referência, piso e preço são diferentes, embora partilhem área e tipologia e estejam no Bloco A; confirmar frações/planta." },
        { reference: "MUDDA.0007M2DP.86", type: "T2", area: "93,52 m²", price: "260.000 EUR", state: "Em construção (estado a reconfirmar)", completionClaim: "Julho de 2026 — prazo já decorrido na data desta auditoria", location: "Santa Maria, cerca de 2 minutos a pé da praia e do Pontão", source: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1268999", note: "A página ainda descreve obra em construção e prazo de conclusão passado; não assumir que a obra está concluída nem que a oferta permanece disponível." },
        { reference: "MUDDA.0033E.86", type: "T0 / Studio", area: "31 m²", price: "99.000 EUR", state: "Em construção", project: "Sabura Residence", location: "Avenida dos Hotéis, Santa Maria; cerca de 8 minutos a pé da praia", source: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1291420", note: "Referência individual do anúncio; não inferir a quantidade de studios ou unidades do empreendimento." },
        { reference: "MUDDA.0032AH.86", type: "T1", area: "63,92 m²", price: "99.000 EUR (119.000 EUR anterior riscado)", state: "Em construção", floor: "3.º andar", project: "Empreendimento de 40 apartamentos T1/T2, duas ruas atrás do Centro de Saúde", source: "https://www.mudda.me/pt-PT/Imovel/Compra/Apartamento/-/-/-/1289640", note: "Oferta adicional com referência e área próprias face a MUDDA.0032S.86, já registada; preço anterior riscado é revisão da mesma oferta, não uma segunda ficha." }
      ],
      reconciliation: {
        currentCandidateFileExactReferenceMatches: 0,
        crossPhaseAuditExactReferenceMatches: 0,
        phaseTwoAuditExactReferenceMatches: 0,
        islandsReconciliationExactReferenceMatches: 0,
        historical41FichasCrosswalkExactReferenceMatches: 0,
        newFichaOpportunitiesIdentified: 5,
        confirmedNewUniquePhysicalProperties: 0,
        historical299Comparison: "Pendente — a lista-mãe original dos 299 não foi recuperada.",
        availability: "Não confirmada; reconfirmar com a agência antes de apresentar como disponível."
      },
      qualityNotes: [
        "0035E e 0035D partilham área e tipologia, mas referências e pisos diferem; não fundir sem plantas ou frações.",
        "0032AH integra o projeto de 40 apartamentos já conhecido; registar a referência individual sem multiplicar o total do projeto.",
        "0007M2DP tem um prazo de conclusão anunciado que já passou; estado da obra e preço carecem de confirmação atual.",
        "0034G não tem preço indicado e não deve ser ligada ao Edifício Art II por semelhança do código.",
        "Nenhuma das cinco referências prova, por si só, novidade cadastral face aos 299 históricos."
      ],
      decision: "Registar cinco novas oportunidades de ficha com as respetivas referências e URLs, mantendo projetos agrupados e divergências explícitas. Não alterar o total histórico 299 nem o contador de imóveis físicos confirmados."
    },
    {
      id: "SAL-09",
      project: "Ofertas Overseas Cape Verde — Santa Maria, Sal, Ponta Preta e Algodoeiro",
      classification: "6_new_ficha_opportunities_identified_plus_3_possible_cross_listing_links",
      evidence: "Seis referências individuais Overseas foram verificadas e não aparecem nos cinco ficheiros internos consultados. Também foram encontradas três ligações de projeto/possível duplicação que não devem gerar novas fichas líquidas automaticamente.",
      additionalIndividualReferences: [
        { reference: "ID_123", type: "T1", area: "73,61 m²", price: "135.200 EUR", project: "Sal & Sol Apartments, Bloco A, rés-do-chão, apartamento 01 — Law", state: "Disponível segundo tabela datada de agosto de 2026; reconfirmar", source: "https://www.overseascapeverde.com/en/property-detail/apartment-portim%C3%A3o-property-housing-residential-sale/890046" },
        { reference: "ID_124", type: "T2", area: "110,75 m²", price: "187.200 EUR", project: "Sal & Sol Apartments, Bloco B, rés-do-chão, apartamento 02 — Left", state: "Disponível segundo tabela datada de agosto de 2026; reconfirmar", source: "https://www.overseascapeverde.com/en/property-detail/apartment-sal-nossa-senhora-das-dores-for-sale-2-bedrooms-110-meters/890392" },
        { reference: "ID_031", type: "T2", area: "77,64 m² interior + 9,71 m² varanda; 87,56 m² indicados na página", price: "260.000 EUR", project: "Projeto residencial à entrada de Santa Maria, 2.º piso, frente, vista mar; nome do edifício não identificado", source: "https://www.overseascapeverde.com/en/detalhe-propriedade/novo-apartamento-t2-com-vista-mar-%C3%A0-venda-santa-maria-ilha-do-sal-apartamento-%C3%A0-venda-em-santa-maria-apartamento-com-dois-quartos-na-ilha-do-sal/802648" },
        { reference: "ID_033", type: "T2", area: "92,31 m² interior + 5,60 m² varanda; 97,91 m² total indicado", price: "240.000 EUR", project: "Projeto residencial à entrada de Santa Maria, apartamento traseiro; nome do edifício não identificado", source: "https://www.overseascapeverde.com/en/detalle-propiedad/nuevo-apartamento-de-2-dormitorios-con-balcon-en-venta-en-santa-maria-isla-de-sal/803456" },
        { reference: "ID_161", type: "T0 / Studio", area: "54,30 m² interior + 13,89 m² varanda = 68,19 m² total", price: "79.950 EUR", project: "SOL by Meliá Dunas Family Fun, Bloco 12, 2.º andar, Algodoeiro, Santa Maria", source: "https://www.overseascapeverde.com/detalhe-propriedade/ilha-do-sal-sal/919114", costs: "Condomínio 198 EUR/mês; IUP 325 EUR/ano" },
        { reference: "ID_162", type: "T2", area: "121,92 m²", price: "135.000 EUR", project: "Raphis / Vila Verde, Bloco H, Fração CD, rés-do-chão, Ponta Preta, Santa Maria", source: "https://www.overseascapeverde.com/detalhe-propriedade/apartamento-t2-sem-mobilia-ponta-preta-santa-maria-ilha-do-sal/919154", identity: "A página identifica Bloco H, Fração CD; é a evidência de unidade mais forte neste grupo." }
      ],
      groupedProjectSchedule: {
        project: "Sal & Sol Apartments",
        sourceReference: "ID_123 / projeto com lista de preços",
        totalUnitsInSchedule: 20,
        statusDate: "Agosto de 2026",
        statusSnapshot: "13 unidades assinaladas como disponíveis e 7 reservadas no quadro publicado nessa data; não representa disponibilidade atual.",
        decision: "Manter o projeto agrupado. Apenas ID_123 e ID_124 entram como duas oportunidades individualizadas, pois têm referência de anúncio, bloco, piso e posição próprios. Não criar 20 fichas com base apenas na tabela."
      },
      possibleDuplicateAndProjectLinks: [
        { externalReference: "ID_053", source: "https://www.overseascapeverde.com/pt/detalle-propiedad/apartamentos-de-1-dormitorio-en-salinas-residence-en-santa-maria-isla-de-sal/813085", description: "T1 no Salinas Residence, 49,28 m², 145.600 EUR; apresenta uma gama de T1 de 49,28 a 52,68 m².", internalCandidates: ["MUDDA.0026Z.86", "MUDDA.0026AC.86"], classification: "possible_duplicate", reason: "Mesmo empreendimento e área de 49,28 m², mas preço, gama de áreas e identificação de bloco/fração não coincidem. Não fundir." },
        { externalReference: "ID_054", source: "https://www.overseascapeverde.com/en/list?page=8", description: "T2 no Salinas Residence, 101,91 m² interiores / 110,11 m² total, desde 268.000 EUR.", internalCandidates: ["MUDDA.0026AB.86"], classification: "possible_duplicate", reason: "Empreendimento e área total aproximam-se; o preço e a área interior diferem. Confirmar bloco/fração e planta." },
        { externalReference: "ID_138", source: "https://www.overseascapeverde.com/pt/detalle-propriedad/ilha-do-sal-sal/898338", description: "Sabura Residence, portefólio de T0 com áreas indicadas entre 31,29 e 45,90 m², preços desde 99.000 EUR.", internalCandidates: ["MUDDA.0033E.86"], classification: "possible_project_overlap", reason: "Mesmo empreendimento, preço de entrada semelhante e área mínima próxima de 31 m²; ID_138 é página de projeto/gama, não identifica a fração específica de MUDDA.0033E.86." }
      ],
      reconciliation: {
        currentCandidateFileExactReferenceMatches: 0,
        crossPhaseAuditExactReferenceMatches: 0,
        phaseTwoAuditExactReferenceMatches: 0,
        islandsReconciliationExactReferenceMatches: 0,
        historical41FichasCrosswalkExactReferenceMatches: 0,
        newFichaOpportunitiesIdentified: 6,
        possibleCrossListingLinks: 3,
        confirmedNewUniquePhysicalProperties: 0,
        historical299Comparison: "Pendente — a lista-mãe original dos 299 não foi recuperada."
      },
      qualityNotes: [
        "ID_123 e ID_124 pertencem ao mesmo empreendimento Sal & Sol, mas são unidades comerciais individualizadas em blocos/posições diferentes.",
        "O quadro de 20 unidades Sal & Sol informa estados em agosto de 2026; os 13 estados 'disponível' são históricos e exigem confirmação atual.",
        "ID_031 e ID_033 parecem pertencer a um projeto à entrada de Santa Maria; mantê-los separados pelas áreas, posição frente/traseira e preços, mas sem afirmar frações confirmadas.",
        "ID_053 e ID_054 são páginas de gama/projeto Salinas Residence; são possíveis sobreposições com referências MUDDA, não duplicados confirmados.",
        "ID_138 é página de gama Sabura Residence e não prova que a unidade MUDDA.0033E seja exatamente a mesma fração.",
        "ID_162 identifica Raphis, Bloco H, Fração CD; não assumir comodidades ou condomínio Vila Verde além do que a ficha de unidade confirma.",
        "ID_161 discrimina área interior e varanda; preservar total de 68,19 m² sem confundir com área interior.",
        "ID_161: a página individual detalhada classifica o imóvel como T0, mas versões da listagem/índice apresentam T1; manter T0 provisoriamente e sinalizar a divergência de tipologia para confirmação documental.",
        "ID_162: uma página chama o empreendimento Vila Verde/Raphis e outra ficha de certidão destaca apenas Raphis; preservar ambos os nomes e a identificação firme Bloco H, Fração CD, sem inferir outros dados do condomínio."
      ],
      decision: "Registar seis oportunidades individuais com as referências Overseas, manter três relações como possíveis sobreposições/projeto, e não criar fichas para todas as unidades do quadro Sal & Sol. Não alterar o total histórico 299 nem o número de propriedades físicas confirmadas."
    }
  ],

    {
      id: "SAL-10",
      project: "Ofertas Overseas Cape Verde — Santa Maria, Ponta Preta, Fragata e Viveiro Golf Resort, Sal",
      classification: "10_individual_ficha_opportunities_identified",
      evidence: "Dez referências individuais Overseas foram verificadas e não aparecem por referência exata nem como a mesma oferta nos cinco ficheiros internos consultados. Foram registadas relações de projeto/localidade separadas, sem fusão automática. Quatro são lotes identificados por códigos próprios dentro do Viveiro Golf Resort; mantêm-se como quatro oportunidades de parcela, ligadas ao mesmo empreendimento. A ausência de correspondência nos ficheiros de trabalho não prova novidade face à lista-mãe histórica de 299.",
      additionalIndividualReferences: [
        { reference: "ID_163", type: "T3", area: "122 m² área coberta + jardim privativo de 69 m²", price: "235.000 EUR", project: "Dajsdal / Moradias Djad’Sal, ala norte, primeira unidade de oeste para este; Ponta Preta, Santa Maria", source: "https://www.overseascapeverde.com/detalhe-propriedade/ilha-do-sal-sal/922220", secondarySource: "https://www.properstar.pt/anuncio/122670561", note: "Página de detalhe descreve 122 m² cobertos e jardim de 69 m²; a listagem resumida mostra 69 m², provável área de jardim/terreno. Não substituir a área coberta por 69 m². MUDDA.0046.86 é T2 de 101,98 m² no mesmo conjunto/nome de desenvolvimento; manter ligação de projeto, não fundir." },
        { reference: "ID_158", type: "T2 mobilado", area: "109,43 m²", price: "149.000 EUR", alternatePrice: "152.000 EUR em versões de listagem", project: "Altriplex, Vila Verde / Ponta Preta, Santa Maria, 1.º andar", source: "https://www.overseascapeverde.com/property-detail/ilha-do-sal-sal/918421", note: "A página individual indica 149.000 EUR; listagens/carteiras mais antigas mostram 152.000 EUR. Não fundir com ID_162: este identifica Raphis, Bloco H, Fração CD, e Altriplex é a designação específica desta oferta." },
        { reference: "ID_157", type: "T2", area: "84,74 m² interior + 18,51 m² varandas = 103,25 m² total", price: "147.000 EUR", alternatePrice: "156.000 EUR em versão portuguesa/listagem", project: "Meliá Dunas Beach Resort & Spa, apartamento 613, fração AJ, Bloco 7, 2.º andar, Santa Maria", source: "https://www.overseascapeverde.com/en/property-detail/two-bedroom-apartment-for-sale-melia-tortuga-beach-resort-spa/918353", secondarySource: "https://www.overseascapeverde.com/detalle-propiedad/ilha-do-sal-sal/918353", note: "As páginas inglesa e portuguesa apresentam preços diferentes para a mesma referência, apartamento, fração, bloco e área. Tratar como uma só oferta com preço por confirmar; não confundir com SOL by Meliá Dunas Family Fun / ID_161." },
        { reference: "ID_160", type: "Terreno urbano", area: "150 m²", price: "70.000 EUR", alternatePrice: "90.000 EUR em resultado/listagem recente", project: "Fragata, Santa Maria; certidão indica habitação, comércio e/ou serviços", source: "https://www.overseascapeverde.com/detalhe-propriedade/terreno-para-venda-150-m-fragata-santa-maria/918830", note: "Página de detalhe indica 70.000 EUR e potencial até 600 m² de construção, sujeito a confirmação urbanística; uma listagem indexada apresenta 90.000 EUR. Não escolher um valor sem confirmação da agência." },
        { reference: "ID_159", type: "Moradia T3", area: "Estimativa das plantas: 140–155 m² interiores; 238–276 m² incluindo terraços/varandas", price: "235.000 EUR", project: "Vila Verde, Santa Maria; moradia de dois pisos e terraço de cobertura", source: "https://www.overseascapeverde.com/detalhe-propriedade/ilha-do-sal-sal/918461", note: "A área é estimada a partir de plantas, não uma área oficial única. As plantas mostram até quatro divisões potencialmente utilizáveis como quartos, embora o anúncio seja T3. Venda no estado atual, sem mobiliário, com obras a cargo do comprador. Localidade ampla Vila Verde não prova identidade com apartamentos ID_158/ID_162." },
        { reference: "ID_154", type: "Terreno urbano", area: "225,15 m²", price: "295.000 EUR", project: "Praia António Sousa, Lote n.º 19-G, Santa Maria", source: "https://www.overseascapeverde.com/pt/detalhe-propriedade/lote-de-terreno-para-venda-em-praia-antonio-sousa-santa-maria-ilha-do-sal/910322", note: "Valor patrimonial indicado de 6.000.000 CVE; parâmetros publicados: 75% de ocupação, índice 2,25 e rés-do-chão + 2 pisos, sujeitos a confirmação municipal. Não confundir com o candidato Marco Polo T0 na mesma zona: natureza e área são diferentes." },
        { reference: "ID_164", type: "Terreno / lote R7", area: "1.000 m²", price: "300.000 EUR", project: "Viveiro Golf Resort, Santa Maria, lote R7", source: "https://www.overseascapeverde.com/property-detail/terreno-localizacao-privilegiada-sal-santa-maria-golfe/923729", note: "Lote individual identificado como R7. Manter ligado ao conjunto de lotes Viveiro, sem contar o empreendimento como outra propriedade." },
        { reference: "ID_165", type: "Terreno / lote R16", area: "1.186 m²", price: "355.800 EUR", project: "Viveiro Golf Resort, Santa Maria, lote R16", source: "https://www.overseascapeverde.com/detalhe-propriedade/ilha-do-sal-sal/923788", note: "Lote individual identificado como R16; manter separado de R7, R17 e R23." },
        { reference: "ID_166", type: "Terreno / lote R17", area: "3.458 m²", price: "1.037.400 EUR", project: "Viveiro Golf Resort, Santa Maria, lote R17", source: "https://www.overseascapeverde.com/detalhe-propriedade/terreno-localizacao-privilegiada-sal-santa-maria-golfe/923792", note: "Lote individual identificado como R17; manter separado dos restantes lotes com referências e áreas próprias." },
        { reference: "ID_167", type: "Terreno / lote R23", area: "1.012 m²", price: "303.600 EUR", project: "Viveiro Golf Resort, Santa Maria, lote R23", source: "https://www.overseascapeverde.com/property-detail/land-prime-location-sal-santa-maria-golf/923794", note: "Lote individual identificado como R23; manter separado de R7, R16 e R17." }
      ],
      projectAndLocalityLinks: [
        { references: ["ID_163", "MUDDA.0046.86"], classification: "same_development_distinct_offer_types", reason: "Dajsdal/Moradias Djad’Sal; ID_163 é T3 com 122 m² cobertos e jardim de 69 m², enquanto MUDDA.0046.86 é T2 de 101,98 m². Ligar ao projeto, não fundir." },
        { references: ["ID_158", "ID_162"], classification: "same_broad_locality_distinct_specific_identifiers", reason: "Ambos são anunciados em Vila Verde/Ponta Preta, mas ID_158 identifica Altriplex, 1.º andar, 109,43 m²; ID_162 identifica Raphis, Bloco H, Fração CD, rés-do-chão, 121,92 m². Manter separados." },
        { references: ["ID_159", "ID_158", "ID_162"], classification: "locality_overlap_only", reason: "ID_159 é uma moradia T3 em Vila Verde sem morada/fração recuperada; os outros são apartamentos. A localidade ampla não prova identidade ou mesmo empreendimento." },
        { references: ["ID_164", "ID_165", "ID_166", "ID_167"], classification: "distinct_parcels_same_development", reason: "Quatro códigos de lote distintos (R7, R16, R17, R23), cada um com área e preço próprios. Manter quatro oportunidades de parcela ligadas ao Viveiro Golf Resort; não as fundir nem inferir o número total de lotes do projeto." }
      ],
      reconciliation: {
        currentCandidateFileExactReferenceMatches: 0,
        crossPhaseAuditExactReferenceMatches: 0,
        phaseTwoAuditExactReferenceMatches: 0,
        islandsReconciliationExactReferenceMatches: 0,
        historical41FichasCrosswalkExactReferenceMatches: 0,
        descriptiveCandidateMatches: 0,
        newFichaOpportunitiesIdentified: 10,
        confirmedNewUniquePhysicalProperties: 0,
        historical299Comparison: "Pendente — a lista-mãe original dos 299 não foi recuperada.",
        availability: "Não confirmada; todos os preços e estados devem ser reconfirmados com a agência."
      },
      qualityNotes: [
        "ID_163: usar 122 m² de área coberta e 69 m² de jardim; a página de listagem resume 69 m², enquanto a descrição detalhada discrimina as duas áreas.",
        "ID_157: 147.000 EUR e 156.000 EUR aparecem em versões diferentes da página; é uma única oferta, apartamento 613 / fração AJ.",
        "ID_158: 149.000 EUR na página individual e 152.000 EUR em listagens de carteira; preservar a divergência.",
        "ID_160: 70.000 EUR no detalhe e 90.000 EUR numa listagem indexada; confirmar antes de usar preço.",
        "ID_159: área derivada de plantas é estimativa; tipologia T3 do anúncio e possível quarta divisão não devem ser harmonizadas por inferência.",
        "ID_164–ID_167: os lotes R7, R16, R17 e R23 são parcelas individualizadas no mesmo empreendimento, não quatro duplicados nem um lote agregado.",
        "Nenhuma das dez referências prova, por si só, novidade cadastral face à lista histórica dos 299."
      ],
      decision: "Adicionar dez oportunidades à fila interna de investigação e quatro ligações de projeto/localidade, mantendo as referências individualizadas e as divergências explícitas. Não alterar o total histórico 299 nem o número de propriedades físicas confirmadas."
    },

    {
      id: "SAL-11",
      project: "Overseas Cape Verde — Vila Verde Resort, Meliá Dunas, centro de Santa Maria e Palmarejo Grande",
      classification: "12_new_ficha_opportunities_plus_3_possible_duplicate_reviews",
      evidence: "Foram identificadas doze oportunidades individualizadas a partir de dez referências de anúncio: cinco apartamentos T3 com códigos próprios dentro do anúncio agrupado ID_145, três ofertas individuais adicionais em Vila Verde/Meliá Dunas (IDs 149, 148 e 147), um terreno urbano, dois penthouses no centro de Santa Maria e um hotel em funcionamento. Três outras referências (ID_146, ID_153 e ID_110) ficam em revisão como possíveis duplicados de registos já existentes. A lista-mãe dos 299 continua indisponível.",
      additionalIndividualReferences: [
        { reference: "ID_149", type: "Penthouse T2", area: "125 m²", price: "140.000 EUR", project: "Vila Verde Resort, Ponta Preta, Santa Maria; distribuição por três pisos", source: "https://www.overseascapeverde.com/property-detail/ilha-do-sal-sal/907632", note: "Dois quartos, três casas de banho, terraços e cobertura. Oferta individual, sem bloco/fração recuperado. Manter separada de ID_158 (Altriplex, 1.º andar, 109,43 m²) e das restantes penthouses do resort." },
        { reference: "ID_148", type: "Penthouse T3", area: "162 m²", price: "170.000 EUR", project: "Vila Verde Resort, Ponta Preta, Santa Maria; vários pisos e terraços privativos", source: "https://www.overseascapeverde.com/property-detail/ilha-do-sal-sal/907631", note: "Anúncio indica três quartos e três casas de banho. O texto refere uma série limitada de três unidades e, noutro ponto, sete unidades; preservar a contradição e não multiplicar por nenhuma das quantidades." },
        { reference: "ID_147", type: "Apartamento T1", area: "52,39 m² interior + 4,32 m² terraço = 56,71 m² total", price: "98.000 EUR", project: "Meliá Dunas Beach Resort & Spa, Ponta Preta, Santa Maria", source: "https://www.overseascapeverde.com/pt/detalhe-propriedade/apartamento-t1-com-terraco-privativo-no-melia-dunas-beach-resort-spa-ilha-do-sal-cabo-verde/907630", note: "T1 individual; não fundir com ID_110/ID_161, que têm 13,89 m² de terraço e área total próxima de 68 m², nem com ID_157 (T2, fração AJ, Bloco 7)." },
        { reference: "ID_145:C04B", type: "Apartamento T3", area: "129 m²", price: "150.000 EUR", project: "Vila Verde Resort, rés-do-chão, unidade C04B", source: "https://www.overseascapeverde.com/property-detail/ilha-do-sal-sal/907581", note: "Uma das cinco unidades discriminadas no anúncio-mãe ID_145; manter código próprio e não adicionar o anúncio-mãe como sexto imóvel." },
        { reference: "ID_145:C04J", type: "Apartamento T3", area: "129 m²", price: "150.000 EUR", project: "Vila Verde Resort, rés-do-chão, unidade C04J", source: "https://www.overseascapeverde.com/property-detail/ilha-do-sal-sal/907581", note: "Uma das cinco unidades discriminadas no anúncio-mãe ID_145; código diferente de C04B, mas confirmar fração/planta individual antes de publicação." },
        { reference: "ID_145:C04-J1", type: "Apartamento T3", area: "134 m²", price: "150.000 EUR", project: "Vila Verde Resort, 1.º andar, unidade C04-J1", source: "https://www.overseascapeverde.com/property-detail/ilha-do-sal-sal/907581", note: "Unidade identificada por código e piso no anúncio-mãe ID_145." },
        { reference: "ID_145:C04-J2", type: "Apartamento T3", area: "134 m²", price: "150.000 EUR", project: "Vila Verde Resort, 2.º andar, unidade C04-J2", source: "https://www.overseascapeverde.com/property-detail/ilha-do-sal-sal/907581", note: "Unidade identificada por código e piso no anúncio-mãe ID_145." },
        { reference: "ID_145:C04-F3", type: "Apartamento T3", area: "134 m²", price: "150.000 EUR", project: "Vila Verde Resort, 3.º andar, unidade C04-F3", source: "https://www.overseascapeverde.com/property-detail/ilha-do-sal-sal/907581", note: "Unidade identificada por código e piso no anúncio-mãe ID_145." },
        { reference: "ID_144", type: "Terreno urbano", area: "3.000,13 m²", price: "2.500.000 EUR", project: "Entrada de Santa Maria, nas imediações do projeto Oasis, Ilha do Sal", source: "https://www.overseascapeverde.com/detalle-propiedad/ilha-do-sal-sal/906039", note: "Uso indicado residencial, comercial e/ou serviços; configuração publicada rés-do-chão + 2 pisos e altura de beiral 10,5 m. Confirmar limites, plano urbanístico e se o terreno coincide com qualquer parcela do desenvolvimento Oasis; não presumir." },
        { reference: "ID_143", type: "Hotel em funcionamento / imóvel comercial", area: "920 m² (área indicada no anúncio; natureza exata não discriminada)", price: "1.300.000 EUR", project: "Hotel Porta do Vento, Rua/Avenida João de Deus Maximiano, Santa Maria, Sal", source: "https://www.overseascapeverde.com/pt/property-detail/ilha-do-sal-sal/902049", note: "15 quartos com casa de banho privativa e 37 camas; inclui restaurante e bar. Oferta combina imóvel e negócio operacional. O anúncio refere licenças em vigor e ausência de hipotecas/dívidas; confirmar documentação, licenças, equipa, reservas e estado atual antes de qualquer conclusão." },
        { reference: "ID_152", type: "Penthouse T2", area: "248,61 m² total indicado; 72,98 m² interiores descritos; 7,91 m² varandas; 86,83 m² cobertura com terraço/piscina", price: "625.000 EUR", project: "Rua Amílcar Cabral, centro de Santa Maria, Sal", source: "https://www.overseascapeverde.com/pt/property-detail/luxury-t2-penthouse-with-private-rooftop-terrace-and-swimming-pool-%E2%80%93-in-the-heart-of-santa-maria-sal-island/909944", note: "O cabeçalho da página apresenta 80,89 m² para uma área intermédia, enquanto o detalhe soma 72,98 m² de espaços interiores; preservar ambas as indicações. Não confundir com ID_151: tipologia, áreas e terraço são diferentes, embora ambos estejam na Rua Amílcar Cabral." },
        { reference: "ID_151", type: "Penthouse T4", area: "228,86 m² total indicado; 163,35 m² interiores; 121,51 m² de espaços exteriores na cobertura", price: "775.000 EUR", project: "Rua Amílcar Cabral, centro de Santa Maria, Sal; edifício indicado com cinco pisos", source: "https://www.overseascapeverde.com/detalhe-propriedade/ilha-do-sal-sal/909933", note: "Quatro quartos e escritório independente. O total do cabeçalho (228,86 m²) não corresponde à soma dos interiores e exteriores descritos; preservar as áreas por categoria. Sem número de fração/bloco." }
      ],
      possibleDuplicateReferences: [
        { reference: "ID_146", possibleMatch: "ID_159", classification: "possible_duplicate", reason: "Ambas as páginas anunciam moradia T3 no Vila Verde Resort por 235.000 EUR, em dois pisos. ID_146 informa 169 m²; ID_159 tem área estimada a partir de plantas e descrição de dois pisos. Sem fração, planta comparável ou fotos verificadas, não criar uma segunda oportunidade nem fundir." },
        { reference: "ID_153", possibleMatch: "CV-IMO-SANTIAGO-PRAIA-PALMAREJO-GRANDE-T3-128", classification: "possible_duplicate", reason: "Ambos são T3 em Palmarejo Grande; ID_153 indica 142 m² e 157.348 EUR num empreendimento de quatro blocos, enquanto o candidato existente indica 128 m² e 13.000.000 CVE. Diferença de área/preço impede confirmação, mas localização e tipologia justificam comparação de fotos, bloco e fração." },
        { reference: "ID_110", possibleMatch: "ID_161", classification: "possible_duplicate", reason: "ID_110 T1 indica 54,87 m² interiores + 13,89 m² terraço = 68,76 m², €89.000; ID_161 indica 54,30 m² interiores + 13,89 m² varanda = 68,19 m², €79.950, e identifica Bloco 12, 2.º andar. O ID_110 lista ID_161 entre propriedades semelhantes. Forte proximidade de áreas e terraço, mas tipologia/nome do resort e falta de fração em ID_110 impedem confirmação." }
      ],
      projectAndUnitRelationships: [
        { references: ["ID_145:C04B", "ID_145:C04J", "ID_145:C04-J1", "ID_145:C04-J2", "ID_145:C04-F3"], classification: "five_individually_coded_units_one_parent_listing", reason: "O anúncio-mãe ID_145 oferece cinco T3 com códigos, pisos e áreas: dois no rés-do-chão com 129 m² e três em pisos superiores com 134 m². Registar cinco unidades; não contar ID_145 como uma sexta propriedade nem inferir disponibilidade atual." },
        { references: ["ID_151", "ID_152"], classification: "same_street_possible_same_building_distinct_penthouse_offers", reason: "Ambos se situam na Rua Amílcar Cabral e são penthouses, mas T4/228,86 m²/€775k e T2/248,61 m²/€625k, com terraços diferentes. Manter como ofertas distintas sem afirmar número de fração ou edifício comum." },
        { references: ["ID_148", "ID_149", "ID_158", "ID_162"], classification: "same_resort_or_broad_vila_verde_area_distinct_unit_offers", reason: "Penthouse T3, penthouse T2, apartamento Altriplex e unidade Raphis Bloco H são ofertas distintas por tipologia/área/identificação. Não inferir número de unidades do resort." },
        { references: ["ID_147", "ID_157", "ID_110", "ID_161"], classification: "melia_dunas_related_listings_reviewed", reason: "Referências Meliá Dunas no mesmo resort/complexo; ID_110 pode ser ID_161, mas ID_147 (T1 56,71 m²) e ID_157 (T2 103,25 m²) têm tipologias e áreas diferentes. Não fundir por nome do resort." }
      ],
      reconciliation: {
        currentCandidateFileExactReferenceMatches: 0,
        crossPhaseAuditExactReferenceMatches: 0,
        phaseTwoAuditExactReferenceMatches: 0,
        islandsReconciliationExactReferenceMatches: 0,
        historical41FichasCrosswalkExactReferenceMatches: 0,
        descriptiveCandidateMatches: 0,
        newFichaOpportunitiesIdentified: 12,
        possibleDuplicateReviews: 3,
        confirmedNewUniquePhysicalProperties: 0,
        historical299Comparison: "Pendente — a lista-mãe original dos 299 não foi recuperada.",
        availability: "Não confirmada; confirmar preços, disponibilidade, frações e licenças diretamente com a agência."
      },
      qualityNotes: [
        "ID_145 é uma página agrupadora de cinco unidades com códigos próprios; contar as cinco unidades, não a página como sexta unidade.",
        "ID_148 apresenta divergência interna sobre a série limitada: três unidades num trecho e sete noutro; não multiplicar.",
        "ID_151 e ID_152 partilham a Rua Amílcar Cabral, mas não têm fração identificada; manter ofertas separadas.",
        "ID_152 tem divergência entre 80,89 m² no cabeçalho e 72,98 m² de interiores no detalhe; preservar ambos.",
        "ID_153 permanece possível sobreposição com T3 de 128 m² já registado em Palmarejo Grande.",
        "ID_146 pode ser a mesma moradia T3 de 235.000 EUR que ID_159; aguardar comparação de plantas, fotografias e fração.",
        "ID_110 pode corresponder a ID_161; a área e terraço são quase iguais, mas tipologia e designação do resort divergem.",
        "ID_143 é uma operação comercial hoteleira juntamente com o imóvel; não separar hotel, restaurante e bar como propriedades distintas."
      ],
      decision: "Adicionar doze unidades/oportunidades individualizadas à fila interna, preservar três possíveis duplicados em revisão e manter todas as referências do empreendimento ligadas sem multiplicação indevida. Não alterar o total histórico 299 nem o número de propriedades físicas confirmadas."
    },
  aggregateControls: {
    phaseOneNewFichas: 5,
    phaseTwoNewFichas: 35,
    crossPhaseReviewClusters: 22,
    crossPhaseConfirmedSyndicationGroups: 1,
    sourceRecoveryNewFichaOpportunities: 62,
    sourceRecoveryConfirmedNewUniquePhysicalProperties: 0,
    candidateReferenceLinksAdded: 9,
    newFichasAfterCrossPhaseDeduplication: null,
    confirmedNewUniquePhysicalProperties: 0,
    historicalBaseline299: 299,
    historical299ListRecovered: false,
    publicListingsCreated: 0,
    supabaseMutations: 0,
    automaticMerges: 0,
    note: "O valor null é intencional: ainda não é tecnicamente defensável publicar um total transversal líquido enquanto a lista-mãe dos 299 e as frações de vários empreendimentos não forem recuperadas."
  },
  nextActions: [
    "Rever os 22 grupos de cruzamento com fotografias, endereços completos, referências de fração e fontes primárias.",
    "Confrontar as 62 oportunidades de ficha identificadas em SAL-05 a SAL-11 com a lista-mãe histórica quando for recuperada.",
    "Resolver os candidatos do Registo Mestre v2 e os 71 códigos internos sem confundir referências de agência com imóveis físicos.",
    "Recuperar a lista-mãe original dos 299 para fechar a reconciliação histórica.",
    "Só depois calcular o total líquido de novas fichas e, separadamente, o total de novos imóveis físicos confirmados."
  ]
} as const;
