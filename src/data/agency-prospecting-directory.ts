/**
 * Prospecting directory of real-estate agencies and property developers
 * with a public digital presence in Cabo Verde.
 *
 * These are B2B onboarding leads, not endorsements or verified licence records.
 * Before account activation, verify legal identity, current licence where
 * applicable, representative authority, contact details and consent to publish.
 */

export type AgencyProspect = {
  id: string;
  name: string;
  role: "Imobiliária" | "Promotor imobiliário" | "Construtora" | "Portal/agregador";
  knownIslands: string[];
  website: string;
  sourceUrl: string;
  publicFootprint: string;
  onboardingPriority: "Alta" | "Média";
  verification: string;
};

const standardVerification =
  "Lead de prospeção, não validação de licença. Confirmar entidade legal, licença aplicável, representante, contactos e autorização para cada anúncio antes do onboarding.";

export const agencyProspectingDirectory: AgencyProspect[] = [
  {
    id: "CV-AGENCY-CCORE",
    name: "CCore Investments",
    role: "Imobiliária",
    knownIslands: ["Sal", "Boa Vista", "Maio", "Santiago", "São Vicente"],
    website: "https://ccoreinvestments.com/",
    sourceUrl: "https://casacaboverde.com/pt/agents",
    publicFootprint: "Fonte independente acompanha mais de uma centena de anúncios atribuídos à agência em cinco ilhas.",
    onboardingPriority: "Alta",
    verification: "Contactar a empresa e confirmar entidade legal, licença aplicável, autorização para cada anúncio e contactos oficiais."
  },
  {
    id: "CV-AGENCY-NH21",
    name: "NH21 Investment",
    role: "Imobiliária",
    knownIslands: ["Boa Vista", "Santiago"],
    website: "https://nh21investment.com/",
    sourceUrl: "https://casacaboverde.com/pt/agents",
    publicFootprint: "Fonte independente acompanha mais de uma centena de anúncios atribuídos à agência.",
    onboardingPriority: "Alta",
    verification: "Confirmar site oficial, entidade, licença aplicável e autorização para publicação de cada oferta."
  },
  {
    id: "CV-AGENCY-ESTATECV",
    name: "Estate CV",
    role: "Imobiliária",
    knownIslands: ["Santiago", "São Vicente"],
    website: "https://estatecv.com/",
    sourceUrl: "https://casacaboverde.com/pt/agents",
    publicFootprint: "Carteira pública multi-ilha e presença em Santiago e São Vicente.",
    onboardingPriority: "Alta",
    verification: "Confirmar a cobertura atual, entidade licenciada e autorização dos anunciantes."
  },
  {
    id: "CV-AGENCY-TERRA-CV",
    name: "Terra Cabo Verde",
    role: "Imobiliária",
    knownIslands: ["Boa Vista", "São Vicente"],
    website: "https://terracaboverde.com/",
    sourceUrl: "https://casacaboverde.com/pt/agents",
    publicFootprint: "Apresenta serviços de mediação, desenvolvimento e investimento imobiliário; carteira atribuída em duas ilhas.",
    onboardingPriority: "Alta",
    verification: "Confirmar papel de mediação versus promoção em cada empreendimento e a licença aplicável."
  },
  {
    id: "CV-AGENCY-REMAX-CV",
    name: "RE/MAX Cape Verde",
    role: "Imobiliária",
    knownIslands: ["Maio", "Sal", "Santiago", "São Vicente"],
    website: "https://remax.cv/",
    sourceUrl: "https://casacaboverde.com/pt/agents",
    publicFootprint: "Rede imobiliária com anúncios atribuídos em quatro ilhas.",
    onboardingPriority: "Alta",
    verification: "Contactar a agência local/franchisado, confirmar titularidade da conta e direitos de publicação dos anúncios."
  },
  {
    id: "CV-AGENCY-CAPE-VERDE-PROPERTY24",
    name: "Cape Verde Property 24",
    role: "Imobiliária",
    knownIslands: ["Boa Vista", "Maio"],
    website: "https://capeverdeproperty24.com/",
    sourceUrl: "https://casacaboverde.com/pt/agents",
    publicFootprint: "Fonte acompanha dezenas de anúncios atribuídos à marca em Boa Vista e Maio.",
    onboardingPriority: "Média",
    verification: "Confirmar se atua como agência, portal ou intermediário e identificar o titular de cada anúncio."
  },
  {
    id: "CV-AGENCY-HOMES-CASA-VERDE",
    name: "Homes Casa Verde",
    role: "Imobiliária",
    knownIslands: ["Boa Vista", "Sal", "Santo Antão", "São Nicolau", "São Vicente"],
    website: "https://homescasaverde.com/",
    sourceUrl: "https://casacaboverde.com/pt/agents",
    publicFootprint: "Carteira pública atribuída em cinco ilhas, com base operacional indicada no Sal.",
    onboardingPriority: "Alta",
    verification: "Confirmar empresa, licença aplicável, equipa responsável e autorização dos proprietários/promotores."
  },
  {
    id: "CV-AGENCY-SIMPLY-CV",
    name: "Simply Cape Verde",
    role: "Imobiliária",
    knownIslands: ["Boa Vista", "Sal", "São Vicente"],
    website: "https://simplycapeverde.com/",
    sourceUrl: "https://casacaboverde.com/pt/agents",
    publicFootprint: "Anúncios atribuídos em três ilhas.",
    onboardingPriority: "Média",
    verification: "Confirmar entidade e se os anúncios são próprios, de parceiros ou republicações autorizadas."
  },
  {
    id: "CV-AGENCY-OCEAN-PROPERTY24",
    name: "Ocean Property 24",
    role: "Imobiliária",
    knownIslands: ["Sal"],
    website: "https://oceanproperty24.com/",
    sourceUrl: "https://casacaboverde.com/pt/agents",
    publicFootprint: "Carteira pública atribuída sobretudo a Santa Maria e ilha do Sal.",
    onboardingPriority: "Média",
    verification: "Confirmar dados legais, licença e disponibilidade atual das ofertas."
  },
  {
    id: "CV-AGENCY-CABO-HOUSE",
    name: "Cabo House Property",
    role: "Imobiliária",
    knownIslands: ["Sal"],
    website: "https://cabohouseproperty.com/",
    sourceUrl: "https://casacaboverde.com/pt/agents",
    publicFootprint: "Presença pública com carteira atribuída na ilha do Sal.",
    onboardingPriority: "Média",
    verification: "Confirmar entidade, licença e autorização para divulgar cada imóvel."
  },
  {
    id: "CV-AGENCY-URBAN-PROPERTY",
    name: "Urban Property",
    role: "Imobiliária",
    knownIslands: ["São Vicente", "Fogo", "Sal", "Boa Vista", "Santiago"],
    website: "https://urbanproperty.cv/",
    sourceUrl: "https://urbanproperty.cv/",
    publicFootprint: "Site próprio apresenta ofertas de compra e arrendamento em Mindelo, Fogo, Sal, Boa Vista e Santiago.",
    onboardingPriority: "Alta",
    verification: "Confirmar se todas as ofertas multi-ilha são carteira direta, parceria ou representação; validar licença e contactos."
  },
  {
    id: "CV-AGENCY-IMO-MAIO",
    name: "IMO-MAIO - Mediação Imobiliária, Lda",
    role: "Imobiliária",
    knownIslands: ["Maio"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/4_Rel_Empresas_Licenc_Mediac_Imobiliaria_Valida_Fev2026_410c633410.pdf#page=1",
    publicFootprint: "Consta da relação oficial de empresas licenciadas consultada em fevereiro de 2026, com município do Maio e validade indicada até 07/05/2028.",
    onboardingPriority: "Alta",
    verification: "Reconfirmar validade e dados diretamente no IGOTCI antes de ativar conta profissional."
  },
  {
    id: "CV-AGENCY-CAPO-VERDE-CASE",
    name: "CAPO VERDE CASE - Mediação Imobiliária, Lda",
    role: "Imobiliária",
    knownIslands: ["São Vicente"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/4_Rel_Empresas_Licenc_Mediac_Imobiliaria_Valida_Fev2026_410c633410.pdf#page=1",
    publicFootprint: "Consta da relação oficial consultada em fevereiro de 2026, com município de São Vicente e validade indicada até 02/06/2028.",
    onboardingPriority: "Alta",
    verification: "Reconfirmar validade, marca comercial e contactos junto da empresa e do IGOTCI."
  },
  {
    id: "CV-AGENCY-MORADA-MORABEZA",
    name: "MORADA E Morabeza - Mediação Imobiliária, Lda",
    role: "Imobiliária",
    knownIslands: ["Sal"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/4_Rel_Empresas_Licenc_Mediac_Imobiliaria_Valida_Fev2026_410c633410.pdf#page=1",
    publicFootprint: "Consta da relação oficial consultada em fevereiro de 2026, com município do Sal e validade indicada até 17/06/2028.",
    onboardingPriority: "Alta",
    verification: "Reconfirmar validade, contactos e nome comercial antes do contacto comercial."
  },
  {
    id: "CV-AGENCY-CABO-VERDE-RENTALS",
    name: "CABO VERDE RENTALS, Mediação Imobiliária e Serviços, Lda",
    role: "Imobiliária",
    knownIslands: ["Sal"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/4_Rel_Empresas_Licenc_Mediac_Imobiliaria_Valida_Fev2026_410c633410.pdf#page=1",
    publicFootprint: "Consta da relação oficial consultada em fevereiro de 2026, com município do Sal e validade indicada até 06/05/2030.",
    onboardingPriority: "Alta",
    verification: "Reconfirmar validade, contactos e atividade efetiva junto da entidade."
  },
  {
    id: "CV-AGENCY-BOAVISTARE",
    name: "BOAVISTARE - Gestão e Mediação Imobiliária e Administração de Condomínios, Lda",
    role: "Imobiliária",
    knownIslands: ["Boa Vista"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/4_Rel_Empresas_Licenc_Mediac_Imobiliaria_Valida_Fev2026_410c633410.pdf#page=1",
    publicFootprint: "Consta da relação oficial consultada em fevereiro de 2026, com município da Boa Vista e validade indicada até 21/11/2030.",
    onboardingPriority: "Alta",
    verification: "Reconfirmar validade, contactos e carteira atual junto da empresa e do IGOTCI."
  },
  {
    id: "CV-AGENCY-SIGMA",
    name: "SIGMA - Mediação Imobiliária e Administração de Condomínios, Lda",
    role: "Imobiliária",
    knownIslands: ["Santiago"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/4_Rel_Empresas_Licenc_Mediac_Imobiliaria_Valida_Fev2026_410c633410.pdf#page=1",
    publicFootprint: "Consta da relação oficial consultada em fevereiro de 2026, com município da Praia e validade indicada até 29/01/2030.",
    onboardingPriority: "Alta",
    verification: "Reconfirmar validade, contactos e atividade antes do onboarding."
  },
  {
    id: "CV-AGENCY-AIMCV",
    name: "AIMCV - Agência de Mediação Imobiliária de Cabo Verde",
    role: "Imobiliária",
    knownIslands: ["São Vicente"],
    website: "https://www.amicv.cv/",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/4_Rel_Empresas_Licenc_Mediac_Imobiliaria_Valida_Fev2026_410c633410.pdf#page=1",
    publicFootprint: "Consta da relação oficial de fevereiro de 2026, com município de São Vicente e validade indicada até 04/11/2030; a Câmara de Comércio também apresenta a AMICV como membro ativo.",
    onboardingPriority: "Alta",
    verification: "Confirmar se a marca AMICV corresponde exatamente à entidade licenciada e validar representante e autorização dos anúncios."
  },

  {
    id: "CV-AGENCY-AYODELE",
    name: "Ayodele Imobiliária",
    role: "Imobiliária",
    knownIslands: ["São Vicente"],
    website: "",
    sourceUrl: "https://cv.agentiz.com/en/agencies",
    publicFootprint: "Perfil de agência listado no diretório Agentiz, com localização indicada no Mindelo.",
    onboardingPriority: "Média",
    verification: standardVerification
  },
  {
    id: "CV-AGENCY-CAPITANI-LEVY",
    name: "Capitani Levy",
    role: "Imobiliária",
    knownIslands: ["Sal"],
    website: "",
    sourceUrl: "https://cv.agentiz.com/en/agencies",
    publicFootprint: "Perfil de agência listado no diretório Agentiz, com localização indicada em Espargos.",
    onboardingPriority: "Média",
    verification: standardVerification
  },
  {
    id: "CV-AGENCY-IMOR",
    name: "IMOR - Mediação Imobiliária e Representações",
    role: "Imobiliária",
    knownIslands: ["Santiago"],
    website: "",
    sourceUrl: "https://cv.agentiz.com/en/agencies",
    publicFootprint: "Perfil de agência listado no diretório Agentiz, com localização indicada na Praia.",
    onboardingPriority: "Alta",
    verification: standardVerification
  },
  {
    id: "CV-AGENCY-ISLAND-HOMES",
    name: "Island Homes Cabo Verde",
    role: "Imobiliária",
    knownIslands: ["São Vicente"],
    website: "",
    sourceUrl: "https://cv.agentiz.com/en/agencies",
    publicFootprint: "Perfil de agência listado no diretório Agentiz, com localização indicada no Mindelo.",
    onboardingPriority: "Média",
    verification: standardVerification
  },
  {
    id: "CV-AGENCY-JM-INOVA",
    name: "JM INOVA - Mediação Imobiliária",
    role: "Imobiliária",
    knownIslands: ["Santiago"],
    website: "",
    sourceUrl: "https://cv.agentiz.com/en/agencies",
    publicFootprint: "Perfil de agência listado no diretório Agentiz, com localização indicada na Praia.",
    onboardingPriority: "Alta",
    verification: standardVerification
  },
  {
    id: "CV-AGENCY-M-IMOBILIARIA",
    name: "M Imobiliária - Mediação Imobiliária e Representações",
    role: "Imobiliária",
    knownIslands: ["Santiago"],
    website: "",
    sourceUrl: "https://cv.agentiz.com/en/agencies",
    publicFootprint: "Perfil de agência listado no diretório Agentiz, com localização indicada na Praia.",
    onboardingPriority: "Média",
    verification: standardVerification
  },
  {
    id: "CV-AGENCY-SPENCERHOMES",
    name: "Spencerhomes - Mediação Imobiliária",
    role: "Imobiliária",
    knownIslands: ["Santiago"],
    website: "",
    sourceUrl: "https://cv.agentiz.com/en/agencies",
    publicFootprint: "Perfil de agência listado no diretório Agentiz, com localização indicada na Praia.",
    onboardingPriority: "Média",
    verification: standardVerification
  },
  {
    id: "CV-AGENCY-VM-CONSULTORIA",
    name: "VM Consultoria Imobiliária",
    role: "Imobiliária",
    knownIslands: ["Santiago"],
    website: "",
    sourceUrl: "https://cv.agentiz.com/en/agencies",
    publicFootprint: "Perfil de agência listado no diretório Agentiz, com localização indicada na Praia.",
    onboardingPriority: "Média",
    verification: standardVerification
  },
  {
    id: "CV-AGENCY-HF-MEDIACAO",
    name: "HF - Mediação Imobiliária, Lda",
    role: "Imobiliária",
    knownIslands: ["São Vicente"],
    website: "",
    sourceUrl: "https://www.camara.cv/associados/vitrina-de-associados/hf-mediacao-imobiliaria-lda/",
    publicFootprint: "Perfil da Câmara de Comércio indica membro ativo e atuação anunciada em casas e terrenos em várias ilhas.",
    onboardingPriority: "Alta",
    verification: "Confirmar licença atual, cobertura efetiva, representante e autorização dos proprietários antes de ativar anúncios."
  },
  {
    id: "CV-AGENCY-EMIKAPPA",
    name: "Emikappa Mediações",
    role: "Imobiliária",
    knownIslands: ["Fogo"],
    website: "",
    sourceUrl: "https://www.paginasamarelas.cv/business-category/mediadores",
    publicFootprint: "Listada no diretório Páginas Amarelas na categoria de mediadores, com localização indicada em São Filipe, Fogo.",
    onboardingPriority: "Alta",
    verification: standardVerification
  },
  {
    id: "CV-AGENCY-IMOFLEX",
    name: "Imoflex Mediação Imobiliária e Administração de Condomínios, Lda",
    role: "Imobiliária",
    knownIslands: ["Santiago"],
    website: "",
    sourceUrl: "https://www.paginasamarelas.cv/business-category/mediadores",
    publicFootprint: "Listada no diretório Páginas Amarelas, com localização indicada em Palmarejo, Santiago.",
    onboardingPriority: "Alta",
    verification: standardVerification
  },
  {
    id: "CV-AGENCY-TOP-CASAS",
    name: "Top Casas Intermediação Imobiliária",
    role: "Imobiliária",
    knownIslands: ["Santiago"],
    website: "",
    sourceUrl: "https://www.paginasamarelas.cv/business-category/mediadores",
    publicFootprint: "Listada no diretório Páginas Amarelas, com localização indicada na Cidadela, Santiago.",
    onboardingPriority: "Média",
    verification: standardVerification
  },
  {
    id: "CV-AGENCY-SEMEDO",
    name: "Semedo Imobiliários",
    role: "Imobiliária",
    knownIslands: ["Santiago"],
    website: "",
    sourceUrl: "https://www.paginasamarelas.cv/business-category/mediadores-imobiliarios",
    publicFootprint: "Listada no diretório Páginas Amarelas na categoria de mediadores imobiliários, com localização indicada em Palmarejo.",
    onboardingPriority: "Média",
    verification: standardVerification
  },
  {
    id: "CV-AGENCY-CABOCAN",
    name: "Cabocan, Lda",
    role: "Imobiliária",
    knownIslands: ["Sal"],
    website: "",
    sourceUrl: "https://www.paginasamarelas.cv/business-category/mediadores",
    publicFootprint: "Listada no diretório Páginas Amarelas na categoria de mediadores, com localização indicada em Santa Maria, Sal.",
    onboardingPriority: "Média",
    verification: standardVerification
  },
  {
    id: "CV-AGENCY-CIF",
    name: "CIF - Construção Imobiliária e Mediação",
    role: "Imobiliária",
    knownIslands: ["Santiago"],
    website: "",
    sourceUrl: "https://www.paginasamarelas.cv/business-category/mediadores",
    publicFootprint: "Listada no diretório Páginas Amarelas na categoria de mediadores, com localização indicada na Praia.",
    onboardingPriority: "Alta",
    verification: "Confirmar se a atividade atual inclui mediação imobiliária licenciada, além de construção, antes do onboarding."
  }
  ,
  {
    id: "CV-DEV-TECNICIL",
    name: "Tecnicil Imobiliária",
    role: "Promotor imobiliário",
    knownIslands: ["Santiago", "Sal", "Boa Vista"],
    website: "",
    sourceUrl: "https://www.tecnicil.cv/",
    publicFootprint: "Empresa de promoção imobiliária residencial e turística, com projetos de urbanização, apartamentos e espaços comerciais; presença empresarial na Praia.",
    onboardingPriority: "Alta",
    verification: "Confirmar site e contactos oficiais, empreendimentos ativos, unidades disponíveis e autorização para cada anúncio."
  },
  {
    id: "CV-DEV-OCEANICA",
    name: "Oceânica Imobiliária",
    role: "Promotor imobiliário",
    knownIslands: ["Santiago"],
    website: "https://oceanica.cv/",
    sourceUrl: "https://oceanica.cv/pt/about",
    publicFootprint: "Apresenta atividade integrada de arquitetura, construção e promoção imobiliária, com projetos residenciais na Praia.",
    onboardingPriority: "Alta",
    verification: "Confirmar licença aplicável, entidade, unidades disponíveis e condições de comercialização de cada projeto."
  },
  {
    id: "CV-DEV-GARCA-REAL",
    name: "Garça Real - Gestão e Mediação Imobiliária, SA",
    role: "Promotor imobiliário",
    knownIslands: ["Santiago", "Sal", "Boa Vista"],
    website: "https://garcareal.cv/",
    sourceUrl: "https://garcareal.cv/quem-somos/",
    publicFootprint: "Declara desenvolver e gerir empreendimentos residenciais, turísticos, industriais e comerciais, além de serviços de mediação.",
    onboardingPriority: "Alta",
    verification: "Confirmar projetos com unidades comercializáveis, licença de mediação quando aplicável e autorização de publicação."
  },
  {
    id: "CV-DEV-VITORIA",
    name: "Vitória Construção & Mediação Imobiliária, SA",
    role: "Promotor imobiliário",
    knownIslands: ["Santiago"],
    website: "https://www.vitoriacaboverde.com/",
    sourceUrl: "https://www.vitoriacaboverde.com/quem-somos",
    publicFootprint: "Empresa constituída na Praia; apresenta construção de edifícios, loteamentos, mediação e promoção de empreendimentos.",
    onboardingPriority: "Alta",
    verification: "Confirmar alvará de construção, licença de mediação aplicável e portefólio atualmente disponível."
  },
  {
    id: "CV-DEV-SINA",
    name: "Sina Imobiliária, Lda",
    role: "Promotor imobiliário",
    knownIslands: ["São Vicente"],
    website: "https://sinaimobiliaria.cv/",
    sourceUrl: "https://sinaimobiliaria.cv/quem-somos/",
    publicFootprint: "Apresenta projetos próprios para venda e arrendamento e serviços de intermediação imobiliária em São Vicente.",
    onboardingPriority: "Alta",
    verification: "Confirmar licença atual, empreendimentos e unidades disponíveis, e autorização comercial para os anúncios."
  },
  {
    id: "CV-DEV-DEVOTAL",
    name: "Devotal Imobiliária, Lda",
    role: "Promotor imobiliário",
    knownIslands: ["São Vicente"],
    website: "",
    sourceUrl: "https://boe.incv.cv/Bulletins/View?id=89948",
    publicFootprint: "Resolução oficial de fevereiro de 2026 aprova minuta de convenção para o projeto Baía de João d'Évora, em São Vicente.",
    onboardingPriority: "Alta",
    verification: "Contactar a empresa e Cabo Verde TradeInvest; confirmar assinatura da convenção, fase do projeto, unidades e calendário comercial."
  },
  {
    id: "CV-DEV-SIMOVEL",
    name: "SIMÓVEL - Sociedade Imobiliária, S.A.",
    role: "Promotor imobiliário",
    knownIslands: ["Santiago"],
    website: "",
    sourceUrl: "https://www.caboverde-info.com/eng/Modern-Economy/Companies/classificacao-das-actividades-economicas-cae/6810-actividades-imobiliarias-por-conta-propria",
    publicFootprint: "Identificada em diretório empresarial e em referências públicas como braço imobiliário com atividade de desenvolvimento e comercialização.",
    onboardingPriority: "Alta",
    verification: "Confirmar presença institucional atual, projetos e unidades disponíveis, entidade legal e autorização de publicação."
  },
  {
    id: "CV-DEV-VALUE-HOMES",
    name: "Value Homes",
    role: "Promotor imobiliário",
    knownIslands: ["Santiago"],
    website: "",
    sourceUrl: "https://valuehomes.cv/",
    publicFootprint: "Presença empresarial na Praia associada ao projeto Ponte Praia, em Palha Sé.",
    onboardingPriority: "Alta",
    verification: "Confirmar site oficial, entidade responsável, fase do projeto e disponibilidade real das unidades."
  },
  {
    id: "CV-CONSTR-SGL",
    name: "SGL",
    role: "Construtora",
    knownIslands: ["Santo Antão", "São Vicente", "Sal", "Boa Vista", "Santiago", "Fogo"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/1_Rel_Empres_Alvara_Valido_Fev2026_5bc4d0b927.pdf#page=1",
    publicFootprint: "Empresa de construção com presença multi-ilha referida em fontes empresariais; validar o alvará na lista oficial da IGOTCI.",
    onboardingPriority: "Média",
    verification: "Confirmar alvará e classe/subcategorias atuais, carteira de obras e se possui imóveis próprios para comercialização."
  },
  {
    id: "CV-CONSTR-MCV",
    name: "MCV - Marpe Cabo Verde Construções, S.A.",
    role: "Construtora",
    knownIslands: ["Santiago"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/1_Rel_Empres_Alvara_Valido_Fev2026_5bc4d0b927.pdf#page=1",
    publicFootprint: "Consta da relação de empresas detentoras de alvará consultada em fevereiro de 2026, com sede indicada na Praia.",
    onboardingPriority: "Média",
    verification: "Reconfirmar alvará, classe e atividade atual; abordar apenas para imóveis próprios ou projetos autorizados para venda."
  },
  {
    id: "CV-CONSTR-CONSFER",
    name: "CONSFER, Lda",
    role: "Construtora",
    knownIslands: ["Santiago"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/1_Rel_Empres_Alvara_Valido_Fev2026_5bc4d0b927.pdf#page=2",
    publicFootprint: "Consta da relação de empresas detentoras de alvará consultada em fevereiro de 2026, município da Praia.",
    onboardingPriority: "Média",
    verification: "Reconfirmar alvará e atividade atual; distinguir empreiteiro de promotor ou vendedor de imóveis."
  },
  {
    id: "CV-CONSTR-SCI-SPENCER",
    name: "SCI - Spencer Construções e Imobiliária, Lda",
    role: "Construtora",
    knownIslands: ["Santo Antão"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/1_Rel_Empres_Alvara_Valido_Fev2026_5bc4d0b927.pdf#page=1",
    publicFootprint: "Consta da relação de empresas detentoras de alvará consultada em fevereiro de 2026, com município indicado em Ribeira Grande.",
    onboardingPriority: "Alta",
    verification: "Confirmar alvará de construção e licença de mediação, se aplicável; identificar projetos e imóveis próprios comercializáveis."
  },
  {
    id: "CV-CONSTR-PD-ENG",
    name: "PD Engenharia e Construção, Lda",
    role: "Construtora",
    knownIslands: ["Santiago"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/1_Rel_Empres_Alvara_Valido_Fev2026_5bc4d0b927.pdf#page=2",
    publicFootprint: "Consta da relação de alvarás consultada em fevereiro de 2026, município da Praia.",
    onboardingPriority: "Média",
    verification: "Confirmar alvará, classe e subcategorias atuais; perguntar se tem projetos próprios ou clientes promotores."
  },
  {
    id: "CV-CONSTR-C-TE",
    name: "C-TE - Engenharia e Construção, Lda",
    role: "Construtora",
    knownIslands: ["Santiago"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/1_Rel_Empres_Alvara_Valido_Fev2026_5bc4d0b927.pdf#page=2",
    publicFootprint: "Consta da relação de alvarás consultada em fevereiro de 2026, município da Praia.",
    onboardingPriority: "Média",
    verification: "Confirmar alvará e capacidade atual; qualificar como parceiro comercial apenas se representar imóveis ou empreendimentos."
  },
  {
    id: "CV-CONSTR-SBM",
    name: "SBM Construções, Lda",
    role: "Construtora",
    knownIslands: ["Santiago"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/1_Rel_Empres_Alvara_Valido_Fev2026_5bc4d0b927.pdf#page=2",
    publicFootprint: "Consta da relação de alvarás consultada em fevereiro de 2026, município da Praia.",
    onboardingPriority: "Média",
    verification: "Confirmar alvará e atividade atual; só integrar anúncios de imóveis com autorização do titular."
  },
  {
    id: "CV-CONSTR-IDEIA-PROJECTOS",
    name: "Ideia Projectos, Lda",
    role: "Construtora",
    knownIslands: ["Boa Vista"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/1_Rel_Empres_Alvara_Valido_Fev2026_5bc4d0b927.pdf#page=2",
    publicFootprint: "Consta da relação de alvarás consultada em fevereiro de 2026, município da Boa Vista.",
    onboardingPriority: "Média",
    verification: "Confirmar se exerce construção, projeto ou promoção imobiliária e validar o alvará atual."
  },
  {
    id: "CV-CONSTR-ARMANDO-CUNHA",
    name: "Armando Cunha, S.A.",
    role: "Construtora",
    knownIslands: ["Santiago"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/1_Rel_Empres_Alvara_Valido_Fev2026_5bc4d0b927.pdf#page=1",
    publicFootprint: "Nome incluído na relação oficial de empresas detentoras de alvará consultada em fevereiro de 2026.",
    onboardingPriority: "Média",
    verification: "Confirmar presença e atividade em Cabo Verde, alvará atual e eventual carteira de imóveis próprios."
  }

];
