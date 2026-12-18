/**
 * Independent agency/promoter offer records for CaboVerde Conecta research.
 *
 * Commercial rule: the same physical property may legitimately have multiple
 * offers from different agencies/promoters. Never suppress an offer only because
 * another company advertises the same property. Each offer belongs to its source
 * company and must retain its own price, description, contact and availability.
 *
 * These are research candidates, NOT public listings. Verify permission to publish,
 * current availability, company identity and listing details before onboarding.
 */

export type AgencyPropertyOffer = {
  id: string;
  company: string;
  companyRole: "Imobiliária" | "Promotor imobiliário";
  island: string;
  municipality: string;
  locality: string;
  category: string;
  type: string;
  price: string;
  area: string;
  rooms: string;
  bathrooms: string;
  description: string;
  availability: string;
  sourceUrl: string;
  sourceReference: string;
  companyContact: string;
  notes: string;
};

export const agencyPropertyOffers: AgencyPropertyOffer[] = [
  {
    id: "CV-OFFER-IMOBISOL-000384",
    company: "Imobisol",
    companyRole: "Imobiliária",
    island: "Santiago",
    municipality: "Praia",
    locality: "Palmarejo, perto da Avenida Santiago / Meu Super",
    category: "Comercial",
    type: "Espaço comercial open-space",
    price: "11.900.000 CVE",
    area: "102 m²",
    rooms: "",
    bathrooms: "1",
    description: "Espaço comercial com duas fachadas, boa iluminação e ventilação cruzada, copa e sala em pladur, WC com duche e porta ampla em vidro e alumínio.",
    availability: "Anunciado para venda; confirmar disponibilidade",
    sourceUrl: "https://www.imobisolproperties.com/pt/properties/espaco-comercial-com-102m2-no-centro-de-palmarejo-a-venda-8pbxv",
    sourceReference: "Imobisol ref. 000384",
    companyContact: "+238 994 91 27",
    notes: "Oferta individual da Imobisol. Não fundir com outros espaços comerciais da mesma zona; confirmar fração e documentação."
  },
  {
    id: "CV-OFFER-IMOBISOL-000381",
    company: "Imobisol",
    companyRole: "Imobiliária",
    island: "Santiago",
    municipality: "Praia",
    locality: "Achada Grande Trás, em frente à Toyota / Caetano",
    category: "Terreno",
    type: "Dois lotes de terreno anunciados em conjunto",
    price: "33.000.000 CVE",
    area: "1.800 m² no total; dois lotes de 900 m²",
    rooms: "",
    bathrooms: "",
    description: "Dois lotes com acesso fácil e potencial indicado para construção residencial ou comercial.",
    availability: "Anunciado para venda; confirmar se os dois lotes continuam disponíveis e se podem ser vendidos separadamente",
    sourceUrl: "https://www.imobisolproperties.com/pt/properties/vende-se-2-lotes-de-900m-achada-grande-traz-e067b",
    sourceReference: "Imobisol ref. 000381",
    companyContact: "+238 994 91 27",
    notes: "Uma oferta agrupada de dois lotes, não criar automaticamente duas publicações. Outras empresas podem anunciar o mesmo terreno com fichas próprias."
  },
  {
    id: "CV-OFFER-IMOBISOL-000374",
    company: "Imobisol",
    companyRole: "Imobiliária",
    island: "Santiago",
    municipality: "Tarrafal",
    locality: "Ponta de Atum",
    category: "Moradia",
    type: "Duplex; tipologia dos quartos não divulgada",
    price: "7.900.000 CVE",
    area: "200 m² de área bruta do lote",
    rooms: "",
    bathrooms: "",
    description: "Duplex situado em Ponta de Atum, num lote de esquina com área bruta indicada de 200 m².",
    availability: "Anunciado para venda; confirmar disponibilidade e área construída",
    sourceUrl: "https://www.imobisolproperties.com/pt/properties/vende-se-duplex-ponta-d-atum-tarrafal-vsocv",
    sourceReference: "Imobisol ref. 000374",
    companyContact: "+238 994 91 27",
    notes: "Não confundir os 200 m² de área bruta do lote com área construída. Pode coincidir com anúncios de outras imobiliárias; manter a oferta Imobisol independente."
  },
  {
    id: "CV-OFFER-IMOBISOL-000373",
    company: "Imobisol",
    companyRole: "Imobiliária",
    island: "Santiago",
    municipality: "Praia",
    locality: "Cidadela",
    category: "Moradia",
    type: "Vivenda duplex T3 com rooftop e piscina",
    price: "38.592.750 CVE",
    area: "600 m² (área indicada no campo principal)",
    rooms: "3",
    bathrooms: "4",
    description: "Vivenda duplex com três suítes, closet e varandas, sala em mezanino, rooftop com piscina, cozinha equipada, jardim frontal, pátio, estacionamento privado, ar condicionado central e aquecimento solar.",
    availability: "Anunciado para venda; confirmar disponibilidade e área exata",
    sourceUrl: "https://www.imobisolproperties.com/pt/properties/vivenda-duplex-t3-com-rooftop-com-piscina-em-cidadela-praia--c90vl",
    sourceReference: "Imobisol ref. 000373",
    companyContact: "+238 994 91 27",
    notes: "A área de 600 m² deve ser confirmada: a página usa esse valor no campo principal sem discriminar área interior/terreno. Manter como anúncio independente mesmo que outra empresa anuncie a mesma moradia."
  },
  {
    id: "CV-OFFER-IMOBISOL-000372",
    company: "Imobisol",
    companyRole: "Imobiliária",
    island: "Santiago",
    municipality: "Praia",
    locality: "Cidadela",
    category: "Apartamento",
    type: "Penthouse duplex T3",
    price: "71.899.990 CVE",
    area: "690 m² no campo principal; descrição refere aprox. 694 m² brutos, 323,69 m² interiores e 370,55 m² varandas/terraços",
    rooms: "3",
    bathrooms: "4",
    description: "Penthouse em dois pisos, três suítes, piscina privativa, terraço panorâmico, deck, home cinema, espaço de ginásio/sauna, duas vagas de estacionamento fechado e arrumos.",
    availability: "Anunciado para venda; confirmar disponibilidade e área contratual",
    sourceUrl: "https://www.imobisolproperties.com/pt/properties/vende-se-penthouse-duplex-luxuoso-em-cova-minhoto-praia-ojsuk",
    sourceReference: "Imobisol ref. 000372",
    companyContact: "+238 994 91 27",
    notes: "Diferença entre 690 m² e aprox. 694 m² na descrição; preservar a divergência. Oferta da Imobisol, independente de eventuais anúncios de terceiros."
  },
  {
    id: "CV-OFFER-IMOBISOL-000370",
    company: "Imobisol",
    companyRole: "Imobiliária",
    island: "Santiago",
    municipality: "Praia",
    locality: "Cova Minhoto",
    category: "Apartamento",
    type: "T3 em condomínio",
    price: "17.500.000 CVE",
    area: "232 m² no campo principal; descrição indica 231,9 m²",
    rooms: "3",
    bathrooms: "2",
    description: "Apartamento T3 com uma suíte, cozinha open-space, varanda com vista mar, piscina, ginásio, espaço infantil, estacionamento, porteiro, videovigilância e gerador.",
    availability: "Anunciado para venda; confirmar disponibilidade",
    sourceUrl: "https://www.imobisolproperties.com/pt/properties/vende-se-apartamento-t3-de-luxo-moderno-com-vista-privilegia-2egle",
    sourceReference: "Imobisol ref. 000370",
    companyContact: "+238 994 91 27",
    notes: "O anúncio indica 232 m² no campo principal e 231,9 m² na descrição. Registar esta oferta como publicação da Imobisol, mesmo se o imóvel também surgir noutra carteira."
  },
  {
    id: "CV-OFFER-IMOBISOL-000369",
    company: "Imobisol",
    companyRole: "Imobiliária",
    island: "Santiago",
    municipality: "Praia",
    locality: "Palmarejo — empreendimento Waves",
    category: "Apartamento",
    type: "T2",
    price: "13.500.000 CVE",
    area: "102 m² no campo principal; descrição indica 102,08 m²",
    rooms: "2",
    bathrooms: "2 no campo principal; descrição inicial refere 1, confirmar",
    description: "Apartamento T2 com uma suíte, sala ampla, cozinha open-space, varanda com vista mar e condomínio com piscina, ginásio, brinquedoteca, sauna e estacionamento.",
    availability: "Anunciado para venda; confirmar disponibilidade e número de casas de banho",
    sourceUrl: "https://www.imobisolproperties.com/pt/properties/vende-se-apartamento-t2-de-luxo-com-vista-para-o-mar-em-palm-upqxq",
    sourceReference: "Imobisol ref. 000369",
    companyContact: "+238 994 91 27",
    notes: "A ficha apresenta discrepância na contagem de casas de banho (campo: 2; texto inicial: 1). Confirmar a fração exata no Waves. Manter como anúncio Imobisol autónomo."
  },
  {
    id: "CV-OFFER-IMOBISOL-000421",
    company: "Imobisol",
    companyRole: "Imobiliária",
    island: "Santiago",
    municipality: "Praia",
    locality: "Achada de Santo António, Rua Cidade do Funchal / Meio Txada, em frente ao Radar",
    category: "Apartamento",
    type: "T3 multiuso",
    price: "Sob consulta",
    area: "135 m²",
    rooms: "3 suítes",
    bathrooms: "3 suítes + lavabo social (confirmar total)",
    description: "Apartamento T3 multiuso com sala de estar e cozinha open-space, sala multiuso, elevador, monitorização e segurança integrada, gás canalizado, estacionamento com arrumos, sistema fotovoltaico e piscina.",
    availability: "Anunciado para venda; confirmar disponibilidade e uso autorizado",
    sourceUrl: "https://www.imobisolproperties.com/pt/properties/vende-se-apartamento-t3-o917f",
    sourceReference: "Imobisol ref. 000421",
    companyContact: "+238 994 91 27",
    notes: "Anúncio específico do lado do edifício; a página também anuncia outra unidade T3 no mesmo endereço (ref. 000420), que deve permanecer separada se corresponder a outra fração."
  },
  {
    id: "CV-OFFER-IMOBISOL-000420",
    company: "Imobisol",
    companyRole: "Imobiliária",
    island: "Santiago",
    municipality: "Praia",
    locality: "Achada de Santo António, Rua Cidade do Funchal / Meio Txada, em frente ao Radar",
    category: "Apartamento",
    type: "T3",
    price: "Sob consulta",
    area: "140 m²",
    rooms: "3",
    bathrooms: "3 suítes + lavabo social (confirmar total)",
    description: "Apartamento T3 no lado direito do edifício, com três quartos em suíte, lavabo social, cozinha moderna, sala open-space e acabamentos modernos.",
    availability: "Anunciado para venda; confirmar disponibilidade e se é fração distinta da ref. 000421",
    sourceUrl: "https://www.imobisolproperties.com/pt/properties/venda-de-partamento-t3-achada-santo-antonio-8wuz5",
    sourceReference: "Imobisol ref. 000420",
    companyContact: "+238 994 91 27",
    notes: "Mesmo edifício/endereço que a ref. 000421, mas página identifica lado direito e área diferente. Manter separada enquanto frações distintas forem plausíveis."
  },
  {
    id: "CV-OFFER-IMOBISOL-000418",
    company: "Imobisol",
    companyRole: "Imobiliária",
    island: "Santiago",
    municipality: "Praia",
    locality: "Lux Tower — primeiro andar direito",
    category: "Apartamento",
    type: "T2",
    price: "12.900.000 CVE",
    area: "103 m²",
    rooms: "2",
    bathrooms: "2",
    description: "Apartamento T2 com suíte, três vistas e boa luz natural, cozinha equipada, despensa, pré-instalação de ar condicionado e condomínio com piscina, espaço gourmet, estacionamento e segurança 24 horas.",
    availability: "Anunciado para venda; confirmar disponibilidade",
    sourceUrl: "https://www.imobisolproperties.com/pt/properties/apartamento-t2-de-luxo-or-lux-tower-0mb3j",
    sourceReference: "Imobisol ref. 000418",
    companyContact: "+238 994 91 27",
    notes: "Unidade identificada como primeiro andar direito da Lux Tower. Não fundir com outros T2 da mesma torre sem confirmar a fração."
  },
  {
    id: "CV-OFFER-MGM-TROPICAL-RETREAT-VILLA-8",
    company: "MGM Cape Verde",
    companyRole: "Promotor imobiliário",
    island: "Boa Vista",
    municipality: "Boa Vista",
    locality: "Estoril, Sal Rei",
    category: "Moradia",
    type: "Moradia independente n.º 8 — T3",
    price: "255.000 EUR + 35.000 EUR para mobiliário/equipamento (290.000 EUR no total)",
    area: "Não divulgada na página consultada",
    rooms: "3",
    bathrooms: "3",
    description: "Moradia em dois pisos, com pátio, pérgulas e piscina privada; entrega mobilada prevista até ao final de março de 2027.",
    availability: "A página do promotor indica a moradia n.º 8 como última unidade disponível; confirmar diretamente",
    sourceUrl: "https://www.mgmcapeverde.net/pt/imoveis-boa-vista/",
    sourceReference: "Projeto Tropical Retreat — moradia 8",
    companyContact: "Contactar MGM Cape Verde através do site oficial",
    notes: "Oferta direta do promotor. O mesmo imóvel pode também ser anunciado por imobiliárias parceiras; cada anúncio de cada empresa deve permanecer visível."
  },
  {
    id: "CV-OFFER-MGM-PEDRA-ENCANTADA",
    company: "MGM Cape Verde",
    companyRole: "Promotor imobiliário",
    island: "Boa Vista",
    municipality: "Boa Vista",
    locality: "Bofareira",
    category: "Moradia / Projeto",
    type: "Projeto de moradias térreas T5 com piscina",
    price: "690.000 EUR por moradia",
    area: "Não divulgada na página consultada",
    rooms: "5 por moradia",
    bathrooms: "3 por moradia",
    description: "Projeto de nove moradias térreas com pátio, pérgula, piscina privada e estacionamento; clubhouse com piscina de 25 m e spa.",
    availability: "5 de 9 moradias indicadas como disponíveis; início de obra previsto para janeiro de 2027 e conclusão em setembro de 2028",
    sourceUrl: "https://www.mgmcapeverde.net/pt/imoveis-boa-vista/",
    sourceReference: "Projeto Pedra Encantada",
    companyContact: "Contactar MGM Cape Verde através do site oficial",
    notes: "Registar como oferta do promotor e projeto com unidades, não como nove anúncios individuais sem referências de fração. Confirmar licenças e cronograma."
  },
  {
    id: "CV-OFFER-MGM-TURQUOISE-BAY",
    company: "MGM Cape Verde",
    companyRole: "Promotor imobiliário",
    island: "Boa Vista",
    municipality: "Boa Vista",
    locality: "Sal Rei",
    category: "Apartamento / Projeto",
    type: "Projeto com 22 estúdios T0 e 19 apartamentos T1",
    price: "Sob consulta",
    area: "Não divulgada na página consultada",
    rooms: "T0 e T1",
    bathrooms: "",
    description: "Projeto de 41 apartamentos em dois edifícios contíguos, um edifício reabilitado e outro de construção nova com receção; a compra em bloco de um ou dos dois edifícios é indicada como possível.",
    availability: "O promotor indica 41 apartamentos; projeto em fase de aprovação na Câmara Municipal",
    sourceUrl: "https://www.mgmcapeverde.net/pt/imoveis-boa-vista/",
    sourceReference: "Projeto Turquoise Bay",
    companyContact: "Contactar MGM Cape Verde através do site oficial",
    notes: "Oferta de projeto ainda em fase de aprovação. Não publicar como unidades concluídas nem multiplicar em 41 anúncios individuais sem referências e confirmação de disponibilidade."
  }
];
