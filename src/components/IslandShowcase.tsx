import React, { useEffect, useMemo, useRef, useState } from "react";

type ShowcaseListing = {
  island: string;
  municipality: string;
  listingStatus: string;
};

type IslandLanguage = "pt" | "en" | "fr" | "es";
const translations: Record<string, Partial<Record<Exclude<IslandLanguage, "pt">, string>>> = {
  "Descubra Cabo Verde · Guia por ilhas": { en: "Discover Cabo Verde · Island guide", fr: "Découvrez le Cap-Vert · Guide des îles", es: "Descubre Cabo Verde · Guía por islas" },
  "Nove ilhas. Mil maneiras de viver Cabo Verde.": { en: "Nine islands. A thousand ways to experience Cabo Verde.", fr: "Neuf îles. Mille façons de vivre le Cap-Vert.", es: "Nueve islas. Mil maneras de vivir Cabo Verde." },
  "Escolha uma ilha e percorra, em fotografias, os seus lugares, cultura, sabores e experiências.": { en: "Choose an island and explore its places, culture, flavours and experiences through photos.", fr: "Choisissez une île et découvrez en images ses lieux, sa culture, ses saveurs et ses expériences.", es: "Elige una isla y descubre en fotografías sus lugares, cultura, sabores y experiencias." },
  "Ver ilhas anteriores": { en: "View previous islands", fr: "Voir les îles précédentes", es: "Ver islas anteriores" },
  "Escolher ilha": { en: "Choose an island", fr: "Choisir une île", es: "Elegir isla" },
  "Ver mais ilhas": { en: "View more islands", fr: "Voir plus d’îles", es: "Ver más islas" },
  "fotografias · passagem automática": { en: "photos · automatic slideshow", fr: "photos · diaporama automatique", es: "fotografías · pase automático" },
  "Fotografia anterior": { en: "Previous photo", fr: "Photo précédente", es: "Fotografía anterior" },
  "Fotografia seguinte": { en: "Next photo", fr: "Photo suivante", es: "Fotografía siguiente" },
  "LER MAIS": { en: "READ MORE", fr: "EN SAVOIR PLUS", es: "LEER MÁS" },
  "Sabia que?": { en: "Did you know?", fr: "Le saviez-vous ?", es: "¿Sabías que?" },
  "História ": { en: "Story ", fr: "Histoire ", es: "Historia " },
  "História anterior": { en: "Previous story", fr: "Histoire précédente", es: "Historia anterior" },
  "História seguinte": { en: "Next story", fr: "Histoire suivante", es: "Historia siguiente" },
  "Ver anúncios em ": { en: "View listings in ", fr: "Voir les annonces à ", es: "Ver anuncios en " },
  " anúncios publicados": { en: " published listings", fr: " annonces publiées", es: " anuncios publicados" },
  "Concelhos:": { en: "Municipalities:", fr: "Municipalités :", es: "Municipios:" },
  "Fechar detalhes": { en: "Close details", fr: "Fermer les détails", es: "Cerrar detalles" },
  "fonte e licença": { en: "source and licence", fr: "source et licence", es: "fuente y licencia" },
  "Fotografia da Cidade Velha, na ilha de Santiago": { en: "Photo of Cidade Velha on Santiago Island", fr: "Photo de Cidade Velha sur l’île de Santiago", es: "Fotografía de Cidade Velha, en la isla de Santiago" },
  "Fotografia do Plateau, na cidade da Praia": { en: "Photo of Plateau in the city of Praia", fr: "Photo du Plateau, dans la ville de Praia", es: "Fotografía de Plateau, en la ciudad de Praia" },
  "Praia de areia clara e mar azul na baía do Tarrafal, em Santiago": { en: "Bright sandy beach and blue sea in Tarrafal Bay, Santiago", fr: "Plage de sable clair et mer bleue dans la baie de Tarrafal, à Santiago", es: "Playa de arena clara y mar azul en la bahía de Tarrafal, en Santiago" },
  "Paisagem montanhosa da Serra da Malagueta, no norte da ilha de Santiago": { en: "Mountain scenery of Serra da Malagueta in northern Santiago", fr: "Paysage montagneux de la Serra da Malagueta, au nord de Santiago", es: "Paisaje montañoso de Serra da Malagueta, en el norte de Santiago" },
  "Prato de cachupa cabo-verdiana": { en: "Cape Verdean cachupa dish", fr: "Plat de cachupa capverdienne", es: "Plato de cachupa caboverdiana" },
  "Vista da Cidade Velha, Santiago": { en: "View of Cidade Velha, Santiago", fr: "Vue de Cidade Velha, Santiago", es: "Vista de Cidade Velha, Santiago" },
  "Outro enquadramento da Cidade Velha": { en: "Another view of Cidade Velha", fr: "Autre vue de Cidade Velha", es: "Otra vista de Cidade Velha" },
  "Paisagem histórica da Cidade Velha": { en: "Historic landscape of Cidade Velha", fr: "Paysage historique de Cidade Velha", es: "Paisaje histórico de Cidade Velha" },
  "Vista do Plateau, Praia": { en: "View of Plateau, Praia", fr: "Vue du Plateau, Praia", es: "Vista de Plateau, Praia" },
  "Vista aérea do Plateau, Praia": { en: "Aerial view of Plateau, Praia", fr: "Vue aérienne du Plateau, Praia", es: "Vista aérea de Plateau, Praia" },
  "Edifícios e ruas do Plateau": { en: "Buildings and streets of Plateau", fr: "Bâtiments et rues du Plateau", es: "Edificios y calles de Plateau" },
  "Serra da Malagueta, Santiago": { en: "Serra da Malagueta, Santiago", fr: "Serra da Malagueta, Santiago", es: "Serra da Malagueta, Santiago" },
  "Paisagem da Serra da Malagueta": { en: "Scenery of Serra da Malagueta", fr: "Paysage de la Serra da Malagueta", es: "Paisaje de Serra da Malagueta" },
  "Outro panorama da Serra da Malagueta": { en: "Another panorama of Serra da Malagueta", fr: "Autre panorama de la Serra da Malagueta", es: "Otro panorama de Serra da Malagueta" },
  "Prato tradicional de cachupa": { en: "Traditional cachupa dish", fr: "Plat traditionnel de cachupa", es: "Plato tradicional de cachupa" },
  "Baía e praia do Tarrafal, Santiago": { en: "Tarrafal Bay and beach, Santiago", fr: "Baie et plage de Tarrafal, Santiago", es: "Bahía y playa de Tarrafal, Santiago" },
  "Vista aérea de Santa Maria, ilha do Sal": { en: "Aerial view of Santa Maria, Sal Island", fr: "Vue aérienne de Santa Maria, île de Sal", es: "Vista aérea de Santa Maria, isla de Sal" },
  "Piscina natural de Buracona, ilha do Sal": { en: "Buracona natural pool, Sal Island", fr: "Piscine naturelle de Buracona, île de Sal", es: "Piscina natural de Buracona, isla de Sal" },
  "Farol da Ponta do Sinó, ilha do Sal": { en: "Ponta do Sinó Lighthouse, Sal Island", fr: "Phare de Ponta do Sinó, île de Sal", es: "Faro de Ponta do Sinó, isla de Sal" },
  "Vista da baía de Santa Maria, na ilha do Sal": { en: "View of Santa Maria Bay on Sal Island", fr: "Vue de la baie de Santa Maria, sur l’île de Sal", es: "Vista de la bahía de Santa Maria, en la isla de Sal" },
  "Baía do Porto Grande ao pôr do sol, Mindelo": { en: "Porto Grande Bay at sunset, Mindelo", fr: "Baie de Porto Grande au coucher du soleil, Mindelo", es: "Bahía de Porto Grande al atardecer, Mindelo" },
  "Praia da Laginha, Mindelo": { en: "Laginha Beach, Mindelo", fr: "Plage de Laginha, Mindelo", es: "Playa de Laginha, Mindelo" },
  "Monte Cara, São Vicente": { en: "Monte Cara, São Vicente", fr: "Monte Cara, São Vicente", es: "Monte Cara, São Vicente" },
  "Vista da cidade do Mindelo e da sua baía": { en: "View of Mindelo and its bay", fr: "Vue de Mindelo et de sa baie", es: "Vista de Mindelo y su bahía" },
  "Vales verdes de Santo Antão": { en: "Green valleys of Santo Antão", fr: "Vallées verdoyantes de Santo Antão", es: "Valles verdes de Santo Antão" },
  "Vale da Ribeira do Paul, Santo Antão": { en: "Ribeira do Paul Valley, Santo Antão", fr: "Vallée de Ribeira do Paul, Santo Antão", es: "Valle de Ribeira do Paul, Santo Antão" },
  "Panorama do vale do Paul, Santo Antão": { en: "Panorama of Paul Valley, Santo Antão", fr: "Panorama de la vallée du Paul, Santo Antão", es: "Panorama del valle de Paul, Santo Antão" },
  "Parque Natural de Monte Gordo": { en: "Monte Gordo Natural Park", fr: "Parc naturel de Monte Gordo", es: "Parque Natural de Monte Gordo" },
  "Paisagem de Monte Gordo": { en: "Scenery of Monte Gordo", fr: "Paysage de Monte Gordo", es: "Paisaje de Monte Gordo" },
  "Outro panorama de Monte Gordo": { en: "Another panorama of Monte Gordo", fr: "Autre panorama de Monte Gordo", es: "Otro panorama de Monte Gordo" },
  "Dunas do Deserto de Viana, Boa Vista": { en: "Dunes of Viana Desert, Boa Vista", fr: "Dunes du désert de Viana, Boa Vista", es: "Dunas del desierto de Viana, Boa Vista" },
  "Paisagem do Deserto de Viana": { en: "Scenery of Viana Desert", fr: "Paysage du désert de Viana", es: "Paisaje del desierto de Viana" },
  "Outro enquadramento das dunas de Viana": { en: "Another view of the Viana dunes", fr: "Autre vue des dunes de Viana", es: "Otra vista de las dunas de Viana" },
  "Paisagem da ilha do Maio": { en: "Landscape of Maio Island", fr: "Paysage de l’île de Maio", es: "Paisaje de la isla de Maio" },
  "Praia e paisagem da ilha do Maio": { en: "Beach and landscape of Maio Island", fr: "Plage et paysage de l’île de Maio", es: "Playa y paisaje de la isla de Maio" },
  "Vila do Maio, Porto Inglês": { en: "Vila do Maio, Porto Inglês", fr: "Vila do Maio, Porto Inglês", es: "Vila do Maio, Porto Inglês" },
  "Chã das Caldeiras, ilha do Fogo": { en: "Chã das Caldeiras, Fogo Island", fr: "Chã das Caldeiras, île de Fogo", es: "Chã das Caldeiras, isla de Fogo" },
  "Paisagem de lava em Chã das Caldeiras": { en: "Lava landscape in Chã das Caldeiras", fr: "Paysage de lave à Chã das Caldeiras", es: "Paisaje de lava en Chã das Caldeiras" },
  "Outro panorama de Chã das Caldeiras": { en: "Another panorama of Chã das Caldeiras", fr: "Autre panorama de Chã das Caldeiras", es: "Otro panorama de Chã das Caldeiras" },
  "Vista de Nova Sintra, ilha Brava": { en: "View of Nova Sintra, Brava Island", fr: "Vue de Nova Sintra, île de Brava", es: "Vista de Nova Sintra, isla Brava" },
  "Baía de Fajã d'Água, ilha Brava": { en: "Fajã d'Água Bay, Brava Island", fr: "Baie de Fajã d'Água, île de Brava", es: "Bahía de Fajã d'Água, isla Brava" },
  "Ilhéu de Cima, no arquipélago dos Ilhéus do Rombo, ao largo da Brava": { en: "Ilhéu de Cima, in the Rombo Islets off Brava", fr: "Ilhéu de Cima, dans l’archipel des îlots du Rombo, au large de Brava", es: "Ilhéu de Cima, en el archipiélago de los islotes de Rombo, frente a Brava" },
  "Cidade Velha · património e história": { en: "Cidade Velha · heritage and history", fr: "Cidade Velha · patrimoine et histoire", es: "Cidade Velha · patrimonio e historia" },
  "Cidade Velha · memória do Atlântico": { en: "Cidade Velha · Atlantic memory", fr: "Cidade Velha · mémoire de l’Atlantique", es: "Cidade Velha · memoria del Atlántico" },
  "Cidade Velha · património mundial": { en: "Cidade Velha · World Heritage", fr: "Cidade Velha · patrimoine mondial", es: "Cidade Velha · patrimonio mundial" },
  "Plateau · coração da capital": { en: "Plateau · heart of the capital", fr: "Plateau · cœur de la capitale", es: "Plateau · corazón de la capital" },
  "Plateau · cidade e arquitetura": { en: "Plateau · city and architecture", fr: "Plateau · ville et architecture", es: "Plateau · ciudad y arquitectura" },
  "Plateau · vida urbana": { en: "Plateau · urban life", fr: "Plateau · vie urbaine", es: "Plateau · vida urbana" },
  "Serra da Malagueta · montanhas": { en: "Serra da Malagueta · mountains", fr: "Serra da Malagueta · montagnes", es: "Serra da Malagueta · montañas" },
  "Serra da Malagueta · natureza": { en: "Serra da Malagueta · nature", fr: "Serra da Malagueta · nature", es: "Serra da Malagueta · naturaleza" },
  "Serra da Malagueta · trilhos": { en: "Serra da Malagueta · trails", fr: "Serra da Malagueta · sentiers", es: "Serra da Malagueta · senderos" },
  "Cachupa · gastronomia cabo-verdiana": { en: "Cachupa · Cape Verdean cuisine", fr: "Cachupa · gastronomie capverdienne", es: "Cachupa · gastronomía caboverdiana" },
  "Tarrafal · praia e mar": { en: "Tarrafal · beach and sea", fr: "Tarrafal · plage et mer", es: "Tarrafal · playa y mar" },
  "Santa Maria · praia e vila": { en: "Santa Maria · beach and town", fr: "Santa Maria · plage et village", es: "Santa Maria · playa y localidad" },
  "Buracona · costa vulcânica": { en: "Buracona · volcanic coast", fr: "Buracona · côte volcanique", es: "Buracona · costa volcánica" },
  "Ponta do Sinó · farol e litoral": { en: "Ponta do Sinó · lighthouse and coast", fr: "Ponta do Sinó · phare et littoral", es: "Ponta do Sinó · faro y costa" },
  "Mindelo · baía do Porto Grande": { en: "Mindelo · Porto Grande Bay", fr: "Mindelo · baie de Porto Grande", es: "Mindelo · bahía de Porto Grande" },
  "Laginha · praia urbana": { en: "Laginha · urban beach", fr: "Laginha · plage urbaine", es: "Laginha · playa urbana" },
  "Monte Cara · símbolo natural": { en: "Monte Cara · natural landmark", fr: "Monte Cara · symbole naturel", es: "Monte Cara · símbolo natural" },
  "Paul · vales verdes": { en: "Paul · green valleys", fr: "Paul · vallées verdoyantes", es: "Paul · valles verdes" },
  "Ribeira do Paul · paisagem de montanha": { en: "Ribeira do Paul · mountain scenery", fr: "Ribeira do Paul · paysage de montagne", es: "Ribeira do Paul · paisaje de montaña" },
  "Vale do Paul · panorama": { en: "Paul Valley · panorama", fr: "Vallée du Paul · panorama", es: "Valle de Paul · panorámica" },
  "Monte Gordo · natureza": { en: "Monte Gordo · nature", fr: "Monte Gordo · nature", es: "Monte Gordo · naturaleza" },
  "Monte Gordo · montanhas": { en: "Monte Gordo · mountains", fr: "Monte Gordo · montagnes", es: "Monte Gordo · montañas" },
  "São Nicolau · paisagem interior": { en: "São Nicolau · inland scenery", fr: "São Nicolau · paysages de l’intérieur", es: "São Nicolau · paisaje interior" },
  "Deserto de Viana · dunas": { en: "Viana Desert · dunes", fr: "Désert de Viana · dunes", es: "Desierto de Viana · dunas" },
  "Boa Vista · paisagem desértica": { en: "Boa Vista · desert landscape", fr: "Boa Vista · paysage désertique", es: "Boa Vista · paisaje desértico" },
  "Boa Vista · areia e horizonte": { en: "Boa Vista · sand and horizon", fr: "Boa Vista · sable et horizon", es: "Boa Vista · arena y horizonte" },
  "Maio · natureza tranquila": { en: "Maio · peaceful nature", fr: "Maio · nature paisible", es: "Maio · naturaleza tranquila" },
  "Maio · praias serenas": { en: "Maio · peaceful beaches", fr: "Maio · plages paisibles", es: "Maio · playas serenas" },
  "Porto Inglês · vida local": { en: "Porto Inglês · local life", fr: "Porto Inglês · vie locale", es: "Porto Inglês · vida local" },
  "Chã das Caldeiras · paisagem vulcânica": { en: "Chã das Caldeiras · volcanic landscape", fr: "Chã das Caldeiras · paysage volcanique", es: "Chã das Caldeiras · paisaje volcánico" },
  "Fogo · terra de vulcão": { en: "Fogo · volcanic land", fr: "Fogo · terre volcanique", es: "Fogo · tierra volcánica" },
  "Pico do Fogo · natureza": { en: "Pico do Fogo · nature", fr: "Pico do Fogo · nature", es: "Pico do Fogo · naturaleza" },
  "Nova Sintra · vila e montanhas": { en: "Nova Sintra · town and mountains", fr: "Nova Sintra · village et montagnes", es: "Nova Sintra · localidad y montañas" },
  "Fajã d'Água · baía costeira": { en: "Fajã d’Água · coastal bay", fr: "Fajã d’Água · baie côtière", es: "Fajã d’Água · bahía costera" },
  "Ilhéus do Rombo · ao largo da Brava": { en: "Rombo Islets · off the coast of Brava", fr: "Îlots du Rombo · au large de Brava", es: "Islotes de Rombo · frente a Brava" },
  "História viva, montanhas verdes e praias de águas tranquilas": { en: "Living history, green mountains and peaceful beaches", fr: "Histoire vivante, montagnes verdoyantes et plages paisibles", es: "Historia viva, montañas verdes y playas tranquilas" },
  "Descubra a Cidade Velha, o Plateau, a Serra da Malagueta, os mercados de Assomada e a baía do Tarrafal.": { en: "Discover Cidade Velha, Plateau, Serra da Malagueta, the Assomada markets and Tarrafal Bay.", fr: "Découvrez Cidade Velha, le Plateau, la Serra da Malagueta, les marchés d’Assomada et la baie de Tarrafal.", es: "Descubre Cidade Velha, Plateau, Serra da Malagueta, los mercados de Assomada y la bahía de Tarrafal." },
  "Praias extensas, mar turquesa e salinas históricas": { en: "Long beaches, turquoise sea and historic salt pans", fr: "Longues plages, mer turquoise et salines historiques", es: "Playas extensas, mar turquesa y salinas históricas" },
  "Uma ilha de paisagens costeiras, desportos náuticos e comunidades ligadas ao mar.": { en: "An island of coastal landscapes, water sports and communities connected to the sea.", fr: "Une île de paysages côtiers, de sports nautiques et de communautés liées à la mer.", es: "Una isla de paisajes costeros, deportes acuáticos y comunidades vinculadas al mar." },
  "Música, cultura, baía e a energia do Mindelo": { en: "Music, culture, the bay and the energy of Mindelo", fr: "Musique, culture, baie et énergie de Mindelo", es: "Música, cultura, bahía y energía de Mindelo" },
  "Explore a vida cultural do Mindelo, a música, o carnaval, as praias e os miradouros da ilha.": { en: "Explore Mindelo’s cultural life, music, carnival, beaches and viewpoints.", fr: "Explorez la vie culturelle de Mindelo, la musique, le carnaval, les plages et les belvédères de l’île.", es: "Explora la vida cultural de Mindelo, la música, el carnaval, las playas y los miradores de la isla." },
  "Vales profundos, montanhas e trilhos inesquecíveis": { en: "Deep valleys, mountains and unforgettable trails", fr: "Vallées profondes, montagnes et sentiers inoubliables", es: "Valles profundos, montañas y senderos inolvidables" },
  "Uma ilha de paisagens dramáticas, agricultura em socalcos e comunidades acolhedoras.": { en: "An island of dramatic landscapes, terraced farming and welcoming communities.", fr: "Une île aux paysages spectaculaires, à l’agriculture en terrasses et aux communautés accueillantes.", es: "Una isla de paisajes espectaculares, agricultura en terrazas y comunidades acogedoras." },
  "Tranquilidade, montanhas e tradições": { en: "Peace, mountains and traditions", fr: "Tranquillité, montagnes et traditions", es: "Tranquilidad, montañas y tradiciones" },
  "Descubra a paisagem montanhosa, a cultura local e as pequenas comunidades desta ilha.": { en: "Discover the mountain scenery, local culture and small communities of this island.", fr: "Découvrez les paysages montagneux, la culture locale et les petites communautés de cette île.", es: "Descubre el paisaje montañoso, la cultura local y las pequeñas comunidades de esta isla." },
  "Dunas, praias extensas e horizontes abertos": { en: "Dunes, long beaches and open horizons", fr: "Dunes, longues plages et horizons ouverts", es: "Dunas, playas extensas y horizontes abiertos" },
  "Uma ilha de praias amplas, paisagens desérticas e comunidades com forte ligação ao mar.": { en: "An island of wide beaches, desert landscapes and communities closely connected to the sea.", fr: "Une île aux vastes plages, aux paysages désertiques et aux communautés fortement liées à la mer.", es: "Una isla de playas amplias, paisajes desérticos y comunidades muy vinculadas al mar." },
  "Praias serenas, natureza e ritmo tranquilo": { en: "Peaceful beaches, nature and a slower pace", fr: "Plages paisibles, nature et rythme tranquille", es: "Playas serenas, naturaleza y ritmo tranquilo" },
  "Uma ilha para descobrir com calma, entre salinas, praias e pequenas comunidades.": { en: "An island to discover at an easy pace, among salt pans, beaches and small communities.", fr: "Une île à découvrir tranquillement, entre salines, plages et petits villages.", es: "Una isla para descubrir sin prisas, entre salinas, playas y pequeñas comunidades." },
  "Vulcão, vinho, pedra e identidade": { en: "Volcano, wine, stone and identity", fr: "Volcan, vin, pierre et identité", es: "Volcán, vino, piedra e identidad" },
  "Uma ilha marcada pelo vulcão, pelas paisagens de lava e pela cultura da região de Chã das Caldeiras.": { en: "An island shaped by its volcano, lava landscapes and the culture of Chã das Caldeiras.", fr: "Une île marquée par son volcan, ses paysages de lave et la culture de Chã das Caldeiras.", es: "Una isla marcada por su volcán, los paisajes de lava y la cultura de Chã das Caldeiras." },
  "Jardins, montanhas e poesia": { en: "Gardens, mountains and poetry", fr: "Jardins, montagnes et poésie", es: "Jardines, montañas y poesía" },
  "A ilha mais pequena habitada do arquipélago oferece paisagens verdes, flores e um ambiente intimista.": { en: "The smallest inhabited island in the archipelago offers green landscapes, flowers and an intimate atmosphere.", fr: "La plus petite île habitée de l’archipel offre des paysages verdoyants, des fleurs et une atmosphère intimiste.", es: "La isla habitada más pequeña del archipiélago ofrece paisajes verdes, flores y un ambiente íntimo." },
  "Cidade Velha — onde a história ganhou raízes": { en: "Cidade Velha — where history took root", fr: "Cidade Velha — là où l’histoire a pris racine", es: "Cidade Velha — donde echó raíces la historia" },
  "História e património": { en: "History and heritage", fr: "Histoire et patrimoine", es: "Historia y patrimonio" },
  "Antiga Ribeira Grande, Cidade Velha guarda lugares marcantes da história do Atlântico. O Pelourinho, a Rua Banana, as ruínas da Sé e a Fortaleza Real ajudam a conhecer este património e a memória das comunidades que o construíram.": { en: "Formerly Ribeira Grande, Cidade Velha preserves landmarks of Atlantic history. The Pelourinho, Rua Banana, cathedral ruins and Royal Fortress help visitors understand this heritage and the memory of the communities that shaped it.", fr: "Ancienne Ribeira Grande, Cidade Velha conserve des lieux marquants de l’histoire de l’Atlantique. Le Pelourinho, la Rua Banana, les ruines de la cathédrale et la forteresse royale permettent de découvrir ce patrimoine et la mémoire des communautés qui l’ont construit.", es: "Antigua Ribeira Grande, Cidade Velha conserva lugares destacados de la historia atlántica. El Pelourinho, la Rua Banana, las ruinas de la catedral y la Fortaleza Real permiten conocer este patrimonio y la memoria de las comunidades que lo construyeron." },
  "Cidade Velha é Património Mundial da UNESCO desde 2009.": { en: "Cidade Velha has been a UNESCO World Heritage Site since 2009.", fr: "Cidade Velha est inscrite au patrimoine mondial de l’UNESCO depuis 2009.", es: "Cidade Velha es Patrimonio Mundial de la UNESCO desde 2009." },
  "Plateau — o coração da capital": { en: "Plateau — the heart of the capital", fr: "Plateau — le cœur de la capitale", es: "Plateau — el corazón de la capital" },
  "Cidade e vida local": { en: "City and local life", fr: "Ville et vie locale", es: "Ciudad y vida local" },
  "No centro da Praia, o Plateau reúne praças, edifícios históricos, mercados, comércio e espaços culturais. É um lugar para sentir o ritmo da capital e descobrir a vida quotidiana de Santiago.": { en: "In central Praia, Plateau brings together squares, historic buildings, markets, shops and cultural spaces. It is a place to feel the capital’s rhythm and discover everyday life in Santiago.", fr: "Au centre de Praia, le Plateau rassemble places, bâtiments historiques, marchés, commerces et espaces culturels. C’est un lieu où ressentir le rythme de la capitale et découvrir le quotidien de Santiago.", es: "En el centro de Praia, Plateau reúne plazas, edificios históricos, mercados, comercios y espacios culturales. Es un lugar para sentir el ritmo de la capital y descubrir la vida cotidiana de Santiago." },
  "A Praça Alexandre Albuquerque é um dos pontos de encontro mais conhecidos do centro histórico.": { en: "Alexandre Albuquerque Square is one of the best-known meeting places in the historic centre.", fr: "La place Alexandre Albuquerque est l’un des lieux de rencontre les plus connus du centre historique.", es: "La plaza Alexandre Albuquerque es uno de los puntos de encuentro más conocidos del centro histórico." },
  "Tarrafal — mar tranquilo e baía de areia clara": { en: "Tarrafal — calm sea and a bright sandy bay", fr: "Tarrafal — mer calme et baie de sable clair", es: "Tarrafal — mar tranquilo y bahía de arena clara" },
  "Praias e natureza": { en: "Beaches and nature", fr: "Plages et nature", es: "Playas y naturaleza" },
  "No norte de Santiago, a baía do Tarrafal combina areia clara, palmeiras e águas geralmente convidativas. A vila mantém uma forte ligação ao mar e à pesca, com um ambiente acolhedor entre a praia e a vida local.": { en: "In northern Santiago, Tarrafal Bay combines light sand, palm trees and inviting waters. The town has a strong connection to the sea and fishing, with a welcoming atmosphere between the beach and local life.", fr: "Au nord de Santiago, la baie de Tarrafal associe sable clair, palmiers et eaux accueillantes. La ville reste étroitement liée à la mer et à la pêche, dans une atmosphère chaleureuse entre plage et vie locale.", es: "En el norte de Santiago, la bahía de Tarrafal combina arena clara, palmeras y aguas acogedoras. La localidad mantiene un fuerte vínculo con el mar y la pesca, con un ambiente agradable entre la playa y la vida local." },
  "A praia está numa baía abrigada, rodeada por uma paisagem montanhosa característica do norte da ilha.": { en: "The beach lies in a sheltered bay surrounded by the mountainous scenery typical of the island’s north.", fr: "La plage se trouve dans une baie abritée, entourée par le paysage montagneux caractéristique du nord de l’île.", es: "La playa está en una bahía protegida, rodeada por el paisaje montañoso característico del norte de la isla." },
  "Serra da Malagueta — montanhas e trilhos de Santiago": { en: "Serra da Malagueta — Santiago’s mountains and trails", fr: "Serra da Malagueta — montagnes et sentiers de Santiago", es: "Serra da Malagueta — montañas y senderos de Santiago" },
  "Natureza e caminhadas": { en: "Nature and hiking", fr: "Nature et randonnée", es: "Naturaleza y senderismo" },
  "No interior norte da ilha, a Serra da Malagueta revela encostas, vales e trilhos com vistas amplas. A paisagem montanhosa mostra uma face diferente de Santiago e convida a conhecer a natureza e as comunidades do interior.": { en: "In the island’s northern interior, Serra da Malagueta reveals slopes, valleys and trails with wide views. Its mountain scenery offers a different side of Santiago and invites visitors to discover inland nature and communities.", fr: "Dans l’intérieur nord de l’île, la Serra da Malagueta dévoile des versants, des vallées et des sentiers aux vues dégagées. Ce paysage montagneux révèle un autre visage de Santiago et invite à découvrir la nature et les communautés de l’intérieur.", es: "En el interior norte de la isla, Serra da Malagueta revela laderas, valles y senderos con amplias vistas. Su paisaje montañoso muestra otra cara de Santiago e invita a conocer la naturaleza y las comunidades del interior." },
  "O Parque Natural da Serra da Malagueta protege uma área montanhosa importante para a biodiversidade de Santiago.": { en: "Serra da Malagueta Natural Park protects a mountainous area that is important for Santiago’s biodiversity.", fr: "Le parc naturel de la Serra da Malagueta protège une zone montagneuse importante pour la biodiversité de Santiago.", es: "El Parque Natural de Serra da Malagueta protege una zona montañosa importante para la biodiversidad de Santiago." },
  "Cachupa — sabores que contam histórias": { en: "Cachupa — flavours that tell stories", fr: "Cachupa — des saveurs qui racontent des histoires", es: "Cachupa — sabores que cuentan historias" },
  "Gastronomia e cultura": { en: "Food and culture", fr: "Gastronomie et culture", es: "Gastronomía y cultura" },
  "Preparada com milho e feijão, a cachupa tem muitas versões familiares e regionais. É mais do que um prato: é partilha, criatividade e uma parte importante da identidade cabo-verdiana.": { en: "Made with corn and beans, cachupa has many family and regional variations. It is more than a dish: it represents sharing, creativity and an important part of Cape Verdean identity.", fr: "Préparée avec du maïs et des haricots, la cachupa connaît de nombreuses variantes familiales et régionales. C’est plus qu’un plat : elle représente le partage, la créativité et une part importante de l’identité capverdienne.", es: "Preparada con maíz y frijoles, la cachupa tiene muchas versiones familiares y regionales. Es más que un plato: representa compartir, creatividad y una parte importante de la identidad caboverdiana." },
  "A cachupa pode ser rica, simples ou refogada, com ingredientes que variam de casa para casa.": { en: "Cachupa can be rich, simple or fried, with ingredients that vary from one household to another.", fr: "La cachupa peut être riche, simple ou sautée, avec des ingrédients qui varient d’une famille à l’autre.", es: "La cachupa puede ser rica, sencilla o salteada, con ingredientes que varían de una casa a otra." },
  "Santa Maria — a vida junto ao mar": { en: "Santa Maria — life by the sea", fr: "Santa Maria — la vie au bord de la mer", es: "Santa Maria — la vida junto al mar" },
  "Mindelo — música e cultura à beira-mar": { en: "Mindelo — music and culture by the sea", fr: "Mindelo — musique et culture au bord de la mer", es: "Mindelo — música y cultura junto al mar" },
  "Cultura e património": { en: "Culture and heritage", fr: "Culture et patrimoine", es: "Cultura y patrimonio" },
  "Mindelo é conhecido pela música, pelo carnaval, pelos cafés e pela vida artística. A baía do Porto Grande e o centro histórico fazem parte da identidade da cidade.": { en: "Mindelo is known for its music, carnival, cafés and artistic life. Porto Grande Bay and the historic centre are part of the city’s identity.", fr: "Mindelo est connue pour sa musique, son carnaval, ses cafés et sa vie artistique. La baie de Porto Grande et le centre historique font partie de l’identité de la ville.", es: "Mindelo es conocida por su música, carnaval, cafés y vida artística. La bahía de Porto Grande y el centro histórico forman parte de la identidad de la ciudad." },
  "A partir de Mindelo parte a ligação marítima para Porto Novo, em Santo Antão.": { en: "The ferry connection to Porto Novo, on Santo Antão, departs from Mindelo.", fr: "La liaison maritime vers Porto Novo, sur Santo Antão, part de Mindelo.", es: "Desde Mindelo sale la conexión marítima hacia Porto Novo, en Santo Antão." },
  "Paul e os vales verdes": { en: "Paul and its green valleys", fr: "Paul et ses vallées verdoyantes", es: "Paul y sus valles verdes" },
  "Monte Gordo e a paisagem de São Nicolau": { en: "Monte Gordo and the landscapes of São Nicolau", fr: "Monte Gordo et les paysages de São Nicolau", es: "Monte Gordo y los paisajes de São Nicolau" },
  "Natureza e património": { en: "Nature and heritage", fr: "Nature et patrimoine", es: "Naturaleza y patrimonio" },
  "São Nicolau combina montanhas, vales, pequenas povoações e uma vida cultural ligada às tradições do arquipélago.": { en: "São Nicolau combines mountains, valleys, small villages and a cultural life rooted in the archipelago’s traditions.", fr: "São Nicolau associe montagnes, vallées, petits villages et vie culturelle ancrée dans les traditions de l’archipel.", es: "São Nicolau combina montañas, valles, pequeños pueblos y una vida cultural ligada a las tradiciones del archipiélago." },
  "Ribeira Brava e Tarrafal de São Nicolau são dois dos principais centros da ilha.": { en: "Ribeira Brava and Tarrafal de São Nicolau are two of the island’s main centres.", fr: "Ribeira Brava et Tarrafal de São Nicolau sont deux des principaux centres de l’île.", es: "Ribeira Brava y Tarrafal de São Nicolau son dos de los principales centros de la isla." },
  "Deserto de Viana e praias sem fim": { en: "Viana Desert and endless beaches", fr: "Désert de Viana et plages infinies", es: "Desierto de Viana y playas interminables" },
  "Natureza e paisagem": { en: "Nature and scenery", fr: "Nature et paysages", es: "Naturaleza y paisaje" },
  "A Boa Vista distingue-se pelas dunas, praias extensas e águas transparentes. Sal Rei é o centro urbano e ponto de partida para explorar a ilha.": { en: "Boa Vista stands out for its dunes, long beaches and clear waters. Sal Rei is the urban centre and a starting point for exploring the island.", fr: "Boa Vista se distingue par ses dunes, ses longues plages et ses eaux transparentes. Sal Rei est le centre urbain et le point de départ pour explorer l’île.", es: "Boa Vista destaca por sus dunas, playas extensas y aguas transparentes. Sal Rei es el centro urbano y punto de partida para explorar la isla." },
  "O naufrágio do Cabo Santa Maria tornou-se um dos lugares mais conhecidos da costa.": { en: "The Cabo Santa Maria shipwreck has become one of the coast’s best-known landmarks.", fr: "L’épave du Cabo Santa Maria est devenue l’un des sites les plus connus de la côte.", es: "El naufragio del Cabo Santa Maria se ha convertido en uno de los lugares más conocidos de la costa." },
  "Vila do Maio e as praias tranquilas": { en: "Vila do Maio and its peaceful beaches", fr: "Vila do Maio et ses plages paisibles", es: "Vila do Maio y sus playas tranquilas" },
  "Praias e vida local": { en: "Beaches and local life", fr: "Plages et vie locale", es: "Playas y vida local" },
  "Maio oferece praias de areia clara, salinas, zonas naturais e uma atmosfera tranquila, ideal para conhecer a vida local sem pressa.": { en: "Maio offers light-sand beaches, salt pans, natural areas and a peaceful atmosphere, ideal for discovering local life at an unhurried pace.", fr: "Maio offre des plages de sable clair, des salines, des espaces naturels et une atmosphère paisible, idéale pour découvrir la vie locale sans se presser.", es: "Maio ofrece playas de arena clara, salinas, espacios naturales y un ambiente tranquilo, ideal para conocer la vida local sin prisas." },
  "Porto Inglês é a principal vila e porta de entrada para a ilha.": { en: "Porto Inglês is the island’s main town and gateway.", fr: "Porto Inglês est la principale ville et la porte d’entrée de l’île.", es: "Porto Inglês es la localidad principal y la puerta de entrada a la isla." },
  "Pico do Fogo e Chã das Caldeiras": { en: "Pico do Fogo and Chã das Caldeiras", fr: "Pico do Fogo et Chã das Caldeiras", es: "Pico do Fogo y Chã das Caldeiras" },
  "Natureza e cultura": { en: "Nature and culture", fr: "Nature et culture", es: "Naturaleza y cultura" },
  "O vulcão domina a paisagem e a identidade da ilha. Em Chã das Caldeiras, a vida adapta-se ao solo vulcânico e dá origem a produtos e tradições singulares.": { en: "The volcano defines the island’s landscape and identity. In Chã das Caldeiras, life adapts to volcanic soil, giving rise to distinctive products and traditions.", fr: "Le volcan domine le paysage et l’identité de l’île. À Chã das Caldeiras, la vie s’adapte au sol volcanique et donne naissance à des produits et traditions singuliers.", es: "El volcán domina el paisaje y la identidad de la isla. En Chã das Caldeiras, la vida se adapta al suelo volcánico y da lugar a productos y tradiciones singulares." },
  "São Filipe conserva um centro histórico conhecido pelos sobrados e pela arquitetura tradicional.": { en: "São Filipe preserves a historic centre known for its traditional manor houses and architecture.", fr: "São Filipe conserve un centre historique connu pour ses maisons de maître et son architecture traditionnelle.", es: "São Filipe conserva un centro histórico conocido por sus casas señoriales y su arquitectura tradicional." },
  "Santa Maria combina uma extensa praia, o pontão dos pescadores, restaurantes e uma vida local que se cruza com visitantes de todo o mundo.": { en: "Santa Maria combines a long beach, a fishermen’s pier, restaurants and local life shared with visitors from around the world.", fr: "Santa Maria associe une longue plage, un quai de pêcheurs, des restaurants et une vie locale qui côtoie des visiteurs du monde entier.", es: "Santa Maria combina una extensa playa, un muelle pesquero, restaurantes y una vida local que se mezcla con visitantes de todo el mundo." },
  "Os vales de Santo Antão revelam encostas, ribeiras, pequenas localidades e uma forte tradição agrícola. É uma ilha muito procurada por quem gosta de caminhadas e contacto com a natureza.": { en: "The valleys of Santo Antão reveal slopes, streams, small villages and a strong farming tradition. The island is popular with visitors who enjoy hiking and contact with nature.", fr: "Les vallées de Santo Antão dévoilent des versants, des cours d’eau, de petits villages et une forte tradition agricole. L’île est très appréciée des amateurs de randonnée et de nature.", es: "Los valles de Santo Antão muestran laderas, arroyos, pequeñas localidades y una fuerte tradición agrícola. Es una isla muy apreciada por quienes disfrutan del senderismo y el contacto con la naturaleza." },
  "Pedra de Lume, Murdeira e Buracona mostram outras faces da paisagem do Sal.": { en: "Pedra de Lume, Murdeira and Buracona reveal other sides of Sal’s landscape.", fr: "Pedra de Lume, Murdeira et Buracona révèlent d’autres facettes des paysages de Sal.", es: "Pedra de Lume, Murdeira y Buracona muestran otras facetas del paisaje de Sal." },
  "Ponta do Sol, Ribeira Grande, Paul e Porto Novo oferecem experiências muito diferentes.": { en: "Ponta do Sol, Ribeira Grande, Paul and Porto Novo offer very different experiences.", fr: "Ponta do Sol, Ribeira Grande, Paul et Porto Novo offrent des expériences très différentes.", es: "Ponta do Sol, Ribeira Grande, Paul y Porto Novo ofrecen experiencias muy diferentes." },
  "Nova Sintra — a ilha-jardim": { en: "Nova Sintra — the garden island", fr: "Nova Sintra — l’île-jardin", es: "Nova Sintra — la isla jardín" },
  "Cultura e paisagem": { en: "Culture and landscape", fr: "Culture et paysages", es: "Cultura y paisaje" },
  "Brava é conhecida pelas paisagens verdes, flores, pequenas localidades e uma forte tradição cultural. Nova Sintra é um ponto de partida para descobrir a ilha.": { en: "Brava is known for its green landscapes, flowers, small communities and strong cultural traditions. Nova Sintra is a starting point for discovering the island.", fr: "Brava est connue pour ses paysages verdoyants, ses fleurs, ses petits villages et ses fortes traditions culturelles. Nova Sintra est un point de départ pour découvrir l’île.", es: "Brava es conocida por sus paisajes verdes, flores, pequeñas localidades y una fuerte tradición cultural. Nova Sintra es un punto de partida para descubrir la isla." },
  "Fajã d'Água é um dos lugares costeiros mais emblemáticos da Brava.": { en: "Fajã d’Água is one of Brava’s most iconic coastal places.", fr: "Fajã d’Água est l’un des lieux côtiers les plus emblématiques de Brava.", es: "Fajã d’Água es uno de los lugares costeros más emblemáticos de Brava." },
  "Fotografia: ": { en: "Photo: ", fr: "Photo : ", es: "Foto: " },
};

type IslandShowcaseProps = {
  language?: IslandLanguage;
  locations: Record<string, string[]>;
  listings: ShowcaseListing[];
  activeIsland: string;
  activeMunicipality: string;
  onSelectIsland: (island: string) => void;
  onSelectMunicipality: (municipality: string) => void;
};

type IslandSlide = {
  title: string;
  category: string;
  image?: string;
  alt?: string;
  credit?: string;
  source?: string;
  story: string;
  fact: string;
};

type IslandPhoto = {
  image: string;
  alt: string;
  caption: string;
  credit?: string;
  source?: string;
};

type IslandGuide = {
  subtitle: string;
  intro: string;
  photos: IslandPhoto[];
  slides: IslandSlide[];
};

const santiagoSlides: IslandSlide[] = [
  {
    title: "Cidade Velha — onde a história ganhou raízes",
    category: "História e património",
    image: new URL("../../cidade velha.png", import.meta.url).href,
    alt: "Fotografia da Cidade Velha, na ilha de Santiago",
    story: "Antiga Ribeira Grande, Cidade Velha guarda lugares marcantes da história do Atlântico. O Pelourinho, a Rua Banana, as ruínas da Sé e a Fortaleza Real ajudam a conhecer este património e a memória das comunidades que o construíram.",
    fact: "Cidade Velha é Património Mundial da UNESCO desde 2009.",
  },
  {
    title: "Plateau — o coração da capital",
    category: "Cidade e vida local",
    image: new URL("../../Plateau.png", import.meta.url).href,
    alt: "Fotografia do Plateau, na cidade da Praia",
    story: "No centro da Praia, o Plateau reúne praças, edifícios históricos, mercados, comércio e espaços culturais. É um lugar para sentir o ritmo da capital e descobrir a vida quotidiana de Santiago.",
    fact: "A Praça Alexandre Albuquerque é um dos pontos de encontro mais conhecidos do centro histórico.",
  },
  {
    title: "Tarrafal — mar tranquilo e baía de areia clara",
    category: "Praias e natureza",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tarrafal_Beach_CV.jpg?width=1400",
    alt: "Praia de areia clara e mar azul na baía do Tarrafal, em Santiago",
    credit: "Ingo Wölbern · Domínio público",
    source: "https://commons.wikimedia.org/wiki/File:Tarrafal_Beach_CV.jpg",
    story: "No norte de Santiago, a baía do Tarrafal combina areia clara, palmeiras e águas geralmente convidativas. A vila mantém uma forte ligação ao mar e à pesca, com um ambiente acolhedor entre a praia e a vida local.",
    fact: "A praia está numa baía abrigada, rodeada por uma paisagem montanhosa característica do norte da ilha.",
  },
  {
    title: "Serra da Malagueta — montanhas e trilhos de Santiago",
    category: "Natureza e caminhadas",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Serra_Malagueta_CV.jpg?width=1400",
    alt: "Paisagem montanhosa da Serra da Malagueta, no norte da ilha de Santiago",
    credit: "Ingo Wölbern · Domínio público",
    source: "https://commons.wikimedia.org/wiki/File:Serra_Malagueta_CV.jpg",
    story: "No interior norte da ilha, a Serra da Malagueta revela encostas, vales e trilhos com vistas amplas. A paisagem montanhosa mostra uma face diferente de Santiago e convida a conhecer a natureza e as comunidades do interior.",
    fact: "O Parque Natural da Serra da Malagueta protege uma área montanhosa importante para a biodiversidade de Santiago.",
  },
  {
    title: "Cachupa — sabores que contam histórias",
    category: "Gastronomia e cultura",
    image: new URL("../../Cachupa.png", import.meta.url).href,
    alt: "Prato de cachupa cabo-verdiana",
    story: "Preparada com milho e feijão, a cachupa tem muitas versões familiares e regionais. É mais do que um prato: é partilha, criatividade e uma parte importante da identidade cabo-verdiana.",
    fact: "A cachupa pode ser rica, simples ou refogada, com ingredientes que variam de casa para casa.",
  },
];

const islandGuides: Record<string, IslandGuide> = {
  Santiago: {
    subtitle: "História viva, montanhas verdes e praias de águas tranquilas",
    intro: "Descubra a Cidade Velha, o Plateau, a Serra da Malagueta, os mercados de Assomada e a baía do Tarrafal.",
    photos: [
      { image: new URL("../../cidade velha.png", import.meta.url).href, alt: "Vista da Cidade Velha, Santiago", caption: "Cidade Velha · património e história" },
      { image: new URL("../../cidade velha1.png", import.meta.url).href, alt: "Outro enquadramento da Cidade Velha", caption: "Cidade Velha · memória do Atlântico" },
      { image: new URL("../../cidade velha2.png", import.meta.url).href, alt: "Paisagem histórica da Cidade Velha", caption: "Cidade Velha · património mundial" },
      { image: new URL("../../Plateau.png", import.meta.url).href, alt: "Vista do Plateau, Praia", caption: "Plateau · coração da capital" },
      { image: new URL("../../plateau1.png", import.meta.url).href, alt: "Vista aérea do Plateau, Praia", caption: "Plateau · cidade e arquitetura" },
      { image: new URL("../../plateau2.png", import.meta.url).href, alt: "Edifícios e ruas do Plateau", caption: "Plateau · vida urbana" },
      { image: new URL("../../serra malagueta.png", import.meta.url).href, alt: "Serra da Malagueta, Santiago", caption: "Serra da Malagueta · montanhas" },
      { image: new URL("../../serra malagueta1.png", import.meta.url).href, alt: "Paisagem da Serra da Malagueta", caption: "Serra da Malagueta · natureza" },
      { image: new URL("../../serra malagueta2.png", import.meta.url).href, alt: "Outro panorama da Serra da Malagueta", caption: "Serra da Malagueta · trilhos" },
      { image: new URL("../../Cachupa.png", import.meta.url).href, alt: "Prato tradicional de cachupa", caption: "Cachupa · gastronomia cabo-verdiana" },
      { image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tarrafal_Beach_CV.jpg?width=1400", alt: "Baía e praia do Tarrafal, Santiago", caption: "Tarrafal · praia e mar", credit: "Ingo Wölbern · Domínio público", source: "https://commons.wikimedia.org/wiki/File:Tarrafal_Beach_CV.jpg" },
    ],
    slides: santiagoSlides,
  },
  Sal: {
    subtitle: "Praias extensas, mar turquesa e salinas históricas",
    intro: "Uma ilha de paisagens costeiras, desportos náuticos e comunidades ligadas ao mar.",
    photos: [
      { image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sal_SantaMaria.jpg?width=1400", alt: "Vista aérea de Santa Maria, ilha do Sal", caption: "Santa Maria · praia e vila", credit: "Martikkk · CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Sal_SantaMaria.jpg" },
      { image: "https://commons.wikimedia.org/wiki/Special:FilePath/Buracona_IW1.jpg?width=1400", alt: "Piscina natural de Buracona, ilha do Sal", caption: "Buracona · costa vulcânica", credit: "Iwoelbern · Domínio público", source: "https://commons.wikimedia.org/wiki/File:Buracona_IW1.jpg" },
      { image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lighthouse_Sal.jpg?width=1400", alt: "Farol da Ponta do Sinó, ilha do Sal", caption: "Ponta do Sinó · farol e litoral", credit: "Miklos Kiss · CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Lighthouse_Sal.jpg" },
    ],
    slides: [{
      title: "Santa Maria — a vida junto ao mar",
      category: "Praias e vida local",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sal_SantaMaria.jpg?width=1400",
      alt: "Vista da baía de Santa Maria, na ilha do Sal",
      credit: "Martikkk · CC BY-SA 3.0",
      source: "https://commons.wikimedia.org/wiki/File:Sal_SantaMaria.jpg",
      story: "Santa Maria combina uma extensa praia, o pontão dos pescadores, restaurantes e uma vida local que se cruza com visitantes de todo o mundo.",
      fact: "Pedra de Lume, Murdeira e Buracona mostram outras faces da paisagem do Sal.",
    }],
  },
  "São Vicente": {
    subtitle: "Música, cultura, baía e a energia do Mindelo",
    intro: "Explore a vida cultural do Mindelo, a música, o carnaval, as praias e os miradouros da ilha.",
    photos: [
      { image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mindelo_-_Hafenbucht_nach_Sonnenuntergang.JPG?width=1400", alt: "Baía do Porto Grande ao pôr do sol, Mindelo", caption: "Mindelo · baía do Porto Grande", credit: "Franzfoto · CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Mindelo_-_Hafenbucht_nach_Sonnenuntergang.JPG" },
      { image: "https://commons.wikimedia.org/wiki/Special:FilePath/Praia_da_Laginha_-_Mindelo_-_S%C3%A3o_Vicente_-_Cabo_Verde.jpg?width=1400", alt: "Praia da Laginha, Mindelo", caption: "Laginha · praia urbana", credit: "Kisoliveira · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Praia_da_Laginha_-_Mindelo_-_S%C3%A3o_Vicente_-_Cabo_Verde.jpg" },
      { image: "https://commons.wikimedia.org/wiki/Special:FilePath/Monte_Cara_%28S_Vicente%2C_Cabo_Verde%29.JPG?width=1400", alt: "Monte Cara, São Vicente", caption: "Monte Cara · símbolo natural", credit: "Manuel de Sousa · CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Monte_Cara_(S_Vicente,_Cabo_Verde).JPG" },
    ],
    slides: [{
      title: "Mindelo — música e cultura à beira-mar",
      category: "Cultura e património",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mindelo_%28S_Vicente%2C_Cabo_Verde%29.JPG?width=1400",
      alt: "Vista da cidade do Mindelo e da sua baía",
      credit: "Manuel de Sousa · CC BY-SA 3.0",
      source: "https://commons.wikimedia.org/wiki/File:Mindelo_(S_Vicente,_Cabo_Verde).JPG",
      story: "Mindelo é conhecido pela música, pelo carnaval, pelos cafés e pela vida artística. A baía do Porto Grande e o centro histórico fazem parte da identidade da cidade.",
      fact: "A partir de Mindelo parte a ligação marítima para Porto Novo, em Santo Antão.",
    }],
  },
  "Santo Antão": {
    subtitle: "Vales profundos, montanhas e trilhos inesquecíveis",
    intro: "Uma ilha de paisagens dramáticas, agricultura em socalcos e comunidades acolhedoras.",
    photos: [
      { image: new URL("../../paul e vales verde.png", import.meta.url).href, alt: "Vales verdes de Santo Antão", caption: "Paul · vales verdes" },
      { image: "https://commons.wikimedia.org/wiki/Special:FilePath/ValeRibeiraPaul.JPG?width=1400", alt: "Vale da Ribeira do Paul, Santo Antão", caption: "Ribeira do Paul · paisagem de montanha", credit: "CorreiaPM · Domínio público", source: "https://commons.wikimedia.org/wiki/File:ValeRibeiraPaul.JPG" },
      { image: "https://commons.wikimedia.org/wiki/Special:FilePath/The_Valley_at_Paul_on_Santo_Ant%C3%A3o,_Cape_Verde.jpg?width=1400", alt: "Panorama do vale do Paul, Santo Antão", caption: "Vale do Paul · panorama", credit: "As3.1415rin · CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:The_Valley_at_Paul_on_Santo_Ant%C3%A3o,_Cape_Verde.jpg" },
    ],
    slides: [{ title: "Paul e os vales verdes", category: "Natureza e caminhadas", story: "Os vales de Santo Antão revelam encostas, ribeiras, pequenas localidades e uma forte tradição agrícola. É uma ilha muito procurada por quem gosta de caminhadas e contacto com a natureza.", fact: "Ponta do Sol, Ribeira Grande, Paul e Porto Novo oferecem experiências muito diferentes." }],
  },
  "São Nicolau": {
    subtitle: "Tranquilidade, montanhas e tradições",
    intro: "Descubra a paisagem montanhosa, a cultura local e as pequenas comunidades desta ilha.",
    photos: [
      { image: new URL("../../monte gordo sao nicolau.png", import.meta.url).href, alt: "Parque Natural de Monte Gordo", caption: "Monte Gordo · natureza" },
      { image: new URL("../../monte gordo sao nicolau1.png", import.meta.url).href, alt: "Paisagem de Monte Gordo", caption: "Monte Gordo · montanhas" },
      { image: new URL("../../monte gordo sao nicolau2.png", import.meta.url).href, alt: "Outro panorama de Monte Gordo", caption: "São Nicolau · paisagem interior" },
    ],
    slides: [{ title: "Monte Gordo e a paisagem de São Nicolau", category: "Natureza e património", story: "São Nicolau combina montanhas, vales, pequenas povoações e uma vida cultural ligada às tradições do arquipélago.", fact: "Ribeira Brava e Tarrafal de São Nicolau são dois dos principais centros da ilha." }],
  },
  "Boa Vista": {
    subtitle: "Dunas, praias extensas e horizontes abertos",
    intro: "Uma ilha de praias amplas, paisagens desérticas e comunidades com forte ligação ao mar.",
    photos: [
      { image: new URL("../../deserto de viana boavista.png", import.meta.url).href, alt: "Dunas do Deserto de Viana, Boa Vista", caption: "Deserto de Viana · dunas" },
      { image: new URL("../../deserto de viana boavista1.png", import.meta.url).href, alt: "Paisagem do Deserto de Viana", caption: "Boa Vista · paisagem desértica" },
      { image: new URL("../../deserto de viana boavista 2.png", import.meta.url).href, alt: "Outro enquadramento das dunas de Viana", caption: "Boa Vista · areia e horizonte" },
    ],
    slides: [{ title: "Deserto de Viana e praias sem fim", category: "Natureza e paisagem", story: "A Boa Vista distingue-se pelas dunas, praias extensas e águas transparentes. Sal Rei é o centro urbano e ponto de partida para explorar a ilha.", fact: "O naufrágio do Cabo Santa Maria tornou-se um dos lugares mais conhecidos da costa." }],
  },
  Maio: {
    subtitle: "Praias serenas, natureza e ritmo tranquilo",
    intro: "Uma ilha para descobrir com calma, entre salinas, praias e pequenas comunidades.",
    photos: [
      { image: new URL("../../ilha do maio.png", import.meta.url).href, alt: "Paisagem da ilha do Maio", caption: "Maio · natureza tranquila" },
      { image: new URL("../../maio.png", import.meta.url).href, alt: "Praia e paisagem da ilha do Maio", caption: "Maio · praias serenas" },
      { image: new URL("../../vila do maio .png", import.meta.url).href, alt: "Vila do Maio, Porto Inglês", caption: "Porto Inglês · vida local" },
    ],
    slides: [{ title: "Vila do Maio e as praias tranquilas", category: "Praias e vida local", story: "Maio oferece praias de areia clara, salinas, zonas naturais e uma atmosfera tranquila, ideal para conhecer a vida local sem pressa.", fact: "Porto Inglês é a principal vila e porta de entrada para a ilha." }],
  },
  Fogo: {
    subtitle: "Vulcão, vinho, pedra e identidade",
    intro: "Uma ilha marcada pelo vulcão, pelas paisagens de lava e pela cultura da região de Chã das Caldeiras.",
    photos: [
      { image: new URL("../../chan das caldeiras foto1.png", import.meta.url).href, alt: "Chã das Caldeiras, ilha do Fogo", caption: "Chã das Caldeiras · paisagem vulcânica" },
      { image: new URL("../../chan das caldeiras fogo.png", import.meta.url).href, alt: "Paisagem de lava em Chã das Caldeiras", caption: "Fogo · terra de vulcão" },
      { image: new URL("../../chan das caldeiras fogo2.png", import.meta.url).href, alt: "Outro panorama de Chã das Caldeiras", caption: "Pico do Fogo · natureza" },
    ],
    slides: [{ title: "Pico do Fogo e Chã das Caldeiras", category: "Natureza e cultura", story: "O vulcão domina a paisagem e a identidade da ilha. Em Chã das Caldeiras, a vida adapta-se ao solo vulcânico e dá origem a produtos e tradições singulares.", fact: "São Filipe conserva um centro histórico conhecido pelos sobrados e pela arquitetura tradicional." }],
  },
  Brava: {
    subtitle: "Jardins, montanhas e poesia",
    intro: "A ilha mais pequena habitada do arquipélago oferece paisagens verdes, flores e um ambiente intimista.",
    photos: [
      { image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cidade_de_Nova_Sintra%2C_ilha_Brava_-_Cabo_Verde.jpg?width=1400", alt: "Vista de Nova Sintra, ilha Brava", caption: "Nova Sintra · vila e montanhas", credit: "TxetxeCV · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Cidade_de_Nova_Sintra,_ilha_Brava_-_Cabo_Verde.jpg" },
      { image: "https://commons.wikimedia.org/wiki/Special:FilePath/Faj%C3%A3_d%27%C3%A1gua%2C_Ilha_Brava_-_Cabo_Verde.jpg?width=1400", alt: "Baía de Fajã d'Água, ilha Brava", caption: "Fajã d'Água · baía costeira", credit: "TxetxeCV · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Faj%C3%A3_d%27%C3%A1gua,_Ilha_Brava_-_Cabo_Verde.jpg" },
      { image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ilheu_de_Cima_Cape_Verde.jpg?width=1400", alt: "Ilhéu de Cima, no arquipélago dos Ilhéus do Rombo, ao largo da Brava", caption: "Ilhéus do Rombo · ao largo da Brava", credit: "Ingo Wölbern · Domínio público", source: "https://commons.wikimedia.org/wiki/File:Ilheu_de_Cima_Cape_Verde.jpg" },
    ],
    slides: [{ title: "Nova Sintra — a ilha-jardim", category: "Cultura e paisagem", story: "Brava é conhecida pelas paisagens verdes, flores, pequenas localidades e uma forte tradição cultural. Nova Sintra é um ponto de partida para descobrir a ilha.", fact: "Fajã d'Água é um dos lugares costeiros mais emblemáticos da Brava." }],
  },
};

export default function IslandShowcase({
  locations,
  listings,
  activeIsland,
  activeMunicipality,
  onSelectIsland,
  onSelectMunicipality,
  language = "pt",
}: IslandShowcaseProps) {
  const t = (value: string) => language === "pt" ? value : translations[value]?.[language] ?? value;
  const initialIsland = locations.Santiago ? "Santiago" : Object.keys(locations)[0] ?? "Santiago";
  const [guideIsland, setGuideIsland] = useState(initialIsland);
  const islandTabsRef = useRef<HTMLElement | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [showMore, setShowMore] = useState(false);
  useEffect(() => {
    if (!showMore) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setShowMore(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [showMore]);
  const published = useMemo(
    () => listings.filter((listing) => listing.listingStatus === "published"),
    [listings]
  );
  const islands = Object.keys(islandGuides);
  const guide = islandGuides[guideIsland] ?? islandGuides.Santiago;
  const slides = guide.slides;
  const currentSlide = slides[Math.min(slideIndex, slides.length - 1)];
  const photos = guide.photos;
  const currentPhoto = photos[photoIndex % photos.length];
  useEffect(() => {
    if (photos.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setPhotoIndex((current) => (current + 1) % photos.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [guideIsland, photos.length]);
  const extendedStories: Record<string, string[]> = {
    "Cidade Velha — onde a história ganhou raízes": [
      "Cidade Velha, anteriormente conhecida como Ribeira Grande, ocupa um lugar central na história de Cabo Verde e das ligações atlânticas. Foi um dos primeiros núcleos urbanos portugueses estabelecidos nos trópicos e tornou-se um ponto importante das rotas marítimas entre a Europa, África e as Américas.",
      "Ao caminhar pela localidade, é possível reconhecer diferentes capítulos dessa história: o Pelourinho, a Rua Banana, as ruínas da Sé Catedral e a Fortaleza Real de São Filipe. Estes lugares ajudam a compreender tanto a organização da antiga cidade como as relações comerciais, religiosas e humanas que marcaram aquele período.",
      "A visita ganha outra dimensão quando se observa a paisagem entre o mar e as encostas. A conservação do património e a memória das pessoas que viveram esta história são parte essencial da experiência. Cidade Velha foi inscrita na Lista do Património Mundial da UNESCO em 2009.",
      "Sugestão para a visita: reserve tempo para percorrer o centro histórico a pé, conhecer os monumentos com um guia local e apreciar a ligação entre a cidade, o vale e o mar."
    ],
    "Plateau — o coração da capital": [
      "O Plateau é o núcleo histórico da cidade da Praia e um dos lugares onde melhor se sente o ritmo da capital cabo-verdiana. Situado numa elevação junto à baía, cresceu como centro administrativo, comercial e cívico, reunindo edifícios públicos, igrejas, praças, lojas e espaços de encontro.",
      "A Praça Alexandre Albuquerque é uma referência do centro, com árvores, edifícios históricos e movimento quotidiano. Nas ruas próximas encontram-se mercados, cafés, serviços, instituições culturais e fachadas que contam a evolução urbana da Praia.",
      "O Plateau não é apenas um conjunto de edifícios antigos: é um bairro vivo, onde a rotina dos moradores, o comércio e a cultura se cruzam. É um bom ponto de partida para conhecer a capital, observar a arquitetura e descobrir sabores da ilha.",
      "Sugestão para a visita: explore o bairro a pé, pare numa esplanada, visite o mercado e confirme os horários dos espaços culturais que desejar conhecer."
    ],
    "Tarrafal — mar tranquilo e baía de areia clara": [
      "No extremo norte de Santiago, a baía do Tarrafal é conhecida pela areia clara, pelas águas de tons azuis e pela paisagem de montanhas que acompanha a costa. A praia é um dos lugares mais reconhecidos da ilha e um espaço importante de lazer para residentes e visitantes.",
      "A vila tem uma forte ligação ao mar. A pesca, o pequeno comércio, os restaurantes e a vida junto à marginal fazem parte da identidade local. Para além da praia, o concelho oferece paisagens rurais, comunidades e caminhos que permitem conhecer outra dimensão de Santiago.",
      "O Tarrafal guarda também um capítulo marcante da história contemporânea de Cabo Verde: o antigo Campo de Concentração do Tarrafal, hoje espaço de memória, recorda a repressão política durante o período colonial e merece uma visita respeitosa e informada.",
      "Sugestão para a visita: combine um momento de descanso na baía com uma descoberta da vila e, se tiver disponibilidade, uma visita ao Museu da Resistência para conhecer a história do antigo campo."
    ],
    "Serra da Malagueta — montanhas e trilhos de Santiago": [
      "A Serra da Malagueta, no norte de Santiago, apresenta uma paisagem muito diferente da costa: cristas montanhosas, vales profundos, encostas cultivadas e vistas amplas sobre o interior da ilha. A altitude e a exposição aos ventos criam condições naturais que favorecem uma vegetação própria e uma biodiversidade importante.",
      "O Parque Natural da Serra da Malagueta protege habitats e espécies de interesse, incluindo plantas endémicas. A região é também território de comunidades rurais, cuja relação com a agricultura, os caminhos e os recursos naturais faz parte da paisagem cultural.",
      "Os trilhos permitem observar a variedade do relevo de Santiago e, em dias de boa visibilidade, alcançar panoramas impressionantes. As condições podem mudar com o tempo e a neblina, por isso convém preparar a caminhada e respeitar as orientações locais.",
      "Sugestão para a visita: escolha um percurso adequado à sua condição física, leve água e calçado apropriado e, para trilhos menos conhecidos, considere o acompanhamento de um guia local."
    ],
    "Cachupa — sabores que contam histórias": [
      "A cachupa é um dos pratos mais emblemáticos de Cabo Verde e está profundamente ligada à vida familiar e à identidade gastronómica do arquipélago. A sua base tradicional inclui milho e feijão, preparados lentamente, a que se podem juntar diferentes legumes e ingredientes conforme a região, a época e os costumes de cada casa.",
      "Não existe uma única versão. A cachupa rica pode incluir carnes e enchidos; outras preparações são mais simples e podem levar peixe ou outros acompanhamentos. No dia seguinte, é comum aproveitar a cachupa refogando-a, numa preparação conhecida como cachupa guisada ou refogada, com variações locais.",
      "Mais do que uma receita, é uma comida de partilha: reúne famílias, atravessa gerações e mostra como ingredientes locais são transformados num prato nutritivo e cheio de significado.",
      "Sugestão para a visita: experimente a versão preparada por cozinheiros locais e pergunte quais são os ingredientes e os costumes da região — cada mesa pode revelar uma história diferente."
    ],
    "Santa Maria — a vida junto ao mar": [
      "Santa Maria, no sul da ilha do Sal, desenvolveu-se junto a uma extensa praia e a uma baía de águas claras. A localidade tem uma história ligada à exploração e ao comércio do sal, atividade que marcou a economia da ilha e deixou a sua marca no nome e na memória do lugar.",
      "Hoje, a praia, o pontão dos pescadores e as ruas centrais formam o coração da localidade. De manhã, o pontão revela a ligação diária ao mar; ao longo do dia, restaurantes, pequenos negócios e atividades náuticas dão movimento à vila.",
      "A ilha do Sal também oferece paisagens muito distintas, desde as salinas de Pedra de Lume, instaladas numa antiga cratera vulcânica, até à piscina natural de Buracona e à baía da Murdeira.",
      "Sugestão para a visita: caminhe pela praia e pelo centro, conheça o pontão com respeito pelo trabalho dos pescadores e reserve tempo para explorar outros pontos da ilha."
    ],
    "Mindelo — música e cultura à beira-mar": [
      "Mindelo, na ilha de São Vicente, é reconhecido como um dos grandes centros culturais de Cabo Verde. A cidade cresceu em torno do Porto Grande, uma baía natural que teve importância nas rotas marítimas do Atlântico e contribuiu para a formação de uma sociedade cosmopolita e musical.",
      "A música faz parte do quotidiano e da projeção internacional de Mindelo. A morna, a coladeira e outros géneros encontram espaço em bares, salas de espetáculo e festivais. A cidade é também conhecida pelo Carnaval, pelas artes e pela ligação a figuras marcantes da cultura cabo-verdiana, como Cesária Évora.",
      "O centro reúne edifícios históricos, mercados, ruas comerciais e espaços culturais. A baía e o Monte Cara compõem uma paisagem que se tornou uma das imagens mais reconhecidas do país.",
      "Sugestão para a visita: descubra o centro a pé, procure música ao vivo e prove a gastronomia local. Se a viagem coincidir com o Carnaval ou um festival, consulte a programação com antecedência."
    ],
    "Paul e os vales verdes": [
      "Santo Antão é conhecida pelo relevo montanhoso e pelos vales profundos. No concelho do Paul, a combinação de altitude, humidade e água favorece uma agricultura diversificada, com canaviais, hortas, árvores de fruto e pequenas localidades encaixadas nas encostas.",
      "Os caminhos entre aldeias revelam socalcos, ribeiras e paisagens que mudam a cada curva. A produção agrícola e a transformação de produtos locais, como o grogue, fazem parte da economia e da cultura da região.",
      "A ilha é um destino muito procurado para caminhadas, mas os percursos variam bastante em extensão e dificuldade. É importante respeitar as comunidades, não deixar resíduos e confirmar as condições dos trilhos antes de partir.",
      "Sugestão para a visita: explore um vale com tempo, prove produtos locais e considere um guia para percursos de montanha."
    ],
    "Monte Gordo e a paisagem de São Nicolau": [
      "São Nicolau combina montanhas, vales e pequenas povoações com uma vida cultural de grande importância na história do país. O Parque Natural de Monte Gordo protege uma área de altitude com espécies vegetais e paisagens características do interior da ilha.",
      "Ribeira Brava, com o seu traçado urbano e edifícios históricos, é um dos centros mais conhecidos. A ilha tem também uma ligação forte à educação e à literatura: o antigo Seminário-Liceu de São Nicolau teve influência na formação de várias gerações e na vida intelectual cabo-verdiana.",
      "A natureza e a tranquilidade são parte do encanto da ilha, mas as estradas e os caminhos de montanha exigem algum planeamento. A melhor forma de conhecer São Nicolau é dar tempo às localidades e conversar com quem lá vive.",
      "Sugestão para a visita: descubra Ribeira Brava, procure produtos e histórias locais e reserve um dia para conhecer a paisagem de Monte Gordo."
    ],
    "Deserto de Viana e praias sem fim": [
      "A Boa Vista distingue-se pelas dunas, pelas praias extensas e por uma paisagem aberta onde o vento e o mar estão sempre presentes. O Deserto de Viana é um campo de dunas formado por areias transportadas pelo vento, criando um cenário singular no arquipélago.",
      "Sal Rei é o principal centro urbano e um ponto de partida para conhecer a ilha. A costa guarda lugares emblemáticos, como o naufrágio do Cabo Santa Maria, enquanto várias praias são importantes para a desova de tartarugas marinhas. Durante a época de nidificação, é fundamental respeitar as regras de proteção e evitar perturbar os animais.",
      "A ilha oferece atividades no mar e passeios pelo interior, mas as distâncias e as condições das estradas recomendam organização prévia e operadores responsáveis.",
      "Sugestão para a visita: conheça as dunas e a costa com acompanhamento local e escolha atividades que respeitem a fauna e os ecossistemas."
    ],
    "Vila do Maio e as praias tranquilas": [
      "Maio é uma ilha de ritmo sereno, com praias extensas, salinas, pequenas localidades e áreas naturais importantes. A paisagem costeira e a menor pressão urbana permitem descobrir lugares onde a relação com o mar continua muito presente.",
      "Porto Inglês, também conhecido como Vila do Maio, é o principal centro da ilha. As salinas e as praias fazem parte da identidade local, enquanto a pesca e as atividades comunitárias mantêm uma ligação direta aos recursos naturais.",
      "Algumas zonas costeiras são importantes para a conservação de tartarugas marinhas e aves. Visitar estes lugares com cuidado ajuda a proteger os habitats que tornam Maio especial.",
      "Sugestão para a visita: percorra a vila sem pressa, conheça as praias e procure informação local sobre áreas protegidas e atividades de observação da natureza."
    ],
    "Pico do Fogo e Chã das Caldeiras": [
      "A ilha do Fogo é dominada pelo vulcão que lhe dá nome. O Pico do Fogo eleva-se no interior da caldeira e marca profundamente a paisagem, a cultura e a vida das comunidades. As erupções, incluindo a de 2014–2015, lembram que se trata de um território vulcânico ativo.",
      "Em Chã das Caldeiras, as casas, os caminhos e as culturas agrícolas convivem com os campos de lava. A população desenvolveu formas próprias de viver e produzir num ambiente exigente, conhecido também pelo vinho e pelo café cultivados em solo vulcânico.",
      "São Filipe, na costa oeste, oferece outro cenário: ruas antigas, sobrados e uma arquitetura que testemunha a história social e económica da ilha.",
      "Sugestão para a visita: confirme sempre as condições e orientações de segurança antes de qualquer caminhada no vulcão e conheça os produtos e a hospitalidade de Chã das Caldeiras."
    ],
    "Nova Sintra — a ilha-jardim": [
      "Brava é a mais pequena das ilhas habitadas de Cabo Verde e é frequentemente associada às flores, às encostas verdes e a um ambiente tranquilo. O relevo cria pequenas localidades e miradouros com vistas sobre o Atlântico.",
      "Nova Sintra, a principal vila, conserva uma atmosfera própria e uma forte ligação à cultura cabo-verdiana. A ilha é também associada à poesia e à morna, tendo sido berço do poeta e compositor Eugénio Tavares, uma das figuras marcantes da cultura nacional.",
      "Fajã d'Água é um dos lugares costeiros mais conhecidos, com uma paisagem rochosa e uma piscina natural. A visita à Brava beneficia de tempo e de atenção às condições de transporte marítimo, que podem variar.",
      "Sugestão para a visita: passeie por Nova Sintra, conheça a memória de Eugénio Tavares e reserve tempo para descobrir os caminhos e miradouros da ilha."
    ]
  };
  const extendedStoryTranslations: Record<string, Record<"en" | "fr" | "es", string[]>> = {
    "Cidade Velha — onde a história ganhou raízes": {
      en: [
        "Cidade Velha, formerly known as Ribeira Grande, holds a central place in the history of Cabo Verde and Atlantic connections. It was one of the first Portuguese urban settlements established in the tropics and became an important point on maritime routes linking Europe, Africa and the Americas.",
        "As you walk through the town, you can recognise different chapters of this history: the Pelourinho, Rua Banana, the ruins of the Cathedral and the Royal Fortress of São Filipe. These sites help explain the layout of the former city and the commercial, religious and human relationships that shaped that period.",
        "The visit takes on another dimension when you look at the landscape between the sea and the hills. Preserving the heritage and the memory of the people who lived this history is an essential part of the experience. Cidade Velha was inscribed on the UNESCO World Heritage List in 2009.",
        "Visitor tip: allow time to explore the historic centre on foot, visit the monuments with a local guide and enjoy the connection between the town, the valley and the sea."
      ],
      fr: [
        "Cidade Velha, autrefois appelée Ribeira Grande, occupe une place centrale dans l’histoire du Cabo Verde et des échanges atlantiques. Elle fut l’un des premiers établissements urbains portugais sous les tropiques et devint un point important des routes maritimes entre l’Europe, l’Afrique et les Amériques.",
        "En parcourant la localité, on découvre plusieurs chapitres de cette histoire : le Pelourinho, la Rua Banana, les ruines de la cathédrale et la forteresse royale de São Filipe. Ces lieux permettent de comprendre l’organisation de l’ancienne ville ainsi que les relations commerciales, religieuses et humaines qui ont marqué cette époque.",
        "La visite prend une autre dimension en observant le paysage entre la mer et les collines. La préservation du patrimoine et de la mémoire des personnes qui ont vécu cette histoire fait partie intégrante de l’expérience. Cidade Velha a été inscrite sur la Liste du patrimoine mondial de l’UNESCO en 2009.",
        "Conseil de visite : prenez le temps de parcourir le centre historique à pied, de découvrir les monuments avec un guide local et d’apprécier le lien entre la ville, la vallée et la mer."
      ],
      es: [
        "Cidade Velha, conocida antiguamente como Ribeira Grande, ocupa un lugar central en la historia de Cabo Verde y de las conexiones atlánticas. Fue uno de los primeros núcleos urbanos portugueses establecidos en los trópicos y se convirtió en un punto importante de las rutas marítimas entre Europa, África y América.",
        "Al recorrer la localidad se reconocen distintos capítulos de esta historia: el Pelourinho, la Rua Banana, las ruinas de la catedral y la Fortaleza Real de São Filipe. Estos lugares ayudan a comprender la organización de la antigua ciudad y las relaciones comerciales, religiosas y humanas que marcaron aquel periodo.",
        "La visita adquiere otra dimensión al contemplar el paisaje entre el mar y las colinas. La conservación del patrimonio y la memoria de las personas que vivieron esta historia forman parte esencial de la experiencia. Cidade Velha fue inscrita en la Lista del Patrimonio Mundial de la UNESCO en 2009.",
        "Sugerencia para la visita: reserve tiempo para recorrer a pie el centro histórico, conocer los monumentos con un guía local y disfrutar de la conexión entre la ciudad, el valle y el mar."
      ]
    },
    "Plateau — o coração da capital": {
      en: [
        "Plateau is the historic centre of Praia and one of the best places to experience the rhythm of the Cabo Verdean capital. Set on a rise overlooking the bay, it developed as an administrative, commercial and civic centre, bringing together public buildings, churches, squares, shops and meeting places.",
        "Alexandre Albuquerque Square is a landmark, with trees, historic buildings and everyday activity. Nearby streets are home to markets, cafés, services, cultural institutions and façades that tell the story of Praia's urban development.",
        "Plateau is more than a collection of old buildings: it is a lively neighbourhood where residents' routines, commerce and culture meet. It is a good starting point for discovering the capital, observing its architecture and exploring the island's flavours.",
        "Visitor tip: explore the neighbourhood on foot, stop at an outdoor café, visit the market and check opening times for any cultural venues you wish to see."
      ],
      fr: [
        "Le Plateau est le cœur historique de Praia et l’un des meilleurs endroits pour ressentir le rythme de la capitale du Cabo Verde. Situé sur une hauteur près de la baie, il s’est développé comme centre administratif, commercial et civique, réunissant bâtiments publics, églises, places, commerces et lieux de rencontre.",
        "La place Alexandre Albuquerque est un repère du centre, avec ses arbres, ses bâtiments historiques et son animation quotidienne. Les rues voisines abritent des marchés, des cafés, des services, des institutions culturelles et des façades qui racontent l’évolution urbaine de Praia.",
        "Le Plateau n’est pas seulement un ensemble de vieux bâtiments : c’est un quartier vivant où se croisent le quotidien des habitants, le commerce et la culture. C’est un bon point de départ pour découvrir la capitale, observer son architecture et goûter aux saveurs de l’île.",
        "Conseil de visite : explorez le quartier à pied, faites une pause en terrasse, visitez le marché et vérifiez les horaires des lieux culturels que vous souhaitez découvrir."
      ],
      es: [
        "Plateau es el núcleo histórico de Praia y uno de los lugares donde mejor se siente el ritmo de la capital caboverdiana. Situado en una elevación junto a la bahía, creció como centro administrativo, comercial y cívico, reuniendo edificios públicos, iglesias, plazas, tiendas y espacios de encuentro.",
        "La plaza Alexandre Albuquerque es un punto de referencia del centro, con árboles, edificios históricos y movimiento cotidiano. En las calles cercanas hay mercados, cafés, servicios, instituciones culturales y fachadas que cuentan la evolución urbana de Praia.",
        "Plateau no es solo un conjunto de edificios antiguos: es un barrio vivo donde se cruzan la rutina de los residentes, el comercio y la cultura. Es un buen punto de partida para conocer la capital, observar su arquitectura y descubrir los sabores de la isla.",
        "Sugerencia para la visita: recorra el barrio a pie, haga una pausa en una terraza, visite el mercado y compruebe los horarios de los espacios culturales que quiera conocer."
      ]
    },
    "Tarrafal — mar tranquilo e baía de areia clara": {
      en: [
        "At the northern tip of Santiago, Tarrafal Bay is known for its pale sand, blue waters and mountain scenery along the coast. The beach is one of the island's best-known places and an important leisure spot for residents and visitors.",
        "The town has a strong connection to the sea. Fishing, small shops, restaurants and life along the waterfront are part of its local identity. Beyond the beach, the municipality offers rural landscapes, communities and routes that reveal another side of Santiago.",
        "Tarrafal also preserves an important chapter of Cabo Verde's contemporary history: the former Tarrafal Concentration Camp, now a memorial site, recalls political repression during the colonial period and deserves a respectful, informed visit.",
        "Visitor tip: combine time to relax by the bay with a walk through town and, if possible, a visit to the Resistance Museum to learn about the history of the former camp."
      ],
      fr: [
        "À l’extrême nord de Santiago, la baie de Tarrafal est connue pour son sable clair, ses eaux bleues et les montagnes qui accompagnent la côte. La plage est l’un des lieux les plus connus de l’île et un espace de détente important pour les habitants comme pour les visiteurs.",
        "La ville entretient un lien fort avec la mer. La pêche, les petits commerces, les restaurants et la vie du front de mer font partie de son identité. Au-delà de la plage, la commune offre des paysages ruraux, des communautés et des chemins qui permettent de découvrir une autre facette de Santiago.",
        "Tarrafal conserve également un chapitre marquant de l’histoire contemporaine du Cabo Verde : l’ancien camp de concentration de Tarrafal, aujourd’hui lieu de mémoire, rappelle la répression politique de la période coloniale et mérite une visite respectueuse et bien informée.",
        "Conseil de visite : combinez un moment de détente dans la baie avec la découverte de la ville et, si vous en avez le temps, visitez le Musée de la Résistance pour connaître l’histoire de l’ancien camp."
      ],
      es: [
        "En el extremo norte de Santiago, la bahía de Tarrafal es conocida por su arena clara, sus aguas azules y las montañas que acompañan la costa. La playa es uno de los lugares más reconocidos de la isla y un espacio importante de ocio para residentes y visitantes.",
        "La localidad mantiene una fuerte relación con el mar. La pesca, el pequeño comercio, los restaurantes y la vida junto al paseo marítimo forman parte de su identidad. Además de la playa, el municipio ofrece paisajes rurales, comunidades y caminos que permiten conocer otra dimensión de Santiago.",
        "Tarrafal conserva también un capítulo destacado de la historia contemporánea de Cabo Verde: el antiguo Campo de Concentración de Tarrafal, hoy espacio de memoria, recuerda la represión política durante el periodo colonial y merece una visita respetuosa e informada.",
        "Sugerencia para la visita: combine un momento de descanso en la bahía con un paseo por la localidad y, si dispone de tiempo, visite el Museo de la Resistencia para conocer la historia del antiguo campo."
      ]
    },
    "Santa Maria — a vida junto ao mar": {
      en: [
        "Santa Maria, in the south of Sal Island, grew beside a long beach and a bay of clear waters. The town's history is linked to salt extraction and trade, an activity that shaped the island's economy and left its mark on the name and memory of the place.",
        "Today, the beach, the fishermen's pier and the central streets form the heart of the town. In the morning, the pier reveals the community's daily connection to the sea; throughout the day, restaurants, small businesses and water activities bring the town to life.",
        "Sal also offers very different landscapes, from the Pedra de Lume salt pans inside an ancient volcanic crater to the natural pool of Buracona and the bay of Murdeira.",
        "Visitor tip: walk along the beach and through the centre, visit the pier respectfully and allow time to explore other parts of the island."
      ],
      fr: [
        "Santa Maria, au sud de l’île de Sal, s’est développée au bord d’une longue plage et d’une baie aux eaux claires. L’histoire de la localité est liée à l’exploitation et au commerce du sel, une activité qui a marqué l’économie de l’île ainsi que le nom et la mémoire du lieu.",
        "Aujourd’hui, la plage, le ponton des pêcheurs et les rues du centre forment le cœur de la localité. Le matin, le ponton témoigne du lien quotidien avec la mer ; tout au long de la journée, restaurants, petits commerces et activités nautiques animent la ville.",
        "L’île de Sal offre également des paysages très variés, des salines de Pedra de Lume installées dans un ancien cratère volcanique à la piscine naturelle de Buracona et à la baie de Murdeira.",
        "Conseil de visite : promenez-vous sur la plage et dans le centre, découvrez le ponton en respectant le travail des pêcheurs et prévoyez du temps pour explorer d’autres lieux de l’île."
      ],
      es: [
        "Santa Maria, en el sur de la isla de Sal, se desarrolló junto a una extensa playa y una bahía de aguas claras. Su historia está vinculada a la extracción y al comercio de sal, una actividad que marcó la economía de la isla y dejó huella en el nombre y la memoria del lugar.",
        "Hoy, la playa, el muelle de los pescadores y las calles céntricas forman el corazón de la localidad. Por la mañana, el muelle muestra la relación cotidiana con el mar; durante el día, restaurantes, pequeños negocios y actividades náuticas dan vida al pueblo.",
        "La isla de Sal también ofrece paisajes muy diferentes, desde las salinas de Pedra de Lume, situadas en un antiguo cráter volcánico, hasta la piscina natural de Buracona y la bahía de Murdeira.",
        "Sugerencia para la visita: camine por la playa y el centro, conozca el muelle respetando el trabajo de los pescadores y reserve tiempo para explorar otros lugares de la isla."
      ]
    }
  };
    "Mindelo — música e cultura à beira-mar": {
      en: [
        "Mindelo, on the island of São Vicente, is recognised as one of Cabo Verde's major cultural centres. The city grew around Porto Grande, a natural bay that played an important role in Atlantic shipping routes and helped shape a cosmopolitan, musical society.",
        "Music is part of everyday life and Mindelo's international identity. Morna, coladeira and other genres can be heard in bars, performance venues and festivals. The city is also known for Carnival, the arts and its connection to influential figures in Cabo Verdean culture, including Cesária Évora.",
        "The centre brings together historic buildings, markets, shopping streets and cultural venues. The bay and Monte Cara create a landscape that has become one of the country's best-known images.",
        "Visitor tip: explore the centre on foot, look for live music and try the local cuisine. If your visit coincides with Carnival or a festival, check the programme in advance."
      ],
      fr: [
        "Mindelo, sur l’île de São Vicente, est reconnu comme l’un des grands centres culturels du Cabo Verde. La ville s’est développée autour de Porto Grande, une baie naturelle importante pour les routes maritimes de l’Atlantique, qui a contribué à former une société cosmopolite et musicale.",
        "La musique fait partie du quotidien et du rayonnement international de Mindelo. La morna, la coladeira et d’autres genres se retrouvent dans les bars, les salles de spectacle et les festivals. La ville est également connue pour son Carnaval, ses arts et son lien avec des figures marquantes de la culture cabo-verdienne, dont Cesária Évora.",
        "Le centre réunit des bâtiments historiques, des marchés, des rues commerçantes et des espaces culturels. La baie et le Monte Cara composent un paysage devenu l’une des images les plus connues du pays.",
        "Conseil de visite : découvrez le centre à pied, cherchez des concerts et goûtez à la cuisine locale. Si votre séjour coïncide avec le Carnaval ou un festival, consultez le programme à l’avance."
      ],
      es: [
        "Mindelo, en la isla de São Vicente, es reconocido como uno de los grandes centros culturales de Cabo Verde. La ciudad creció alrededor de Porto Grande, una bahía natural importante para las rutas marítimas del Atlántico que contribuyó a formar una sociedad cosmopolita y musical.",
        "La música forma parte de la vida cotidiana y de la proyección internacional de Mindelo. La morna, la coladeira y otros géneros tienen presencia en bares, salas de espectáculos y festivales. La ciudad también es conocida por su Carnaval, las artes y su vínculo con figuras destacadas de la cultura caboverdiana, como Cesária Évora.",
        "El centro reúne edificios históricos, mercados, calles comerciales y espacios culturales. La bahía y Monte Cara forman un paisaje que se ha convertido en una de las imágenes más reconocidas del país.",
        "Sugerencia para la visita: descubra el centro a pie, busque música en directo y pruebe la gastronomía local. Si su viaje coincide con el Carnaval o un festival, consulte el programa con antelación."
      ]
    },
    "Paul e os vales verdes": {
      en: [
        "Santo Antão is known for its mountainous terrain and deep valleys. In the municipality of Paul, the combination of altitude, humidity and water supports varied agriculture, including sugar-cane fields, vegetable gardens, fruit trees and small settlements set into the hillsides.",
        "Paths between villages reveal terraced fields, streams and landscapes that change at every turn. Farming and the production of local goods, such as grogue, are part of the region's economy and culture.",
        "The island is a popular destination for hiking, but routes vary greatly in length and difficulty. Respect local communities, take all rubbish with you and check trail conditions before setting out.",
        "Visitor tip: take your time exploring a valley, taste local products and consider hiring a guide for mountain routes."
      ],
      fr: [
        "Santo Antão est connue pour son relief montagneux et ses vallées profondes. Dans la commune de Paul, l’altitude, l’humidité et l’eau favorisent une agriculture diversifiée : champs de canne à sucre, potagers, arbres fruitiers et petits villages accrochés aux versants.",
        "Les chemins entre les villages dévoilent des terrasses cultivées, des ruisseaux et des paysages qui changent à chaque virage. L’agriculture et la transformation de produits locaux, comme le grogue, font partie de l’économie et de la culture de la région.",
        "L’île attire de nombreux amateurs de randonnée, mais les itinéraires varient fortement en longueur et en difficulté. Il est important de respecter les communautés, de ne laisser aucun déchet et de vérifier l’état des sentiers avant le départ.",
        "Conseil de visite : prenez le temps de découvrir une vallée, goûtez aux produits locaux et envisagez un guide pour les parcours de montagne."
      ],
      es: [
        "Santo Antão es conocida por su relieve montañoso y sus valles profundos. En el municipio de Paul, la combinación de altitud, humedad y agua favorece una agricultura variada, con campos de caña de azúcar, huertos, árboles frutales y pequeñas localidades en las laderas.",
        "Los caminos entre aldeas muestran terrazas agrícolas, arroyos y paisajes que cambian en cada curva. La producción agrícola y la elaboración de productos locales, como el grogue, forman parte de la economía y la cultura de la región.",
        "La isla es muy apreciada para practicar senderismo, pero las rutas varían mucho en longitud y dificultad. Conviene respetar a las comunidades, no dejar residuos y comprobar el estado de los senderos antes de salir.",
        "Sugerencia para la visita: explore un valle sin prisas, pruebe los productos locales y considere contratar un guía para las rutas de montaña."
      ]
    },
    "Monte Gordo e a paisagem de São Nicolau": {
      en: [
        "São Nicolau combines mountains, valleys and small villages with a cultural life that has played an important role in the country's history. Monte Gordo Natural Park protects a high-altitude area with plant species and landscapes characteristic of the island's interior.",
        "Ribeira Brava, with its urban layout and historic buildings, is one of the best-known centres. The island also has strong links to education and literature: the former São Nicolau Seminary-Lyceum influenced generations and Cabo Verdean intellectual life.",
        "Nature and tranquillity are part of the island's appeal, but mountain roads and paths require some planning. The best way to discover São Nicolau is to give its communities time and talk with local residents.",
        "Visitor tip: explore Ribeira Brava, look for local products and stories, and set aside a day to discover the landscapes of Monte Gordo."
      ],
      fr: [
        "São Nicolau associe montagnes, vallées et petits villages à une vie culturelle qui a joué un rôle important dans l’histoire du pays. Le parc naturel de Monte Gordo protège une zone d’altitude avec des espèces végétales et des paysages caractéristiques de l’intérieur de l’île.",
        "Ribeira Brava, avec son tissu urbain et ses bâtiments historiques, est l’un des centres les plus connus. L’île est également liée à l’éducation et à la littérature : l’ancien Séminaire-Lycée de São Nicolau a marqué la formation de plusieurs générations et la vie intellectuelle cabo-verdienne.",
        "La nature et la tranquillité font partie du charme de l’île, mais les routes et les chemins de montagne demandent un peu d’organisation. Pour découvrir São Nicolau, prenez le temps de visiter les localités et d’échanger avec leurs habitants.",
        "Conseil de visite : découvrez Ribeira Brava, recherchez les produits et les récits locaux et consacrez une journée aux paysages de Monte Gordo."
      ],
      es: [
        "São Nicolau combina montañas, valles y pequeñas localidades con una vida cultural de gran importancia en la historia del país. El Parque Natural de Monte Gordo protege una zona de altura con especies vegetales y paisajes característicos del interior de la isla.",
        "Ribeira Brava, con su trazado urbano y sus edificios históricos, es uno de los centros más conocidos. La isla también mantiene una fuerte relación con la educación y la literatura: el antiguo Seminario-Liceo de São Nicolau influyó en la formación de varias generaciones y en la vida intelectual caboverdiana.",
        "La naturaleza y la tranquilidad forman parte del encanto de la isla, pero las carreteras y los caminos de montaña requieren cierta planificación. La mejor forma de conocer São Nicolau es dedicar tiempo a sus localidades y conversar con sus habitantes.",
        "Sugerencia para la visita: descubra Ribeira Brava, busque productos e historias locales y reserve un día para conocer los paisajes de Monte Gordo."
      ]
    },
    "Deserto de Viana e praias sem fim": {
      en: [
        "Boa Vista stands out for its dunes, long beaches and open landscapes shaped by wind and sea. Viana Desert is a field of dunes formed by windblown sand, creating a distinctive setting in the archipelago.",
        "Sal Rei is the island's main urban centre and a starting point for exploring Boa Vista. The coast includes landmarks such as the Cabo Santa Maria shipwreck, while several beaches are important nesting areas for sea turtles. During nesting season, it is essential to follow conservation rules and avoid disturbing the animals.",
        "The island offers sea activities and trips inland, but distances and road conditions make advance planning and responsible operators important.",
        "Visitor tip: explore the dunes and coastline with local guidance and choose activities that respect wildlife and ecosystems."
      ],
      fr: [
        "Boa Vista se distingue par ses dunes, ses longues plages et ses paysages ouverts façonnés par le vent et la mer. Le désert de Viana est un champ de dunes formé par le sable transporté par le vent, offrant un décor singulier dans l’archipel.",
        "Sal Rei est le principal centre urbain de l’île et un point de départ pour explorer Boa Vista. La côte abrite des lieux emblématiques comme l’épave du Cabo Santa Maria, tandis que plusieurs plages sont des sites importants de ponte des tortues marines. Pendant la période de nidification, il est essentiel de respecter les règles de protection et de ne pas déranger les animaux.",
        "L’île propose des activités en mer et des excursions à l’intérieur des terres, mais les distances et l’état des routes nécessitent une bonne organisation et le choix d’opérateurs responsables.",
        "Conseil de visite : découvrez les dunes et le littoral avec un accompagnement local et privilégiez les activités respectueuses de la faune et des écosystèmes."
      ],
      es: [
        "Boa Vista destaca por sus dunas, extensas playas y paisajes abiertos donde el viento y el mar están siempre presentes. El desierto de Viana es un campo de dunas formado por arenas transportadas por el viento, que crea un escenario singular en el archipiélago.",
        "Sal Rei es el principal centro urbano y un punto de partida para explorar la isla. La costa conserva lugares emblemáticos, como el naufragio del Cabo Santa Maria, mientras que varias playas son importantes zonas de puesta de tortugas marinas. Durante la temporada de anidación, es fundamental respetar las normas de protección y evitar molestar a los animales.",
        "La isla ofrece actividades en el mar y excursiones por el interior, pero las distancias y las condiciones de las carreteras recomiendan organizarse con antelación y elegir operadores responsables.",
        "Sugerencia para la visita: conozca las dunas y la costa con acompañamiento local y elija actividades que respeten la fauna y los ecosistemas."
      ]
    },
    "Cachupa — sabores que contam histórias": {
      en: [
        "Cachupa is one of Cabo Verde's most emblematic dishes and is deeply connected to family life and the archipelago's food identity. Its traditional base includes corn and beans, slowly cooked with vegetables and other ingredients that vary by region, season and household tradition.",
        "There is no single version. Rich cachupa may include meat and sausages; simpler preparations may use fish or other accompaniments. The next day, leftovers are often fried in a preparation known as cachupa guisada or refogada, with local variations.",
        "More than a recipe, it is a shared meal: it brings families together, crosses generations and shows how local ingredients become a nourishing dish full of meaning.",
        "Visitor tip: try a version prepared by local cooks and ask about its ingredients and regional customs — every table may reveal a different story."
      ],
      fr: [
        "La cachupa est l’un des plats les plus emblématiques du Cabo Verde et elle est profondément liée à la vie familiale et à l’identité gastronomique de l’archipel. Sa base traditionnelle comprend du maïs et des haricots cuits lentement, auxquels s’ajoutent des légumes et d’autres ingrédients selon la région, la saison et les habitudes de chaque famille.",
        "Il n’existe pas une seule version. La cachupa riche peut contenir de la viande et de la charcuterie ; d’autres préparations sont plus simples et peuvent être accompagnées de poisson. Le lendemain, il est courant de faire revenir les restes : cette préparation est appelée cachupa guisada ou refogada, avec des variantes locales.",
        "Plus qu’une recette, c’est un plat de partage : il réunit les familles, traverse les générations et montre comment des ingrédients locaux deviennent un repas nourrissant et riche de sens.",
        "Conseil de visite : goûtez une version préparée par des cuisiniers locaux et demandez quels ingrédients et coutumes sont propres à la région — chaque table peut raconter une histoire différente."
      ],
      es: [
        "La cachupa es uno de los platos más emblemáticos de Cabo Verde y está profundamente ligada a la vida familiar y a la identidad gastronómica del archipiélago. Su base tradicional incluye maíz y frijoles cocinados lentamente, a los que se añaden verduras y otros ingredientes según la región, la temporada y las costumbres de cada hogar.",
        "No existe una única versión. La cachupa rica puede incluir carnes y embutidos; otras preparaciones son más sencillas y pueden llevar pescado u otros acompañamientos. Al día siguiente es habitual saltear la cachupa sobrante, en una preparación conocida como cachupa guisada o refogada, con variaciones locales.",
        "Más que una receta, es una comida para compartir: reúne a las familias, pasa de generación en generación y muestra cómo los ingredientes locales se transforman en un plato nutritivo y lleno de significado.",
        "Sugerencia para la visita: pruebe una versión preparada por cocineros locales y pregunte por sus ingredientes y costumbres regionales; cada mesa puede revelar una historia diferente."
      ]
    },
    "Vila do Maio e as praias tranquilas": {
      en: [
        "Maio is an island with a gentle pace, long beaches, salt pans, small communities and important natural areas. Its coastal scenery and lower level of urban development make it possible to discover places where the relationship with the sea remains very present.",
        "Porto Inglês, also known as Vila do Maio, is the island's main centre. Salt pans and beaches are part of its local identity, while fishing and community activities maintain a direct connection with natural resources.",
        "Some coastal areas are important for the conservation of sea turtles and birds. Visiting these places carefully helps protect the habitats that make Maio special.",
        "Visitor tip: explore the town at an unhurried pace, discover the beaches and ask locally about protected areas and responsible nature-watching activities."
      ],
      fr: [
        "Maio est une île au rythme paisible, avec de longues plages, des salines, de petits villages et des espaces naturels importants. Son littoral et une urbanisation moins dense permettent de découvrir des lieux où le lien avec la mer reste très présent.",
        "Porto Inglês, également appelée Vila do Maio, est le principal centre de l’île. Les salines et les plages font partie de l’identité locale, tandis que la pêche et les activités communautaires entretiennent un lien direct avec les ressources naturelles.",
        "Certaines zones côtières sont importantes pour la protection des tortues marines et des oiseaux. Visiter ces lieux avec précaution contribue à préserver les habitats qui rendent Maio si particulière.",
        "Conseil de visite : parcourez le village sans vous presser, découvrez les plages et renseignez-vous localement sur les zones protégées et les activités d’observation de la nature responsables."
      ],
      es: [
        "Maio es una isla de ritmo tranquilo, con extensas playas, salinas, pequeñas localidades y espacios naturales importantes. Su paisaje costero y una menor presión urbana permiten descubrir lugares donde la relación con el mar sigue muy presente.",
        "Porto Inglês, también conocida como Vila do Maio, es el principal centro de la isla. Las salinas y las playas forman parte de la identidad local, mientras que la pesca y las actividades comunitarias mantienen un vínculo directo con los recursos naturales.",
        "Algunas zonas costeras son importantes para la conservación de tortugas marinas y aves. Visitar estos lugares con cuidado ayuda a proteger los hábitats que hacen especial a Maio.",
        "Sugerencia para la visita: recorra la localidad sin prisas, conozca las playas y busque información local sobre áreas protegidas y actividades responsables de observación de la naturaleza."
      ]
    },
    "Pico do Fogo e Chã das Caldeiras": {
      en: [
        "The island of Fogo is dominated by the volcano that gives it its name. Pico do Fogo rises inside the caldera and strongly shapes the landscape, culture and lives of local communities. Eruptions, including the one in 2014–2015, are a reminder that this is an active volcanic area.",
        "In Chã das Caldeiras, homes, paths and farms coexist with lava fields. Residents have developed distinctive ways of living and producing in a demanding environment, also known for wine and coffee grown in volcanic soil.",
        "São Filipe, on the west coast, offers a different setting: old streets, sobrados and architecture that bear witness to the island's social and economic history.",
        "Visitor tip: always check current conditions and safety guidance before hiking on the volcano, and take time to discover the products and hospitality of Chã das Caldeiras."
      ],
      fr: [
        "L’île de Fogo est dominée par le volcan qui lui donne son nom. Le Pico do Fogo s’élève au cœur de la caldeira et marque profondément le paysage, la culture et la vie des communautés. Les éruptions, notamment celle de 2014-2015, rappellent qu’il s’agit d’un territoire volcanique actif.",
        "À Chã das Caldeiras, les maisons, les chemins et les cultures agricoles côtoient les champs de lave. Les habitants ont développé des façons de vivre et de produire adaptées à cet environnement exigeant, également connu pour son vin et son café cultivés sur un sol volcanique.",
        "São Filipe, sur la côte ouest, offre un autre décor : des rues anciennes, des sobrados et une architecture qui témoigne de l’histoire sociale et économique de l’île.",
        "Conseil de visite : vérifiez toujours les conditions et les consignes de sécurité avant toute randonnée sur le volcan et prenez le temps de découvrir les produits et l’hospitalité de Chã das Caldeiras."
      ],
      es: [
        "La isla de Fogo está dominada por el volcán que le da nombre. El Pico do Fogo se eleva en el interior de la caldera y marca profundamente el paisaje, la cultura y la vida de las comunidades. Las erupciones, incluida la de 2014-2015, recuerdan que se trata de un territorio volcánico activo.",
        "En Chã das Caldeiras, las casas, los caminos y los cultivos conviven con los campos de lava. La población ha desarrollado formas propias de vivir y producir en un entorno exigente, conocido también por el vino y el café cultivados en suelo volcánico.",
        "São Filipe, en la costa oeste, ofrece otro paisaje: calles antiguas, sobrados y una arquitectura que refleja la historia social y económica de la isla.",
        "Sugerencia para la visita: compruebe siempre las condiciones y las indicaciones de seguridad antes de realizar una caminata por el volcán y conozca los productos y la hospitalidad de Chã das Caldeiras."
      ]
    },
    "Nova Sintra — a ilha-jardim": {
      en: [
        "Brava is the smallest inhabited island of Cabo Verde and is often associated with flowers, green hillsides and a peaceful atmosphere. Its terrain creates small settlements and viewpoints overlooking the Atlantic.",
        "Nova Sintra, the main town, preserves a distinctive atmosphere and a strong connection to Cabo Verdean culture. The island is also associated with poetry and morna; it was the birthplace of poet and composer Eugénio Tavares, one of the country's important cultural figures.",
        "Fajã d'Água is one of the best-known coastal places, with a rocky landscape and a natural pool. A visit to Brava benefits from allowing enough time and checking sea-transport conditions, which can change.",
        "Visitor tip: stroll through Nova Sintra, discover the legacy of Eugénio Tavares and set aside time for the island's paths and viewpoints."
      ],
      fr: [
        "Brava est la plus petite des îles habitées du Cabo Verde. Elle est souvent associée aux fleurs, aux versants verdoyants et à une atmosphère paisible. Son relief forme de petits villages et des belvédères ouverts sur l’Atlantique.",
        "Nova Sintra, la principale localité, conserve une atmosphère particulière et un lien fort avec la culture cabo-verdienne. L’île est également associée à la poésie et à la morna ; elle a vu naître le poète et compositeur Eugénio Tavares, l’une des grandes figures culturelles du pays.",
        "Fajã d’Água est l’un des sites côtiers les plus connus, avec son paysage rocheux et sa piscine naturelle. Une visite de Brava demande du temps et une vérification des conditions de transport maritime, qui peuvent varier.",
        "Conseil de visite : promenez-vous dans Nova Sintra, découvrez l’héritage d’Eugénio Tavares et prenez le temps d’explorer les chemins et les belvédères de l’île."
      ],
      es: [
        "Brava es la más pequeña de las islas habitadas de Cabo Verde y suele asociarse con las flores, las laderas verdes y un ambiente tranquilo. Su relieve crea pequeñas localidades y miradores con vistas al Atlántico.",
        "Nova Sintra, la principal localidad, conserva una atmósfera propia y una fuerte relación con la cultura caboverdiana. La isla también está vinculada a la poesía y a la morna; allí nació el poeta y compositor Eugénio Tavares, una de las figuras culturales más importantes del país.",
        "Fajã d'Água es uno de los lugares costeros más conocidos, con un paisaje rocoso y una piscina natural. Para visitar Brava conviene disponer de tiempo y comprobar las condiciones del transporte marítimo, que pueden variar.",
        "Sugerencia para la visita: pasee por Nova Sintra, conozca el legado de Eugénio Tavares y reserve tiempo para descubrir los caminos y miradores de la isla."
      ]
    },
  const islandCounts = (island: string) => published.filter((listing) => listing.island === island).length;
  const municipalityCounts = (island: string, municipality: string) =>
    published.filter((listing) => listing.island === island && listing.municipality === municipality).length;

  const selectIsland = (island: string) => {
    setGuideIsland(island);
    setSlideIndex(0);
    setPhotoIndex(0);
  };
  const movePhoto = (direction: number) => {
    setPhotoIndex((current) => (current + direction + photos.length) % photos.length);
  };
  const moveSlide = (direction: number) => {
    setSlideIndex((current) => (current + direction + slides.length) % slides.length);
  };
  const showListings = (island: string) => {
    onSelectIsland(island);
    document.getElementById("public-listings-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="island-showcase" aria-labelledby="island-showcase-title">
      <style>{`
        .island-showcase{margin:0 auto 1.5rem;padding:clamp(.85rem,2vw,1.2rem);border:1px solid rgba(96,165,250,.24);border-radius:18px;background:linear-gradient(145deg,#10182A 0%,#14233B 58%,#102A35 100%);box-shadow:0 14px 32px rgba(0,0,0,.18)}
        .island-kicker{color:#6EE7B7;font-size:.68rem;font-weight:850;letter-spacing:.14em;text-transform:uppercase}
        .island-title{margin:.25rem 0 0;color:#FACC15;font-size:clamp(1.25rem,2.5vw,1.8rem);font-weight:900;letter-spacing:-.035em;line-height:1.12}
        .island-intro{margin:.4rem 0 .85rem;color:#B5C3D8;font-size:.84rem;line-height:1.5}
        .island-tabs-shell{display:flex;align-items:center;gap:.3rem;min-width:0}
        .island-tabs-arrow{display:none;flex:0 0 34px;width:34px;height:44px;border:1px solid rgba(250,204,21,.65);border-radius:10px;background:linear-gradient(180deg,#334155,#17243A);color:#FDE68A;font-size:1.6rem;font-weight:900;line-height:1;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.25)}
        .island-tabs-arrow:active{background:#FACC15;color:#111827}
        .island-tabs{display:flex;flex:1 1 auto;min-width:0;gap:.45rem;overflow-x:auto;padding:.15rem .05rem .55rem;scrollbar-width:thin;overscroll-behavior-x:contain;scroll-behavior:smooth}
        .island-tab{flex:0 0 auto;min-height:38px;padding:.5rem .8rem;border:1px solid rgba(181,195,216,.2);border-radius:999px;background:rgba(7,11,24,.45);color:#EAF2FC;font-size:.77rem;font-weight:750;cursor:pointer;white-space:nowrap}
        .island-tab[aria-pressed=true]{border-color:#6EE7B7;background:rgba(16,185,129,.16);color:#A7F3D0}
        .island-card{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:1rem;align-items:stretch;margin-top:.3rem;padding:.65rem;border:1px solid rgba(181,195,216,.14);border-radius:15px;background:rgba(4,10,22,.36)}
        .island-image{position:relative;min-height:260px;overflow:hidden;border-radius:11px;background:linear-gradient(135deg,#18314b,#0c1728);display:grid;place-items:center}
        .island-image img{display:block;width:100%;height:100%;min-height:260px;max-height:340px;object-fit:cover}
        .island-image-placeholder{padding:1.2rem;color:#A7F3D0;text-align:center;font-weight:750;font-size:.88rem}
        .island-image-caption{position:absolute;left:.75rem;right:.75rem;bottom:.7rem;padding:.55rem .7rem;border-radius:9px;background:rgba(3,8,18,.72);color:#fff;font-size:.72rem;font-weight:750;backdrop-filter:blur(6px)}
        .island-story{display:flex;flex-direction:column;justify-content:center;padding:.4rem .55rem}
        .island-story-category{color:#6EE7B7;font-size:.67rem;font-weight:850;letter-spacing:.1em;text-transform:uppercase}
        .island-story h3{margin:.35rem 0 .55rem;color:#F8FAFC;font-size:clamp(1.08rem,2vw,1.45rem);line-height:1.18}
        .island-story p{margin:0;color:#C3D0E2;font-size:.83rem;line-height:1.58}
        .island-fact{margin-top:.7rem;padding:.6rem .7rem;border-left:3px solid #34D399;border-radius:0 8px 8px 0;background:rgba(16,185,129,.08);color:#DCE8F5;font-size:.75rem;line-height:1.45}
        .island-controls{display:flex;align-items:center;justify-content:space-between;gap:.6rem;margin-top:.65rem}
        .island-photo-controls{display:flex;align-items:center;justify-content:space-between;gap:.6rem;margin-top:.5rem;padding:.15rem .05rem}
        .island-photo-controls .island-counter{color:#B8C9DD;font-size:.7rem}
        .island-photo-controls .island-arrow{width:34px;height:34px}
        .island-counter{color:#AFC0D6;font-size:.72rem;font-weight:750;font-variant-numeric:tabular-nums}
        .island-arrows{display:flex;gap:.4rem}
        .island-arrow{width:38px;height:38px;border:1px solid rgba(167,243,208,.32);border-radius:10px;background:#14243A;color:#F8FAFC;font-size:1.1rem;cursor:pointer}
        .island-arrow:hover{border-color:#6EE7B7;background:#1C3B4A}
        .island-credit{display:block;margin-top:.45rem;color:#91A4BD;font-size:.64rem}
        .island-credit a{color:#9CC7F5}
        .island-footer{display:flex;align-items:center;justify-content:space-between;gap:.8rem;margin-top:.75rem}
        .island-listings-cta{min-height:39px;padding:.55rem .85rem;border:1px solid rgba(110,231,183,.48);border-radius:9px;background:linear-gradient(135deg,#0F766E,#0D9488);color:#fff;font-size:.76rem;font-weight:800;cursor:pointer}
        .island-count{color:#AFC0D6;font-size:.7rem}
        .island-municipalities{display:flex;align-items:center;gap:.4rem;flex-wrap:wrap;margin-top:.6rem}
        .island-municipalities-label{color:#91A4BD;font-size:.68rem;font-weight:700}
        .island-municipality{padding:.32rem .58rem;border:1px solid rgba(181,195,216,.18);border-radius:999px;background:#17243A;color:#DCE8F5;font-size:.68rem;cursor:pointer}
        .island-municipality[aria-pressed=true]{border-color:#6EE7B7;color:#A7F3D0}
        .island-read-more{display:inline-flex;align-items:center;gap:.3rem;align-self:flex-start;margin-top:.6rem;padding:.42rem .72rem;border:1px solid rgba(110,231,183,.85);border-radius:7px;background:#0F766E;color:#fff;font-size:.69rem;font-weight:800;letter-spacing:.045em;cursor:pointer;box-shadow:0 2px 7px rgba(16,185,129,.13)}
        .island-read-more:hover{background:#0D9488;transform:translateY(-1px)}
        .island-modal-backdrop{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:1rem;background:rgba(2,6,18,.82);backdrop-filter:blur(7px)}
        .island-modal{position:relative;width:min(760px,100%);max-height:88vh;overflow-y:auto;padding:clamp(1.1rem,3vw,2rem);border:1px solid rgba(110,231,183,.38);border-radius:18px;background:linear-gradient(150deg,#10182A,#172B43 68%,#12323A);box-shadow:0 24px 80px rgba(0,0,0,.55);color:#EAF2FC}
        .island-modal-close{position:sticky;top:0;float:right;width:40px;height:40px;margin:-.35rem -.35rem .2rem .8rem;border:1px solid rgba(181,195,216,.3);border-radius:10px;background:#22344B;color:#fff;font-size:1.35rem;cursor:pointer}
        .island-modal-kicker{color:#6EE7B7;font-size:.7rem;font-weight:850;letter-spacing:.13em;text-transform:uppercase}
        .island-modal h3{margin:.45rem 0 1rem;color:#F8FAFC;font-size:clamp(1.25rem,3vw,1.8rem);line-height:1.2}
        .island-modal p{margin:0 0 .9rem;color:#D0DCEC;font-size:.92rem;line-height:1.75}
        .island-modal-fact{margin-top:1.1rem;padding:.8rem 1rem;border-left:3px solid #34D399;border-radius:0 9px 9px 0;background:rgba(16,185,129,.1);color:#E5F5EF;font-size:.84rem;line-height:1.55}
        @media(max-width:700px){.island-modal-backdrop{padding:.55rem;align-items:flex-end}.island-modal{max-height:91vh;border-radius:16px 16px 10px 10px}.island-modal p{font-size:.87rem;line-height:1.68}}
        @media(max-width:700px){.island-tabs-shell{gap:.28rem;margin:0 -.1rem}.island-tabs-arrow{display:inline-flex;align-items:center;justify-content:center;flex-basis:34px;width:34px;height:46px;min-width:34px}.island-tabs{gap:.5rem;min-width:0;padding:.2rem .1rem .7rem;-webkit-overflow-scrolling:touch;scroll-snap-type:x mandatory}.island-tab{min-height:46px;padding:.62rem .9rem;scroll-snap-align:start}.island-card{grid-template-columns:1fr;gap:.55rem;padding:.45rem}.island-image,.island-image img{min-height:190px;max-height:220px}.island-story{padding:.5rem .35rem}.island-story h3{font-size:1.15rem}.island-footer{align-items:flex-start;flex-direction:column}.island-listings-cta{width:100%}}
        @media(prefers-reduced-motion:reduce){.island-tab,.island-arrow{transition:none}}
      `}</style>

      <div className="island-kicker">{t("Descubra Cabo Verde · Guia por ilhas")}</div>
      <h2 className="island-title" id="island-showcase-title">{t("Nove ilhas. Mil maneiras de viver Cabo Verde.")}</h2>
      <p className="island-intro">{t("Escolha uma ilha e percorra, em fotografias, os seus lugares, cultura, sabores e experiências.")}</p>

      <div className="island-tabs-shell">
        <button type="button" className="island-tabs-arrow" aria-label={t("Ver ilhas anteriores")} onClick={() => islandTabsRef.current?.scrollBy({ left: -190, behavior: "smooth" })}>‹</button>
        <nav ref={islandTabsRef} className="island-tabs" aria-label={t("Escolher ilha")}>
          {islands.map((island) => (
            <button key={island} type="button" className="island-tab" aria-pressed={guideIsland === island} onClick={() => selectIsland(island)}>
              {island} · {islandCounts(island)}
            </button>
          ))}
        </nav>
        <button type="button" className="island-tabs-arrow" aria-label={t("Ver mais ilhas")} onClick={() => islandTabsRef.current?.scrollBy({ left: 190, behavior: "smooth" })}>›</button>
      </div>

      <div className="island-card">
        <div>
          <div className="island-image">
            <img src={currentPhoto.image} alt={t(currentPhoto.alt)} loading="lazy" />
            <span className="island-image-caption">{t(currentPhoto.caption)}</span>
          </div>
          {currentPhoto.credit && currentPhoto.source && <span className="island-credit">{t("Fotografia: ")}{currentPhoto.credit} · <a href={currentPhoto.source} target="_blank" rel="noreferrer">{t("fonte e licença")}</a></span>}
          <div className="island-photo-controls">
            <span className="island-counter">{photoIndex + 1} / {photos.length} {t("fotografias · passagem automática")}</span>
            <div className="island-arrows">
              <button type="button" className="island-arrow" aria-label={t("Fotografia anterior")} onClick={() => movePhoto(-1)}>‹</button>
              <button type="button" className="island-arrow" aria-label={t("Fotografia seguinte")} onClick={() => movePhoto(1)}>›</button>
            </div>
          </div>
        </div>

        <div className="island-story">
          <span className="island-story-category">{t(currentSlide.category)}</span>
          <h3>{t(currentSlide.title)}</h3>
          <p>{t(currentSlide.story)}</p>
          <button type="button" className="island-read-more" onClick={() => setShowMore(true)}>{t("LER MAIS")} <span aria-hidden="true">↗</span></button>
          <div className="island-fact"><strong>{t("Sabia que?")}</strong> {t(currentSlide.fact)}</div>
          <div className="island-controls">
            <span className="island-counter">{t("História ")}{slideIndex + 1} / {slides.length}</span>
            {slides.length > 1 && <div className="island-arrows">
              <button type="button" className="island-arrow" aria-label={t("História anterior")} onClick={() => moveSlide(-1)}>‹</button>
              <button type="button" className="island-arrow" aria-label={t("História seguinte")} onClick={() => moveSlide(1)}>›</button>
            </div>}
          </div>
          <div className="island-footer">
            <button type="button" className="island-listings-cta" onClick={() => showListings(guideIsland)}>{t("Ver anúncios em ")}{guideIsland} →</button>
            <span className="island-count">{islandCounts(guideIsland)}{t(" anúncios publicados")}</span>
          </div>
          {activeIsland === guideIsland && locations[guideIsland]?.length > 0 && (
            <div className="island-municipalities">
              <span className="island-municipalities-label">{t("Concelhos:")}</span>
              {locations[guideIsland].map((municipality) => (
                <button key={municipality} type="button" className="island-municipality" aria-pressed={activeMunicipality === municipality} onClick={() => onSelectMunicipality(municipality)}>
                  {municipality} ({municipalityCounts(guideIsland, municipality)})
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      {showMore && (
        <div className="island-modal-backdrop" onClick={(event) => { if (event.target === event.currentTarget) setShowMore(false); }}>
          <article className="island-modal" role="dialog" aria-modal="true" aria-labelledby="island-modal-title">
            <button type="button" className="island-modal-close" aria-label={t("Fechar detalhes")} onClick={() => setShowMore(false)}>×</button>
            <div className="island-modal-kicker">{guideIsland} · {t(currentSlide.category)}</div>
            <h3 id="island-modal-title">{t(currentSlide.title)}</h3>
            {(language === "pt" ? (extendedStories[currentSlide.title] ?? [currentSlide.story]) : (extendedStoryTranslations[currentSlide.title]?.[language as "en" | "fr" | "es"] ?? [t(currentSlide.story)])).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            <div className="island-modal-fact"><strong>{t("Sabia que?")}</strong> {t(currentSlide.fact)}</div>
          </article>
        </div>
      )}
    </section>
  );
}
