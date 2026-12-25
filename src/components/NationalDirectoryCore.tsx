import React, { useMemo, useState } from "react";
import {
  nationalDirectoryMaster,
  nationalDirectorySourceCounts,
  type NationalDirectoryEntry,
} from "../data/national-directory-master";

type PublicPropertyListing = {
  id: string; title: string; category: string; subcategory: string;
  island: string; municipality: string; price: string; description: string;
  whatsapp: string; phone: string; image: string; listingStatus: string;
  createdAt: string;
};

type Props = {
  language?: "pt" | "en" | "fr" | "es";
  canAdmin?: boolean;
  listings?: PublicPropertyListing[];
  onOpenListing?: (listingId: string) => void;
};

const CORE_CATEGORIES = [
  {
    kind: "accommodation",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=85",
    fallbackImage: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=85",
    title: "Alojamentos",
    subtitle: "Hotéis, pensões, residenciais, pousadas e alojamento local.",
    icon: "⌂",
    count: nationalDirectorySourceCounts.accommodation,
  },
  {
    kind: "restaurant",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85",
    title: "Restaurantes",
    subtitle: "Restaurantes e espaços de restauração em Cabo Verde.",
    icon: "♨",
    count: nationalDirectorySourceCounts.restaurants,
  },
  {
    kind: "transport",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1000&q=85",
    title: "Transportes",
    subtitle: "Táxis, transfers, transporte de passageiros e serviços especializados.",
    icon: "↗",
    count: nationalDirectorySourceCounts.transport,
  },
  {
    kind: "construction",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=85",
    title: "Construção",
    subtitle: "Empreiteiros, empresas, materiais, fornecedores e equipamentos.",
    icon: "⌂",
    count: nationalDirectorySourceCounts.construction,
  },
  {
    kind: "property",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
    title: "Imóveis",
    subtitle: "Moradias, apartamentos, terrenos, edifícios e oportunidades imobiliárias.",
    icon: "▦",
    count: nationalDirectorySourceCounts.propertyResearch,
  },
] as const;

const externalPropertyEntries: NationalDirectoryEntry[] = [
  {
    sourceRecordId: "external:imoveis-cv:ribeira-juliao-sv",
    sourceSet: "externalPropertyListings",
    kind: "property",
    name: "Terreno em Ribeira Julião",
    category: "Terreno",
    island: "São Vicente",
    municipality: "São Vicente",
    location: "Ribeira Julião, Mindelo",
    description: "Terreno com cerca de 225 m². A página de origem descreve potencial para projeto residencial. Confirme documentação, condições de construção e disponibilidade diretamente com o anunciante.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.imoveis.cv/property/cmw8golfg000006le65wdcq4w",
    sourceLabel: "Anúncio externo · imoveis.CV",
    verificationNote: "Referência consultada em 25/12/2026. Disponibilidade e condições não verificadas pelo CaboVerde Conecta.",
    verificationStatus: "source_published",
    suggestedPublicVisibility: true,
    sourceMetadata: { area: "225 m²", price: "30 000 € (valor apresentado pela fonte)", external: true },
  },
  {
    sourceRecordId: "external:imoveis-cv:sao-domingos-santiago",
    sourceSet: "externalPropertyListings",
    kind: "property",
    name: "Terreno à venda em São Domingos",
    category: "Terreno",
    island: "Santiago",
    municipality: "São Domingos",
    location: "São Domingos",
    description: "Terreno com 2.000 m², apresentado para projeto residencial ou turístico. Confirme a situação legal, o uso permitido e a disponibilidade diretamente na fonte.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.imoveis.cv/property/5cxjfznh-terreno-sao-domingos-santiago",
    sourceLabel: "Anúncio externo · imoveis.CV",
    verificationNote: "Referência consultada em 25/12/2026. Disponibilidade e condições não verificadas pelo CaboVerde Conecta.",
    verificationStatus: "source_published",
    suggestedPublicVisibility: true,
    sourceMetadata: { area: "2.000 m²", price: "9 000 000 CVE (valor apresentado pela fonte)", external: true },
  },
  {
    sourceRecordId: "external:imoveis-cv:assomada-santiago",
    sourceSet: "externalPropertyListings",
    kind: "property",
    name: "Lote de terreno em Assomada",
    category: "Terreno",
    island: "Santiago",
    municipality: "Santa Catarina",
    location: "Achada Riba, Assomada",
    description: "Lote com 567 m², descrito pela fonte como próximo de lojas, mercado municipal e estrada principal. Confirme localização exata, documentação e disponibilidade.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.imoveis.cv/property/frnu884d-terreno-assomada-santiago",
    sourceLabel: "Anúncio externo · imoveis.CV",
    verificationNote: "Referência consultada em 25/12/2026. Disponibilidade e condições não verificadas pelo CaboVerde Conecta.",
    verificationStatus: "source_published",
    suggestedPublicVisibility: true,
    sourceMetadata: { area: "567 m²", price: "9 000 000 CVE (valor apresentado pela fonte)", external: true },
  },
  {
    sourceRecordId: "external:terra-cabo-verde:praia-cabral-studio",
    sourceSet: "externalPropertyListings",
    kind: "property",
    name: "Estúdio com terraço privado em Praia de Cabral",
    category: "Apartamento",
    island: "Boa Vista",
    municipality: "Boa Vista",
    location: "Praia de Cabral, Sal Rei",
    description: "Estúdio T0/T1 com cerca de 33,25 m², um quarto e uma casa de banho, anunciado pela agência Terra Cabo Verde. A página indica que o imóvel necessita de renovação. Confirme o preço e a disponibilidade diretamente com a agência.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.terracaboverde.com/pt/imoveis/estudio-no-res-do-chao-elevado-com-terraco-privativo-a-venda-praia-de-cabral-sal-rei/",
    sourceLabel: "Anúncio externo · Terra Cabo Verde",
    verificationNote: "Página consultada em 25/12/2026; resultado de pesquisa indexado no mês anterior. Preço/disponibilidade sujeitos a confirmação pela agência.",
    verificationStatus: "source_published",
    suggestedPublicVisibility: true,
    sourceMetadata: { area: "33,25 m²", price: "34 000 € (preço apresentado pela agência)", external: true },
  },
  {
    sourceRecordId: "external:urban-property:baia-mindelo-t2",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento Baía do Mindelo T2",
    category: "Apartamento", island: "São Vicente", municipality: "Mindelo", location: "Laginha, Mindelo",
    description: "Apartamento T2 com 95 m² e duas casas de banho, anunciado para arrendamento pela Urban Property. Contacte a agência para confirmar disponibilidade, condições e caução.",
    phone: "", whatsapp: "", email: "", website: "", sourceUrl: "https://urbanproperty.cv/imoveis/apartamento-baia-do-mindelo-t2",
    sourceLabel: "Anúncio externo · Urban Property", verificationNote: "Página de imóveis em destaque consultada em 25/12/2026; confirmar disponibilidade diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "95 m²", price: "65 000 CVE/mês", external: true },
  },
  {
    sourceRecordId: "external:urban-property:fogo-sao-filipe-t2",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T2 em São Filipe",
    category: "Apartamento", island: "Fogo", municipality: "São Filipe", location: "São Filipe",
    description: "Apartamento T2 com 88 m² e uma casa de banho, anunciado para arrendamento. Confirme disponibilidade e condições diretamente com a Urban Property.",
    phone: "", whatsapp: "", email: "", website: "", sourceUrl: "https://urbanproperty.cv/imoveis/apartamento-sao-filipe-t2",
    sourceLabel: "Anúncio externo · Urban Property", verificationNote: "Página de imóveis em destaque consultada em 25/12/2026; confirmar disponibilidade diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "88 m²", price: "42 000 CVE/mês", external: true },
  },
  {
    sourceRecordId: "external:urban-property:atlantico-sal-t2",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento Atlântico T2",
    category: "Apartamento", island: "Sal", municipality: "Sal", location: "Santa Maria",
    description: "Apartamento T2 com 110 m² e duas casas de banho, anunciado para venda pela Urban Property. Confirme disponibilidade, documentação e condições diretamente com a agência.",
    phone: "", whatsapp: "", email: "", website: "", sourceUrl: "https://urbanproperty.cv/imoveis/apartamento-atlantico-t2",
    sourceLabel: "Anúncio externo · Urban Property", verificationNote: "Página de imóveis em destaque consultada em 25/12/2026; confirmar disponibilidade diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "110 m²", price: "18 500 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:urban-property:brisa-sal-rei-t4",
    sourceSet: "externalPropertyListings", kind: "property", name: "Moradia Brisa de Sal Rei T4",
    category: "Moradia", island: "Boa Vista", municipality: "Boa Vista", location: "Sal Rei",
    description: "Moradia T4 com 260 m², quatro quartos e três casas de banho, anunciada para venda. Confirme disponibilidade, estado do imóvel e documentação diretamente com a agência.",
    phone: "", whatsapp: "", email: "", website: "", sourceUrl: "https://urbanproperty.cv/imoveis/moradia-brisa-de-sal-rei-t4",
    sourceLabel: "Anúncio externo · Urban Property", verificationNote: "Página de imóveis em destaque consultada em 25/12/2026; confirmar disponibilidade diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "260 m²", price: "35 000 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:urban-property:cidadela-praia-t3",
    sourceSet: "externalPropertyListings", kind: "property", name: "Moradia Cidadela T3",
    category: "Moradia", island: "Santiago", municipality: "Praia", location: "Cidadela, Praia",
    description: "Moradia T3 com 220 m², três quartos e três casas de banho, anunciada para venda pela Urban Property. Confirme disponibilidade e condições diretamente com a agência.",
    phone: "", whatsapp: "", email: "", website: "", sourceUrl: "https://urbanproperty.cv/imoveis/moradia-cidadela-t3",
    sourceLabel: "Anúncio externo · Urban Property", verificationNote: "Página de imóveis em destaque consultada em 25/12/2026; confirmar disponibilidade diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "220 m²", price: "28 000 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:property24:lotto-osp-sal-rei",
    sourceSet: "externalPropertyListings", kind: "property", name: "Lote para construção na zona do Hospital",
    category: "Terreno", island: "Boa Vista", municipality: "Boa Vista", location: "Zona Hospital, Sal Rei",
    description: "Terreno urbano com 258,68 m² e uso habitacional indicado pela fonte. A ficha refere parâmetros urbanísticos próprios; confirme a validade da informação, licença, documentação e disponibilidade junto do anunciante.",
    phone: "", whatsapp: "", email: "", website: "", sourceUrl: "https://capeverdeproperty24.com/pt/todas-as-propriedades/lote-para-construcao-venda-sal-rei-boa-vista-zona-hospital",
    sourceLabel: "Anúncio externo · Cape Verde Property24", verificationNote: "Página consultada em 25/12/2026; anúncio apresentado como oferta, mas disponibilidade deve ser confirmada.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "258,68 m²", price: "Contactar anunciante", external: true },
  },

  {
    sourceRecordId: "external:amicv:duplex-t4-lazareto",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento Duplex T4 em Lazareto",
    category: "Apartamento", island: "São Vicente", municipality: "Mindelo", location: "Lazareto, Mindelo",
    description: "Duplex T4 com 270 m², quatro quartos e quatro casas de banho, vendido mobilado e equipado segundo a ficha da AMICV. A fonte indica vista panorâmica e varanda ampla. Confirme disponibilidade e condições diretamente com a agência.",
    phone: "+2389522747", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/property/duplex-t4-lazareto-vista-mar/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Anúncio consultado em 25/12/2026; confirmar disponibilidade diretamente com a AMICV.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "270 m²", price: "21 501 224 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:villa-residencial-praia-topo",
    sourceSet: "externalPropertyListings", kind: "property", name: "Vivenda-residencial T4 na Praia do Topo",
    category: "Moradia / Residencial", island: "Santo Antão", municipality: "Porto Novo", location: "Praia do Topo, Porto Novo",
    description: "Propriedade com 1.600 m², quatro quartos e quatro casas de banho. A ficha descreve um apartamento T1 independente, quartos para hóspedes, garagem, terraços, painéis solares e reserva de água. Confirme documentação, utilização e disponibilidade diretamente com a AMICV.",
    phone: "+2389864620", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/property/vivenda-residencial-t4-praia-do-topo-porto-novo/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Anúncio consultado em 25/12/2026; confirmar disponibilidade e características diretamente com a AMICV.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "1.600 m²", price: "27 566 250 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:terreno-porto-novo-228",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno de 228 m² em Porto Novo",
    category: "Terreno", island: "Santo Antão", municipality: "Porto Novo", location: "Porto Novo",
    description: "Lote de 228 m² apresentado pela AMICV como adequado a projeto residencial ou investimento. Confirme limites, acesso, documentação e condições de construção diretamente com a agência.",
    phone: "+2389864620", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/property/terreno-porto-novo-228m2-santo-antao/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Anúncio consultado em 25/12/2026; confirmar disponibilidade e situação documental diretamente com a AMICV.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "228 m²", price: "2 425 830 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:apartamento-t3-porto-novo",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T3 em Porto Novo",
    category: "Apartamento", island: "Santo Antão", municipality: "Porto Novo", location: "Porto Novo",
    description: "Apartamento T3 com 96 m², no terceiro andar, com varanda e vista para o mar, segundo a ficha da AMICV. A descrição indica três quartos e duas casas de banho. Confirme disponibilidade e condições diretamente com a agência.",
    phone: "+2389864620", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/property/t3-porto-novo-com-varanda-vista-mar/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Anúncio ainda apresentado na página de imóveis de Porto Novo consultada em 25/12/2026; confirmar disponibilidade.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "96 m²", price: "10 475 175 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:villa-t3-cha-igreja",
    sourceSet: "externalPropertyListings", kind: "property", name: "Moradia T3 em Chã de Igreja",
    category: "Moradia", island: "Santo Antão", municipality: "Ribeira Grande", location: "Chã de Igreja, Ribeira Grande",
    description: "Moradia T3 com 134 m², anunciada mobilada e equipada. A ficha descreve três suites e quatro casas de banho. Confirme estado, disponibilidade e documentação diretamente com a AMICV.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/en/property/villa-t3-cha-de-igreja-santo-antao/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "A moradia continua listada na página de imóveis de Santo Antão consultada em 25/12/2026; confirmar disponibilidade diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "134 m²", price: "16 539 750 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:residencial-cavoquinho-paul",
    sourceSet: "externalPropertyListings", kind: "property", name: "Residencial Casa Cavoquinho no Vale do Paul",
    category: "Hotel / Residencial", island: "Santo Antão", municipality: "Paul", location: "Vale do Paul",
    description: "Unidade residencial com 850 m² de área total e 380 m² de construção, apresentada mobilada. A ficha descreve oito quartos com casas de banho privativas e um restaurante. Confirme licenças, exploração, documentação e disponibilidade diretamente com a AMICV.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/en/property/43126-2/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Anúncio apresentado pela AMICV; a página individual foi consultada em 25/12/2026. Confirmar disponibilidade e licenças.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "850 m² (área total; 380 m² de construção)", price: "55 132 500 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:villa-tarrafal-sao-nicolau",
    sourceSet: "externalPropertyListings", kind: "property", name: "Vivenda T2 em Tarrafal de São Nicolau",
    category: "Moradia", island: "São Nicolau", municipality: "Tarrafal de São Nicolau", location: "Alto Cadjeta, Tarrafal",
    description: "Vivenda com 335 m² de área total, dois quartos, duas casas de banho, garagem, jardim e sistema fotovoltaico, segundo a ficha da AMICV. A descrição indica proximidade do mar. Confirme disponibilidade e documentação diretamente com a agência.",
    phone: "+2382314867", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/property/vivenda-tarrafal/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "A página da ilha de São Nicolau ainda apresenta esta vivenda como imóvel anunciado; confirmar disponibilidade diretamente com a AMICV.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "335 m²", price: "14 338 450 CVE", external: true },
  },

  {
    sourceRecordId: "external:amicv:t2-morabeza-deluxe",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T2 Morabeza Deluxe",
    category: "Apartamento", island: "São Vicente", municipality: "Mindelo", location: "Madeiralzinho, Mindelo",
    description: "Apartamento T2 no primeiro andar, com duas casas de banho, cozinha equipada, varanda, estacionamento privado e acesso à piscina do condomínio, segundo a ficha da AMICV. A agência indica proximidade da praia da Laginha. Confirmar disponibilidade e condições diretamente com a agência.",
    phone: "+2389522747", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/en/property/t1-morabeza-deluxe-for-rent/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "A página individual indica atualização em março de 2025 e continua apresentada no catálogo da agência consultado em 25/12/2026; confirmar disponibilidade.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { price: "20 399 025 CVE", bedrooms: 2, bathrooms: 2, external: true },
  },
  {
    sourceRecordId: "external:amicv:land-baia-das-gatas-625",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno em Baía das Gatas – 625 m²",
    category: "Terreno", island: "São Vicente", municipality: "São Vicente", location: "Baía das Gatas",
    description: "Lote de 625 m² apresentado pela AMICV como adequado para construção. Confirmar limites, documentação, acesso e disponibilidade diretamente com a agência.",
    phone: "+2389864619", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/en/property/land-baia-das-gatas-625m2/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha consultada em 25/12/2026; confirmar disponibilidade e situação documental diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "625 m²", price: "4 400 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:land-fonte-frances-137",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno com projeto aprovado em Fonte Francês",
    category: "Terreno", island: "São Vicente", municipality: "Mindelo", location: "Fonte Francês / Monte Sossego, Mindelo",
    description: "Lote de 137 m² com projeto arquitetónico e estrutural aprovado para edifício residencial e comercial de cinco pisos, segundo a AMICV. A ficha refere sete apartamentos e dois espaços comerciais previstos. Confirmar licenças, parâmetros urbanísticos, documentação e disponibilidade diretamente com a agência.",
    phone: "+2385843226", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/en/property/land-fonte-frances-with-approved-project/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha consultada em 25/12/2026; validar documentação e projeto junto da agência e das entidades competentes.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "137 m²", price: "4 500 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:land-ribeira-juliao-200",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno em Ribeira de Julião – 200 m²",
    category: "Terreno", island: "São Vicente", municipality: "Mindelo", location: "Ribeira de Julião, Mindelo",
    description: "Lote de 200 m² anunciado para construção ou desenvolvimento de projeto imobiliário. Confirmar localização exata, limites, documentação e disponibilidade diretamente com a AMICV.",
    phone: "+2389864619", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/en/property/land-ribeira-de-juliao-200m2/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha consultada em 25/12/2026; confirmar disponibilidade e situação documental diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "200 m²", price: "3 000 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:land-horta-seca-192",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno com projeto aprovado em Horta Seca",
    category: "Terreno", island: "São Vicente", municipality: "Mindelo", location: "Horta Seca, Mindelo",
    description: "Lote de 192 m² com projeto aprovado e pronto para construção, segundo a ficha da AMICV. A agência descreve uma zona residencial consolidada. Confirmar o teor e validade das aprovações, documentação e disponibilidade diretamente com a agência.",
    phone: "+2389864619", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/en/property/land-horta-seca-192m2/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha consultada em 25/12/2026; validar o projeto e a situação documental diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "192 m²", price: "4 000 000 CVE", external: true },
  },

  {
    sourceRecordId: "external:agentiz:maio-morro-land-150",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno na Praia do Morro – 150 m²",
    category: "Terreno", island: "Maio", municipality: "Porto Inglês", location: "Morro, Porto Inglês, Maio",
    description: "Terreno plano de 150 m², a cerca de 50 metros do mar. A ficha indica uma construção parcialmente destruída por incêndio e refere escritura pública. Confirme a documentação, o estado da construção e a disponibilidade diretamente com o anunciante.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://cv.agentiz.com/pt/for-sale-land-residential-property/id-cvh",
    sourceLabel: "Anúncio externo · Agentiz", verificationNote: "Ficha consultada em 25/12/2026; confirmar disponibilidade e documentação diretamente com o anunciante.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "150 m²", price: "3 300 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:agentiz:maio-morro-villa-149",
    sourceSet: "externalPropertyListings", kind: "property", name: "Moradia T3 em Morro – Ilha do Maio",
    category: "Moradia", island: "Maio", municipality: "Porto Inglês", location: "Morro, Porto Inglês, Maio",
    description: "Moradia com 149 m², três quartos e uma casa de banho, situada a cerca de 50 metros de uma praia. A ficha refere sistema fotovoltaico, abastecimento de água privado, garagem e necessidade de reparações cosméticas. Confirme o estado real, a documentação e a disponibilidade diretamente com o anunciante.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://cv.agentiz.com/pt/for-sale-housing-residential-property/id-cv3",
    sourceLabel: "Anúncio externo · Agentiz", verificationNote: "Ficha consultada em 25/12/2026; a fonte descreve o imóvel como necessitando de reparações. Confirmar disponibilidade e condições diretamente com o anunciante.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "149 m²", price: "4 400 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:casa-cabo-verde:sao-nicolau-faja-cima-land",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno rural com casa tradicional em Fajã de Cima",
    category: "Terreno / Casa rural", island: "São Nicolau", municipality: "Ribeira Brava", location: "Fajã de Cima, Ribeira Calhau, São Nicolau",
    description: "Propriedade rural com cerca de 4 km², casa tradicional de pedra e betão com dois quartos e terraço, tanque de água e ligação à rede elétrica. A fonte refere autorização de planeamento para uma residência de 139 m² e necessidade de obras de renovação. Confirme os limites do terreno, a autorização, a documentação e a disponibilidade diretamente com a fonte.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://casacaboverde.com/listing/land-faja-de-cima-sao-nicolau/hcv_5963",
    sourceLabel: "Anúncio externo · Casa Cabo Verde / Homes Casa Verde", verificationNote: "Fonte indexada em 12/11/2026 e ainda listada no catálogo consultado em 25/12/2026; confirmar atualidade, área e documentação antes de qualquer decisão.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Cerca de 4 km²", price: "150 000 € (valor apresentado pela fonte)", external: true },
  },

  {
    sourceRecordId: "external:sigma:maio-morro-lot-477",
    sourceSet: "externalPropertyListings", kind: "property", name: "Lote para habitação em Morro – 477 m²",
    category: "Terreno", island: "Maio", municipality: "Porto Inglês", location: "Morro, Porto Inglês, Maio",
    description: "Lote de 477 m² indicado para uso habitacional. A ficha da SIGMA identifica o quarteirão 04, lote 04, e construção permitida até rés-do-chão. Confirme o enquadramento urbanístico, limites e disponibilidade diretamente com a agência.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.sigma.cv/imovel/l116-020/",
    sourceLabel: "Anúncio externo · SIGMA", verificationNote: "Ficha consultada em 25/12/2026; confirmar disponibilidade, preço e parâmetros urbanísticos diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "477 m²", price: "1 500 000 CVE (valor apresentado pela fonte)", external: true },
  },
  {
    sourceRecordId: "external:imoveis-cv:maio-morro-321",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno no Morro – Ilha do Maio",
    category: "Terreno", island: "Maio", municipality: "Porto Inglês", location: "Morro, Porto Inglês, Maio",
    description: "Terreno com 321,28 m², anunciado para venda. A ficha refere possibilidade de construção em rés-do-chão mais um piso. Confirme a configuração urbanística, documentação e disponibilidade diretamente com o anunciante.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.imoveis.cv/property/zuh0tc49-terreno-maio",
    sourceLabel: "Anúncio externo · imoveis.CV", verificationNote: "Página consultada em 25/12/2026; confirmar preço, disponibilidade e condições diretamente com o anunciante.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "321,28 m²", price: "1 980 000 CVE (valor apresentado pela fonte)", external: true },
  },
  {
    sourceRecordId: "external:sigma:maio-salina-land-500",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno urbano em Salina – 500 m²",
    category: "Terreno", island: "Maio", municipality: "Porto Inglês", location: "Salina, Vila do Maio",
    description: "Terreno urbano de 500 m², com quatro frentes segundo a SIGMA. A ficha indica uso habitacional e possibilidade de comércio/serviços, com construção prevista de rés-do-chão mais um piso. Confirme os parâmetros e a disponibilidade junto da agência.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.sigma.cv/imovel/s116-2-83/",
    sourceLabel: "Anúncio externo · SIGMA", verificationNote: "Ficha consultada em 25/12/2026; confirmar preço, parâmetros urbanísticos e disponibilidade diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "500 m²", price: "4 250 000 CVE (valor apresentado pela fonte)", external: true },
  },
  {
    sourceRecordId: "external:neo-cv-immo:maio-porto-ingles-300",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno urbano em Porto Inglês – 300 m²",
    category: "Terreno", island: "Maio", municipality: "Porto Inglês", location: "Vila do Maio, Porto Inglês",
    description: "Terreno urbano com 300 m², em zona organizada e com acesso por via pública. A ficha indica possibilidade de construção até R+2 e proximidade de infraestruturas públicas. Confirme o plano urbanístico, a documentação e a disponibilidade diretamente com a agência.",
    phone: "+33776200945", whatsapp: "", email: "", website: "",
    sourceUrl: "https://neocvimmo.com/pt/properties/102",
    sourceLabel: "Anúncio externo · Neo CV Immo", verificationNote: "Página consultada em 25/12/2026; confirmar disponibilidade, documentação e condições diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "300 m²", price: "28 000 € (valor apresentado pela agência)", external: true },
  },

  {
    sourceRecordId: "external:amicv:martini-resort-t2-sao-vicente",
    sourceSet: "externalPropertyListings", kind: "property", name: "Vivenda T2 Martini Resort com piscina",
    category: "Moradia", island: "São Vicente", municipality: "São Vicente", location: "Martini Resort, São Vicente",
    description: "Vivenda T2 com piscina, dois quartos, três casas de banho e cerca de 150 m², anunciada para venda pela AMICV. Confirme localização exata, encargos do resort, documentação e disponibilidade diretamente com a agência.",
    phone: "+2382314867", whatsapp: "", email: "info@amicv.cv", website: "",
    sourceUrl: "https://amicv.cv/property/vivenda-t2-martini-resort-com-piscina-3/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Listada na página de São Vicente da AMICV consultada em 25/12/2026; confirmar disponibilidade diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "150 m²", price: "13 231 800 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:land-alto-morabeza-556",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno em Alto Morabeza – 556 m²",
    category: "Terreno", island: "São Vicente", municipality: "Mindelo", location: "Alto Morabeza, Mindelo",
    description: "Terreno de 556 m² anunciado para venda pela AMICV. Confirme limites, enquadramento urbanístico, documentação e disponibilidade diretamente com a agência.",
    phone: "+2382314867", whatsapp: "", email: "info@amicv.cv", website: "",
    sourceUrl: "https://amicv.cv/property/terreno-alto-morabeza-556m2/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Listada na página de São Vicente da AMICV consultada em 25/12/2026; confirmar disponibilidade e condições diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "556 m²", price: "32 969 235 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:land-pedra-rolada-800",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno em Pedra Rolada – 800 m²",
    category: "Terreno", island: "São Vicente", municipality: "Mindelo", location: "Pedra Rolada, Mindelo",
    description: "Terreno com 800 m² apresentado pela AMICV para venda. Confirme a localização exata, acesso, limites, documentação e disponibilidade diretamente com a agência.",
    phone: "+2382314867", whatsapp: "", email: "info@amicv.cv", website: "",
    sourceUrl: "https://amicv.cv/property/terrenopedrarolada-800m2/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Listada na página de São Vicente da AMICV consultada em 25/12/2026; confirmar disponibilidade diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "800 m²", price: "4 000 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:land-calhau-1557",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno frente-mar em Calhau – 1.557 m²",
    category: "Terreno", island: "São Vicente", municipality: "São Vicente", location: "Calhau, São Vicente",
    description: "Terreno com 1.557 m² e frente-mar, anunciado pela AMICV. Confirme acesso, limites, condicionantes costeiras, documentação e disponibilidade diretamente com a agência.",
    phone: "+2382314867", whatsapp: "", email: "info@amicv.cv", website: "",
    sourceUrl: "https://amicv.cv/property/terreno-calhau-1557m2-frente-mar/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Listada na página de São Vicente da AMICV consultada em 25/12/2026; confirmar disponibilidade e condicionantes diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "1.557 m²", price: "9 923 850 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:residencial-deluxe-mindelo",
    sourceSet: "externalPropertyListings", kind: "property", name: "Residencial Deluxe no centro do Mindelo",
    category: "Edifício / Residencial", island: "São Vicente", municipality: "Mindelo", location: "Centro da cidade do Mindelo",
    description: "Edifício/residencial com cerca de 370 m², seis quartos e sete casas de banho, apresentado pela AMICV para venda. A ficha pública não apresenta preço; solicite informações sobre licença, exploração, estado do edifício e disponibilidade diretamente à agência.",
    phone: "+2382314867", whatsapp: "", email: "info@amicv.cv", website: "",
    sourceUrl: "https://amicv.cv/property/residencial-deluxe-centro-cidade-do-mindelo/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Listada na página de São Vicente da AMICV consultada em 25/12/2026; preço e disponibilidade sob consulta.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "370 m²", price: "Sob consulta", external: true },
  },
  {
    sourceRecordId: "external:amicv:lazareto-nine-apartments",
    sourceSet: "externalPropertyListings", kind: "property", name: "Moradia em Lazareto com 9 apartamentos",
    category: "Edifício / Investimento", island: "São Vicente", municipality: "Mindelo", location: "Lazareto, Mindelo",
    description: "Imóvel com 442,5 m², em tosco, anunciado para construção de nove apartamentos: oito T2 e um T1, com estacionamento fechado para dez viaturas. O anúncio apresenta potencial de investimento, mas exige conclusão de obra. Confirme projeto, licenças, custos e disponibilidade diretamente com a AMICV.",
    phone: "+2382314867", whatsapp: "", email: "info@amicv.cv", website: "",
    sourceUrl: "https://amicv.cv/property/moradia-lazareto-1-linha/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha pública consultada em 25/12/2026; confirmar situação da obra, licenças e disponibilidade diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "442,5 m²", price: "22 053 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:edificio-del-vale-santo-antao",
    sourceSet: "externalPropertyListings", kind: "property", name: "Edifício Del Vale – apartamentos e lojas",
    category: "Edifício / Apartamentos", island: "Santo Antão", municipality: "Ribeira Grande", location: "Povoação, Ribeira Grande, Santo Antão",
    description: "Edifício de seis pisos em construção, com elevador, apartamentos T2 e T3 entre 95,95 m² e 129,29 m², quatro lojas comerciais entre 110 m² e 180 m² e estacionamento em cave. A AMICV anuncia apartamentos T2 desde 7.725.000 CVE e T3 desde 9.012.500 CVE; lojas e penthouse sob consulta. Confirmar unidades ainda disponíveis, fase da obra e condições diretamente com a agência.",
    phone: "+2389522747", whatsapp: "", email: "info@amicv.cv", website: "",
    sourceUrl: "https://amicv.cv/property/edificio-del-vale-ribeira-grande-santo-antao/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha pública consultada em 25/12/2026; preços apresentados como valores iniciais. Confirmar unidades, obra e disponibilidade.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Apartamentos 95,95–129,29 m²; lojas 110–180 m²", price: "T2 desde 7 725 000 CVE · T3 desde 9 012 500 CVE", external: true },
  },
  {
    sourceRecordId: "external:imoveis-cv:sao-nicolau-cha-norte-3000",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno em Chã de Norte – São Nicolau",
    category: "Terreno", island: "São Nicolau", municipality: "Ribeira Brava", location: "Chã de Norte, São Nicolau",
    description: "Terreno com cerca de 3.000 m² anunciado para venda. A fonte indica preço negociável e solicita apresentação de proposta. Confirme limites, acesso, documentação e condições diretamente com o anunciante.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.imoveis.cv/property/7tvw3xcc-terreno-praia-santiago",
    sourceLabel: "Anúncio externo · imoveis.CV", verificationNote: "Ficha indexada e consultada em 25/12/2026; preço sob consulta e disponibilidade por confirmar com o anunciante.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "3.000 m²", price: "Preço sob consulta", external: true },
  },

  {
    sourceRecordId: "external:amicv:villa-t4-baia-gatas-326",
    sourceSet: "externalPropertyListings", kind: "property", name: "Vivenda T3+1 na Baía das Gatas",
    category: "Moradia", island: "São Vicente", municipality: "São Vicente", location: "Baía das Gatas, São Vicente",
    description: "Vivenda com 326 m², quatro quartos, três casas de banho e garagem, distribuída por dois pisos. A AMICV descreve o imóvel como mobilado não incluído e em boas condições. Confirmar disponibilidade e documentação diretamente com a agência.",
    phone: "+2389864620", whatsapp: "", email: "info@amicv.cv", website: "",
    sourceUrl: "https://amicv.cv/property/vivenda-t4-baia-das-gatas/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha pública consultada em 25/12/2026; confirmar disponibilidade e condições diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "326 m²", price: "30 874 200 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:t2-cha-alecrim-garage",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T2 em Chã de Alecrim com garagem",
    category: "Apartamento", island: "São Vicente", municipality: "Mindelo", location: "Chã de Alecrim, Mindelo",
    description: "Apartamento T2 com 91 m², duas casas de banho, duas pequenas varandas e garagem privativa de 19 m². A ficha situa o imóvel no primeiro andar, a cerca de cinco minutos da Praia da Laginha. Confirmar disponibilidade e condições diretamente com a AMICV.",
    phone: "+2389864620", whatsapp: "", email: "info@amicv.cv", website: "",
    sourceUrl: "https://amicv.cv/property/t2-cha-de-alecrim-com-garagem/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha pública consultada em 25/12/2026; confirmar disponibilidade diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "91 m² + garagem de 19 m²", price: "14 885 775 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:duplex-t3-baia-gatas",
    sourceSet: "externalPropertyListings", kind: "property", name: "Duplex T3 novo na Baía das Gatas",
    category: "Apartamento / Duplex", island: "São Vicente", municipality: "São Vicente", location: "Baía das Gatas, São Vicente",
    description: "Duplex T3 novo, com cozinha e sala em open space, três quartos, três casas de banho e pátio. A ficha refere possibilidade de estacionamento interno. Confirmar disponibilidade, área total e condições diretamente com a AMICV.",
    phone: "+2382314867", whatsapp: "", email: "info@amicv.cv", website: "",
    sourceUrl: "https://amicv.cv/property/duplex-t3-baia-das-gatas/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha pública consultada em 25/12/2026; confirmar unidades disponíveis e condições diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Área não indicada na ficha consultada", price: "12 000 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:land-sao-pedro-3300",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno em São Pedro – 3.300 m²",
    category: "Terreno", island: "São Vicente", municipality: "São Vicente", location: "São Pedro, São Vicente",
    description: "Terreno de 3.300 m² na aldeia piscatória de São Pedro, apresentado pela AMICV como oportunidade para projeto turístico, eco-resort ou condomínio residencial. Preço sob consulta. Confirmar enquadramento urbanístico, acesso, documentação e disponibilidade diretamente com a agência.",
    phone: "+2382314867", whatsapp: "", email: "info@amicv.cv", website: "",
    sourceUrl: "https://amicv.cv/property/terreno-sao-pedro-3-300m2/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha pública consultada em 25/12/2026; preço e disponibilidade sob consulta.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "3.300 m²", price: "Sob consulta", external: true },
  },
  {
    sourceRecordId: "external:amicv:retreat-cha-igreja-5000",
    sourceSet: "externalPropertyListings", kind: "property", name: "Retiro turístico com casa privada e três bangalôs",
    category: "Turismo / Propriedade", island: "Santo Antão", municipality: "Ribeira Grande", location: "Chã de Igreja, Ribeira Grande, Santo Antão",
    description: "Propriedade de 5.000 m² composta por casa privada, três bangalôs com casas de banho privativas, casa tradicional, cozinha, áreas de apoio e jardim botânico com mais de 500 plantas. A AMICV indica edifícios construídos em 2015 e estado de conservação cuidado. Confirmar licenças, inventário, documentação e disponibilidade diretamente com a agência.",
    phone: "+2382314867", whatsapp: "", email: "info@amicv.cv", website: "",
    sourceUrl: "https://amicv.cv/property/retreat-cha-de-igreja-santo-antao/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha pública consultada em 25/12/2026; confirmar disponibilidade, licenças e condições diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "5.000 m²", price: "41 349 375 CVE", external: true },
  },

  {
    sourceRecordId: "external:amicv:duplex-t3-alto-sentina",
    sourceSet: "externalPropertyListings", kind: "property", name: "Duplex T3 no Alto Sentina",
    category: "Apartamento", island: "São Vicente", municipality: "Mindelo", location: "Alto Sentina, Mindelo",
    description: "Duplex T3 com 141 m², três quartos e três casas de banho, em fase de acabamento. A ficha destaca varanda com vista panorâmica para a Baía do Porto Grande e o Monte Cara. Confirme o estado atual da obra, acabamentos, documentação e disponibilidade diretamente com a AMICV.",
    phone: "+2389864619", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/property/duplex-t3-alto-sentina-em-acabamento/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha apresentada como COMPRAR e consultada em 25/12/2026; confirmar evolução da obra e disponibilidade diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "141 m²", price: "18 000 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:t2-cha-alecrim-plato-143",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T2 no Platô de Chã de Alecrim",
    category: "Apartamento", island: "São Vicente", municipality: "Mindelo", location: "Platô, Chã de Alecrim, Mindelo",
    description: "Apartamento T2 no rés-do-chão, com 143 m², quintal, garagem e arrecadação. A ficha indica uma suite, um quarto e duas casas de banho. Confirme disponibilidade e condições diretamente com a AMICV.",
    phone: "+2385843241", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/property/t2-cha-de-alecrim-plato-com-garagem/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha consultada em 25/12/2026 e apresentada como FOR SALE; confirmar disponibilidade diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "143 m²", price: "7 000 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:residencial-chez-hujo-paul",
    sourceSet: "externalPropertyListings", kind: "property", name: "Residencial Chez Hujo no Vale do Paul",
    category: "Hotel / Residencial", island: "Santo Antão", municipality: "Paul", location: "Boca de Figueiral, Paul",
    description: "Residencial com 13 quartos e 14 casas de banho, distribuído por três pisos, com terraço de 110 m², duas cozinhas equipadas e garagem. A fonte indica venda mobilada e inclui projeto de remodelação e ampliação. Confirme licenças, documentação e disponibilidade diretamente com a AMICV.",
    phone: "+32485827973", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/property/residencial-chez-hujo-paul/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha apresentada como COMPRAR e consultada em 25/12/2026; confirmar disponibilidade e condições diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Terraço de 110 m²", price: "60 000 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:questel-bronk-resort",
    sourceSet: "externalPropertyListings", kind: "property", name: "Questel Bronk Resort em Cruzinha",
    category: "Hotel / Resort", island: "Santo Antão", municipality: "Ribeira Grande", location: "Cruzinha, Ribeira Grande",
    description: "Resort com 3.000 m², nove quartos e onze casas de banho, com unidades voltadas para a piscina. A ficha apresenta a propriedade como alojamento turístico em funcionamento. Confirme licenças, estado de exploração, documentação e disponibilidade diretamente com a AMICV.",
    phone: "+2389522747", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/property/questel-bronk-resort/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha apresentada como COMPRAR e consultada em 25/12/2026; confirmar disponibilidade e condições diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "3.000 m²", price: "74 980 200 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:kasa-digreja-ecolodge",
    sourceSet: "externalPropertyListings", kind: "property", name: "Kasa d’Igreja Ecolodge",
    category: "Hotel / Ecolodge", island: "Santo Antão", municipality: "Ribeira Grande", location: "Chã de Igreja, Ribeira Grande",
    description: "Ecolodge com terreno de 4.000 m², casa principal em pedra, receção, cozinha, quartos e piscina. A ficha descreve uma oportunidade de exploração turística com vista para o oceano e a montanha. Confirme licenças, estado de funcionamento, documentação e disponibilidade diretamente com a AMICV.",
    phone: "+32485827973", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/property/kasa-digreja-ecolodge-2/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha apresentada como COMPRAR e consultada em 25/12/2026; confirmar disponibilidade e licenças diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "4.000 m²", price: "55 132 500 CVE", external: true },
  },

  {
    sourceRecordId: "external:imoveis-cv:sao-nicolau-construction-815",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terrenos para construção em Ribeira Brava",
    category: "Terreno", island: "São Nicolau", municipality: "Ribeira Brava", location: "Ribeira Brava, São Nicolau",
    description: "Oportunidade de terreno para construção em Ribeira Brava, com área indicada de 815 m² na ficha pública. O preço é negociável e apresentado sob consulta. Confirme a área exata de cada lote, limites, documentação e condições diretamente na fonte.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.imoveis.cv/property/rv2b17g0-terreno-praia-santiago",
    sourceLabel: "Anúncio externo · imoveis.CV", verificationNote: "Ficha pública consultada em 25/12/2026; preço sob consulta e área a confirmar diretamente com a fonte.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "815 m² (conforme ficha)", price: "Sob consulta", external: true },
  },
  {
    sourceRecordId: "external:imoveis-cv:sao-nicolau-seaside-884",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno junto ao mar no centro de Ribeira Brava",
    category: "Terreno", island: "São Nicolau", municipality: "Ribeira Brava", location: "Somadinha, Ribeira Brava, São Nicolau",
    description: "Terreno anunciado como oportunidade de investimento junto ao mar, na zona central de Ribeira Brava. A ficha indica 884 m² e preço negociável sob consulta. Confirme localização exata, limites, acesso, viabilidade de construção e documentação diretamente na fonte.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.imoveis.cv/property/9kwfh243-terreno-mindelo-sao-vicente",
    sourceLabel: "Anúncio externo · imoveis.CV", verificationNote: "Ficha pública consultada em 25/12/2026; preço sob consulta e condições a confirmar diretamente com a fonte.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "884 m²", price: "Sob consulta", external: true },
  },
  {
    sourceRecordId: "external:amicv:aquiles-eco-hotel-sao-pedro",
    sourceSet: "externalPropertyListings", kind: "property", name: "Aquiles Eco Hotel em São Pedro",
    category: "Hotel / Turismo", island: "São Vicente", municipality: "São Vicente", location: "São Pedro, São Vicente",
    description: "Unidade hoteleira a cerca de 30 metros da praia, com 13 quartos, receção, restaurante, cozinha, lavandaria e terraço com vista para o mar. A ficha indica venda sob pedido. Confirme licenças, estado de funcionamento, documentação e condições diretamente com a AMICV.",
    phone: "+32485827973", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/property/aquiles-eco-hotel-sao-pedro/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha apresentada como COMPRAR e consultada em 25/12/2026; preço sob pedido e disponibilidade a confirmar com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "13 quartos", price: "Sob pedido", external: true },
  },
  {
    sourceRecordId: "external:amicv:casa-velha-vila-miseria-calhau",
    sourceSet: "externalPropertyListings", kind: "property", name: "Casa tradicional na Vila Miséria, Calhau",
    category: "Moradia", island: "São Vicente", municipality: "São Vicente", location: "Vila Miséria, Calhau, São Vicente",
    description: "Casa tradicional junto à costa, com área total de 442 m², dois quartos, uma casa de banho, terraço e jardim. A agência apresenta-a como oportunidade de remodelação ou investimento turístico. Confirme o estado do imóvel, documentação e disponibilidade diretamente com a AMICV.",
    phone: "+2385843226", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/property/casa-velha-vila-miseria-calhau/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha apresentada como COMPRAR e consultada em 25/12/2026; confirmar disponibilidade e condições diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "442 m²", price: "6 000 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:amicv:edificio-quinta-santanna",
    sourceSet: "externalPropertyListings", kind: "property", name: "Edifício Quinta Sant’Anna – apartamentos T2",
    category: "Apartamento / Projeto em construção", island: "São Vicente", municipality: "Mindelo", location: "Ribeira de Julião, Mindelo",
    description: "Edifício residencial de três pisos em construção, com apartamentos T2 entre 104,04 m² e 109,27 m². A ficha indica unidades nos três pisos e possibilidade de varanda ou espaço exterior privado. O preço indicado é por apartamento. Confirme a fase da obra, unidades ainda disponíveis e condições de compra diretamente com a AMICV.",
    phone: "+2382314867", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/property/edificio-quinta-santanna-ribeira-de-juliao/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha pública consultada em 25/12/2026 e apresentada como COMPRAR; confirmar disponibilidade e progresso da construção diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "104,04–109,27 m²", price: "11 015 474 CVE", external: true },
  },

  {
    sourceRecordId: "external:amicv:t2-luxury-penthouse-santa-filomena",
    sourceSet: "externalPropertyListings", kind: "property", name: "Penthouse T2 Luxury em Santa Filomena",
    category: "Apartamento", island: "São Vicente", municipality: "Mindelo", location: "Santa Filomena, Mindelo",
    description: "Penthouse T2 mobilado e equipado, com vista panorâmica sobre Mindelo, Laginha e Monte Cara. O condomínio dispõe de elevador, piscina, lounge e churrasqueira. Inclui estacionamento interior para um carro e duas motas. Confirme a unidade disponível, condomínio e documentação diretamente com a AMICV.",
    phone: "+2389522747", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/en/property/t2-luxury-penthouse-santa-filomena-2/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha apresentada como FOR SALE, consultada em 25/12/2026; confirmar disponibilidade e condições diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { price: "23 155 650 CVE", area: "Área não indicada na ficha", external: true },
  },
  {
    sourceRecordId: "external:amicv:t2-t3-alto-furtim",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamentos T2 e T3 em Alto Fortim",
    category: "Apartamento / Projeto em construção", island: "São Vicente", municipality: "Mindelo", location: "Alto Fortim, Mindelo",
    description: "Edifício em construção com apartamentos T2 e T3, áreas brutas indicadas entre 93 m² e 221 m², elevador e possibilidade de estacionamento fechado. A ficha discrimina unidades já reservadas e outras com preços próprios. Confirme a disponibilidade atual de cada fração, fase da obra e condições de compra diretamente com a AMICV.",
    phone: "+2382314867", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/en/property/29541-2/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha consultada em 25/12/2026; algumas unidades constam como RESERVADO. Contactar a agência para confirmar as frações ainda disponíveis.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { price: "A partir de 14 334 450 CVE (conforme unidade)", area: "93–221 m²", external: true },
  },
  {
    sourceRecordId: "external:amicv:t3-penthouse-deluxe-alto-fortim",
    sourceSet: "externalPropertyListings", kind: "property", name: "Penthouse T3 Deluxe em Alto Fortim",
    category: "Apartamento / Projeto em construção", island: "São Vicente", municipality: "Mindelo", location: "Alto Fortim, Mindelo",
    description: "Penthouse T3 de luxo em projeto residencial em construção, com três quartos e quatro casas de banho, segundo a ficha da agência. Confirme área, acabamentos, progresso da obra, disponibilidade e condições de compra diretamente com a AMICV.",
    phone: "+2382314867", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/en/property/t3-penthouse-deluxe-alto-fortim/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha listada como FOR SALE na pesquisa da AMICV consultada em 25/12/2026; confirmar todos os detalhes e disponibilidade com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { price: "41 900 700 CVE", area: "Área não indicada na listagem", external: true },
  },
  {
    sourceRecordId: "external:amicv:t3-madeiralzinho-spacious-terrace",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T3 em Madeiralzinho com amplo terraço",
    category: "Apartamento", island: "São Vicente", municipality: "Mindelo", location: "Madeiralzinho, Mindelo",
    description: "Apartamento T3 com 140 m², situado no último piso e com amplo terraço. A ficha descreve três quartos, duas casas de banho e vista aberta sobre a cidade. Confirme disponibilidade, estado do imóvel e documentação diretamente com a AMICV.",
    phone: "+2389864619", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/en/property/t3-madeiralzinho-with-spacious-terrace/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha apresentada como FOR SALE; página individual indexada no mês anterior e consultada em 25/12/2026. Confirmar disponibilidade.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { price: "20 399 025 CVE", area: "140 m²", external: true },
  },
  {
    sourceRecordId: "external:amicv:diamond-residencial-avenida-5-julho",
    sourceSet: "externalPropertyListings", kind: "property", name: "Diamond Residencial – Avenida 5 de Julho",
    category: "Edifício / Apartamentos e espaços comerciais", island: "São Vicente", municipality: "Mindelo", location: "Avenida 5 de Julho, centro de Mindelo",
    description: "Edifício residencial e comercial em construção, a cerca de 50 metros da Praça Nova. A ficha apresenta apartamentos T1, T2 e T3 e cinco espaços comerciais, com áreas e preços diferentes por unidade. Confirme as frações disponíveis, área, preço e prazo de conclusão diretamente com a AMICV.",
    phone: "+2382314867", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/property/diamond-residencial-avenida-5-de-julho-centro-cidade/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha apresentada como COMPRAR, consultada em 25/12/2026; projeto em construção, confirmar disponibilidade e prazos com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { price: "Apartamentos a partir de 9 000 000 CVE; lojas a partir de 11 000 000 CVE", area: "50–231 m² (apartamentos)", external: true },
  },
  {
    sourceRecordId: "external:amicv:t2-las-rochas-vista-oceano",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T2 Las Rochas com vista para o oceano",
    category: "Apartamento", island: "São Vicente", municipality: "Mindelo", location: "Aparthotel Las Rochas, Lazareto, Mindelo",
    description: "Apartamento T2 no quarto andar, mobilado e equipado, com duas casas de banho e varanda com vista para o oceano e a cidade. O condomínio dispõe de elevador, piscina, estacionamento e segurança. Confirme disponibilidade, encargos de condomínio e documentação diretamente com a AMICV.",
    phone: "+2389864619", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/property/t2-las-rochas-vista-oceano/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha apresentada como COMPRAR e consultada em 25/12/2026; confirmar disponibilidade diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { price: "17 945 628 CVE", area: "81 m²", external: true },
  },
  {
    sourceRecordId: "external:amicv:moradia-monte-sossego-olt",
    sourceSet: "externalPropertyListings", kind: "property", name: "Moradia T2 em Monte Sossego – Olt Casa d’Água",
    category: "Moradia", island: "São Vicente", municipality: "Mindelo", location: "Olt Casa d’Água, Monte Sossego, Mindelo",
    description: "Moradia de dois pisos com 120 m², duas cozinhas, sala, dois quartos, duas casas de banho, varanda, terraço e quintal. A ficha refere possibilidade de construir mais um piso. Confirme a viabilidade urbanística, documentação e disponibilidade diretamente com a AMICV.",
    phone: "+2382314867", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/property/moradia-monte-sossego-olt-casa-dagua/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Ficha apresentada como COMPRAR e consultada em 25/12/2026; confirmar disponibilidade e condições diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { price: "8 000 000 CVE", area: "120 m²", external: true },
  },

  {
    sourceRecordId: "external:imoveis-cv:boa-vista-t1-ca-celeste",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T1 no Edifício Ca’ Celeste",
    category: "Apartamento", island: "Boa Vista", municipality: "Boa Vista", location: "Sal Rei, Boa Vista",
    description: "Apartamento T1 no Edifício Ca’ Celeste, a poucos minutos das praias de Sal Rei. A ficha descreve uma oportunidade para habitação própria ou investimento de arrendamento. Confirme área, estado do imóvel, documentação e disponibilidade diretamente na fonte.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.imoveis.cv/property/yoe1hled-apartamento-sal-rei-boa-vista",
    sourceLabel: "Anúncio externo · imoveis.CV", verificationNote: "Ficha pública consultada em 25/12/2026; página indexada há quatro dias, mas com indicação de atualização antiga. Confirmar disponibilidade e preço na fonte.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { price: "7 277 490 CVE (≈66 000 €)", area: "Não indicada", external: true },
  },
  {
    sourceRecordId: "external:imoveis-cv:boa-vista-penthouse-ca-marta",
    sourceSet: "externalPropertyListings", kind: "property", name: "Penthouse T1 no Edifício Ca’ Marta",
    category: "Apartamento / Penthouse", island: "Boa Vista", municipality: "Boa Vista", location: "Sal Rei, Boa Vista",
    description: "Penthouse T1 no prestigiado Edifício Ca’ Marta, com terraço panorâmico e vista para o oceano. A fonte destaca a localização central em Sal Rei e potencial para residência ou investimento. Confirme área, documentação e disponibilidade diretamente com o anunciante.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.imoveis.cv/property/b0k1qj06-penthouse-sal-rei-boa-vista",
    sourceLabel: "Anúncio externo · imoveis.CV", verificationNote: "Ficha pública consultada em 25/12/2026; confirmar disponibilidade e condições diretamente na fonte.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { price: "13 783 125 CVE (125 000 €)", area: "Não indicada", external: true },
  },
  {
    sourceRecordId: "external:imoveis-cv:boa-vista-t0-ca-boteto",
    sourceSet: "externalPropertyListings", kind: "property", name: "Estúdio T0 no Edifício Cá Boteto",
    category: "Estúdio", island: "Boa Vista", municipality: "Boa Vista", location: "Sal Rei, Boa Vista",
    description: "Estúdio com varanda no Edifício Cá Boteto, em Sal Rei. A fonte apresenta o imóvel como opção de investimento ou residência próxima das praias e dos serviços da cidade. Confirme área, documentação, preço e disponibilidade diretamente com a fonte.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.imoveis.cv/property/itr0encz-estudio-sal-rei-boa-vista",
    sourceLabel: "Anúncio externo · imoveis.CV", verificationNote: "Ficha pública consultada em 25/12/2026; confirmar disponibilidade e condições diretamente na fonte.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { price: "4 961 925 CVE (45 000 €)", area: "Não indicada", external: true },
  },
  {
    sourceRecordId: "external:imoveis-cv:boa-vista-land-261",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno urbano de 261 m² em Boa Vista",
    category: "Terreno", island: "Boa Vista", municipality: "Boa Vista", location: "Boa Vista",
    description: "Terreno com 261 m² e uso habitacional indicado pela ficha. A fonte refere taxa de ocupação de 100% e possibilidade de construção de rés-do-chão mais três pisos. Confirme parâmetros urbanísticos, localização exata, licenças e documentação junto do anunciante e das autoridades competentes.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.imoveis.cv/property/s6sd29rn-terreno-boa-vista",
    sourceLabel: "Anúncio externo · imoveis.CV", verificationNote: "Ficha pública consultada em 25/12/2026; confirmar disponibilidade, limites e parâmetros de construção diretamente na fonte.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { price: "5 500 000 CVE (≈49 880 €)", area: "261 m²", external: true },
  },

  {
    sourceRecordId: "external:imoveis-cv:santiago-t2-praia-80m",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T2 de 80 m² na Praia",
    category: "Apartamento", island: "Santiago", municipality: "Praia", location: "Praia, Santiago",
    description: "Apartamento T2 com 80 m², anunciado para venda na cidade da Praia. A ficha pública apresenta dois quartos e potencial para habitação própria ou investimento. Confirme a zona exata, estado do imóvel, documentação e disponibilidade diretamente com o anunciante.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.imoveis.cv/property/4brbj1va-apartamento-praia-santiago",
    sourceLabel: "Anúncio externo · imoveis.CV", verificationNote: "Ficha pública indexada há cinco dias e consultada em 25/12/2026; confirmar disponibilidade e condições na fonte.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { price: "9 800 000 CVE (≈88 877 €)", area: "80 m²", external: true },
  },
  {
    sourceRecordId: "external:imoveis-cv:santiago-t2-palmarejo-106m",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T2 com varanda em Palmarejo",
    category: "Apartamento", island: "Santiago", municipality: "Praia", location: "Palmarejo, Praia",
    description: "Apartamento T2 com 106 m², sala ampla com varanda, cozinha equipada, suite e segundo quarto. A ficha refere edifício com elevador e pré-instalação de ar condicionado. Confirme localização, estado, documentação e disponibilidade diretamente com o anunciante.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.imoveis.cv/property/fawbpzcx-apartamento",
    sourceLabel: "Anúncio externo · imoveis.CV", verificationNote: "Ficha pública consultada em 25/12/2026; anúncio indexado há cerca de dois meses, confirmar disponibilidade e preço na fonte.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { price: "12 500 000 CVE (≈113 363 €)", area: "106 m²", external: true },
  },
  {
    sourceRecordId: "external:imoveis-cv:santiago-t3-prainha-190m",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T3 em Prainha",
    category: "Apartamento", island: "Santiago", municipality: "Praia", location: "Prainha, Praia",
    description: "Apartamento T3 com 190 m², três quartos, duas casas de banho, arrecadação, área de serviço e duas varandas, segundo a ficha pública. Confirme o estado do imóvel, documentação, localização exata e disponibilidade diretamente com o anunciante.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.imoveis.cv/property/citnpsrj-apartamento-praia-santiago",
    sourceLabel: "Anúncio externo · imoveis.CV", verificationNote: "Ficha pública indexada no mês anterior e consultada em 25/12/2026; confirmar disponibilidade e condições na fonte.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { price: "20 000 000 CVE (≈181 381 €)", area: "190 m²", external: true },
  },

  {
    sourceRecordId: "external:amicv:predio-espargos-sal",
    sourceSet: "externalPropertyListings", kind: "property", name: "Prédio Espargos – apartamentos T0, T1, T2 e T3",
    category: "Apartamento", island: "Sal", municipality: "Sal", location: "Espargos, ilha do Sal",
    description: "A AMICV apresenta quatro apartamentos disponíveis no mesmo edifício, perto do centro comercial Socol: T3 no rés-do-chão com quintal, T2 no primeiro andar com quintal, T1 no primeiro andar e T2 no segundo andar. Preços sob consulta. Contacte a agência através da página original para confirmar qual unidade continua disponível e respetivas condições.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://amicv.cv/property/predio-espargos-ilha-do-sal/",
    sourceLabel: "Anúncio externo · AMICV", verificationNote: "Página individual consultada em 25/12/2026; a fonte declara quatro unidades disponíveis. Confirme disponibilidade, preço e documentação diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { price: "Sob consulta", external: true },
  },
  {
    sourceRecordId: "external:imoveis-cv:sao-miguel-t3",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T3 em São Miguel",
    category: "Apartamento", island: "Santiago", municipality: "São Miguel", location: "São Miguel, Santiago",
    description: "Apartamento T3 com 140 m² e varanda, anunciado para venda. A ficha da fonte apresenta o preço de 9.800.000 CVE. Confirme a localização exata, disponibilidade, documentação e condições diretamente no anúncio original.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.imoveis.cv/property/73u9kyvl-apartamento-sao-miguel-santiago-santiago",
    sourceLabel: "Anúncio externo · imoveis.CV", verificationNote: "Anúncio individual consultado em 25/12/2026 e ainda apresentado no catálogo de venda de Santiago; confirmar disponibilidade diretamente com a fonte.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "140 m²", price: "9 800 000 CVE (valor apresentado pela fonte)", external: true },
  },
  {
    sourceRecordId: "external:imoveis-cv:duplex-t5-praia",
    sourceSet: "externalPropertyListings", kind: "property", name: "Moradia Duplex T5 na Praia",
    category: "Moradia", island: "Santiago", municipality: "Praia", location: "Praia, Santiago",
    description: "Moradia duplex T5 com 149 m², cinco quartos, varanda e terraço. A ficha da fonte apresenta o preço de 23.000.000 CVE. Confirme a localização exata, disponibilidade, documentação e condições diretamente no anúncio original.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.imoveis.cv/property/cs49pnt4-duplex-praia-santiago",
    sourceLabel: "Anúncio externo · imoveis.CV", verificationNote: "Anúncio individual consultado em 25/12/2026 e ainda apresentado no catálogo de venda de Santiago; confirmar disponibilidade diretamente com a fonte.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "149 m²", price: "23 000 000 CVE (valor apresentado pela fonte)", external: true },
  },

  {
    sourceRecordId: "external:kaps-habitat:espargos-t3-87615509",
    sourceSet: "externalPropertyListings", kind: "property",
    name: "Apartamento T3 mobilado em Espargos",
    category: "Apartamento", island: "Sal", municipality: "Sal", location: "Espargos, Sal",
    description: "Apartamento T3 mobilado no 3.º piso do condomínio Marcelo Leitão, Rua Morro do Curral. Área total de 146,36 m², três quartos, duas casas de banho, varanda e abrigo para carro. Preço anunciado: 170.000 €. Confirme disponibilidade, documentação e condições diretamente com a agência.",
    phone: "+238 985 0845", whatsapp: "+238 985 0845", email: "roberta@kaps-habitat.com", website: "",
    sourceUrl: "https://kaps-habitat.com/pt/propriedade/venda%2Bapartamento%2Bespargos%2B87615509",
    sourceLabel: "Anúncio externo · Kaps-Habitat",
    verificationNote: "Página individual consultada em 25/12/2026. Preço e disponibilidade sujeitos a confirmação pela agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "146,36 m²", price: "170 000 € (valor apresentado pela fonte)", external: true },
  },
  {
    sourceRecordId: "external:properstar:espargos-hortela-baixo-730061020",
    sourceSet: "externalPropertyListings", kind: "property",
    name: "Edifício com duas frações T2 e espaço comercial",
    category: "Edifício", island: "Sal", municipality: "Sal", location: "Hortelã de Baixo, Espargos, Sal",
    description: "Anúncio de três frações autónomas no mesmo edifício: espaço comercial no rés-do-chão com 123,6 m² e pátio; dois apartamentos T2 no primeiro andar, com 93,73 m² e 98,54 m². Cada T2 está anunciado por 90.000 € e o espaço comercial por 96.000 €. A fonte indica possibilidade de compra individual. Confirme disponibilidade e condições com o agente.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.properstar.pt/anuncio/123249108",
    sourceLabel: "Anúncio externo · Properstar / RE/MAX Tropical Assets",
    verificationNote: "Página individual consultada em 25/12/2026. O preço global não é indicado; os valores por fração são os apresentados na fonte.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "123,6 m² (loja); 93,73 m² e 98,54 m² (apartamentos)", price: "T2: 90 000 € cada; espaço comercial: 96 000 €", external: true },
  },
  {
    sourceRecordId: "external:homescape-verde:tarrafal-moradia-t5-f2t4r",
    sourceSet: "externalPropertyListings", kind: "property",
    name: "Moradia T5 com terraço no Tarrafal",
    category: "Moradia", island: "Santiago", municipality: "Tarrafal", location: "Tarrafal, Santiago",
    description: "Moradia T5 anunciada com sete casas de banho e terraço coberto de aproximadamente 80 m². A descrição indica cinco suítes no primeiro piso e zona open space no rés-do-chão. Preço anunciado: 24.000.000 CVE. Confirme área total, localização exata, disponibilidade e documentação diretamente com a agência.",
    phone: "+238 997 0959", whatsapp: "+238 997 0959", email: "info@ekriola.cv", website: "",
    sourceUrl: "https://www.homescapeverde.com/pt/properties/vende-se-moradia-em-tarrafal-f2t4r",
    sourceLabel: "Anúncio externo · Homescape Verde",
    verificationNote: "Página individual consultada em 25/12/2026. A fonte apresenta o imóvel como disponível para venda; confirmar situação atual com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Terraço coberto com cerca de 80 m²; área total não indicada", price: "24 000 000 CVE (valor apresentado pela fonte)", external: true },
  },

  {
    sourceRecordId: "external:imobisol:praia-cidadela-t2-000375",
    sourceSet: "externalPropertyListings", kind: "property",
    name: "Apartamento T2 na Cidadela",
    category: "Apartamento", island: "Santiago", municipality: "Praia", location: "Cidadela, Praia, Santiago",
    description: "Apartamento T2 no segundo piso, com sala ampla, cozinha open space, dois quartos, casa de banho e varanda. Preço anunciado: 12.000.000 CVE. Confirme área total, disponibilidade, documentação e condições diretamente com a agência.",
    phone: "+238 994 91 27", whatsapp: "+238 994 91 27", email: "", website: "",
    sourceUrl: "https://imobisol.cv/pt/properties/vende-se-apartamento-t2-cidadela-det9c",
    sourceLabel: "Anúncio externo · Imobisol",
    verificationNote: "Página individual consultada em 25/12/2026. A fonte apresenta o imóvel como disponível para venda; confirmar situação atual com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Não indicada na ficha consultada", price: "12 000 000 CVE (valor apresentado pela fonte)", external: true },
  },

  {
    sourceRecordId: "external:imoveis-cv:sal-vila-santa-maria-t1-7e3p1zjy",
    sourceSet: "externalPropertyListings", kind: "property",
    name: "Apartamento T1 em Vila de Santa Maria",
    category: "Apartamento", island: "Sal", municipality: "Sal", location: "Vila de Santa Maria, Sal",
    description: "Apartamento T1 com 64 m² e uma casa de banho. Preço anunciado: 8.821.200 CVE (80.000 €). A ficha da fonte apresenta o imóvel em Santa Maria, Sal. Confirme localização exata, estado, disponibilidade e documentação diretamente com o anunciante.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.imoveis.cv/property/7e3p1zjy-apartamento-santa-maria-sal",
    sourceLabel: "Anúncio externo · imoveis.CV",
    verificationNote: "Página individual consultada em 25/12/2026. Preço e disponibilidade sujeitos a confirmação junto da fonte original.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "64 m²", price: "8 821 200 CVE (80 000 € apresentados pela fonte)", external: true },
  },
  {
    sourceRecordId: "external:imoveis-cv:sal-paradise-beach-pool-view-89zmk4py",
    sourceSet: "externalPropertyListings", kind: "property",
    name: "Apartamento T2 com vista para piscina — Paradise Beach Resort",
    category: "Apartamento", island: "Sal", municipality: "Sal", location: "Santa Maria, Sal",
    description: "Apartamento de dois quartos no Paradise Beach Resort, em Santa Maria. A ficha destaca a vista para a piscina e anuncia o imóvel por 10.475.175 CVE (95.000 €). A área não está indicada na ficha consultada. Confirme área, condomínio, disponibilidade e condições diretamente com o anunciante.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.imoveis.cv/property/89zmk4py-apartamento-santa-maria-sal",
    sourceLabel: "Anúncio externo · imoveis.CV",
    verificationNote: "Página individual consultada em 25/12/2026. Características e preço são os apresentados pela fonte; confirmar disponibilidade.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Não indicada na ficha consultada", price: "10 475 175 CVE (95 000 € apresentados pela fonte)", external: true },
  },
  {
    sourceRecordId: "external:imoveis-cv:sal-porto-antigo-penthouse-8seycbjf",
    sourceSet: "externalPropertyListings", kind: "property",
    name: "Penthouse T2 com terraço — Porto Antigo",
    category: "Penthouse", island: "Sal", municipality: "Sal", location: "Porto Antigo, Santa Maria, Sal",
    description: "Penthouse anunciada com dois quartos e terraço, no complexo Porto Antigo, em Santa Maria. Preço anunciado: 18.745.050 CVE (170.000 €). A ficha consultada não apresenta a área. Confirme área, vista, estado, disponibilidade e documentação diretamente com a fonte.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://www.imoveis.cv/property/8seycbjf-penthouse-santa-maria-sal",
    sourceLabel: "Anúncio externo · imoveis.CV",
    verificationNote: "Página individual consultada em 25/12/2026. Preço e disponibilidade sujeitos a confirmação junto da fonte original.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Não indicada na ficha consultada", price: "18 745 050 CVE (170 000 € apresentados pela fonte)", external: true },
  },

  {
    sourceRecordId: "external:boavista2000:ca-jinny-t2-al031v",
    sourceSet: "externalPropertyListings", kind: "property",
    name: "Apartamento T2 na Residência Ca’ Jinny",
    category: "Apartamento", island: "Boa Vista", municipality: "Boa Vista", location: "João Questão, Sal Rei, Boa Vista",
    description: "Apartamento T2 no segundo andar da Residência Ca’ Jinny, com 99 m², dois quartos, duas casas de banho e terraço de 24 m². A agência indica proximidade ao mar e ao centro de Sal Rei. Preço anunciado: 158.000 €. Referência AL031V. Confirme disponibilidade e condições diretamente com a agência.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://boavista2000.com/pt/immobili/apartamento-no-segundo-andar-perto-do-mar-residencia-ca-jinny-joao-questao/",
    sourceLabel: "Anúncio externo · Boavista2000",
    verificationNote: "Página individual consultada em 25/12/2026; a agência apresenta o imóvel como disponível, referência AL031V. Confirmar diretamente antes de qualquer decisão.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "99 m² + terraço de 24 m²", price: "158 000 € (valor apresentado pela agência)", external: true },
  },
  {
    sourceRecordId: "external:ccore:boa-vista-sal-rei-t1-bvcale-01rc",
    sourceSet: "externalPropertyListings", kind: "property",
    name: "Apartamento T1 novo com terraço — Sal Rei",
    category: "Apartamento", island: "Boa Vista", municipality: "Boa Vista", location: "Sal Rei, Boa Vista",
    description: "Apartamento T1 em empreendimento novo, com 56,6 m², um quarto, uma casa de banho e terraço privativo. O edifício terá elevador e pré-instalação de ar condicionado. Em construção, com conclusão indicada para 2028. Preço anunciado: 76.000 €. Referência BVCALE_01RC. Confirme unidade disponível, condições de pagamento e prazo com a agência.",
    phone: "+238 998 9559", whatsapp: "+238 998 9559", email: "geral@ccoreinvestments.com", website: "",
    sourceUrl: "https://www.ccoreinvestments.com/detalhe-propriedade/cabo-verde-apartamento-t1-noco-para-venda-sal-rei-praia-do-estoril-ilha-da-boavista-apartamentos-para-venda-na-ilha-da-boavista-praia-do-estoril-vista-mar-em-fr/925412",
    sourceLabel: "Anúncio externo · CCORE Investments",
    verificationNote: "Página individual consultada em 25/12/2026. Empreendimento em construção; conclusão indicada pela fonte para 2028. Confirmar disponibilidade e cronograma com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "56,6 m²", price: "76 000 € (valor apresentado pela agência)", external: true },
  },
  {
    sourceRecordId: "external:ccore:boa-vista-sal-rei-t2-bvcadeb-02a6rc",
    sourceSet: "externalPropertyListings", kind: "property",
    name: "Apartamento T2 novo com terraço — Sal Rei",
    category: "Apartamento", island: "Boa Vista", municipality: "Boa Vista", location: "Sal Rei, Boa Vista",
    description: "Apartamento T2 em empreendimento novo, com 87 m², dois quartos e duas casas de banho. O projeto prevê terraços privativos e rooftop nos áticos, elevador e pré-instalação de ar condicionado. Em construção, com conclusão indicada para 2028. Preço anunciado para esta unidade: 220.000 €. Referência BVCADEB_02A6RC. Confirme planta, unidade disponível, condições de pagamento e prazo com a agência.",
    phone: "+238 998 9559", whatsapp: "+238 998 9559", email: "geral@ccoreinvestments.com", website: "",
    sourceUrl: "https://www.ccoreinvestments.com/detalhe-propriedade/cabo-verde-apartamento-t1-noco-para-venda-sal-rei-praia-do-estoril-ilha-da-boavista-apartamentos-para-venda-na-ilha-da-boavista-praia-do-estoril-vista-mar-em-fr/925633",
    sourceLabel: "Anúncio externo · CCORE Investments",
    verificationNote: "Página individual consultada em 25/12/2026. Empreendimento em construção; conclusão indicada pela fonte para 2028. Confirmar disponibilidade e condições com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "87 m²", price: "220 000 € (valor apresentado pela agência)", external: true },
  },
  {
    sourceRecordId: "external:imomaio:ponta-preta-terreno-550m2-11425",
    sourceSet: "externalPropertyListings", kind: "property",
    name: "Terreno urbanizado em Ponta Preta",
    category: "Terreno", island: "Maio", municipality: "Maio", location: "Ponta Preta, Vila do Maio",
    description: "Terreno urbanizado com 550 m², água e eletricidade disponíveis, próximo da praia de Ponta Preta. A ficha indica possibilidade de construção R+1. Preço anunciado: 55.000 €. Referência 11425. Confirme limites, enquadramento urbanístico, documentação e disponibilidade diretamente com a agência.",
    phone: "+33 6 72 83 56 28", whatsapp: "+33 6 72 83 56 28", email: "dg@imomaio.com", website: "",
    sourceUrl: "https://imomaio.com/proprietes/lote/a-vendre-pt-pt/vila-do-maio-pt-pt/ponta-preta-pt-pt/terrain-secteur-recherche/?lang=pt-pt",
    sourceLabel: "Anúncio externo · Imo Maio",
    verificationNote: "Página individual consultada em 25/12/2026. Confirmar disponibilidade, limites do lote e viabilidade construtiva com a agência e autoridades competentes.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "550 m²", price: "55 000 € (valor apresentado pela agência)", external: true },
  },

  {
    sourceRecordId: "external:boavista2000:praia-cabral-t2-al034s",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T2 mobilado em frente ao mar — Villa Cabral",
    category: "Apartamento", island: "Boa Vista", municipality: "Boa Vista", location: "Praia de Cabral, Sal Rei",
    description: "Apartamento T2 mobilado no rés-do-chão do complexo Chério do Mar, com entrada independente e terraço habitável de 20 m². A ficha da agência indica 2 quartos, 1 casa de banho e disponibilidade à data da consulta. Referência AL034S. Confirme preço e disponibilidade diretamente com a agência.",
    phone: "+393387587220", whatsapp: "", email: "", website: "",
    sourceUrl: "https://boavista2000.com/pt/immobili/espacoso-apartamento-t2-mobilado-com-entrada-independente-em-frente-ao-mar-2/",
    sourceLabel: "Anúncio externo · Boavista2000", verificationNote: "Página individual consultada em 25/12/2026; a fonte assinala o imóvel como disponível. Confirme sempre preço e disponibilidade com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "86 m² + terraço de 20 m²", price: "155 000 €", external: true },
  },
  {
    sourceRecordId: "external:boavista2000:sal-rei-t1-tg004b",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T1 mobilado com varanda — Sal Rei",
    category: "Apartamento", island: "Boa Vista", municipality: "Boa Vista", location: "Sal Rei",
    description: "Apartamento T1 mobilado, com 66 m², uma casa de banho e varanda coberta. A descrição da agência destaca a vista para o mar a partir da cozinha. Referência TG004B. Confirme preço e disponibilidade diretamente com a agência.",
    phone: "+393387587220", whatsapp: "", email: "", website: "",
    sourceUrl: "https://boavista2000.com/pt/immobili/apartamento-t1-mobilado-com-vista-para-o-mar-a-partir-da-cozinha-e-ampla-varanda-coberta/",
    sourceLabel: "Anúncio externo · Boavista2000", verificationNote: "Página individual consultada em 25/12/2026; a fonte assinala o imóvel como disponível. Confirme sempre preço e disponibilidade com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "66 m²", price: "70 000 €", external: true },
  },

  {
    sourceRecordId: "external:boavista2000:b1-residences-penthouse-al13v",
    sourceSet: "externalPropertyListings", kind: "property", name: "Penthouse T2 no empreendimento B1 Residences",
    category: "Penthouse", island: "Boa Vista", municipality: "Boa Vista", location: "Sal Rei",
    description: "Penthouse T2 com cerca de 174 m², terraço de 67 m² e duas casas de banho, num empreendimento residencial em Sal Rei. A ficha da agência indica disponibilidade. Referência AL13V. Confirme fase do projeto, características finais, preço e disponibilidade diretamente com a agência.",
    phone: "+393387587220", whatsapp: "", email: "", website: "",
    sourceUrl: "https://boavista2000.com/pt/immobili/penthouse-exclusiva-no-prestigiado-empreendimento-b1-residences/",
    sourceLabel: "Anúncio externo · Boavista2000", verificationNote: "Página individual consultada em 25/12/2026; a fonte assinala o imóvel como disponível. Confirmar todos os detalhes diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "174 m² + terraço de 67 m²", price: "266 810 €", external: true },
  },
  {
    sourceRecordId: "external:boavista2000:estrela-do-mar-t1-al071v",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T1 mobilado no Estrela do Mar",
    category: "Apartamento", island: "Boa Vista", municipality: "Boa Vista", location: "Estrela do Mar, Sal Rei",
    description: "Apartamento T1 mobilado com cerca de 62 m², uma casa de banho e varanda, no complexo Estrela do Mar, perto da Praia do Estoril. A agência informa que as fotografias publicadas são ilustrativas e de uma unidade semelhante; pode fornecer imagens da unidade efetiva. Referência AL071V.",
    phone: "+393387587220", whatsapp: "", email: "", website: "",
    sourceUrl: "https://boavista2000.com/pt/immobili/apartamento-t1-no-estrela-do-mar-sal-rei/",
    sourceLabel: "Anúncio externo · Boavista2000", verificationNote: "Página individual consultada em 25/12/2026; a fonte assinala o imóvel como disponível. Fotografias ilustrativas: solicitar imagens da unidade efetiva.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "62 m²", price: "73 000 €", external: true },
  },
  {
    sourceRecordId: "external:boavista2000:sal-rei-penthouse-al033p",
    sourceSet: "externalPropertyListings", kind: "property", name: "Penthouse T2 no centro de Sal Rei",
    category: "Penthouse", island: "Boa Vista", municipality: "Boa Vista", location: "Praça principal, Sal Rei",
    description: "Penthouse T2 com cerca de 111 m², duas casas de banho, cozinha nova e vista parcial para o oceano, situada na praça principal de Sal Rei. A ficha da agência indica disponibilidade. Referência AL033P. Confirme preço e disponibilidade diretamente com a agência.",
    phone: "+393387587220", whatsapp: "", email: "", website: "",
    sourceUrl: "https://boavista2000.com/pt/immobili/um-penthouse-elegante-no-coracao-de-sal-rei/",
    sourceLabel: "Anúncio externo · Boavista2000", verificationNote: "Página individual consultada em 25/12/2026; a fonte assinala o imóvel como disponível. Confirme preço e disponibilidade diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "111 m²", price: "170 000 €", external: true },
  },

  {
    sourceRecordId: "external:casasapo:ponta-do-sol-t1-53m2",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T1 na Ponta do Sol — Casa Laranja",
    category: "Apartamento", island: "Santo Antão", municipality: "Ribeira Grande", location: "Zona Chã, Ponta do Sol",
    description: "Apartamento T1 de 53 m², no segundo andar, com um quarto, uma casa de banho, sala luminosa e cozinha equipada. A ficha indica estado bem conservado e pronto a habitar, com varanda/terraço partilhado e vistas para o mar e montanha. Confirme condições e disponibilidade diretamente com a proprietária através da Casa Sapo.",
    phone: "", whatsapp: "", email: "", website: "",
    sourceUrl: "https://casasapo.cv/comprar-apartamento-t1-ribeira-grande-n-s-livramento-vila-de-ponta-do-sol-dfff6e5d-9f0d-42b4-acae-dd87358befa1.html",
    sourceLabel: "Anúncio externo · Casa Sapo", verificationNote: "Página individual consultada em 25/12/2026; anúncio publicado há mais de um mês. Confirmar disponibilidade e condições diretamente com a anunciante.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "53 m²", price: "69 000 €", external: true },
  },
  {
    sourceRecordId: "external:casasapo:ca-debora-residence-t2",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T2 no Ca Debora Residence",
    category: "Apartamento", island: "Boa Vista", municipality: "Boa Vista", location: "Sal Rei",
    description: "Apartamento T2 em empreendimento residencial e turístico junto ao mar, com dois quartos, duas casas de banho, terraços amplos e coberturas com rooftop privativo. Unidade em construção. Área útil de 80 m² e área bruta de 88,5 m². Preço não indicado na ficha consultada; solicite valores, prazo de conclusão e disponibilidade à Marranas Imobiliária.",
    phone: "", whatsapp: "", email: "", website: "http://marranasimobiliaria.pt",
    sourceUrl: "https://casasapo.cv/comprar-apartamento-t2-boa-vista-santa-isabel-vila-de-sal-rei-%28us%29-cb6a37b8-6a5d-11f1-9a8d-060000000057.html",
    sourceLabel: "Anúncio externo · Casa Sapo / Marranas Imobiliária", verificationNote: "Página individual consultada em 25/12/2026; anúncio publicado há mais de um mês e marcado em construção. Preço e disponibilidade devem ser confirmados com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "80 m² úteis · 88,5 m² brutos", price: "Preço sob consulta", external: true },
  },

  {
    sourceRecordId: "external:casasapo:azul-tower-t2-72m2",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T2 no Azul Tower — 6.º piso",
    category: "Apartamento", island: "Boa Vista", municipality: "Boa Vista", location: "Sal Rei",
    description: "Apartamento T2 em construção no Azul Tower, no sexto piso, com dois quartos, duas casas de banho e varanda com vista aberta. Área útil de 72,9 m² e área bruta de cerca de 90 m². O empreendimento prevê piscina infinita no rooftop, elevadores e áreas comuns. Preço sob consulta junto da Marranas Imobiliária.",
    phone: "", whatsapp: "", email: "", website: "http://marranasimobiliaria.pt",
    sourceUrl: "https://casasapo.cv/comprar-apartamento-t2-boa-vista-santa-isabel-vila-de-sal-rei-%28us%29-271f8551-69a6-11f1-9a8d-060000000057.html",
    sourceLabel: "Anúncio externo · Casa Sapo / Marranas Imobiliária", verificationNote: "Página individual consultada em 25/12/2026; anúncio publicado há mais de um mês e marcado em construção. Confirmar preço, prazo e disponibilidade com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "72,9 m² úteis · 90 m² brutos", price: "Preço sob consulta", external: true },
  },
  {
    sourceRecordId: "external:casasapo:azul-tower-t1-57m2",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T1 no Azul Tower — 3.º piso",
    category: "Apartamento", island: "Boa Vista", municipality: "Boa Vista", location: "Sal Rei",
    description: "Apartamento T1 em construção no Azul Tower, no terceiro piso, com um quarto, uma casa de banho e varanda com vista aberta. Área útil de 57,9 m² e área bruta de cerca de 69,7 m². O empreendimento prevê piscina infinita no rooftop, elevadores e jardins. Preço sob consulta junto da Marranas Imobiliária.",
    phone: "", whatsapp: "", email: "", website: "http://marranasimobiliaria.pt",
    sourceUrl: "https://casasapo.cv/comprar-apartamento-t1-boa-vista-santa-isabel-vila-de-sal-rei-%28us%29-c7e02418-698f-11f1-9a8d-060000000057.html",
    sourceLabel: "Anúncio externo · Casa Sapo / Marranas Imobiliária", verificationNote: "Página individual consultada em 25/12/2026; anúncio publicado há mais de um mês e marcado em construção. Confirmar preço, prazo e disponibilidade com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "57,9 m² úteis · 69,7 m² brutos", price: "Preço sob consulta", external: true },
  },,

  {
    sourceRecordId: "external:casasapo:palmarejo-t3-888101003-2",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T3 em Palmarejo · 130 m²",
    category: "Apartamento", island: "Santiago", municipality: "Praia", location: "Palmarejo, Nossa Senhora da Graça, Praia",
    description: "Apartamento T3 em construção, com 130,48 m², uma suíte, dois quartos adicionais, duas casas de banho, duas varandas, cozinha equipada, elevador, videoporteiro e gerador de emergência. Referência CasaSAPO_888101003-2. O preço não está indicado na ficha; solicite condições e disponibilidade à Saffira Mediação Imobiliária.",
    phone: "", whatsapp: "", email: "", website: "https://saffira.pt",
    sourceUrl: "https://casasapo.cv/comprar-apartamento-t3-praia-n-s-da-graca-palmarejo-459e1756-d2f2-11f1-b6e5-060000000058.html",
    sourceLabel: "Anúncio externo · CASA SAPO / Saffira",
    verificationNote: "Ficha consultada em 25/12/2026; publicada há mais de um mês. Preço e disponibilidade a confirmar diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "130,48 m²", price: "Preço sob consulta", external: true },
  },
  {
    sourceRecordId: "external:casasapo:ocean-view-mindelo-t2-152",
    sourceSet: "externalPropertyListings", kind: "property", name: "Ocean View Residences · T2 · 152 m²",
    category: "Apartamento", island: "São Vicente", municipality: "Mindelo", location: "Mindelo, São Vicente",
    description: "Apartamento T2 em construção, com 152 m² úteis, duas casas de banho, varanda com vista para o mar e Monte Cara, cozinha equipada, acabamentos de gama alta, garagem e elevador. Referência CasaSAPO_888101001-6. Peça plantas, preço e condições de aquisição à Saffira Mediação Imobiliária.",
    phone: "", whatsapp: "", email: "", website: "https://saffira.pt",
    sourceUrl: "https://casasapo.cv/comprar-apartamento-t2-sao-vicente-mindelo-2e08ee3d-be67-11f1-b6e5-060000000058.html",
    sourceLabel: "Anúncio externo · CASA SAPO / Saffira",
    verificationNote: "Ficha consultada em 25/12/2026; publicada há mais de um mês. Preço e disponibilidade a confirmar diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "152 m²", price: "Preço sob consulta", external: true },
  },
  {
    sourceRecordId: "external:casasapo:ocean-view-mindelo-t2-120",
    sourceSet: "externalPropertyListings", kind: "property", name: "Ocean View Residences · T2 · 120 m²",
    category: "Apartamento", island: "São Vicente", municipality: "Mindelo", location: "Mindelo, São Vicente",
    description: "Unidade T2 em construção com 120 m² úteis, duas casas de banho, varanda com vista para o mar e Monte Cara, cozinha equipada, garagem e elevador. Referência CasaSAPO_888101001-5. Solicite plantas, preço e disponibilidade à Saffira Mediação Imobiliária.",
    phone: "", whatsapp: "", email: "", website: "https://saffira.pt",
    sourceUrl: "https://casasapo.cv/comprar-apartamento-t2-sao-vicente-mindelo-ab09ce01-be66-11f1-b6e5-060000000058.html",
    sourceLabel: "Anúncio externo · CASA SAPO / Saffira",
    verificationNote: "Ficha consultada em 25/12/2026; publicada há mais de um mês. Preço e disponibilidade a confirmar diretamente com a agência.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "120 m²", price: "Preço sob consulta", external: true },
  },,

  {
    sourceRecordId: "external:habiuno:ccore-sal-antonio-sousa-t2-elo-02xp4",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T2 com vista mar e piscina no rooftop",
    category: "Apartamento", island: "Sal", municipality: "Sal", location: "Praia António Sousa, Santa Maria",
    description: "Apartamento T2 anunciado pela CCORE Investments, com 87,81 m², duas casas de banho, vista mar, varanda e piscina no rooftop. Referência ELO_02XP4. A localização indicada pode ser aproximada; confirme morada, preço e disponibilidade com o anunciante.",
    phone: "", whatsapp: "", email: "", website: "https://ccoreinvestments.com",
    sourceUrl: "https://habiuno.com/properties/local-ccore-a66e0379e9f8c1c824bbafd4",
    sourceLabel: "Anúncio externo · Habiuno / CCORE Investments",
    verificationNote: "Ficha consultada em 25/12/2026; anúncio datado de 06/11/2026. Preço e disponibilidade a confirmar diretamente.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "87,81 m²", price: "180 000 USD (valor apresentado pela fonte)", external: true },
  },
  {
    sourceRecordId: "external:habiuno:ccore-sal-antonio-sousa-t1-elo-01zp4",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T1 com vista mar e piscina no rooftop",
    category: "Apartamento", island: "Sal", municipality: "Sal", location: "Praia António Sousa, Santa Maria",
    description: "Apartamento T1 anunciado pela CCORE Investments, com 57,67 m², uma casa de banho, vista mar, varanda e piscina no rooftop. Referência ELO_01ZP4. Confirme a localização exata, preço e disponibilidade diretamente.",
    phone: "", whatsapp: "", email: "", website: "https://ccoreinvestments.com",
    sourceUrl: "https://habiuno.com/properties/local-ccore-b9371bd20b6f7173b96ddb11",
    sourceLabel: "Anúncio externo · Habiuno / CCORE Investments",
    verificationNote: "Ficha consultada em 25/12/2026; anúncio datado de 06/11/2026. Preço e disponibilidade a confirmar.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "57,67 m²", price: "125 000 USD (valor apresentado pela fonte)", external: true },
  },
  {
    sourceRecordId: "external:habiuno:ccore-sal-antonio-sousa-studio-elo-00lp1",
    sourceSet: "externalPropertyListings", kind: "property", name: "Estúdio novo com piscina no rooftop",
    category: "Estúdio", island: "Sal", municipality: "Sal", location: "Praia António Sousa, Santa Maria",
    description: "Estúdio novo anunciado pela CCORE Investments, com 49,52 m² e uma casa de banho, em empreendimento com piscina no rooftop. Referência ELO_00LP1. Confirme a localização exata, preço e disponibilidade.",
    phone: "", whatsapp: "", email: "", website: "https://ccoreinvestments.com",
    sourceUrl: "https://habiuno.com/properties/local-ccore-d8982cf1063340404755708b",
    sourceLabel: "Anúncio externo · Habiuno / CCORE Investments",
    verificationNote: "Ficha consultada em 25/12/2026; anúncio datado de 06/11/2026. Preço e disponibilidade a confirmar.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "49,52 m²", price: "105 000 USD (valor apresentado pela fonte)", external: true },
  },
  {
    sourceRecordId: "external:habiuno:ccore-boa-vista-estoril-t1-apcordiabv-01rc",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T1 mobilado em Estoril",
    category: "Apartamento", island: "Boa Vista", municipality: "Boa Vista", location: "Estoril, Sal Rei",
    description: "Apartamento T1 mobilado com 55 m² e uma casa de banho, anunciado pela CCORE Investments. A ficha indica proximidade à praia e zona comercial. Referência APCORDIABV_01RC. Confirme preço e disponibilidade diretamente.",
    phone: "", whatsapp: "", email: "", website: "https://ccoreinvestments.com",
    sourceUrl: "https://habiuno.com/properties/local-ccore-03f5c0a653e10c273fc2daa0",
    sourceLabel: "Anúncio externo · Habiuno / CCORE Investments",
    verificationNote: "Ficha consultada em 25/12/2026; anúncio datado de 06/11/2026. Preço e disponibilidade a confirmar.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "55 m²", price: "100 000 USD (valor apresentado pela fonte)", external: true },
  },
  {
    sourceRecordId: "external:habiuno:ccore-praia-palmarejo-t3-twinocea-03brc",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T3 novo em Palmarejo",
    category: "Apartamento", island: "Santiago", municipality: "Praia", location: "Palmarejo, Praia",
    description: "Apartamento T3 novo com 177,5 m², três casas de banho e estacionamento incluído, anunciado pela CCORE Investments. Referência TWINOCEA_03BRC. Confirme morada exata, preço e disponibilidade.",
    phone: "", whatsapp: "", email: "", website: "https://ccoreinvestments.com",
    sourceUrl: "https://habiuno.com/properties/local-ccore-0d03b4797440e550e7c87cfe",
    sourceLabel: "Anúncio externo · Habiuno / CCORE Investments",
    verificationNote: "Ficha consultada em 25/12/2026; anúncio datado de 06/11/2026. Preço e disponibilidade a confirmar.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "177,5 m²", price: "199 519 USD (valor apresentado pela fonte)", external: true },
  },
  {
    sourceRecordId: "external:habiuno:ccore-sao-vicente-santa-filomena-t2-santfil-02",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T2 novo com piscina privada em Santa Filomena",
    category: "Apartamento", island: "São Vicente", municipality: "Mindelo", location: "Santa Filomena, Mindelo",
    description: "Apartamento T2 novo com 162,17 m², três casas de banho, piscina privada e estacionamento incluído, anunciado pela CCORE Investments. Referência SANTFIL_02. Confirme morada, características e disponibilidade.",
    phone: "", whatsapp: "", email: "", website: "https://ccoreinvestments.com",
    sourceUrl: "https://habiuno.com/properties/local-ccore-158411fc9abdc4ef2678636e",
    sourceLabel: "Anúncio externo · Habiuno / CCORE Investments",
    verificationNote: "Ficha consultada em 25/12/2026; anúncio datado de 06/11/2026. Preço e disponibilidade a confirmar.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "162,17 m²", price: "160 000 USD (valor apresentado pela fonte)", external: true },
  },
  {
    sourceRecordId: "external:habiuno:ccore-mindelo-centro-historico-t2-centrhistmind-02esqp3",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T2 novo no Centro Histórico de Mindelo",
    category: "Apartamento", island: "São Vicente", municipality: "Mindelo", location: "Centro Histórico, Mindelo",
    description: "Apartamento T2 novo com 89,65 m² e três casas de banho, anunciado pela CCORE Investments. A ficha indica localização central, elevador e vista cidade. Referência CENTRHISTMIND_02ESQP3. Confirme preço, morada exata e disponibilidade.",
    phone: "", whatsapp: "", email: "", website: "https://ccoreinvestments.com",
    sourceUrl: "https://habiuno.com/properties/local-ccore-2f9f6494db4d474163618427",
    sourceLabel: "Anúncio externo · Habiuno / CCORE Investments",
    verificationNote: "Ficha consultada em 25/12/2026; anúncio datado de 06/11/2026. Preço e disponibilidade a confirmar.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "89,65 m²", price: "135 000 USD (valor apresentado pela fonte)", external: true },
  },
  {
    sourceRecordId: "external:habiuno:ccore-santa-maria-t2-condominio-02dp2",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T2 novo com piscina em Santa Maria",
    category: "Apartamento", island: "Sal", municipality: "Sal", location: "Santa Maria, Sal",
    description: "Apartamento T2 mobilado com 90,4 m² e duas casas de banho, em condomínio com piscina, terraço e elevador, anunciado pela CCORE Investments. Referência CONDOMINIO_02DP2. Confirme preço, morada exata e disponibilidade.",
    phone: "", whatsapp: "", email: "", website: "https://ccoreinvestments.com",
    sourceUrl: "https://habiuno.com/properties/local-ccore-30e034c3a85d787b4ff55db3",
    sourceLabel: "Anúncio externo · Habiuno / CCORE Investments",
    verificationNote: "Ficha consultada em 25/12/2026; anúncio datado de 06/11/2026. Preço e disponibilidade a confirmar.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "90,4 m²", price: "169 500 USD (valor apresentado pela fonte)", external: true },
  },,

  {
    sourceRecordId: "external:ditudu:santo-antao-cha-matinho-land-2026",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno para habitação e comércio em Chã de Matinho",
    category: "Terreno", island: "Santo Antão", municipality: "Porto Novo", location: "Chã de Matinho Norte, Porto Novo",
    description: "Terreno com 300 m², dimensões indicadas de 15 m × 20 m. A ficha refere uso autorizado para habitação e comércio, área coberta permitida de 187,5 m² e possibilidade de rés-do-chão mais dois pisos. Lote renovado no portal em dezembro de 2026.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/vende-se-terreno-em-santo-antao-cha-de-matinho?returnTo=/",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 21/12/2026. Confirmar documentação, parâmetros urbanísticos e disponibilidade com o anunciante.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "300 m²", price: "2 800 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:ditudu:tarrafal-chao-bom-lem-mendes-land-9378",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno em Chão Bom – Lém Mendes, Tarrafal",
    category: "Terreno", island: "Santiago", municipality: "Tarrafal", location: "Chão Bom, Lém Mendes, Tarrafal",
    description: "Lote n.º 9378 com 135,90 m², em zona residencial. A descrição indica possibilidade de construção de rés-do-chão mais dois pisos. O anúncio refere documentação municipal disponível, mas registo na Conservatória ainda por concluir.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/vende-se-terreno-no-tarrafal?returnTo=/",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 18/12/2026. A própria fonte informa que o registo na Conservatória está por concluir; confirmar situação jurídica antes de qualquer negócio.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "135,90 m²", price: "2 150 000 CVE (negociável)", external: true },
  },
  {
    sourceRecordId: "external:ditudu:praia-palha-c-vila-acacia-t3",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T3 – Vila Acácia II, Palha C",
    category: "Apartamento", island: "Santiago", municipality: "Praia", location: "Vila Acácia II, Palha C, Praia",
    description: "Apartamento T3 usado, com três quartos, duas casas de banho, sala ampla, cozinha e área de serviço. A ficha não informa a área útil.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/apartamento-t3-vila-acacia-ii-palha-c?returnTo=/",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 15/12/2026. Área não indicada na fonte; confirmar disponibilidade e detalhes com o anunciante.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Não indicada", price: "7 700 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:ditudu:praia-palmarejo-house-300m2",
    sourceSet: "externalPropertyListings", kind: "property", name: "Moradia de dois pisos em Palmarejo",
    category: "Moradia", island: "Santiago", municipality: "Praia", location: "Palmarejo, Praia",
    description: "Moradia usada implantada num terreno de 180 m², com 300 m² de área total de construção distribuída por dois pisos. A ficha indica dois quartos, duas casas de banho e documentação.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/moradia-a-venda-palmarejo?returnTo=/",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 15/12/2026. Confirmar distribuição, estado, documentação e disponibilidade com o anunciante.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "300 m² de construção; terreno de 180 m²", price: "17 500 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:ditudu:santiago-sao-filipe-land-2026",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno para construção em São Filipe, Santiago",
    category: "Terreno", island: "Santiago", municipality: "Santiago", location: "São Filipe, Santiago (localização indicada genericamente pela fonte)",
    description: "Terreno anunciado para construção de moradia ou projeto imobiliário. A fonte refere zona tranquila, fácil acesso e documentação em ordem, mas não indica área nem localização mais precisa.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/vende-se-terreno-em-sao-filipe-ilha-de-santiago?returnTo=/",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 15/12/2026. Área e localização exata não indicadas; confirmar antes de qualquer visita ou negócio.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Não indicada", price: "2 500 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:ditudu:sal-santa-maria-land-188m2",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno para construção em Santa Maria",
    category: "Terreno", island: "Sal", municipality: "Sal", location: "Santa Maria, Sal",
    description: "Terreno com 188 m², anunciado para construção de moradia, apartamentos ou projeto de investimento. A ficha indica documentação.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/venda-de-terreno-em-santa-maria?returnTo=/",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 15/12/2026. Confirmar localização exata, parâmetros de construção e disponibilidade.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "188 m²", price: "1 880 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:ditudu:mindelo-ribeira-craquinha-land",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno em Ribeira de Craquinha",
    category: "Terreno", island: "São Vicente", municipality: "Mindelo", location: "Ribeira de Craquinha, Mindelo",
    description: "Terreno anunciado como oportunidade para construção de habitação ou investimento numa zona em crescimento. A área não está indicada na ficha consultada.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/vende-se-terreno-ribeira-de-craquinha?returnTo=/",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 15/12/2026. Área e parâmetros de construção a confirmar diretamente.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Não indicada", price: "800 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:ditudu:mindelo-ribeira-juliao-iii-land",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno em Ribeira de Julião III",
    category: "Terreno", island: "São Vicente", municipality: "Mindelo", location: "Ribeira de Julião III, Mindelo",
    description: "Terreno anunciado numa zona em crescimento, com documentação indicada como disponível e preço negociável. A área não está indicada na ficha.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/vende-se-terreno-ribeira-de-juliao-iii-mindelo?returnTo=/",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 21/12/2026. Confirmar área, documentação e disponibilidade.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Não indicada", price: "900 000 CVE (negociável)", external: true },
  },
  {
    sourceRecordId: "external:ditudu:mindelo-cha-alecrim-canalona-land",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno em Chã de Alecrim – Canalona",
    category: "Terreno", island: "São Vicente", municipality: "Mindelo", location: "Chã de Alecrim, Canalona, Mindelo",
    description: "Terreno anunciado para construção de habitação ou investimento. A fonte indica preço negociável, mas não apresenta a área.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/vende-se-terreno-cha-de-alecrim-canalona?returnTo=/",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 21/12/2026. Confirmar área, parâmetros urbanísticos e disponibilidade.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Não indicada", price: "2 700 000 CVE (negociável)", external: true },
  },
  {
    sourceRecordId: "external:imoauto:sao-vicente-ribeira-juliao-225m2",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno de 225 m² para até seis habitações em Ribeira Julião",
    category: "Terreno", island: "São Vicente", municipality: "Mindelo", location: "Ribeira Julião, Mindelo",
    description: "Terreno de 225 m², com possibilidade indicada na ficha de construção de três pisos e até seis habitações. O anúncio destaca proximidade a serviços, universidades, praias e infraestruturas de Mindelo.",
    phone: "", whatsapp: "", email: "", website: "https://www.imoauto.cv",
    sourceUrl: "https://www.imoauto.cv/listings/12840e4e-0d12-4967-bed3-af8b56d1cbbe",
    sourceLabel: "Anúncio externo · IMOAUTO",
    verificationNote: "Ficha consultada em 25/12/2026. Confirmar parâmetros urbanísticos, documentação e disponibilidade com o anunciante.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "225 m²", price: "3 200 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:imoauto:mindelo-madeiralzinho-t3-189m2",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T3 novo em Madeiralzinho",
    category: "Apartamento", island: "São Vicente", municipality: "Mindelo", location: "Madeiralzinho, Mindelo",
    description: "Apartamento T3 novo com 189 m², duas casas de banho, no terceiro andar de edifício com elevador e estacionamento. A ficha indica construção em 2025.",
    phone: "", whatsapp: "", email: "", website: "https://www.imoauto.cv",
    sourceUrl: "https://www.imoauto.cv/listings/d2571919-5308-4655-b435-61551eb60ce2",
    sourceLabel: "Anúncio externo · IMOAUTO",
    verificationNote: "Ficha consultada em 25/12/2026. Confirmar disponibilidade e documentação com o anunciante.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "189 m²", price: "16 500 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:imoauto:praia-achada-sao-filipe-t3-148m2",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T3 em condomínio IFH – Achada São Filipe",
    category: "Apartamento", island: "Santiago", municipality: "Praia", location: "Achada São Filipe, Vila Norte, Praia",
    description: "Apartamento T3 com 148 m², três quartos e duas casas de banho, situado num condomínio fechado da IFH em Achada São Filipe.",
    phone: "", whatsapp: "", email: "", website: "https://www.imoauto.cv",
    sourceUrl: "https://www.imoauto.cv/listings/e773b0c8-53a0-4a04-8cce-b2110307ddca",
    sourceLabel: "Anúncio externo · IMOAUTO",
    verificationNote: "Ficha consultada em 25/12/2026. A localização é aproximada segundo a fonte; confirmar disponibilidade e documentação.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "148 m²", price: "11 000 000 CVE", external: true },
  },,

  {
    sourceRecordId: "external:ditudu:sal-santa-maria-t1-bairro-sao-paulo",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T1 em construção – Bairro São Paulo",
    category: "Apartamento", island: "Sal", municipality: "Sal", location: "Bairro São Paulo, Santa Maria, Sal",
    description: "Apartamento T1 no último andar, com três frentes, duas varandas privativas, cozinha equipada e ar condicionado. Empreendimento em construção, com entrega prevista pela fonte para abril de 2027. Preço sob consulta.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/910123697",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 15/12/2026. Prazo de entrega é previsão do anunciante e deve ser confirmado.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Não indicada", price: "Preço a combinar", external: true },
  },
  {
    sourceRecordId: "external:ditudu:mindelo-madeiral-land-399995",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno para construção em Madeiral",
    category: "Terreno", island: "São Vicente", municipality: "Mindelo", location: "Madeiral, Mindelo",
    description: "Terreno anunciado para construção de habitação ou investimento, situado numa zona em desenvolvimento e com acesso facilitado. A área não está indicada na ficha pública.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/terreno-a-venda-em-madeiral",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 21/12/2026. Confirmar área, localização exata e documentação.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Não indicada", price: "399 995 CVE", external: true },
  },
  {
    sourceRecordId: "external:ditudu:mindelo-lombo-tanque-land",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno em Lombo Tanque",
    category: "Terreno", island: "São Vicente", municipality: "Mindelo", location: "Lombo Tanque, Mindelo",
    description: "Terreno anunciado como pronto para iniciar o processo de construção, numa localização indicada pelo anunciante como excelente. A área não está publicada.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/vende-se-terreno-lombo-tanque",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 15/12/2026. Confirmar área, licença e documentação antes de avançar.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Não indicada", price: "1 150 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:ditudu:mindelo-pedra-rolada-land-72m2",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno de 72 m² em Pedra Rolada",
    category: "Terreno", island: "São Vicente", municipality: "Mindelo", location: "Pedra Rolada, Mindelo",
    description: "Lote de 72 m², anunciado com possibilidade de construção até três pisos e meio. A ficha indica documentação disponível.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/terreno-a-venda",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 15/12/2026. Confirmar parâmetros urbanísticos e documentação com o anunciante.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "72 m²", price: "1 080 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:ditudu:mindelo-ribeira-juliao-land-135m2",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno de 135 m² em Ribeira de Julião",
    category: "Terreno", island: "São Vicente", municipality: "Mindelo", location: "Ribeira de Julião, Mindelo",
    description: "Lote de 135 m², anunciado com possibilidade de construção até três pisos e meio. A ficha indica documentação disponível.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/terreno-a-venda-z9kux",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 15/12/2026. Confirmar parâmetros urbanísticos e documentação com o anunciante.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "135 m²", price: "750 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:ditudu:mindelo-pedra-rolada-land-96m2-project",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno de 96 m² com projeto em Pedra Rolada",
    category: "Terreno", island: "São Vicente", municipality: "Mindelo", location: "Pedra Rolada, Mindelo",
    description: "Terreno de 96 m². A ficha refere possibilidade de construção até três pisos e meio e inclui projeto, cálculo de estabilidade e licença de construção, conforme informação do anunciante.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/terreno-a-venda-excelente-opotunidade-de-investimento",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 15/12/2026. Confirmar validade da licença, projeto e documentação junto das entidades competentes.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "96 m²", price: "980 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:ditudu:mindelo-ribeira-vinha-ii-land-224m2",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno de 224 m² com projeto aprovado em Ribeira de Vinha II",
    category: "Terreno", island: "São Vicente", municipality: "Mindelo", location: "Ribeira de Vinha II, São Vicente",
    description: "Terreno de 224 m² junto à estrada. O anúncio afirma que o projeto já foi aprovado pela Câmara Municipal e que falta obter licença para iniciar a construção. O anunciante aceita contrapropostas.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/terreno-a-venda-224-m-em-ribeira-de-vinha-ii-sao-vicente-com-projeto-aprovado-va",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 21/12/2026. Aprovação do projeto e necessidade de licença são declarações da fonte; confirmar junto da Câmara Municipal.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "224 m²", price: "650 000 CVE (negociável)", external: true },
  },
  {
    sourceRecordId: "external:ditudu:mindelo-santa-filomena-land-2026",
    sourceSet: "externalPropertyListings", kind: "property", name: "Terreno em Santa Filomena, Mindelo",
    category: "Terreno", island: "São Vicente", municipality: "Mindelo", location: "Santa Filomena, Mindelo",
    description: "Terreno anunciado para construção de moradia ou investimento numa zona descrita como em crescimento. A ficha não indica a área.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/vende-se-terreno-em-mindelo-santa-filomena",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 21/12/2026. Confirmar área, localização exata e documentação.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Não indicada", price: "2 200 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:ditudu:mindelo-cha-marinha-villa",
    sourceSet: "externalPropertyListings", kind: "property", name: "Vivenda em Chã de Marinha",
    category: "Moradia", island: "São Vicente", municipality: "Mindelo", location: "Chã de Marinha, Mindelo",
    description: "Vivenda anunciada numa zona residencial tranquila, próxima do ISECMAR, escolas, comércio e serviços. A área e a distribuição interior não são detalhadas na ficha pública.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/compre-a-vivenda-dos-seus-sonhos",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 15/12/2026. Confirmar área, número de divisões, documentação e disponibilidade.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Não indicada", price: "42 500 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:ditudu:mindelo-alto-fortim-house",
    sourceSet: "externalPropertyListings", kind: "property", name: "Casa à venda em Alto Fortim",
    category: "Moradia", island: "São Vicente", municipality: "Mindelo", location: "Alto Fortim, Mindelo",
    description: "Casa anunciada para habitação ou investimento, numa zona descrita como tranquila e de fácil acesso. A fonte disponibiliza fotografias e indica contacto para visitas, mas não detalha área nem tipologia.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/casa-a-venda",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 15/12/2026. Confirmar área, tipologia, estado e documentação.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Não indicada", price: "42 000 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:ditudu:mindelo-lazareto-building",
    sourceSet: "externalPropertyListings", kind: "property", name: "Prédio para venda em Lazareto",
    category: "Edifício", island: "São Vicente", municipality: "Mindelo", location: "Lazareto, Mindelo",
    description: "Prédio usado anunciado para habitação ou investimento. A ficha pública não detalha área, número de pisos ou frações.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/compre-este-predio-com-todo-conforto",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 21/12/2026. Confirmar área, frações, estado e documentação.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Não indicada", price: "30 000 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:ditudu:mindelo-santa-filomena-resort-t3",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T3 mobilado em Resort Santa Filomena",
    category: "Apartamento", island: "São Vicente", municipality: "Mindelo", location: "Resort Santa Filomena, 3.º andar, Mindelo",
    description: "Apartamento T3 mobilado, localizado no terceiro andar do empreendimento Resort Santa Filomena. A fonte indica documentação disponível, mas não informa a área.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/vende-se-apartamento-t3",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 21/12/2026. Confirmar área, condomínio e disponibilidade.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Não indicada", price: "17 000 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:ditudu:mindelo-apartment-t2-2026",
    sourceSet: "externalPropertyListings", kind: "property", name: "Apartamento T2 no Mindelo",
    category: "Apartamento", island: "São Vicente", municipality: "Mindelo", location: "Mindelo, 2.º andar",
    description: "Apartamento T2 novo, com duas casas de banho, anunciado no segundo andar. A fonte não informa a área nem o nome do edifício.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/vende-se-apartamento-t2",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 21/12/2026. Confirmar área, edifício, documentação e disponibilidade.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Não indicada", price: "12 100 000 CVE", external: true },
  },
  {
    sourceRecordId: "external:ditudu:mindelo-espia-building",
    sourceSet: "externalPropertyListings", kind: "property", name: "Prédio para venda em Espia",
    category: "Edifício", island: "São Vicente", municipality: "Mindelo", location: "Espia, Mindelo",
    description: "Prédio anunciado como oportunidade de investimento em Espia. A ficha pública não apresenta área, número de pisos ou composição das frações.",
    phone: "", whatsapp: "", email: "", website: "https://ditudu.cv",
    sourceUrl: "https://ditudu.cv/anuncios/vende-se-predio-em-espia-sao-vicente",
    sourceLabel: "Anúncio externo · Ditudu",
    verificationNote: "Ficha consultada em 25/12/2026; renovada em 15/12/2026. Confirmar área, composição, estado e documentação.",
    verificationStatus: "source_published", suggestedPublicVisibility: true,
    sourceMetadata: { area: "Não indicada", price: "6 800 000 CVE", external: true },
  },
];

const statusLabel = (entry: NationalDirectoryEntry) => {
  if (entry.verificationStatus === "confirmed_directly") return "Confirmado diretamente";
  if (entry.verificationStatus === "source_published") return "Fonte pública · confirmar atualidade";
  return "Por confirmar";
};

export default function NationalDirectoryCore({ language = "pt", canAdmin = false, listings = [], onOpenListing }: Props) {
  const [selectedKind, setSelectedKind] = useState<string>("accommodation");
  const [search, setSearch] = useState("");
  const [island, setIsland] = useState("");
  const [municipality, setMunicipality] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [visibleCount, setVisibleCount] = useState(12);

  const isPublicCatalogueEntry = (entry: NationalDirectoryEntry) =>
    entry.verificationStatus === "confirmed_directly" ||
    (entry.verificationStatus === "source_published" && (entry.kind !== "transport" || entry.suggestedPublicVisibility));

  const selectedCategory = CORE_CATEGORIES.find((item) => item.kind === selectedKind) ?? CORE_CATEGORIES[0];
  const publicPropertyEntries = useMemo<NationalDirectoryEntry[]>(() => listings
    .filter((item) => item.listingStatus === "published" && item.category.trim().toLocaleLowerCase("pt-PT") === "imóveis")
    .map((item) => ({
      sourceRecordId: `marketplace:${item.id}`,
      sourceSet: "public_marketplace",
      kind: "property",
      name: item.title,
      category: item.subcategory || item.category,
      island: item.island,
      municipality: item.municipality,
      location: [item.municipality, item.island].filter(Boolean).join(" · "),
      description: item.description,
      phone: item.phone || item.whatsapp,
      whatsapp: item.whatsapp,
      email: "",
      website: "",
      sourceUrl: "",
      sourceLabel: "Anúncio publicado no marketplace",
      verificationNote: "",
      verificationStatus: "source_published",
      suggestedPublicVisibility: true,
      sourceMetadata: { image: item.image, price: item.price, listingId: item.id },
    })), [listings]);
  const entries = useMemo(() => {
    const normalized = search.trim().toLocaleLowerCase("pt-PT");
    const categoryEntries = selectedKind === "property"
      ? [...nationalDirectoryMaster.filter((entry) => entry.kind === selectedKind), ...publicPropertyEntries, ...externalPropertyEntries]
      : nationalDirectoryMaster.filter((entry) => entry.kind === selectedKind);
    return categoryEntries
      .filter(isPublicCatalogueEntry)
      .filter((entry) => !island || entry.island === island)
      .filter((entry) => !municipality || entry.municipality === municipality)
      .filter((entry) => selectedKind !== "property" || !propertyType || entry.category === propertyType)
      .filter((entry) => !normalized || [entry.name, entry.category, entry.island, entry.municipality, entry.location, entry.description].join(" ").toLocaleLowerCase("pt-PT").includes(normalized))
      .sort((a, b) => a.name.localeCompare(b.name, "pt"));
  }, [selectedKind, search, island, municipality, propertyType, canAdmin, publicPropertyEntries]);

  const allForKind = selectedKind === "property"
    ? [...nationalDirectoryMaster.filter((entry) => entry.kind === selectedKind), ...publicPropertyEntries, ...externalPropertyEntries]
    : nationalDirectoryMaster.filter((entry) => entry.kind === selectedKind);
  const hiddenCount = selectedKind === "property" ? 0 : allForKind.length - allForKind.filter(isPublicCatalogueEntry).length;
  const islands: string[] = Array.from(
    new Set<string>(
      allForKind
        .map((entry): string => entry.island)
        .filter((value): value is string => value.length > 0),
    ),
  ).sort((a, b) => a.localeCompare(b, "pt"));

  const municipalities: string[] = Array.from(
    new Set<string>(allForKind.filter((entry) => !island || entry.island === island).map((entry) => entry.municipality).filter((value) => value.length > 0)),
  ).sort((a, b) => a.localeCompare(b, "pt"));

  return (
    <section id="national-directory" aria-labelledby="national-directory-title" style={{ margin: "0 auto 1.6rem", padding: "clamp(1rem, 2.5vw, 1.45rem)", borderRadius: 18, border: "1px solid rgba(148,163,184,.2)", background: "linear-gradient(145deg,#111D31 0%,#0D1728 100%)", boxShadow: "0 16px 36px rgba(0,0,0,.18)" }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: ".8rem", flexWrap: "wrap", marginBottom: "1rem" }}>
        <div>
          <div style={{ color: "#38D6A0", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".14em", textTransform: "uppercase", marginBottom: ".35rem" }}>Diretório nacional</div>
          <h2 id="national-directory-title" style={{ color: "#F8FAFC", fontSize: "clamp(1.35rem,3vw,1.9rem)", lineHeight: 1.15, margin: 0, fontWeight: 850, letterSpacing: "-.035em" }}>Explore as cinco áreas principais</h2>
          <p style={{ color: "#B5C3D8", fontSize: ".88rem", lineHeight: 1.5, margin: ".45rem 0 0" }}>Uma estrutura nacional para encontrar alojamentos, restaurantes, transportes, construção e imóveis por ilha.</p>
        </div>
        <span style={{ color: "#CBD5E1", fontSize: ".78rem", fontWeight: 700, border: "1px solid rgba(148,163,184,.25)", background: "rgba(255,255,255,.04)", padding: ".45rem .7rem", borderRadius: 999 }}>5 categorias centrais</span>
      </div>

      <style>{`@media (max-width: 640px) { .national-directory-category-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: .55rem !important; } .national-directory-category-card { min-height: 0 !important; } .national-directory-category-image { height: 78px !important; } .national-directory-category-content { padding: .62rem .65rem .68rem !important; gap: .28rem !important; } .national-directory-category-title { font-size: .88rem !important; gap: .38rem !important; } .national-directory-category-icon { flex-basis: 23px !important; width: 23px !important; height: 23px !important; font-size: .86rem !important; } .national-directory-category-subtitle { font-size: .68rem !important; line-height: 1.32 !important; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; } .national-directory-category-count { font-size: .59rem !important; padding: .24rem .4rem !important; } }`}</style>\n      <div className="national-directory-category-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,190px),1fr))", gap: ".7rem" }}>
        {CORE_CATEGORIES.map((item) => {
          const active = selectedKind === item.kind;
          return (
            <button key={item.kind} type="button" aria-pressed={active} onClick={() => { setSelectedKind(item.kind); setSearch(""); setIsland(""); setMunicipality(""); setPropertyType(""); setVisibleCount(12); }} className="national-directory-category-card" style={{ position: "relative", overflow: "hidden", textAlign: "left", minHeight: 232, display: "flex", flexDirection: "column", alignItems: "stretch", justifyContent: "flex-start", padding: 0, borderRadius: 16, border: active ? "2px solid #38D6A0" : "1px solid rgba(203,213,225,.22)", background: "#142238", color: "#FFFFFF", cursor: "pointer", boxShadow: active ? "0 0 0 2px rgba(56,214,160,.12),0 12px 28px rgba(0,0,0,.24)" : "0 8px 22px rgba(0,0,0,.2)", transition: "border-color .18s ease,box-shadow .18s ease,transform .18s ease" }}>
              <span className="national-directory-category-image" style={{ position: "relative", display: "block", width: "100%", height: 116, overflow: "hidden", background: "linear-gradient(135deg,#263B56,#101B2D)" }}>
                <img src={item.image} alt="" loading="lazy" onError={(event) => { const target = event.currentTarget; const fallback = "fallbackImage" in item ? item.fallbackImage : undefined; if (fallback && target.src !== fallback) target.src = fallback; else target.style.opacity = "0"; }} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 52%" }} />
                <span aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(5,12,24,.02),rgba(5,12,24,.16))", pointerEvents: "none" }} />
                {active && <span style={{ position: "absolute", top: ".65rem", right: ".65rem", borderRadius: 999, padding: ".28rem .55rem", background: "#0B1728", border: "1px solid rgba(56,214,160,.75)", color: "#A7F3D0", fontSize: ".65rem", fontWeight: 850, letterSpacing: ".04em" }}>SELECIONADO</span>}
              </span>
              <span className="national-directory-category-content" style={{ display: "flex", flex: 1, flexDirection: "column", alignItems: "flex-start", gap: ".38rem", padding: ".82rem .95rem .9rem", background: "linear-gradient(160deg,#1A2B43 0%,#132238 100%)" }}>
                <span className="national-directory-category-title" style={{ display: "flex", alignItems: "center", gap: ".55rem", color: "#F8FAFC", fontSize: "1.02rem", lineHeight: 1.2, fontWeight: 850, letterSpacing: "-.02em" }}>
                  <span className="national-directory-category-icon" aria-hidden="true" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "0 0 27px", width: 27, height: 27, borderRadius: 8, background: "rgba(56,214,160,.12)", border: "1px solid rgba(56,214,160,.25)", color: "#6EE7B7", fontSize: "1rem" }}>{item.icon}</span>
                  {item.title}
                </span>
                <span className="national-directory-category-subtitle" style={{ display: "block", color: "#B8C6D9", fontSize: ".76rem", lineHeight: 1.45, fontWeight: 500 }}>{item.subtitle}</span>
                <span className="national-directory-category-count" style={{ display: "inline-flex", alignItems: "center", marginTop: ".12rem", color: "#DCE7F5", fontSize: ".68rem", lineHeight: 1.2, fontWeight: 750, padding: ".3rem .52rem", borderRadius: 999, background: "rgba(148,163,184,.12)", border: "1px solid rgba(203,213,225,.16)" }}>{item.kind === "property" ? publicPropertyEntries.length + externalPropertyEntries.length : item.count} {item.kind === "property" ? "oportunidades encontradas" : "referências pesquisadas"}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div style={{ borderTop: "1px solid rgba(148,163,184,.17)", marginTop: "1.1rem", paddingTop: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: ".7rem", flexWrap: "wrap", marginBottom: ".75rem" }}>
          <div>
            <h3 style={{ color: "#F8FAFC", fontSize: "1.12rem", margin: 0, fontWeight: 800 }}>{selectedCategory.title}</h3>
            <p style={{ color: "#94A3B8", fontSize: ".78rem", margin: ".2rem 0 0" }}>{selectedKind === "property" ? "Anúncios próprios e oportunidades de fontes externas" : "Referências públicas aprovadas para consulta"}</p>
          </div>
          <span style={{ color: "#DCE7F5", fontSize: ".78rem", fontWeight: 750 }}>{entries.length} {canAdmin ? "registos na lista" : "fichas disponíveis"}</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,190px),1fr))", gap: ".6rem", marginBottom: ".85rem" }}>
          <input aria-label="Pesquisar no diretório" value={search} onChange={(event) => { setSearch(event.target.value); setVisibleCount(12); }} placeholder={`Pesquisar em ${selectedCategory.title.toLocaleLowerCase("pt-PT")}...`} style={{ width: "100%", minWidth: 0, border: "1px solid rgba(148,163,184,.28)", borderRadius: 10, background: "#0B1424", color: "#F8FAFC", padding: ".72rem .8rem", outlineColor: "#38D6A0" }} />
          <select aria-label="Filtrar por ilha" value={island} onChange={(event) => { setIsland(event.target.value); setMunicipality(""); setVisibleCount(12); }} style={{ width: "100%", minWidth: 0, border: "1px solid rgba(148,163,184,.28)", borderRadius: 10, background: "#0B1424", color: "#F8FAFC", padding: ".72rem .65rem" }}>
            <option value="">Todas as ilhas</option>
            {islands.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <select aria-label="Filtrar por concelho" value={municipality} onChange={(event) => { setMunicipality(event.target.value); setVisibleCount(12); }} style={{ width: "100%", minWidth: 0, border: "1px solid rgba(148,163,184,.28)", borderRadius: 10, background: "#0B1424", color: "#F8FAFC", padding: ".72rem .65rem" }}>
            <option value="">Todos os concelhos</option>
            {municipalities.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          {selectedKind === "property" && <select aria-label="Filtrar por tipo de imóvel" value={propertyType} onChange={(event) => { setPropertyType(event.target.value); setVisibleCount(12); }} style={{ width: "100%", minWidth: 0, border: "1px solid rgba(148,163,184,.28)", borderRadius: 10, background: "#0B1424", color: "#F8FAFC", padding: ".72rem .65rem" }}>
            <option value="">Todos os tipos de imóvel</option>
            {Array.from(new Set(allForKind.map((entry) => entry.category).filter(Boolean))).sort((a, b) => a.localeCompare(b, "pt")).map((type) => <option key={type} value={type}>{type}</option>)}
          </select>}
        </div>

        {entries.length > 0 ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,250px),1fr))", gap: ".65rem" }}>
            {entries.slice(0, visibleCount).map((entry, index) => (
              <article key={entry.sourceRecordId} style={{ border: "2px solid #94A3B8", borderRadius: 16, padding: ".78rem", background: "linear-gradient(155deg,#17263D 0%,#0F1B2E 100%)", boxShadow: "0 9px 24px rgba(0,0,0,.3), inset 0 0 0 1px rgba(226,232,240,.16)" }}>
                {typeof entry.sourceMetadata.image === "string" && entry.sourceMetadata.image && <img src={entry.sourceMetadata.image} alt={entry.name} loading="lazy" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: 10, marginBottom: ".65rem" }} />}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: ".55rem" }}>
                  <h4 style={{ color: "#FF7777", fontSize: "clamp(1.22rem, 4.2vw, 1.48rem)", lineHeight: 1.2, margin: 0, fontWeight: 950, letterSpacing: "-.025em", overflowWrap: "anywhere" }}>{entry.name}</h4>
                  <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: ".45rem" }}>
                    <span style={{ color: "#F8FAFC", background: "rgba(148,163,184,.2)", border: "1px solid rgba(203,213,225,.48)", borderRadius: 999, padding: ".3rem .62rem", fontSize: ".78rem", fontWeight: 850 }}>{entry.category}</span>
                    <span style={{ color: entry.verificationStatus === "confirmed_directly" ? "#A7F3D0" : "#FDE68A", background: entry.verificationStatus === "confirmed_directly" ? "rgba(16,185,129,.15)" : "rgba(245,158,11,.15)", border: "1px solid currentColor", borderRadius: 999, padding: ".3rem .62rem", fontSize: ".72rem", fontWeight: 900 }}>{entry.verificationStatus === "confirmed_directly" ? "✓ Confirmado" : entry.sourceSet === "externalPropertyListings" ? "Anúncio externo · confirmar" : entry.verificationStatus === "source_published" ? "Fonte pública" : "Por confirmar"}</span>
                  </div>
                </div>
                <div style={{ marginTop: ".25rem", padding: ".3rem .5rem", borderRadius: 9, border: "1px solid rgba(125,211,252,.32)", background: "rgba(14,116,144,.14)" }}>
                  <div style={{ color: "#7DD3FC", fontSize: ".66rem", fontWeight: 900, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: ".05rem" }}>Localização</div>
                  <p style={{ color: "#F1F5F9", fontSize: ".98rem", fontWeight: 850, lineHeight: 1.18, margin: 0 }}>{[entry.municipality, entry.island].filter(Boolean).join(" · ") || entry.location || "Cabo Verde"}</p>{(entry.location || entry.municipality || entry.island) && <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([entry.location, entry.municipality, entry.island, "Cabo Verde"].filter(Boolean).join(", "))}`} target="_blank" rel="noopener noreferrer" aria-label={`Ver ${entry.name} no Google Maps`} style={{ display: "inline-flex", alignItems: "center", gap: 4, marginTop: ".08rem", color: "#93C5FD", fontSize: ".72rem", fontWeight: 750, textDecoration: "none", opacity: .9 }}>⌖ Ver no Google Maps ↗</a>}
                </div>
                {typeof entry.sourceMetadata.price === "string" && <p style={{ color: "#FDE68A", fontSize: ".92rem", fontWeight: 900, margin: ".45rem 0 0" }}>{entry.sourceMetadata.price}</p>}{typeof entry.sourceMetadata.area === "string" && <p style={{ color: "#CBD5E1", fontSize: ".76rem", fontWeight: 750, margin: ".25rem 0 0" }}>Área: {entry.sourceMetadata.area}</p>}
                {entry.description && <p style={{ color: "#E2E8F0", fontSize: ".88rem", lineHeight: 1.55, margin: ".65rem 0" }}>{entry.description}</p>}
                {typeof entry.sourceMetadata.listingId === "string" && <button type="button" onClick={() => onOpenListing?.(String(entry.sourceMetadata.listingId))} style={{ width: "100%", marginTop: ".35rem", border: "1px solid rgba(56,214,160,.5)", borderRadius: 9, padding: ".65rem .8rem", background: "rgba(56,214,160,.12)", color: "#A7F3D0", fontWeight: 850, cursor: "pointer" }}>Ver anúncio completo →</button>}{entry.sourceSet === "externalPropertyListings" && entry.sourceUrl && <a href={entry.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ display: "block", width: "100%", boxSizing: "border-box", textAlign: "center", marginTop: ".35rem", border: "1px solid rgba(125,211,252,.45)", borderRadius: 9, padding: ".65rem .8rem", background: "rgba(14,116,144,.14)", color: "#BAE6FD", fontWeight: 850, textDecoration: "none" }}>Ver anúncio na fonte ↗</a>}
                {entry.phone && <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: ".35rem", margin: ".4rem 0", padding: ".42rem .6rem", borderRadius: 10, background: "rgba(16,185,129,.13)", border: "1px solid rgba(52,211,153,.45)" }}>
                  <span style={{ color: "#A7F3D0", fontSize: ".72rem", fontWeight: 900, textTransform: "uppercase", letterSpacing: ".05em" }}>Contacto publicado</span>
                  <a href={`tel:${entry.phone.replace(/[^+\d]/g, "")}`} style={{ color: "#FFFFFF", fontSize: "1.08rem", fontWeight: 950, letterSpacing: ".015em", textDecoration: "none" }}>{entry.phone}</a>
                </div>}
                <div style={{ marginTop: ".8rem", padding: ".7rem", borderRadius: 10, border: "1px solid rgba(56,214,160,.28)", background: "linear-gradient(135deg,rgba(56,214,160,.09),rgba(96,165,250,.08))" }}>
                  <strong style={{ display: "block", color: "#E2E8F0", fontSize: ".78rem", lineHeight: 1.4 }}>É o proprietário ou responsável por este negócio?</strong>
                  <p style={{ color: "#B5C3D8", fontSize: ".73rem", lineHeight: 1.45, margin: ".25rem 0 .55rem" }}>Dê mais visibilidade à sua empresa: destaque Premium ou tenha um site profissional.</p>
                  {selectedKind === "accommodation" && (
                    <div style={{ margin: "0 0 .65rem", padding: ".75rem", borderRadius: 10, border: "1px solid rgba(250,204,21,.55)", background: "linear-gradient(135deg,rgba(250,204,21,.13),rgba(56,214,160,.08))" }}>
                      <div style={{ color: "#FDE68A", fontSize: ".67rem", fontWeight: 950, letterSpacing: ".075em", textTransform: "uppercase", marginBottom: ".25rem" }}>BREVEMENTE · PLATAFORMA PROFISSIONAL DE HOSPEDAGEM</div>
                      <strong style={{ display: "block", color: "#F8FAFC", fontSize: ".82rem", lineHeight: 1.4 }}>É proprietário ou responsável por este alojamento?</strong>
                      <p style={{ color: "#E2E8F0", fontSize: ".73rem", lineHeight: 1.5, margin: ".3rem 0 .55rem" }}>Faça parte da nova plataforma profissional de hospedagem em Cabo Verde. Divulgue o seu espaço e receba pedidos de reserva, com apenas <strong style={{ color: "#FDE047" }}>7% de comissão</strong>.</p>
                      <a href={`https://wa.me/2389823835?text=${encodeURIComponent("Olá! Sou responsável pelo alojamento " + entry.name + " (Diretório Nacional do CaboVerde Conecta). Tenho interesse em aderir à plataforma profissional de hospedagem com comissão de 7%.")}`} target="_blank" rel="noopener noreferrer" style={{ display: "block", textAlign: "center", textDecoration: "none", borderRadius: 8, padding: ".58rem .6rem", background: "linear-gradient(135deg,#D6A84B,#F3D58A)", color: "#172033", fontSize: ".73rem", fontWeight: 900 }}>Quero aderir à plataforma →</a>
                    </div>
                  )}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: ".45rem" }}>
                    <a href={`https://wa.me/2389823835?text=${encodeURIComponent("Olá! Sou responsável por " + entry.name + " (Diretório Nacional do CaboVerde Conecta) e quero saber como aderir ao anúncio Premium.")}`} target="_blank" rel="noopener noreferrer" style={{ flex: "1 1 125px", textAlign: "center", textDecoration: "none", borderRadius: 8, padding: ".55rem .6rem", background: "linear-gradient(135deg,#D6A84B,#F3D58A)", color: "#172033", fontSize: ".72rem", fontWeight: 850 }}>✦ Quero Premium</a>
                    <a href={`https://wa.me/2389823835?text=${encodeURIComponent("Olá! Sou responsável por " + entry.name + " (Diretório Nacional do CaboVerde Conecta) e quero informações para criar um site profissional.")}`} target="_blank" rel="noopener noreferrer" style={{ flex: "1 1 125px", textAlign: "center", textDecoration: "none", borderRadius: 8, padding: ".55rem .6rem", border: "1px solid rgba(125,211,252,.55)", background: "rgba(14,116,144,.16)", color: "#BAE6FD", fontSize: ".72rem", fontWeight: 800 }}>Criar o meu site</a>
                  </div>
                </div>
                <div style={{ display: "flex", gap: ".6rem", flexWrap: "wrap", marginTop: ".55rem" }}>
                  {entry.website && <a href={entry.website} target="_blank" rel="noopener noreferrer" style={{ color: "#7DD3FC", fontSize: ".75rem", fontWeight: 750 }}>Website</a>}
                  {entry.sourceUrl && <a href={entry.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ color: "#93C5FD", fontSize: ".75rem", fontWeight: 750 }}>Fonte da referência</a>}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div style={{ border: "1px dashed rgba(148,163,184,.28)", borderRadius: 12, padding: "1rem", background: "rgba(255,255,255,.025)" }}>
            <strong style={{ display: "block", color: "#F8FAFC", fontSize: ".9rem" }}>{selectedKind === "property" ? "Estamos a reunir mais oportunidades imobiliárias em Cabo Verde." : canAdmin ? "Não há registos públicos que correspondam aos filtros." : "Esta categoria está em preparação editorial."}</strong>
            <p style={{ color: "#B5C3D8", fontSize: ".8rem", lineHeight: 1.55, margin: ".35rem 0 0" }}>{selectedKind === "property" ? `${publicPropertyEntries.length} anúncios do Marketplace e ${externalPropertyEntries.length} referências externas estão disponíveis nesta categoria.` : canAdmin ? "Experimente outra pesquisa ou ilha." : `${hiddenCount} referências já foram pesquisadas. Estamos a confirmar a informação antes de as disponibilizar publicamente.`}</p>
          </div>
        )}

        {entries.length > visibleCount && <button type="button" onClick={() => setVisibleCount((current) => Math.min(current + 12, entries.length))} style={{ display: "block", width: "100%", marginTop: ".85rem", padding: ".75rem 1rem", borderRadius: 10, border: "1px solid rgba(56,214,160,.45)", background: "rgba(56,214,160,.09)", color: "#A7F3D0", fontWeight: 800, cursor: "pointer" }}>Mostrar mais 12 referências ({visibleCount} de {entries.length})</button>}
        {entries.length > 0 && <p style={{ color: "#94A3B8", fontSize: ".72rem", margin: ".55rem 0 0" }}>Catálogo nacional · {entries.length} resultados nesta categoria. Confirme sempre a disponibilidade e as condições diretamente com o anunciante ou com a fonte original.</p>}
        {selectedKind === "property" && <div style={{ marginTop: "1rem", padding: ".9rem", border: "1px solid rgba(125,211,252,.22)", borderRadius: 13, background: "linear-gradient(145deg,rgba(14,116,144,.12),rgba(30,41,59,.24))" }}>
          <h4 style={{ color: "#F8FAFC", fontSize: ".95rem", fontWeight: 850, margin: "0 0 .3rem" }}>Mais oportunidades imobiliárias em Cabo Verde</h4>
          <p style={{ color: "#B8C6D9", fontSize: ".76rem", lineHeight: 1.5, margin: "0 0 .7rem" }}>Enquanto o catálogo próprio cresce, consulte também estes portais e agências independentes. Os anúncios externos não são publicados nem geridos pelo CaboVerde Conecta.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,190px),1fr))", gap: ".5rem" }}>
            {[
              { name: "imoveis.CV", detail: "Agregador nacional com anúncios por ilha.", url: "https://www.imoveis.cv/propriedades" },
              { name: "Imobisol", detail: "Carteira de imóveis em várias ilhas; venda e arrendamento.", url: "https://imobisol.cv/pt/properties" },
              { name: "Island Homes", detail: "Pesquisa por ilha, concelho, freguesia e zona.", url: "https://www.islandhomes.cv/pt/imoveis" },
              { name: "M Imobiliária", detail: "Imóveis, terrenos e espaços comerciais.", url: "https://mimobiliaria.cv/imoveis" },
              { name: "Terra Cabo Verde", detail: "Agência com carteira sobretudo na Boa Vista e no Sal.", url: "https://www.terracaboverde.com/pt/" },
              { name: "Urban Property", detail: "Compra e arrendamento em Santiago, São Vicente, Sal, Fogo e outras ilhas.", url: "https://urbanproperty.cv/" },
              { name: "Realty Invest AF", detail: "Pesquisa imobiliária com oferta por ilha.", url: "https://realtyinvestaf.com/pt" },
              { name: "IMOAUTO", detail: "Marketplace de imóveis e automóveis em Cabo Verde.", url: "https://www.imoauto.cv/" },
              { name: "Marinvest", detail: "Carteira imobiliária e mediação em São Vicente.", url: "https://marinvest.cv/" },
              { name: "Agentiz Cabo Verde", detail: "Anúncios residenciais e comerciais para venda e arrendamento.", url: "https://cv.agentiz.com/" },
              { name: "Cape Verde Property24", detail: "Ofertas de terrenos, apartamentos, moradias e espaços comerciais, com filtros por ilha.", url: "https://capeverdeproperty24.com/pt/todas-as-propriedades" },
              { name: "AMICV", detail: "Agência imobiliária com imóveis em São Vicente, Santo Antão, Sal e São Nicolau.", url: "https://amicv.cv/" },
            ].map((source) => <a key={source.name} href={source.url} target="_blank" rel="noopener noreferrer" style={{ display: "block", padding: ".68rem .72rem", borderRadius: 10, border: "1px solid rgba(148,163,184,.24)", background: "rgba(11,20,36,.55)", color: "#F8FAFC", textDecoration: "none" }}>
              <strong style={{ display: "block", fontSize: ".8rem", fontWeight: 850 }}>{source.name} ↗</strong>
              <span style={{ display: "block", color: "#B8C6D9", fontSize: ".7rem", lineHeight: 1.4, marginTop: ".2rem" }}>{source.detail}</span>
            </a>)}
          </div>
          <p style={{ color: "#94A3B8", fontSize: ".68rem", lineHeight: 1.45, margin: ".65rem 0 0" }}>Estas ligações são referências externas. Para anunciar no CaboVerde Conecta, utilize a opção Publicar anúncio.</p>
        </div>}
      </div>
    </section>
  );
}
