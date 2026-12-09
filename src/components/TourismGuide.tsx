import React, { useEffect, useState } from "react";

type Props = {
  onExplore: (category: string) => void;
  onPublish: () => void;
  language: "pt" | "en" | "fr" | "es";
};


const translations: Record<"en" | "fr" | "es", Record<string,string>> = {
en: {
"Ligar":"Call","Copiar":"Copy","Copiado ✓":"Copied ✓","CABOVERDE CONECTA · TURISMO & VIAGEM":"CABOVERDE CONECTA · TRAVEL & TOURISM","Descubra Cabo Verde.":"Discover Cabo Verde.","Conecte-se às ilhas.":"Connect with the islands.","Um guia para conhecer a história, as pessoas, a cultura e as paisagens do arquipélago — e encontrar alojamento, transporte e experiências anunciadas no nosso portal.":"A guide to the archipelago’s history, people, culture and landscapes — and a place to find accommodation, transport and experiences listed on our portal.","Encontrar alojamento":"Find accommodation","Transfers & passeios":"Transfers & tours","Divulgar um serviço turístico":"Promote a tourism service","Visão geral":"Overview","História":"History","As ilhas":"The islands","Cultura":"Culture","Gastronomia":"Food","Música & desporto":"Music & sport","O que visitar":"Places to visit","Roteiros":"Itineraries","Informações úteis":"Useful information","Emergências":"Emergency information","Links úteis":"Useful links","Perguntas frequentes":"FAQs","Guia de viagem de Cabo Verde":"Cabo Verde travel guide","Dez ilhas vulcânicas no Atlântico, uma identidade crioula singular e uma diversidade de experiências que vai das praias de areia clara aos trilhos de montanha. Este guia ajuda a preparar a visita e a descobrir oportunidades locais.":"Ten volcanic islands in the Atlantic, a unique Creole identity and experiences ranging from white-sand beaches to mountain trails. This guide helps you plan your visit and discover local opportunities.","Comece a planear":"Start planning","Conhecer as ilhas":"Explore the islands","Ver roteiros":"View itineraries","Preparar a viagem":"Plan your trip","História de Cabo Verde":"History of Cabo Verde","As dez ilhas de Cabo Verde":"The ten islands of Cabo Verde","O arquipélago divide-se em Barlavento, a norte, e Sotavento, a sul. Santa Luzia é desabitada e protegida.":"The archipelago is divided into Barlavento in the north and Sotavento in the south. Santa Luzia is uninhabited and protected.","Ver alojamento":"View accommodation","Cultura, tradições e literatura":"Culture, traditions and literature","Festas e expressões":"Festivals and cultural expressions","Literatura":"Literature","Gastronomia cabo-verdiana":"Cabo Verdean cuisine","Descobrir restaurantes e experiências":"Discover restaurants and experiences","Música e desporto":"Music and sport","A música das ilhas":"The music of the islands","Desporto e natureza":"Sport and nature","Principais pontos turísticos por ilha":"Top attractions by island","Procurar guia ou passeio":"Find a guide or tour","Roteiros recomendados":"Suggested itineraries","Sugestões flexíveis. Confirme voos, ferries, condições meteorológicas, acessibilidade, guias e tempo de deslocação antes de reservar.":"Flexible suggestions. Check flights, ferries, weather, accessibility, guides and travel times before booking.","Encontrar transfers e guias":"Find transfers and guides","Informações úteis antes de viajar":"Useful information before travelling","Emergências, saúde e farmácias":"Emergency, health and pharmacy information","Em caso de emergência":"In an emergency","O número 112 está previsto como número nacional de emergência. Se não conseguir completar a chamada, procure assistência local imediata.":"112 is designated as the national emergency number. If your call does not connect, seek immediate local assistance.","Unidades de saúde e contactos indicados para confirmação":"Health facilities and contacts to be confirmed","Farmácias por localidade":"Pharmacies by location","Links úteis de Cabo Verde":"Useful links for Cabo Verde","Telefone:":"Phone:","Email:":"Email:","Ver no mapa ↗":"Find on map ↗","Aceder ao site ↗":"Visit website ↗","Informação sobre parcerias":"Partnership information","Perguntas frequentes para turistas":"Frequently asked questions for visitors","A sua viagem começa com uma conexão.":"Your journey starts with a connection.","Encontre alojamentos, transfers, viaturas, guias e experiências anunciados no CaboVerde Conecta.":"Find accommodation, transfers, vehicles, guides and experiences listed on CaboVerde Conecta.","Ver alojamentos":"Browse accommodation","Ver serviços":"Browse services","Barlavento":"Windward Islands","Sotavento":"Leeward Islands","Banco comercial":"Commercial bank","Banco central e regulador":"Central bank and regulator","Banco central":"Central bank","Pagamentos":"Payments","Mercado de capitais":"Capital markets","Apoio empresarial":"Business support","Telecomunicações":"Telecommunications","Energia e serviços":"Energy and utilities","Energia e combustíveis":"Energy and fuels","Seguros":"Insurance","Oficial":"Official","Companhia aérea":"Airline","Operador marítimo":"Ferry operator","Infraestrutura aeroportuária":"Airport infrastructure","Autoridade portuária":"Port authority","Instituição pública":"Public institution","Entidade pública":"Public agency","Empresa de serviços":"Utilities provider","Empresa pública":"Public company","Regulador":"Regulator","Universidade pública":"Public university","Inovação e tecnologia":"Innovation and technology","Comunicação social":"Media","Agência de notícias":"News agency",
"7 dias · Sal e Boa Vista":"7 days · Sal and Boa Vista",
"7 dias · São Vicente e Santo Antão":"7 days · São Vicente and Santo Antão",
"5 dias · Santiago":"5 days · Santiago",
"5 dias · Fogo":"5 days · Fogo",
"Sol, praia & relaxamento":"Sun, beaches & relaxation",
"Natureza, trilhos & aventura":"Nature, trails & adventure",
"História, raízes & praia autêntica":"History, roots & authentic beaches",
"Vulcão, vinho & tradição":"Volcano, wine & tradition",
"Casais, famílias e quem procura mar e descanso.":"Couples, families and travellers seeking the sea and relaxation.",
"Caminhantes, fotógrafos e amantes de ecoturismo.":"Hikers, photographers and ecotourism enthusiasts.",
"Diáspora, famílias e viajantes interessados na história.":"Diaspora, families and travellers interested in history.",
"Exploradores e viajantes à procura de paisagens vulcânicas.":"Explorers and travellers seeking volcanic landscapes.",
"Preciso de visto para entrar em Cabo Verde?":"Do I need a visa to enter Cabo Verde?",
"Qual é a moeda oficial?":"What is the official currency?",
"Qual é a melhor época para visitar?":"When is the best time to visit?",
"Como viajar entre ilhas?":"How do I travel between islands?",
"Cabo Verde é seguro?":"Is Cabo Verde safe?",
"Como ter internet?":"How can I get internet access?",
"Que língua se fala?":"What language is spoken?",
"Posso beber água da torneira?":"Can I drink tap water?",
"Que tomadas e voltagem são usadas?":"What plug types and voltage are used?",
"Como me deslocar dentro das ilhas?":"How do I get around the islands?",
"Verifique a sua nacionalidade na lista oficial de isenção. Pré-registo EASE obrigatório para viajantes estrangeiros; TSA quando aplicável.":"Check your nationality against the official visa-exemption list. EASE pre-registration is required for foreign travellers; TSA applies where relevant.",
"Escudo cabo-verdiano (CVE). Paridade fixa: 1 EUR = 110,265 CVE.":"Cabo Verdean escudo (CVE). Fixed parity: EUR 1 = CVE 110.265.",
"Português oficial e Crioulo Cabo-verdiano no quotidiano.":"Portuguese is the official language and Cabo Verdean Creole is widely spoken in daily life.",
"Montanhas, vales verdes, trilhos e paisagens agrícolas.":"Mountains, green valleys, hiking trails and agricultural landscapes.",
"Mindelo, música, vida cultural e Baía das Gatas.":"Mindelo, music, cultural life and Baía das Gatas.",
"Ilha desabitada e área natural protegida; visita sujeita às regras de conservação.":"Uninhabited island and protected natural area; visits are subject to conservation rules.",
"Natureza, tradições, montanhas e localidades tranquilas.":"Nature, traditions, mountains and quiet villages.",
"Praias, desportos náuticos, Pedra de Lume e Buracona.":"Beaches, water sports, Pedra de Lume and Buracona.",
"Dunas, praias extensas e observação da natureza.":"Dunes, long beaches and nature watching.",
"Praias tranquilas, salinas, natureza e ritmo sereno.":"Quiet beaches, salt pans, nature and a relaxed pace.",
"Cidade Velha, Praia, Serra Malagueta e Tarrafal.":"Cidade Velha, Praia, Serra Malagueta and Tarrafal.",
"Vulcão, Chã das Caldeiras, vinhas e sobrados de São Filipe.":"Volcano, Chã das Caldeiras, vineyards and São Filipe's historic mansions.",
"Paisagens verdes, vales e ambiente insular acolhedor.":"Green landscapes, valleys and a welcoming island atmosphere.",
"A história documentada do arquipélago começa na segunda metade do século XV, com a chegada de navegadores ao serviço da Coroa portuguesa. As ilhas encontravam-se sem população permanente conhecida e o povoamento iniciou-se em Santiago, com destaque para Ribeira Grande, hoje Cidade Velha — um dos primeiros centros urbanos coloniais europeus nos trópicos.":"The documented history of the archipelago begins in the second half of the 15th century, with the arrival of navigators sailing for the Portuguese Crown. The islands had no known permanent population; settlement began on Santiago, particularly at Ribeira Grande, now Cidade Velha — one of the earliest European colonial urban centres in the tropics.",
"A posição atlântica transformou Cabo Verde num ponto estratégico das rotas marítimas e do comércio transatlântico, incluindo o tráfico de pessoas escravizadas. Do encontro forçado e continuado de povos africanos e europeus nasceu uma sociedade crioula, com língua, música e identidade próprias. A seca, a emigração e a ligação à diáspora marcaram profundamente a história das ilhas.":"Its Atlantic position made Cabo Verde a strategic point on maritime routes and in transatlantic trade, including the trafficking of enslaved people. The forced and continuing encounter between African and European peoples gave rise to a Creole society with its own language, music and identity. Drought, emigration and ties to the diaspora have deeply shaped the islands’ history.",
"No século XX, a luta anticolonial, associada a Amílcar Cabral e ao PAIGC, conduziu à independência em 5 de julho de 1975. Em 1991 ocorreu a transição para o pluralismo político e a democracia multipartidária.":"In the 20th century, the anti-colonial struggle associated with Amílcar Cabral and the PAIGC led to independence on 5 July 1975. The transition to political pluralism and multiparty democracy took place in 1991.",
"A cultura cabo-verdiana cruza raízes africanas e europeias e manifesta-se na morabeza, nas festas populares, no artesanato, na dança, na oralidade e na literatura.":"Cabo Verdean culture blends African and European roots and is expressed through morabeza, popular festivals, crafts, dance, oral traditions and literature.",
"Carnaval do Mindelo, Festival da Baía das Gatas, festas de São João e São Filipe, batuque e manifestações artísticas contemporâneas. Datas e programas variam todos os anos.":"Mindelo Carnival, Baía das Gatas Festival, São João and São Filipe festivities, batuque and contemporary arts. Dates and programmes vary each year.",
"A cozinha das ilhas combina produtos do mar e da terra: milho, feijão, mandioca, batata, banana, peixe fresco e mariscos, preparados com receitas e sabores que variam entre famílias e ilhas.":"Island cuisine combines produce from land and sea: corn, beans, cassava, potatoes, bananas, fresh fish and seafood, prepared in recipes and styles that vary between families and islands.",
"Morna, coladeira, funaná e batuque acompanham a vida quotidiana e a memória da diáspora. Cesária Évora, Bana, Ildo Lobo e Travadinha ajudaram a levar a música cabo-verdiana ao mundo.":"Morna, coladeira, funaná and batuque are part of everyday life and diaspora memory. Cesária Évora, Bana, Ildo Lobo and Travadinha helped bring Cabo Verdean music to the world.",
"É importante adotar cuidados normais de viagem: guardar documentos e objetos de valor, escolher operadores identificados, respeitar avisos locais e evitar zonas isoladas à noite. Consulte os avisos de viagem atualizados do seu país.":"Take normal travel precautions: secure documents and valuables, choose identifiable operators, follow local advice and avoid isolated areas at night. Check your country's latest travel advice.",
"O Português é a língua oficial e o Crioulo Cabo-verdiano é amplamente falado no quotidiano. Em áreas turísticas também poderá encontrar profissionais que comunicam em inglês ou francês.":"Portuguese is the official language and Cabo Verdean Creole is widely spoken in daily life. In tourist areas, you may also find professionals who speak English or French.",
"A qualidade e disponibilidade podem variar por localidade e alojamento. Para beber, muitos visitantes optam por água engarrafada ou filtrada; peça orientação ao alojamento e siga recomendações das autoridades de saúde.":"Quality and availability may vary by location and accommodation. Many visitors choose bottled or filtered water; ask your accommodation for guidance and follow health authority recommendations.",
"Ambulância / assistência médica":"Ambulance / medical assistance",
"Bombeiros":"Fire service",
"Polícia":"Police",
"Linha Verde de Proteção Civil":"Civil Protection helpline",
"Número nacional de emergência previsto":"Designated national emergency number"
},
fr: {
"Ligar":"Appeler","Copiar":"Copier","Copiado ✓":"Copié ✓","CABOVERDE CONECTA · TURISMO & VIAGEM":"CABOVERDE CONECTA · TOURISME & VOYAGE","Descubra Cabo Verde.":"Découvrez le Cap-Vert.","Conecte-se às ilhas.":"Connectez-vous aux îles.","Um guia para conhecer a história, as pessoas, a cultura e as paisagens do arquipélago — e encontrar alojamento, transporte e experiências anunciadas no nosso portal.":"Un guide pour découvrir l’histoire, les habitants, la culture et les paysages de l’archipel — et trouver des hébergements, des transports et des expériences publiés sur notre portail.","Encontrar alojamento":"Trouver un hébergement","Transfers & passeios":"Transferts & excursions","Divulgar um serviço turístico":"Promouvoir un service touristique","Visão geral":"Vue d’ensemble","História":"Histoire","As ilhas":"Les îles","Cultura":"Culture","Gastronomia":"Gastronomie","Música & desporto":"Musique & sport","O que visitar":"À visiter","Roteiros":"Itinéraires","Informações úteis":"Informations pratiques","Emergências":"Urgences","Links úteis":"Liens utiles","Perguntas frequentes":"Questions fréquentes","Guia de viagem de Cabo Verde":"Guide de voyage du Cap-Vert","Dez ilhas vulcânicas no Atlântico, uma identidade crioula singular e uma diversidade de experiências que vai das praias de areia clara aos trilhos de montanha. Este guia ajuda a preparar a visita e a descobrir oportunidades locais.":"Dix îles volcaniques dans l’Atlantique, une identité créole unique et des expériences variées, des plages de sable clair aux sentiers de montagne. Ce guide vous aide à préparer votre séjour et à découvrir les possibilités locales.","Comece a planear":"Commencez à planifier","Conhecer as ilhas":"Découvrir les îles","Ver roteiros":"Voir les itinéraires","Preparar a viagem":"Préparer le voyage","História de Cabo Verde":"Histoire du Cap-Vert","As dez ilhas de Cabo Verde":"Les dix îles du Cap-Vert","O arquipélago divide-se em Barlavento, a norte, e Sotavento, a sul. Santa Luzia é desabitada e protegida.":"L’archipel se divise entre Barlavento au nord et Sotavento au sud. Santa Luzia est inhabitée et protégée.","Ver alojamento":"Voir les hébergements","Cultura, tradições e literatura":"Culture, traditions et littérature","Festas e expressões":"Fêtes et expressions culturelles","Literatura":"Littérature","Gastronomia cabo-verdiana":"Gastronomie cap-verdienne","Descobrir restaurantes e experiências":"Découvrir les restaurants et les expériences","Música e desporto":"Musique et sport","A música das ilhas":"La musique des îles","Desporto e natureza":"Sport et nature","Principais pontos turísticos por ilha":"Principaux sites touristiques par île","Procurar guia ou passeio":"Trouver un guide ou une excursion","Roteiros recomendados":"Itinéraires recommandés","Sugestões flexíveis. Confirme voos, ferries, condições meteorológicas, acessibilidade, guias e tempo de deslocação antes de reservar.":"Suggestions flexibles. Vérifiez les vols, les ferries, la météo, l’accessibilité, les guides et les temps de trajet avant de réserver.","Encontrar transfers e guias":"Trouver des transferts et des guides","Informações úteis antes de viajar":"Informations utiles avant le départ","Emergências, saúde e farmácias":"Urgences, santé et pharmacies","Em caso de emergência":"En cas d’urgence","O número 112 está previsto como número nacional de emergência. Se não conseguir completar a chamada, procure assistência local imediata.":"Le 112 est prévu comme numéro national d’urgence. Si l’appel n’aboutit pas, demandez immédiatement une aide locale.","Unidades de saúde e contactos indicados para confirmação":"Établissements de santé et contacts à confirmer","Farmácias por localidade":"Pharmacies par localité","Links úteis de Cabo Verde":"Liens utiles du Cap-Vert","Telefone:":"Téléphone :","Email:":"E-mail :","Ver no mapa ↗":"Voir sur la carte ↗","Aceder ao site ↗":"Visiter le site ↗","Informação sobre parcerias":"Informations sur les partenariats","Perguntas frequentes para turistas":"Questions fréquentes des voyageurs","A sua viagem começa com uma conexão.":"Votre voyage commence par une connexion.","Encontre alojamentos, transfers, viaturas, guias e experiências anunciados no CaboVerde Conecta.":"Trouvez des hébergements, transferts, véhicules, guides et expériences publiés sur CaboVerde Conecta.","Ver alojamentos":"Voir les hébergements","Ver serviços":"Voir les services","Barlavento":"Îles au vent","Sotavento":"Îles sous le vent","Banco comercial":"Banque commerciale","Banco central e regulador":"Banque centrale et régulateur","Banco central":"Banque centrale","Pagamentos":"Paiements","Mercado de capitais":"Marché des capitaux","Apoio empresarial":"Soutien aux entreprises","Telecomunicações":"Télécommunications","Energia e serviços":"Énergie et services","Energia e combustíveis":"Énergie et carburants","Seguros":"Assurances","Oficial":"Officiel","Companhia aérea":"Compagnie aérienne","Operador marítimo":"Opérateur maritime","Infraestrutura aeroportuária":"Infrastructure aéroportuaire","Autoridade portuária":"Autorité portuaire","Instituição pública":"Institution publique","Entidade pública":"Organisme public","Empresa de serviços":"Entreprise de services","Empresa pública":"Entreprise publique","Regulador":"Régulateur","Universidade pública":"Université publique","Inovação e tecnologia":"Innovation et technologie","Comunicação social":"Médias","Agência de notícias":"Agence de presse",
"7 dias · Sal e Boa Vista":"7 jours · Sal et Boa Vista",
"7 dias · São Vicente e Santo Antão":"7 jours · São Vicente et Santo Antão",
"5 dias · Santiago":"5 jours · Santiago",
"5 dias · Fogo":"5 jours · Fogo",
"Sol, praia & relaxamento":"Soleil, plages & détente",
"Natureza, trilhos & aventura":"Nature, sentiers & aventure",
"História, raízes & praia autêntica":"Histoire, racines & plages authentiques",
"Vulcão, vinho & tradição":"Volcan, vin & tradition",
"Casais, famílias e quem procura mar e descanso.":"Couples, familles et voyageurs en quête de mer et de détente.",
"Caminhantes, fotógrafos e amantes de ecoturismo.":"Randonneurs, photographes et amateurs d’écotourisme.",
"Diáspora, famílias e viajantes interessados na história.":"Diaspora, familles et voyageurs intéressés par l’histoire.",
"Exploradores e viajantes à procura de paisagens vulcânicas.":"Explorateurs et voyageurs à la recherche de paysages volcaniques.",
"Preciso de visto para entrar em Cabo Verde?":"Ai-je besoin d’un visa pour entrer au Cap-Vert ?",
"Qual é a moeda oficial?":"Quelle est la monnaie officielle ?",
"Qual é a melhor época para visitar?":"Quelle est la meilleure période pour visiter ?",
"Como viajar entre ilhas?":"Comment voyager entre les îles ?",
"Cabo Verde é seguro?":"Le Cap-Vert est-il sûr ?",
"Como ter internet?":"Comment accéder à Internet ?",
"Que língua se fala?":"Quelle langue parle-t-on ?",
"Posso beber água da torneira?":"Peut-on boire l’eau du robinet ?",
"Que tomadas e voltagem são usadas?":"Quels types de prises et quelle tension sont utilisés ?",
"Como me deslocar dentro das ilhas?":"Comment se déplacer sur les îles ?",
"Verifique a sua nacionalidade na lista oficial de isenção. Pré-registo EASE obrigatório para viajantes estrangeiros; TSA quando aplicável.":"Vérifiez votre nationalité dans la liste officielle des exemptions de visa. Le pré-enregistrement EASE est obligatoire pour les voyageurs étrangers ; la TSA s’applique selon les règles en vigueur.",
"Escudo cabo-verdiano (CVE). Paridade fixa: 1 EUR = 110,265 CVE.":"Escudo cap-verdien (CVE). Parité fixe : 1 EUR = 110,265 CVE.",
"Português oficial e Crioulo Cabo-verdiano no quotidiano.":"Le portugais est la langue officielle et le créole cap-verdien est largement parlé au quotidien.",
"Montanhas, vales verdes, trilhos e paisagens agrícolas.":"Montagnes, vallées verdoyantes, sentiers et paysages agricoles.",
"Mindelo, música, vida cultural e Baía das Gatas.":"Mindelo, musique, vie culturelle et Baía das Gatas.",
"Ilha desabitada e área natural protegida; visita sujeita às regras de conservação.":"Île inhabitée et espace naturel protégé ; les visites sont soumises aux règles de conservation.",
"Natureza, tradições, montanhas e localidades tranquilas.":"Nature, traditions, montagnes et villages paisibles.",
"Praias, desportos náuticos, Pedra de Lume e Buracona.":"Plages, sports nautiques, Pedra de Lume et Buracona.",
"Dunas, praias extensas e observação da natureza.":"Dunes, longues plages et observation de la nature.",
"Praias tranquilas, salinas, natureza e ritmo sereno.":"Plages tranquilles, salines, nature et rythme paisible.",
"Cidade Velha, Praia, Serra Malagueta e Tarrafal.":"Cidade Velha, Praia, Serra Malagueta et Tarrafal.",
"Vulcão, Chã das Caldeiras, vinhas e sobrados de São Filipe.":"Volcan, Chã das Caldeiras, vignobles et demeures historiques de São Filipe.",
"Paisagens verdes, vales e ambiente insular acolhedor.":"Paysages verdoyants, vallées et atmosphère insulaire accueillante.",
"A história documentada do arquipélago começa na segunda metade do século XV, com a chegada de navegadores ao serviço da Coroa portuguesa. As ilhas encontravam-se sem população permanente conhecida e o povoamento iniciou-se em Santiago, com destaque para Ribeira Grande, hoje Cidade Velha — um dos primeiros centros urbanos coloniais europeus nos trópicos.":"L’histoire documentée de l’archipel commence dans la seconde moitié du XVe siècle, avec l’arrivée de navigateurs au service de la Couronne portugaise. Les îles ne comptaient pas de population permanente connue ; le peuplement a commencé à Santiago, notamment à Ribeira Grande, aujourd’hui Cidade Velha, l’un des premiers centres urbains coloniaux européens des tropiques.",
"A posição atlântica transformou Cabo Verde num ponto estratégico das rotas marítimas e do comércio transatlântico, incluindo o tráfico de pessoas escravizadas. Do encontro forçado e continuado de povos africanos e europeus nasceu uma sociedade crioula, com língua, música e identidade próprias. A seca, a emigração e a ligação à diáspora marcaram profundamente a história das ilhas.":"Sa position atlantique a fait du Cap-Vert un point stratégique des routes maritimes et du commerce transatlantique, y compris la traite des personnes réduites en esclavage. La rencontre forcée et continue des peuples africains et européens a donné naissance à une société créole dotée de sa propre langue, musique et identité. La sécheresse, l’émigration et les liens avec la diaspora ont profondément marqué l’histoire des îles.",
"No século XX, a luta anticolonial, associada a Amílcar Cabral e ao PAIGC, conduziu à independência em 5 de julho de 1975. Em 1991 ocorreu a transição para o pluralismo político e a democracia multipartidária.":"Au XXe siècle, la lutte anticoloniale associée à Amílcar Cabral et au PAIGC a conduit à l’indépendance le 5 juillet 1975. La transition vers le pluralisme politique et la démocratie multipartite a eu lieu en 1991.",
"A cultura cabo-verdiana cruza raízes africanas e europeias e manifesta-se na morabeza, nas festas populares, no artesanato, na dança, na oralidade e na literatura.":"La culture cap-verdienne mêle des racines africaines et européennes et s’exprime à travers la morabeza, les fêtes populaires, l’artisanat, la danse, la tradition orale et la littérature.",
"Carnaval do Mindelo, Festival da Baía das Gatas, festas de São João e São Filipe, batuque e manifestações artísticas contemporâneas. Datas e programas variam todos os anos.":"Le carnaval de Mindelo, le festival de Baía das Gatas, les fêtes de São João et São Filipe, le batuque et les expressions artistiques contemporaines. Les dates et programmes changent chaque année.",
"A cozinha das ilhas combina produtos do mar e da terra: milho, feijão, mandioca, batata, banana, peixe fresco e mariscos, preparados com receitas e sabores que variam entre famílias e ilhas.":"La cuisine des îles associe les produits de la mer et de la terre : maïs, haricots, manioc, pommes de terre, bananes, poisson frais et fruits de mer, préparés selon des recettes et des saveurs qui varient d’une famille et d’une île à l’autre.",
"Morna, coladeira, funaná e batuque acompanham a vida quotidiana e a memória da diáspora. Cesária Évora, Bana, Ildo Lobo e Travadinha ajudaram a levar a música cabo-verdiana ao mundo.":"La morna, la coladeira, le funaná et le batuque accompagnent la vie quotidienne et la mémoire de la diaspora. Cesária Évora, Bana, Ildo Lobo et Travadinha ont contribué à faire connaître la musique cap-verdienne dans le monde.",
"É importante adotar cuidados normais de viagem: guardar documentos e objetos de valor, escolher operadores identificados, respeitar avisos locais e evitar zonas isoladas à noite. Consulte os avisos de viagem atualizados do seu país.":"Prenez les précautions habituelles : gardez vos documents et objets de valeur en sécurité, choisissez des prestataires identifiés, respectez les consignes locales et évitez les endroits isolés la nuit. Consultez les conseils aux voyageurs actualisés de votre pays.",
"O Português é a língua oficial e o Crioulo Cabo-verdiano é amplamente falado no quotidiano. Em áreas turísticas também poderá encontrar profissionais que comunicam em inglês ou francês.":"Le portugais est la langue officielle et le créole cap-verdien est largement parlé au quotidien. Dans les zones touristiques, vous pourrez aussi rencontrer des professionnels parlant anglais ou français.",
"A qualidade e disponibilidade podem variar por localidade e alojamento. Para beber, muitos visitantes optam por água engarrafada ou filtrada; peça orientação ao alojamento e siga recomendações das autoridades de saúde.":"La qualité et la disponibilité peuvent varier selon le lieu et l’hébergement. De nombreux visiteurs choisissent de l’eau en bouteille ou filtrée ; demandez conseil à votre hébergement et suivez les recommandations des autorités sanitaires.",
"Ambulância / assistência médica":"Ambulance / secours médical",
"Bombeiros":"Pompiers",
"Polícia":"Police",
"Linha Verde de Proteção Civil":"Ligne verte de la protection civile",
"Número nacional de emergência previsto":"Numéro national d’urgence prévu"
},
es: {
"Ligar":"Llamar","Copiar":"Copiar","Copiado ✓":"Copiado ✓","CABOVERDE CONECTA · TURISMO & VIAGEM":"CABOVERDE CONECTA · TURISMO Y VIAJES","Descubra Cabo Verde.":"Descubra Cabo Verde.","Conecte-se às ilhas.":"Conéctese con las islas.","Um guia para conhecer a história, as pessoas, a cultura e as paisagens do arquipélago — e encontrar alojamento, transporte e experiências anunciadas no nosso portal.":"Una guía para conocer la historia, la gente, la cultura y los paisajes del archipiélago, y encontrar alojamientos, transporte y experiencias anunciadas en nuestro portal.","Encontrar alojamento":"Buscar alojamiento","Transfers & passeios":"Traslados y excursiones","Divulgar um serviço turístico":"Promocionar un servicio turístico","Visão geral":"Resumen","História":"Historia","As ilhas":"Las islas","Cultura":"Cultura","Gastronomia":"Gastronomía","Música & desporto":"Música y deporte","O que visitar":"Qué visitar","Roteiros":"Itinerarios","Informações úteis":"Información útil","Emergências":"Emergencias","Links úteis":"Enlaces útiles","Perguntas frequentes":"Preguntas frecuentes","Guia de viagem de Cabo Verde":"Guía de viaje de Cabo Verde","Dez ilhas vulcânicas no Atlântico, uma identidade crioula singular e uma diversidade de experiências que vai das praias de areia clara aos trilhos de montanha. Este guia ajuda a preparar a visita e a descobrir oportunidades locais.":"Diez islas volcánicas en el Atlántico, una identidad criolla singular y experiencias que van desde playas de arena clara hasta senderos de montaña. Esta guía le ayuda a preparar su visita y descubrir oportunidades locales.","Comece a planear":"Empiece a planificar","Conhecer as ilhas":"Conocer las islas","Ver roteiros":"Ver itinerarios","Preparar a viagem":"Preparar el viaje","História de Cabo Verde":"Historia de Cabo Verde","As dez ilhas de Cabo Verde":"Las diez islas de Cabo Verde","O arquipélago divide-se em Barlavento, a norte, e Sotavento, a sul. Santa Luzia é desabitada e protegida.":"El archipiélago se divide en Barlavento, al norte, y Sotavento, al sur. Santa Luzia está deshabitada y protegida.","Ver alojamento":"Ver alojamiento","Cultura, tradições e literatura":"Cultura, tradiciones y literatura","Festas e expressões":"Fiestas y expresiones culturales","Literatura":"Literatura","Gastronomia cabo-verdiana":"Gastronomía caboverdiana","Descobrir restaurantes e experiências":"Descubrir restaurantes y experiencias","Música e desporto":"Música y deporte","A música das ilhas":"La música de las islas","Desporto e natureza":"Deporte y naturaleza","Principais pontos turísticos por ilha":"Principales lugares turísticos por isla","Procurar guia ou passeio":"Buscar guía o excursión","Roteiros recomendados":"Itinerarios recomendados","Sugestões flexíveis. Confirme voos, ferries, condições meteorológicas, acessibilidade, guias e tempo de deslocação antes de reservar.":"Sugerencias flexibles. Confirme vuelos, ferris, condiciones meteorológicas, accesibilidad, guías y tiempos de desplazamiento antes de reservar.","Encontrar transfers e guias":"Buscar traslados y guías","Informações úteis antes de viajar":"Información útil antes de viajar","Emergências, saúde e farmácias":"Emergencias, salud y farmacias","Em caso de emergência":"En caso de emergencia","O número 112 está previsto como número nacional de emergência. Se não conseguir completar a chamada, procure assistência local imediata.":"El 112 está previsto como número nacional de emergencias. Si no consigue completar la llamada, busque asistencia local inmediata.","Unidades de saúde e contactos indicados para confirmação":"Centros sanitarios y contactos pendientes de confirmar","Farmácias por localidade":"Farmacias por localidad","Links úteis de Cabo Verde":"Enlaces útiles de Cabo Verde","Telefone:":"Teléfono:","Email:":"Correo electrónico:","Ver no mapa ↗":"Ver en el mapa ↗","Aceder ao site ↗":"Visitar sitio web ↗","Informação sobre parcerias":"Información sobre colaboraciones","Perguntas frequentes para turistas":"Preguntas frecuentes para turistas","A sua viagem começa com uma conexão.":"Su viaje comienza con una conexión.","Encontre alojamentos, transfers, viaturas, guias e experiências anunciados no CaboVerde Conecta.":"Encuentre alojamientos, traslados, vehículos, guías y experiencias anunciados en CaboVerde Conecta.","Ver alojamentos":"Ver alojamientos","Ver serviços":"Ver servicios","Barlavento":"Islas de Barlovento","Sotavento":"Islas de Sotavento","Banco comercial":"Banco comercial","Banco central e regulador":"Banco central y regulador","Banco central":"Banco central","Pagamentos":"Pagos","Mercado de capitais":"Mercado de capitales","Apoio empresarial":"Apoyo empresarial","Telecomunicações":"Telecomunicaciones","Energia e serviços":"Energía y servicios","Energia e combustíveis":"Energía y combustibles","Seguros":"Seguros","Oficial":"Oficial","Companhia aérea":"Aerolínea","Operador marítimo":"Operador marítimo","Infraestrutura aeroportuária":"Infraestructura aeroportuaria","Autoridade portuária":"Autoridad portuaria","Instituição pública":"Institución pública","Entidade pública":"Entidad pública","Empresa de serviços":"Empresa de servicios","Empresa pública":"Empresa pública","Regulador":"Regulador","Universidade pública":"Universidad pública","Inovação e tecnologia":"Innovación y tecnología","Comunicação social":"Medios de comunicación","Agência de notícias":"Agencia de noticias",
"7 dias · Sal e Boa Vista":"7 días · Sal y Boa Vista",
"7 dias · São Vicente e Santo Antão":"7 días · São Vicente y Santo Antão",
"5 dias · Santiago":"5 días · Santiago",
"5 dias · Fogo":"5 días · Fogo",
"Sol, praia & relaxamento":"Sol, playa y descanso",
"Natureza, trilhos & aventura":"Naturaleza, rutas y aventura",
"História, raízes & praia autêntica":"Historia, raíces y playas auténticas",
"Vulcão, vinho & tradição":"Volcán, vino y tradición",
"Casais, famílias e quem procura mar e descanso.":"Parejas, familias y quienes buscan mar y descanso.",
"Caminhantes, fotógrafos e amantes de ecoturismo.":"Senderistas, fotógrafos y amantes del ecoturismo.",
"Diáspora, famílias e viajantes interessados na história.":"Diáspora, familias y viajeros interesados en la historia.",
"Exploradores e viajantes à procura de paisagens vulcânicas.":"Exploradores y viajeros en busca de paisajes volcánicos.",
"Preciso de visto para entrar em Cabo Verde?":"¿Necesito visado para entrar en Cabo Verde?",
"Qual é a moeda oficial?":"¿Cuál es la moneda oficial?",
"Qual é a melhor época para visitar?":"¿Cuál es la mejor época para visitar?",
"Como viajar entre ilhas?":"¿Cómo viajar entre islas?",
"Cabo Verde é seguro?":"¿Es seguro Cabo Verde?",
"Como ter internet?":"¿Cómo tener acceso a Internet?",
"Que língua se fala?":"¿Qué idioma se habla?",
"Posso beber água da torneira?":"¿Se puede beber agua del grifo?",
"Que tomadas e voltagem são usadas?":"¿Qué enchufes y voltaje se utilizan?",
"Como me deslocar dentro das ilhas?":"¿Cómo desplazarse por las islas?",
"Verifique a sua nacionalidade na lista oficial de isenção. Pré-registo EASE obrigatório para viajantes estrangeiros; TSA quando aplicável.":"Compruebe su nacionalidad en la lista oficial de exención de visado. El prerregistro EASE es obligatorio para viajeros extranjeros; la TSA se aplica según las normas vigentes.",
"Escudo cabo-verdiano (CVE). Paridade fixa: 1 EUR = 110,265 CVE.":"Escudo caboverdiano (CVE). Paridad fija: 1 EUR = 110,265 CVE.",
"Português oficial e Crioulo Cabo-verdiano no quotidiano.":"El portugués es el idioma oficial y el criollo caboverdiano se habla ampliamente en la vida cotidiana.",
"Montanhas, vales verdes, trilhos e paisagens agrícolas.":"Montañas, valles verdes, senderos y paisajes agrícolas.",
"Mindelo, música, vida cultural e Baía das Gatas.":"Mindelo, música, vida cultural y Baía das Gatas.",
"Ilha desabitada e área natural protegida; visita sujeita às regras de conservação.":"Isla deshabitada y espacio natural protegido; las visitas están sujetas a las normas de conservación.",
"Natureza, tradições, montanhas e localidades tranquilas.":"Naturaleza, tradiciones, montañas y localidades tranquilas.",
"Praias, desportos náuticos, Pedra de Lume e Buracona.":"Playas, deportes acuáticos, Pedra de Lume y Buracona.",
"Dunas, praias extensas e observação da natureza.":"Dunas, playas extensas y observación de la naturaleza.",
"Praias tranquilas, salinas, natureza e ritmo sereno.":"Playas tranquilas, salinas, naturaleza y ritmo pausado.",
"Cidade Velha, Praia, Serra Malagueta e Tarrafal.":"Cidade Velha, Praia, Serra Malagueta y Tarrafal.",
"Vulcão, Chã das Caldeiras, vinhas e sobrados de São Filipe.":"Volcán, Chã das Caldeiras, viñedos y casas señoriales de São Filipe.",
"Paisagens verdes, vales e ambiente insular acolhedor.":"Paisajes verdes, valles y un ambiente isleño acogedor.",
"A história documentada do arquipélago começa na segunda metade do século XV, com a chegada de navegadores ao serviço da Coroa portuguesa. As ilhas encontravam-se sem população permanente conhecida e o povoamento iniciou-se em Santiago, com destaque para Ribeira Grande, hoje Cidade Velha — um dos primeiros centros urbanos coloniais europeus nos trópicos.":"La historia documentada del archipiélago comienza en la segunda mitad del siglo XV, con la llegada de navegantes al servicio de la Corona portuguesa. No se conocía población permanente en las islas y el asentamiento comenzó en Santiago, especialmente en Ribeira Grande, hoy Cidade Velha, uno de los primeros centros urbanos coloniales europeos en los trópicos.",
"A posição atlântica transformou Cabo Verde num ponto estratégico das rotas marítimas e do comércio transatlântico, incluindo o tráfico de pessoas escravizadas. Do encontro forçado e continuado de povos africanos e europeus nasceu uma sociedade crioula, com língua, música e identidade próprias. A seca, a emigração e a ligação à diáspora marcaram profundamente a história das ilhas.":"Su posición atlántica convirtió a Cabo Verde en un punto estratégico de las rutas marítimas y del comercio transatlántico, incluida la trata de personas esclavizadas. Del encuentro forzado y continuado entre pueblos africanos y europeos nació una sociedad criolla con lengua, música e identidad propias. La sequía, la emigración y los vínculos con la diáspora marcaron profundamente la historia de las islas.",
"No século XX, a luta anticolonial, associada a Amílcar Cabral e ao PAIGC, conduziu à independência em 5 de julho de 1975. Em 1991 ocorreu a transição para o pluralismo político e a democracia multipartidária.":"En el siglo XX, la lucha anticolonial asociada a Amílcar Cabral y al PAIGC condujo a la independencia el 5 de julio de 1975. En 1991 se produjo la transición al pluralismo político y a la democracia multipartidista.",
"A cultura cabo-verdiana cruza raízes africanas e europeias e manifesta-se na morabeza, nas festas populares, no artesanato, na dança, na oralidade e na literatura.":"La cultura caboverdiana combina raíces africanas y europeas y se expresa en la morabeza, las fiestas populares, la artesanía, la danza, la tradición oral y la literatura.",
"Carnaval do Mindelo, Festival da Baía das Gatas, festas de São João e São Filipe, batuque e manifestações artísticas contemporâneas. Datas e programas variam todos os anos.":"Carnaval de Mindelo, Festival de Baía das Gatas, fiestas de São João y São Filipe, batuque y expresiones artísticas contemporáneas. Las fechas y los programas cambian cada año.",
"A cozinha das ilhas combina produtos do mar e da terra: milho, feijão, mandioca, batata, banana, peixe fresco e mariscos, preparados com receitas e sabores que variam entre famílias e ilhas.":"La cocina de las islas combina productos del mar y de la tierra: maíz, frijoles, mandioca, patatas, plátanos, pescado fresco y mariscos, preparados con recetas y sabores que varían entre familias e islas.",
"Morna, coladeira, funaná e batuque acompanham a vida quotidiana e a memória da diáspora. Cesária Évora, Bana, Ildo Lobo e Travadinha ajudaram a levar a música cabo-verdiana ao mundo.":"La morna, la coladeira, el funaná y el batuque forman parte de la vida cotidiana y de la memoria de la diáspora. Cesária Évora, Bana, Ildo Lobo y Travadinha ayudaron a llevar la música caboverdiana al mundo.",
"É importante adotar cuidados normais de viagem: guardar documentos e objetos de valor, escolher operadores identificados, respeitar avisos locais e evitar zonas isoladas à noite. Consulte os avisos de viagem atualizados do seu país.":"Adopte las precauciones habituales: guarde bien sus documentos y objetos de valor, elija operadores identificados, respete las indicaciones locales y evite zonas aisladas por la noche. Consulte las recomendaciones de viaje actualizadas de su país.",
"O Português é a língua oficial e o Crioulo Cabo-verdiano é amplamente falado no quotidiano. Em áreas turísticas também poderá encontrar profissionais que comunicam em inglês ou francês.":"El portugués es el idioma oficial y el criollo caboverdiano se habla ampliamente en la vida cotidiana. En las zonas turísticas también puede encontrar profesionales que hablen inglés o francés.",
"A qualidade e disponibilidade podem variar por localidade e alojamento. Para beber, muitos visitantes optam por água engarrafada ou filtrada; peça orientação ao alojamento e siga recomendações das autoridades de saúde.":"La calidad y disponibilidad pueden variar según la localidad y el alojamiento. Muchos visitantes optan por agua embotellada o filtrada; pida orientación en su alojamiento y siga las recomendaciones de las autoridades sanitarias.",
"Ambulância / assistência médica":"Ambulancia / asistencia médica",
"Bombeiros":"Bomberos",
"Polícia":"Policía",
"Linha Verde de Proteção Civil":"Línea de Protección Civil",
"Número nacional de emergência previsto":"Número nacional de emergencias previsto"
}
};

const tabs = [
  ["overview", "Visão geral", "✦"], ["history", "História", "◷"], ["islands", "As ilhas", "⌖"],
  ["culture", "Cultura", "♫"], ["food", "Gastronomia", "♨"], ["music", "Música & desporto", "♪"],
  ["places", "O que visitar", "⌖"], ["routes", "Roteiros", "⇢"], ["practical", "Informações úteis", "ⓘ"],
  ["emergency", "Emergências", "✚"], ["links", "Links úteis", "↗"], ["faq", "Perguntas frequentes", "?"]
] as const;

const islands = [
  ["Santo Antão","Barlavento","Montanhas, vales verdes, trilhos e paisagens agrícolas."],
  ["São Vicente","Barlavento","Mindelo, música, vida cultural e Baía das Gatas."],
  ["Santa Luzia","Barlavento","Ilha desabitada e área natural protegida; visita sujeita às regras de conservação."],
  ["São Nicolau","Barlavento","Natureza, tradições, montanhas e localidades tranquilas."],
  ["Sal","Barlavento","Praias, desportos náuticos, Pedra de Lume e Buracona."],
  ["Boa Vista","Barlavento","Dunas, praias extensas e observação da natureza."],
  ["Maio","Sotavento","Praias tranquilas, salinas, natureza e ritmo sereno."],
  ["Santiago","Sotavento","Cidade Velha, Praia, Serra Malagueta e Tarrafal."],
  ["Fogo","Sotavento","Vulcão, Chã das Caldeiras, vinhas e sobrados de São Filipe."],
  ["Brava","Sotavento","Paisagens verdes, vales e ambiente insular acolhedor."]
];

const places = [
  ["Sal","Santa Maria, Pontão dos Pescadores, Salinas de Pedra de Lume, Buracona / Olho Azul e Baía dos Tubarões."],
  ["Boa Vista","Praia de Santa Mónica, Praia de Chaves, Deserto de Viana e Sal Rei."],
  ["Santiago","Cidade Velha (Património Mundial da UNESCO), Rua Banana, Pelourinho, Forte de São Filipe, Plateau, Sucupira, Serra Malagueta e Tarrafal."],
  ["São Vicente","Mindelo, Monte Verde, Baía das Gatas e Calhau."],
  ["Santo Antão","Vale do Paul, Cova, Ribeira Grande, Ponta do Sol, Fontainhas e Cruzinha."],
  ["Fogo","Pico do Fogo, Chã das Caldeiras, São Filipe, Mosteiros e Salinas de São Jorge."],
  ["Maio, São Nicolau e Brava","Ilhas para descobrir praias, comunidades, natureza e um quotidiano mais tranquilo."]
];

const routes = [
  {title:"Sol, praia & relaxamento",duration:"7 dias · Sal e Boa Vista",profile:"Casais, famílias e quem procura mar e descanso.",days:["Dia 1 · Sal: chegada, transfer para Santa Maria e passeio ao pôr do sol.","Dia 2 · Sal: Praia de Santa Maria e Pontão dos Pescadores.","Dia 3 · Sal: circuito por Pedra de Lume, Buracona e Baía dos Tubarões.","Dia 4 · Sal: dia livre para atividades náuticas ou passeio de catamarã.","Dia 5 · Boa Vista: deslocação a confirmar conforme ligações disponíveis; Praia de Chaves.","Dia 6 · Boa Vista: excursão a Santa Mónica e ao Deserto de Viana.","Dia 7 · Boa Vista: visita a Sal Rei, artesanato e regresso."]},
  {title:"Natureza, trilhos & aventura",duration:"7 dias · São Vicente e Santo Antão",profile:"Caminhantes, fotógrafos e amantes de ecoturismo.",days:["Dia 1 · Mindelo: centro histórico e música ao vivo.","Dia 2 · Santo Antão: ferry para Porto Novo e percurso pela Estrada da Corda até à Cova.","Dia 3 · Santo Antão: caminhada pelo Vale do Paul, com guia local recomendado.","Dia 4 · Santo Antão: trilho costeiro entre Ponta do Sol, Fontainhas e Cruzinha.","Dia 5 · Santo Antão: Ribeira Grande e regresso de ferry ao Mindelo, conforme horário.","Dia 6 · São Vicente: Monte Verde, Baía das Gatas e Calhau.","Dia 7 · Mindelo: mercado local e partida."]},
  {title:"História, raízes & praia autêntica",duration:"5 dias · Santiago",profile:"Diáspora, famílias e viajantes interessados na história.",days:["Dia 1 · Praia: Plateau, Praça Alexandre Albuquerque e Mercado de Sucupira.","Dia 2 · Cidade Velha: Forte Real de São Filipe, Rua Banana e Pelourinho.","Dia 3 · Interior: passagem por Assomada e Serra Malagueta até ao Tarrafal.","Dia 4 · Tarrafal: baía, praia e experiência marítima com operadores locais.","Dia 5 · Regresso à Praia pela costa, com margem para o transfer ao aeroporto."]},
  {title:"Vulcão, vinho & tradição",duration:"5 dias · Fogo",profile:"Exploradores e viajantes à procura de paisagens vulcânicas.",days:["Dia 1 · São Filipe: sobrados históricos e pôr do sol.","Dia 2 · Chã das Caldeiras: paisagem lávica e adegas locais.","Dia 3 · Pico do Fogo: subida apenas com guia experiente e após confirmar condições e autorizações.","Dia 4 · Mosteiros e Salinas de São Jorge: café, litoral e piscinas naturais, se as condições permitirem.","Dia 5 · São Filipe: centro histórico e regresso."]
  }
];

const faqs = [
["Preciso de visto para entrar em Cabo Verde?","Depende da nacionalidade, duração e finalidade da viagem. Algumas nacionalidades estão isentas por períodos definidos. Consulte a lista oficial de países isentos e confirme os requisitos antes de comprar a passagem. O pré-registo EASE é exigido aos viajantes estrangeiros; a TSA aplica-se conforme as regras em vigor."],
["Qual é a moeda oficial?","A moeda é o Escudo Cabo-verdiano (CVE). A paridade fixa oficial é 1 EUR = 110,265 CVE. A aceitação de euros e cartões varia por estabelecimento; leve algum dinheiro em escudos, sobretudo fora dos centros turísticos."],
["Qual é a melhor época para visitar?","Cabo Verde recebe visitantes durante todo o ano. Em termos gerais, novembro a junho é mais seco; agosto a outubro pode trazer mais chuva, sobretudo às ilhas montanhosas. Vento, ondulação e condições dos trilhos variam."],
["Como viajar entre ilhas?","As ligações são feitas por avião e ferry. Rotas, frequências e horários podem mudar; confirme diretamente com as transportadoras antes de organizar ligações ou comprar atividades."],
["Cabo Verde é seguro?","É importante adotar cuidados normais de viagem: guardar documentos e objetos de valor, escolher operadores identificados, respeitar avisos locais e evitar zonas isoladas à noite. Consulte os avisos de viagem atualizados do seu país."],
["Como ter internet?","Pode adquirir um cartão SIM local ou eSIM, quando disponível, junto das operadoras e pontos de venda. Confirme cobertura, documentos necessários e pacotes atuais."],
["Que língua se fala?","O Português é a língua oficial e o Crioulo Cabo-verdiano é amplamente falado no quotidiano. Em áreas turísticas também poderá encontrar profissionais que comunicam em inglês ou francês."],
["Posso beber água da torneira?","A qualidade e disponibilidade podem variar por localidade e alojamento. Para beber, muitos visitantes optam por água engarrafada ou filtrada; peça orientação ao alojamento e siga recomendações das autoridades de saúde."],
["Que tomadas e voltagem são usadas?","A rede elétrica é geralmente 220–230 V / 50 Hz e são comuns tomadas europeias de dois pinos. Verifique o tipo de ficha do seu equipamento antes da viagem."],
["Como me deslocar dentro das ilhas?","Existem táxis, hiaces/carrinhas coletivas, aluguer de viaturas e transfers privados. Combine o preço do táxi antes da viagem quando não houver taxímetro e confirme seguro, condições e documentos no aluguer."]
];

function PhoneActions({numbers,t}:{numbers:string;t:(value:string)=>string}) {
  const [copied,setCopied] = useState<string>("");
  const entries = numbers.split("/").map(value=>value.trim()).filter(Boolean);
  const normalize = (value:string) => {
    const digits = value.replace(/\D/g,"");
    return digits.startsWith("238") ? `+${digits}` : digits.length===7 ? `+238${digits}` : `+${digits}`;
  };
  const actionButton:React.CSSProperties={display:"inline-flex",alignItems:"center",justifyContent:"center",gap:".35rem",minHeight:28,padding:".25rem .45rem",borderRadius:9,border:"1px solid rgba(148,163,184,.38)",fontSize:".7rem",fontWeight:800,textDecoration:"none",cursor:"pointer",whiteSpace:"nowrap"};
  return <div style={{display:"flex",flexWrap:"wrap",gap:".3rem",alignItems:"center"}}>
    {entries.map((entry,index)=>{
      const phone=normalize(entry);
      return <span key={`${entry}-${index}`} style={{display:"inline-flex",gap:".35rem",alignItems:"center",flexWrap:"wrap"}}>
        <strong style={{color:"#6EE7B7",fontVariantNumeric:"tabular-nums"}}>{phone}</strong>
        <button type="button" style={{...actionButton,background:"#1E293B",color:"#F8FAFC"}} onClick={async()=>{try{await navigator.clipboard.writeText(phone);setCopied(phone);window.setTimeout(()=>setCopied(current=>current===phone?"":current),1800);}catch{setCopied("erro");}}} aria-label={`Copiar número ${phone}`}>{copied===phone?t("Copiado ✓"):t("Copiar")}</button>
        <a href={`tel:${phone}`} style={{...actionButton,background:"#065F46",borderColor:"#34D399",color:"#ECFDF5"}} aria-label={`Ligar para ${phone}`}>{t("Ligar")}</a>
      </span>;
    })}
  </div>;
}



const extendedTranslations: Record<"en" | "fr" | "es", Record<string,string>> = {
  "en": {
    "Depende da nacionalidade, duração e finalidade da viagem. Algumas nacionalidades estão isentas por períodos definidos. Consulte a lista oficial de países isentos e confirme os requisitos antes de comprar a passagem. O pré-registo EASE é exigido aos viajantes estrangeiros; a TSA aplica-se conforme as regras em vigor.": "Requirements depend on your nationality, length of stay and purpose of travel. Some nationalities are exempt for defined periods. Check the official visa-exemption list before buying your ticket. EASE pre-registration is required for foreign travellers; the airport security fee (TSA) applies according to current rules.",
    "A moeda é o Escudo Cabo-verdiano (CVE). A paridade fixa oficial é 1 EUR = 110,265 CVE. A aceitação de euros e cartões varia por estabelecimento; leve algum dinheiro em escudos, sobretudo fora dos centros turísticos.": "The currency is the Cabo Verdean escudo (CVE). The official fixed parity is EUR 1 = CVE 110.265. Acceptance of euros and cards varies by business; carry some escudos, especially outside tourist centres.",
    "Cabo Verde recebe visitantes durante todo o ano. Em termos gerais, novembro a junho é mais seco; agosto a outubro pode trazer mais chuva, sobretudo às ilhas montanhosas. Vento, ondulação e condições dos trilhos variam.": "Cabo Verde welcomes visitors year-round. In general, November to June is drier; August to October can bring more rain, especially to the mountainous islands. Wind, sea conditions and trail conditions vary.",
    "As ligações são feitas por avião e ferry. Rotas, frequências e horários podem mudar; confirme diretamente com as transportadoras antes de organizar ligações ou comprar atividades.": "Inter-island connections are by plane and ferry. Routes, frequency and schedules may change; confirm directly with operators before arranging connections or booking activities.",
    "Pode adquirir um cartão SIM local ou eSIM, quando disponível, junto das operadoras e pontos de venda. Confirme cobertura, documentos necessários e pacotes atuais.": "You can purchase a local SIM card or an eSIM, where available, from operators and sales points. Check coverage, required documents and current data packages.",
    "A rede elétrica é geralmente 220–230 V / 50 Hz e são comuns tomadas europeias de dois pinos. Verifique o tipo de ficha do seu equipamento antes da viagem.": "The electricity supply is generally 220–230 V / 50 Hz, and European two-pin sockets are common. Check your device plug type before travelling.",
    "Existem táxis, hiaces/carrinhas coletivas, aluguer de viaturas e transfers privados. Combine o preço do táxi antes da viagem quando não houver taxímetro e confirme seguro, condições e documentos no aluguer.": "Options include taxis, shared hiace minibuses, car hire and private transfers. Agree on the taxi fare before travelling if there is no meter, and check insurance, conditions and documents when renting a vehicle.",
    "Português oficial e Crioulo Cabo-verdiano no quotidiano.": "Portuguese is the official language and Cabo Verdean Creole is widely spoken.",
    "Dia 1 · Sal: chegada, transfer para Santa Maria e passeio ao pôr do sol.": "Day 1 · Sal: arrival, transfer to Santa Maria and a sunset stroll.",
    "Dia 2 · Sal: Praia de Santa Maria e Pontão dos Pescadores.": "Day 2 · Sal: Santa Maria Beach and the fishermen’s pier.",
    "Dia 3 · Sal: circuito por Pedra de Lume, Buracona e Baía dos Tubarões.": "Day 3 · Sal: visit Pedra de Lume, Buracona and Shark Bay.",
    "Dia 4 · Sal: dia livre para atividades náuticas ou passeio de catamarã.": "Day 4 · Sal: free day for water activities or a catamaran trip.",
    "Dia 5 · Boa Vista: deslocação a confirmar conforme ligações disponíveis; Praia de Chaves.": "Day 5 · Boa Vista: travel subject to available connections; visit Chaves Beach.",
    "Dia 6 · Boa Vista: excursão a Santa Mónica e ao Deserto de Viana.": "Day 6 · Boa Vista: excursion to Santa Mónica and the Viana Desert.",
    "Dia 7 · Boa Vista: visita a Sal Rei, artesanato e regresso.": "Day 7 · Boa Vista: visit Sal Rei, discover local crafts and depart.",
    "Dia 1 · Mindelo: centro histórico e música ao vivo.": "Day 1 · Mindelo: historic centre and live music.",
    "Dia 2 · Santo Antão: ferry para Porto Novo e percurso pela Estrada da Corda até à Cova.": "Day 2 · Santo Antão: ferry to Porto Novo and drive along the Corda Road to Cova.",
    "Dia 3 · Santo Antão: caminhada pelo Vale do Paul, com guia local recomendado.": "Day 3 · Santo Antão: hike through Paul Valley; a local guide is recommended.",
    "Dia 4 · Santo Antão: trilho costeiro entre Ponta do Sol, Fontainhas e Cruzinha.": "Day 4 · Santo Antão: coastal trail between Ponta do Sol, Fontainhas and Cruzinha.",
    "Dia 5 · Santo Antão: Ribeira Grande e regresso de ferry ao Mindelo, conforme horário.": "Day 5 · Santo Antão: visit Ribeira Grande and return by ferry to Mindelo, subject to the schedule.",
    "Dia 6 · São Vicente: Monte Verde, Baía das Gatas e Calhau.": "Day 6 · São Vicente: Monte Verde, Baía das Gatas and Calhau.",
    "Dia 7 · Mindelo: mercado local e partida.": "Day 7 · Mindelo: local market and departure.",
    "Dia 1 · Praia: Plateau, Praça Alexandre Albuquerque e Mercado de Sucupira.": "Day 1 · Praia: Plateau, Praça Alexandre Albuquerque and Sucupira Market.",
    "Dia 2 · Cidade Velha: Forte Real de São Filipe, Rua Banana e Pelourinho.": "Day 2 · Cidade Velha: Royal Fort of São Filipe, Rua Banana and the pillory square.",
    "Dia 3 · Interior: passagem por Assomada e Serra Malagueta até ao Tarrafal.": "Day 3 · Inland Santiago: travel via Assomada and Serra Malagueta to Tarrafal.",
    "Dia 4 · Tarrafal: baía, praia e experiência marítima com operadores locais.": "Day 4 · Tarrafal: bay, beach and a sea experience with local operators.",
    "Dia 5 · Regresso à Praia pela costa, com margem para o transfer ao aeroporto.": "Day 5 · Return to Praia along the coast, allowing time for the airport transfer.",
    "Dia 1 · São Filipe: sobrados históricos e pôr do sol.": "Day 1 · São Filipe: historic mansions and sunset.",
    "Dia 2 · Chã das Caldeiras: paisagem lávica e adegas locais.": "Day 2 · Chã das Caldeiras: lava landscape and local wineries.",
    "Dia 3 · Pico do Fogo: subida apenas com guia experiente e após confirmar condições e autorizações.": "Day 3 · Pico do Fogo: climb only with an experienced guide, after checking conditions and permits.",
    "Dia 4 · Mosteiros e Salinas de São Jorge: café, litoral e piscinas naturais, se as condições permitirem.": "Day 4 · Mosteiros and Salinas de São Jorge: coffee, coastline and natural pools, if conditions allow.",
    "Dia 5 · São Filipe: centro histórico e regresso.": "Day 5 · São Filipe: historic centre and departure.",
    "Entrada e visto": "Entry and visa",
    "Passaporte": "Passport",
    "Moeda": "Currency",
    "Clima": "Climate",
    "Transportes entre ilhas": "Inter-island transport",
    "Línguas": "Languages",
    "Telecomunicações": "Telecommunications",
    "Eletricidade": "Electricity",
    "Verifique a sua nacionalidade na lista oficial de isenção. Pré-registo EASE obrigatório para viajantes estrangeiros; TSA quando aplicável.": "Check your nationality against the official visa-exemption list. EASE pre-registration is required for foreign travellers; TSA applies where relevant.",
    "A validade exigida depende da situação e das regras aplicáveis. Confirme no Portal Único e junto da transportadora; não assuma uma regra universal de seis meses.": "Required passport validity depends on your circumstances and the applicable rules. Check the GOV.CV portal and your carrier; do not assume a universal six-month rule.",
    "Escudo cabo-verdiano (CVE). Paridade fixa: 1 EUR = 110,265 CVE.": "Cabo Verdean escudo (CVE). Fixed parity: EUR 1 = CVE 110.265.",
    "Clima seco a semiárido; condições variam por ilha e estação. Consulte a previsão antes de trilhos e atividades no mar.": "Dry to semi-arid climate; conditions vary by island and season. Check the forecast before hiking or sea activities.",
    "Avião e ferry. Horários e rotas mudam; confirme junto das operadoras.": "Plane and ferry. Routes and schedules change; confirm with the operators.",
    "SIM/eSIM e Wi-Fi podem estar disponíveis; confirme pacotes e cobertura com a operadora.": "SIM/eSIM and Wi-Fi may be available; check packages and coverage with the operator.",
    "Geralmente 220–230 V / 50 Hz; verifique a ficha e a tensão indicadas no carregador.": "Generally 220–230 V / 50 Hz; check the plug and voltage shown on your charger."
  },
  "fr": {
    "Depende da nacionalidade, duração e finalidade da viagem. Algumas nacionalidades estão isentas por períodos definidos. Consulte a lista oficial de países isentos e confirme os requisitos antes de comprar a passagem. O pré-registo EASE é exigido aos viajantes estrangeiros; a TSA aplica-se conforme as regras em vigor.": "Les conditions dépendent de votre nationalité, de la durée et du motif du séjour. Certaines nationalités bénéficient d’une exemption pour une durée déterminée. Consultez la liste officielle avant d’acheter votre billet. Le pré-enregistrement EASE est requis pour les voyageurs étrangers ; la taxe de sécurité aéroportuaire (TSA) s’applique selon les règles en vigueur.",
    "A moeda é o Escudo Cabo-verdiano (CVE). A paridade fixa oficial é 1 EUR = 110,265 CVE. A aceitação de euros e cartões varia por estabelecimento; leve algum dinheiro em escudos, sobretudo fora dos centros turísticos.": "La monnaie est l’escudo cap-verdien (CVE). La parité fixe officielle est de 1 EUR = 110,265 CVE. L’acceptation des euros et des cartes varie selon les établissements ; prévoyez des escudos, surtout en dehors des centres touristiques.",
    "Cabo Verde recebe visitantes durante todo o ano. Em termos gerais, novembro a junho é mais seco; agosto a outubro pode trazer mais chuva, sobretudo às ilhas montanhosas. Vento, ondulação e condições dos trilhos variam.": "Le Cap-Vert accueille des visiteurs toute l’année. En général, la période de novembre à juin est plus sèche ; d’août à octobre, les pluies peuvent être plus fréquentes, surtout sur les îles montagneuses. Le vent, l’état de la mer et les sentiers varient.",
    "As ligações são feitas por avião e ferry. Rotas, frequências e horários podem mudar; confirme diretamente com as transportadoras antes de organizar ligações ou comprar atividades.": "Les liaisons entre les îles se font en avion et en ferry. Les itinéraires, fréquences et horaires peuvent changer ; vérifiez directement auprès des opérateurs avant de planifier les correspondances ou de réserver des activités.",
    "Pode adquirir um cartão SIM local ou eSIM, quando disponível, junto das operadoras e pontos de venda. Confirme cobertura, documentos necessários e pacotes atuais.": "Vous pouvez acheter une carte SIM locale ou une eSIM, lorsqu’elle est disponible, auprès des opérateurs et points de vente. Vérifiez la couverture, les documents requis et les forfaits proposés.",
    "A rede elétrica é geralmente 220–230 V / 50 Hz e são comuns tomadas europeias de dois pinos. Verifique o tipo de ficha do seu equipamento antes da viagem.": "Le réseau électrique est généralement de 220–230 V / 50 Hz et les prises européennes à deux broches sont courantes. Vérifiez le type de fiche de vos appareils avant le départ.",
    "Existem táxis, hiaces/carrinhas coletivas, aluguer de viaturas e transfers privados. Combine o preço do táxi antes da viagem quando não houver taxímetro e confirme seguro, condições e documentos no aluguer.": "Les options comprennent les taxis, les minibus collectifs (« hiaces »), la location de voitures et les transferts privés. Convenez du prix du taxi avant le départ s’il n’y a pas de compteur, et vérifiez l’assurance, les conditions et les documents lors d’une location.",
    "Português oficial e Crioulo Cabo-verdiano no quotidiano.": "Le portugais est la langue officielle et le créole cap-verdien est largement parlé.",
    "Dia 1 · Sal: chegada, transfer para Santa Maria e passeio ao pôr do sol.": "Jour 1 · Sal : arrivée, transfert vers Santa Maria et promenade au coucher du soleil.",
    "Dia 2 · Sal: Praia de Santa Maria e Pontão dos Pescadores.": "Jour 2 · Sal : plage de Santa Maria et quai des pêcheurs.",
    "Dia 3 · Sal: circuito por Pedra de Lume, Buracona e Baía dos Tubarões.": "Jour 3 · Sal : découverte de Pedra de Lume, Buracona et de la baie des Requins.",
    "Dia 4 · Sal: dia livre para atividades náuticas ou passeio de catamarã.": "Jour 4 · Sal : journée libre pour les activités nautiques ou une sortie en catamaran.",
    "Dia 5 · Boa Vista: deslocação a confirmar conforme ligações disponíveis; Praia de Chaves.": "Jour 5 · Boa Vista : transfert à confirmer selon les liaisons disponibles ; découverte de la plage de Chaves.",
    "Dia 6 · Boa Vista: excursão a Santa Mónica e ao Deserto de Viana.": "Jour 6 · Boa Vista : excursion à Santa Mónica et au désert de Viana.",
    "Dia 7 · Boa Vista: visita a Sal Rei, artesanato e regresso.": "Jour 7 · Boa Vista : visite de Sal Rei, découverte de l’artisanat et départ.",
    "Dia 1 · Mindelo: centro histórico e música ao vivo.": "Jour 1 · Mindelo : centre historique et musique en direct.",
    "Dia 2 · Santo Antão: ferry para Porto Novo e percurso pela Estrada da Corda até à Cova.": "Jour 2 · Santo Antão : ferry jusqu’à Porto Novo et trajet par la route de Corda jusqu’à Cova.",
    "Dia 3 · Santo Antão: caminhada pelo Vale do Paul, com guia local recomendado.": "Jour 3 · Santo Antão : randonnée dans la vallée de Paul ; un guide local est recommandé.",
    "Dia 4 · Santo Antão: trilho costeiro entre Ponta do Sol, Fontainhas e Cruzinha.": "Jour 4 · Santo Antão : sentier côtier entre Ponta do Sol, Fontainhas et Cruzinha.",
    "Dia 5 · Santo Antão: Ribeira Grande e regresso de ferry ao Mindelo, conforme horário.": "Jour 5 · Santo Antão : visite de Ribeira Grande et retour en ferry à Mindelo, selon les horaires.",
    "Dia 6 · São Vicente: Monte Verde, Baía das Gatas e Calhau.": "Jour 6 · São Vicente : Monte Verde, Baía das Gatas et Calhau.",
    "Dia 7 · Mindelo: mercado local e partida.": "Jour 7 · Mindelo : marché local et départ.",
    "Dia 1 · Praia: Plateau, Praça Alexandre Albuquerque e Mercado de Sucupira.": "Jour 1 · Praia : Plateau, place Alexandre Albuquerque et marché de Sucupira.",
    "Dia 2 · Cidade Velha: Forte Real de São Filipe, Rua Banana e Pelourinho.": "Jour 2 · Cidade Velha : fort royal de São Filipe, rue Banana et pilori.",
    "Dia 3 · Interior: passagem por Assomada e Serra Malagueta até ao Tarrafal.": "Jour 3 · Intérieur de Santiago : passage par Assomada et Serra Malagueta jusqu’à Tarrafal.",
    "Dia 4 · Tarrafal: baía, praia e experiência marítima com operadores locais.": "Jour 4 · Tarrafal : baie, plage et activité en mer avec des opérateurs locaux.",
    "Dia 5 · Regresso à Praia pela costa, com margem para o transfer ao aeroporto.": "Jour 5 · Retour à Praia par la côte, en prévoyant une marge pour le transfert à l’aéroport.",
    "Dia 1 · São Filipe: sobrados históricos e pôr do sol.": "Jour 1 · São Filipe : demeures historiques et coucher du soleil.",
    "Dia 2 · Chã das Caldeiras: paisagem lávica e adegas locais.": "Jour 2 · Chã das Caldeiras : paysage de lave et caves locales.",
    "Dia 3 · Pico do Fogo: subida apenas com guia experiente e após confirmar condições e autorizações.": "Jour 3 · Pico do Fogo : ascension uniquement avec un guide expérimenté, après vérification des conditions et autorisations.",
    "Dia 4 · Mosteiros e Salinas de São Jorge: café, litoral e piscinas naturais, se as condições permitirem.": "Jour 4 · Mosteiros et Salinas de São Jorge : café, littoral et piscines naturelles, si les conditions le permettent.",
    "Dia 5 · São Filipe: centro histórico e regresso.": "Jour 5 · São Filipe : centre historique et départ.",
    "Entrada e visto": "Entrée et visa",
    "Passaporte": "Passeport",
    "Moeda": "Monnaie",
    "Clima": "Climat",
    "Transportes entre ilhas": "Transports inter-îles",
    "Línguas": "Langues",
    "Telecomunicações": "Télécommunications",
    "Eletricidade": "Électricité",
    "Verifique a sua nacionalidade na lista oficial de isenção. Pré-registo EASE obrigatório para viajantes estrangeiros; TSA quando aplicável.": "Vérifiez votre nationalité dans la liste officielle des exemptions de visa. Le pré-enregistrement EASE est requis pour les voyageurs étrangers ; la TSA s’applique le cas échéant.",
    "A validade exigida depende da situação e das regras aplicáveis. Confirme no Portal Único e junto da transportadora; não assuma uma regra universal de seis meses.": "La durée de validité exigée dépend de votre situation et des règles applicables. Vérifiez auprès du portail GOV.CV et de votre transporteur ; ne présumez pas qu’une règle universelle de six mois s’applique.",
    "Escudo cabo-verdiano (CVE). Paridade fixa: 1 EUR = 110,265 CVE.": "Escudo cap-verdien (CVE). Parité fixe : 1 EUR = 110,265 CVE.",
    "Clima seco a semiárido; condições variam por ilha e estação. Consulte a previsão antes de trilhos e atividades no mar.": "Climat sec à semi-aride ; les conditions varient selon l’île et la saison. Consultez les prévisions avant les randonnées et activités en mer.",
    "Avião e ferry. Horários e rotas mudam; confirme junto das operadoras.": "Avion et ferry. Les itinéraires et horaires changent ; vérifiez auprès des opérateurs.",
    "SIM/eSIM e Wi-Fi podem estar disponíveis; confirme pacotes e cobertura com a operadora.": "SIM/eSIM et Wi-Fi peuvent être disponibles ; vérifiez les forfaits et la couverture auprès de l’opérateur.",
    "Geralmente 220–230 V / 50 Hz; verifique a ficha e a tensão indicadas no carregador.": "Généralement 220–230 V / 50 Hz ; vérifiez la fiche et la tension indiquées sur votre chargeur."
  },
  "es": {
    "Depende da nacionalidade, duração e finalidade da viagem. Algumas nacionalidades estão isentas por períodos definidos. Consulte a lista oficial de países isentos e confirme os requisitos antes de comprar a passagem. O pré-registo EASE é exigido aos viajantes estrangeiros; a TSA aplica-se conforme as regras em vigor.": "Los requisitos dependen de la nacionalidad, la duración y el motivo del viaje. Algunas nacionalidades están exentas durante periodos determinados. Consulte la lista oficial antes de comprar el billete. El prerregistro EASE es obligatorio para los viajeros extranjeros; la tasa de seguridad aeroportuaria (TSA) se aplica según las normas vigentes.",
    "A moeda é o Escudo Cabo-verdiano (CVE). A paridade fixa oficial é 1 EUR = 110,265 CVE. A aceitação de euros e cartões varia por estabelecimento; leve algum dinheiro em escudos, sobretudo fora dos centros turísticos.": "La moneda es el escudo caboverdiano (CVE). La paridad fija oficial es 1 EUR = 110,265 CVE. La aceptación de euros y tarjetas varía según el establecimiento; lleve algo de efectivo en escudos, especialmente fuera de los centros turísticos.",
    "Cabo Verde recebe visitantes durante todo o ano. Em termos gerais, novembro a junho é mais seco; agosto a outubro pode trazer mais chuva, sobretudo às ilhas montanhosas. Vento, ondulação e condições dos trilhos variam.": "Cabo Verde recibe visitantes durante todo el año. En general, de noviembre a junio es más seco; de agosto a octubre puede llover más, sobre todo en las islas montañosas. El viento, el estado del mar y las condiciones de los senderos varían.",
    "As ligações são feitas por avião e ferry. Rotas, frequências e horários podem mudar; confirme diretamente com as transportadoras antes de organizar ligações ou comprar atividades.": "Las conexiones entre islas se realizan en avión y ferry. Las rutas, frecuencias y horarios pueden cambiar; confirme directamente con los operadores antes de organizar enlaces o reservar actividades.",
    "Pode adquirir um cartão SIM local ou eSIM, quando disponível, junto das operadoras e pontos de venda. Confirme cobertura, documentos necessários e pacotes atuais.": "Puede adquirir una tarjeta SIM local o una eSIM, si está disponible, en los operadores y puntos de venta. Compruebe la cobertura, los documentos necesarios y los paquetes vigentes.",
    "A rede elétrica é geralmente 220–230 V / 50 Hz e são comuns tomadas europeias de dois pinos. Verifique o tipo de ficha do seu equipamento antes da viagem.": "La red eléctrica suele ser de 220–230 V / 50 Hz y son habituales los enchufes europeos de dos clavijas. Compruebe el tipo de enchufe de sus dispositivos antes de viajar.",
    "Existem táxis, hiaces/carrinhas coletivas, aluguer de viaturas e transfers privados. Combine o preço do táxi antes da viagem quando não houver taxímetro e confirme seguro, condições e documentos no aluguer.": "Hay taxis, minibuses colectivos (hiaces), alquiler de vehículos y traslados privados. Acuerde el precio del taxi antes del trayecto si no hay taxímetro y compruebe el seguro, las condiciones y la documentación al alquilar.",
    "Português oficial e Crioulo Cabo-verdiano no quotidiano.": "El portugués es el idioma oficial y el criollo caboverdiano se habla ampliamente.",
    "Dia 1 · Sal: chegada, transfer para Santa Maria e passeio ao pôr do sol.": "Día 1 · Sal: llegada, traslado a Santa Maria y paseo al atardecer.",
    "Dia 2 · Sal: Praia de Santa Maria e Pontão dos Pescadores.": "Día 2 · Sal: playa de Santa Maria y muelle de los pescadores.",
    "Dia 3 · Sal: circuito por Pedra de Lume, Buracona e Baía dos Tubarões.": "Día 3 · Sal: recorrido por Pedra de Lume, Buracona y la Bahía de los Tiburones.",
    "Dia 4 · Sal: dia livre para atividades náuticas ou passeio de catamarã.": "Día 4 · Sal: día libre para actividades acuáticas o una excursión en catamarán.",
    "Dia 5 · Boa Vista: deslocação a confirmar conforme ligações disponíveis; Praia de Chaves.": "Día 5 · Boa Vista: traslado sujeto a las conexiones disponibles; visita a la playa de Chaves.",
    "Dia 6 · Boa Vista: excursão a Santa Mónica e ao Deserto de Viana.": "Día 6 · Boa Vista: excursión a Santa Mónica y al desierto de Viana.",
    "Dia 7 · Boa Vista: visita a Sal Rei, artesanato e regresso.": "Día 7 · Boa Vista: visita a Sal Rei, artesanía local y regreso.",
    "Dia 1 · Mindelo: centro histórico e música ao vivo.": "Día 1 · Mindelo: centro histórico y música en vivo.",
    "Dia 2 · Santo Antão: ferry para Porto Novo e percurso pela Estrada da Corda até à Cova.": "Día 2 · Santo Antão: ferry a Porto Novo y recorrido por la carretera de Corda hasta Cova.",
    "Dia 3 · Santo Antão: caminhada pelo Vale do Paul, com guia local recomendado.": "Día 3 · Santo Antão: caminata por el valle de Paul; se recomienda contratar un guía local.",
    "Dia 4 · Santo Antão: trilho costeiro entre Ponta do Sol, Fontainhas e Cruzinha.": "Día 4 · Santo Antão: ruta costera entre Ponta do Sol, Fontainhas y Cruzinha.",
    "Dia 5 · Santo Antão: Ribeira Grande e regresso de ferry ao Mindelo, conforme horário.": "Día 5 · Santo Antão: visita a Ribeira Grande y regreso en ferry a Mindelo, según el horario.",
    "Dia 6 · São Vicente: Monte Verde, Baía das Gatas e Calhau.": "Día 6 · São Vicente: Monte Verde, Baía das Gatas y Calhau.",
    "Dia 7 · Mindelo: mercado local e partida.": "Día 7 · Mindelo: mercado local y salida.",
    "Dia 1 · Praia: Plateau, Praça Alexandre Albuquerque e Mercado de Sucupira.": "Día 1 · Praia: Plateau, plaza Alexandre Albuquerque y mercado de Sucupira.",
    "Dia 2 · Cidade Velha: Forte Real de São Filipe, Rua Banana e Pelourinho.": "Día 2 · Cidade Velha: fuerte real de São Filipe, Rua Banana y picota.",
    "Dia 3 · Interior: passagem por Assomada e Serra Malagueta até ao Tarrafal.": "Día 3 · Interior de Santiago: paso por Assomada y Serra Malagueta hasta Tarrafal.",
    "Dia 4 · Tarrafal: baía, praia e experiência marítima com operadores locais.": "Día 4 · Tarrafal: bahía, playa y experiencia en el mar con operadores locales.",
    "Dia 5 · Regresso à Praia pela costa, com margem para o transfer ao aeroporto.": "Día 5 · Regreso a Praia por la costa, dejando tiempo suficiente para el traslado al aeropuerto.",
    "Dia 1 · São Filipe: sobrados históricos e pôr do sol.": "Día 1 · São Filipe: casas señoriales históricas y atardecer.",
    "Dia 2 · Chã das Caldeiras: paisagem lávica e adegas locais.": "Día 2 · Chã das Caldeiras: paisaje de lava y bodegas locales.",
    "Dia 3 · Pico do Fogo: subida apenas com guia experiente e após confirmar condições e autorizações.": "Día 3 · Pico do Fogo: ascenso únicamente con un guía experimentado y tras confirmar las condiciones y autorizaciones.",
    "Dia 4 · Mosteiros e Salinas de São Jorge: café, litoral e piscinas naturais, se as condições permitirem.": "Día 4 · Mosteiros y Salinas de São Jorge: café, costa y piscinas naturales, si las condiciones lo permiten.",
    "Dia 5 · São Filipe: centro histórico e regresso.": "Día 5 · São Filipe: centro histórico y regreso.",
    "Entrada e visto": "Entrada y visado",
    "Passaporte": "Pasaporte",
    "Moeda": "Moneda",
    "Clima": "Clima",
    "Transportes entre ilhas": "Transporte entre islas",
    "Línguas": "Idiomas",
    "Telecomunicações": "Telecomunicaciones",
    "Eletricidade": "Electricidad",
    "Verifique a sua nacionalidade na lista oficial de isenção. Pré-registo EASE obrigatório para viajantes estrangeiros; TSA quando aplicável.": "Consulte si su nacionalidad figura en la lista oficial de exenciones. El prerregistro EASE es obligatorio para viajeros extranjeros; la TSA se aplica cuando corresponda.",
    "A validade exigida depende da situação e das regras aplicáveis. Confirme no Portal Único e junto da transportadora; não assuma uma regra universal de seis meses.": "La validez exigida depende de su situación y de las normas aplicables. Confirme en el portal GOV.CV y con la compañía; no dé por supuesto que existe una regla universal de seis meses.",
    "Escudo cabo-verdiano (CVE). Paridade fixa: 1 EUR = 110,265 CVE.": "Escudo caboverdiano (CVE). Paridad fija: 1 EUR = 110,265 CVE.",
    "Clima seco a semiárido; condições variam por ilha e estação. Consulte a previsão antes de trilhos e atividades no mar.": "Clima seco a semiárido; las condiciones varían según la isla y la estación. Consulte el pronóstico antes de hacer senderismo o actividades marítimas.",
    "Avião e ferry. Horários e rotas mudam; confirme junto das operadoras.": "Avión y ferry. Las rutas y los horarios cambian; confirme con los operadores.",
    "SIM/eSIM e Wi-Fi podem estar disponíveis; confirme pacotes e cobertura com a operadora.": "Puede haber SIM/eSIM y Wi-Fi; consulte los paquetes y la cobertura con el operador.",
    "Geralmente 220–230 V / 50 Hz; verifique a ficha e a tensão indicadas no carregador.": "Generalmente 220–230 V / 50 Hz; compruebe el enchufe y el voltaje indicados en su cargador."
  }
};


Object.assign(extendedTranslations.en, {
  "Como me deslocar dentro das ilhas?": "How do I get around the islands?",
  "Existem táxis, hiaces/carrinhas coletivas, aluguer de viaturas e transfers privados. Combine o preço do táxi antes da viagem quando não houver taxímetro e confirme seguro, condições e documentos no aluguer.": "Options include taxis, shared hiace minibuses, car hire and private transfers. Agree on the taxi fare before travelling if there is no meter, and check insurance, conditions and documents when renting a vehicle.",
  "A disponibilidade dos serviços e os tempos de resposta podem variar. Tenha seguro de viagem e confirme a unidade de saúde mais próxima do seu alojamento.": "Service availability and response times may vary. Have travel insurance and identify the nearest health facility to your accommodation.",
  "Os contactos abaixo foram reunidos como referência inicial e devem ser confirmados diretamente antes de serem usados. Em emergência, ligue para os números de emergência acima.": "The contacts below are provided as an initial reference and should be confirmed directly before use. In an emergency, call the emergency numbers listed above.",
  "A escala de serviço muda. Confirme sempre a farmácia de plantão no próprio dia com a ERIS ou os serviços locais.": "On-duty pharmacy schedules change. Always confirm the pharmacy on duty on the day with ERIS or local services.",
  "Um diretório de acesso rápido a serviços públicos, transportes e entidades importantes para residentes, visitantes, empresas e comunidade cabo-verdiana no estrangeiro. Os links encaminham para plataformas externas; compras, pedidos e pagamentos são realizados diretamente nos respetivos sites.": "A quick-access directory of public services, transport providers and key organisations for residents, visitors, businesses and the Cabo Verdean community abroad. Links lead to external platforms; purchases, applications and payments are handled directly on those websites.",
  "Este diretório é independente e informativo. A presença de uma entidade não significa que exista parceria, patrocínio ou relação comercial com o CaboVerde Conecta. No futuro, poderemos convidar estas organizações para parcerias, campanhas e condições especiais para os utilizadores, sempre mediante acordo formal.": "This directory is independent and informational. An organisation’s inclusion does not imply a partnership, sponsorship or commercial relationship with CaboVerde Conecta. We may invite organisations to take part in partnerships, campaigns or special user offers in the future, always subject to a formal agreement.",
  "Os endereços e serviços podem mudar. Confirme sempre que está no domínio correto da entidade antes de fornecer dados pessoais ou efetuar pagamentos. Alguns endereços empresariais podem exigir confirmação adicional antes da publicação definitiva.": "Web addresses and services may change. Always check that you are on the organisation’s correct domain before sharing personal data or making payments. Some business contact details may require further confirmation before final publication.",
  "Bancos comerciais autorizados em Cabo Verde": "Commercial banks authorised in Cabo Verde",
  "Regulação, pagamentos e mercado financeiro": "Regulation, payments and financial markets",
  "Empresas nacionais, energia e telecomunicações": "National companies, energy and telecommunications",
  "Transportes, viagens e mobilidade": "Transport, travel and mobility",
  "Estado, documentos e comunidade": "Government, documents and community",
  "Serviços essenciais e utilidades": "Essential services and utilities",
  "Saúde, segurança e informação": "Health, safety and information",
  "Economia, finanças e conhecimento": "Economy, finance and knowledge",
  "Contas, poupança, crédito, cartões e banca digital.": "Accounts, savings, loans, cards and digital banking.",
  "Serviços bancários para particulares e empresas.": "Banking services for individuals and businesses.",
  "Contas, crédito, cartões, serviços digitais e soluções empresariais.": "Accounts, loans, cards, digital services and business solutions.",
  "Serviços bancários e soluções financeiras.": "Banking services and financial solutions.",
  "Banca para particulares, empresas, emigrantes e não residentes.": "Banking for individuals, businesses, emigrants and non-residents.",
  "Instituição bancária anteriormente denominada Banco Interatlântico; consulte o portal institucional.": "Bank previously known as Banco Interatlântico; see the institution’s website.",
  "Serviços bancários e soluções para clientes particulares e empresas.": "Banking services and solutions for personal and business customers.",
  "Serviços bancários e financeiros em Cabo Verde.": "Banking and financial services in Cabo Verde.",
  "Banco central, supervisão bancária, câmbios e proteção do consumidor financeiro.": "Central bank, banking supervision, exchange rates and financial consumer protection.",
  "Sistemas interbancários e pagamentos eletrónicos em Cabo Verde.": "Interbank systems and electronic payments in Cabo Verde.",
  "Mercado de capitais, emitentes e informação sobre investimentos.": "Capital markets, issuers and investment information.",
  "Garantias para facilitar o acesso ao financiamento das empresas.": "Guarantees that help businesses access financing.",
  "Telecomunicações, internet e soluções de conectividade.": "Telecommunications, internet and connectivity solutions.",
  "Serviços móveis, internet e comunicações.": "Mobile services, internet and communications.",
  "Serviços de eletricidade e água, informação e apoio ao cliente.": "Electricity and water services, information and customer support.",
  "Combustíveis, lubrificantes e serviços energéticos.": "Fuels, lubricants and energy services.",
  "Seguros para particulares e empresas.": "Insurance for individuals and businesses.",
  "Soluções de seguros para pessoas e empresas.": "Insurance solutions for individuals and businesses.",
  "Serviços públicos digitais, documentos, transportes, vistos e serviços para empresas.": "Digital public services, documents, transport, visas and business services.",
  "Informações e reservas de voos internacionais.": "International flight information and bookings.",
  "Informações e reservas de ligações aéreas domésticas.": "Information and bookings for domestic flights.",
  "Rotas, horários e bilhetes de barco entre ilhas.": "Routes, schedules and ferry tickets between islands.",
  "Aeroportos, informação aos passageiros e companhias aéreas.": "Airports, passenger information and airlines.",
  "Portos de Cabo Verde e informação portuária.": "Cabo Verde’s ports and port information.",
  "Serviços consulares, passaportes, registos e agendamentos para a diáspora.": "Consular services, passports, civil records and appointments for the diaspora.",
  "Segurança social, contribuições, prestações e informação aos beneficiários.": "Social security, contributions, benefits and information for beneficiaries.",
  "Informações fiscais e serviços de receitas do Estado.": "Tax information and state revenue services.",
  "Tecnologias e serviços digitais da administração pública.": "Technology and digital services for public administration.",
  "Eletricidade e água: serviços e informações aos clientes.": "Electricity and water: customer services and information.",
  "Serviços de abastecimento de água na região de Santiago.": "Water supply services in the Santiago region.",
  "Serviços postais e informação sobre envios.": "Postal services and shipping information.",
  "Telecomunicações e serviços de conectividade.": "Telecommunications and connectivity services.",
  "Regulação e informação sobre saúde, medicamentos e segurança sanitária.": "Regulation and information on health, medicines and health safety.",
  "Alertas, prevenção, informação de risco e emergência.": "Alerts, prevention, risk information and emergencies.",
  "Meteorologia, clima e informação meteorológica.": "Weather forecasts, climate and meteorological information.",
  "Estatísticas oficiais e indicadores de Cabo Verde.": "Official statistics and indicators for Cabo Verde.",
  "Banco central, câmbios, supervisão e informação financeira.": "Central bank, exchange rates, supervision and financial information.",
  "Mercado de capitais e informação sobre investimentos.": "Capital markets and investment information.",
  "Informações académicas, cursos e candidaturas.": "Academic information, courses and applications.",
  "Ecossistema tecnológico, inovação e oportunidades.": "Technology ecosystem, innovation and opportunities.",
  "Notícias, rádio e televisão pública.": "News, radio and public television.",
  "Agência Cabo-verdiana de Notícias.": "Cabo Verdean News Agency."
});
Object.assign(extendedTranslations.fr, {
  "Como me deslocar dentro das ilhas?": "Comment se déplacer sur les îles ?",
  "Existem táxis, hiaces/carrinhas coletivas, aluguer de viaturas e transfers privados. Combine o preço do táxi antes da viagem quando não houver taxímetro e confirme seguro, condições e documentos no aluguer.": "Les options comprennent les taxis, les minibus collectifs (« hiaces »), la location de voitures et les transferts privés. Convenez du prix du taxi avant le départ s’il n’y a pas de compteur, et vérifiez l’assurance, les conditions et les documents lors d’une location.",
  "A disponibilidade dos serviços e os tempos de resposta podem variar. Tenha seguro de viagem e confirme a unidade de saúde mais próxima do seu alojamento.": "La disponibilité des services et les délais d’intervention peuvent varier. Souscrivez une assurance voyage et repérez le centre de santé le plus proche de votre hébergement.",
  "Os contactos abaixo foram reunidos como referência inicial e devem ser confirmados diretamente antes de serem usados. Em emergência, ligue para os números de emergência acima.": "Les coordonnées ci-dessous sont fournies à titre indicatif et doivent être confirmées directement avant utilisation. En cas d’urgence, appelez les numéros d’urgence indiqués ci-dessus.",
  "A escala de serviço muda. Confirme sempre a farmácia de plantão no próprio dia com a ERIS ou os serviços locais.": "Les gardes des pharmacies changent. Vérifiez toujours le jour même quelle pharmacie est de garde auprès de l’ERIS ou des services locaux.",
  "Um diretório de acesso rápido a serviços públicos, transportes e entidades importantes para residentes, visitantes, empresas e comunidade cabo-verdiana no estrangeiro. Os links encaminham para plataformas externas; compras, pedidos e pagamentos são realizados diretamente nos respetivos sites.": "Un répertoire d’accès rapide aux services publics, aux transports et aux organismes importants pour les résidents, les visiteurs, les entreprises et la communauté cap-verdienne à l’étranger. Les liens renvoient vers des plateformes externes ; les achats, demandes et paiements s’effectuent directement sur leurs sites.",
  "Este diretório é independente e informativo. A presença de uma entidade não significa que exista parceria, patrocínio ou relação comercial com o CaboVerde Conecta. No futuro, poderemos convidar estas organizações para parcerias, campanhas e condições especiais para os utilizadores, sempre mediante acordo formal.": "Ce répertoire est indépendant et informatif. La présence d’un organisme ne signifie pas qu’il existe un partenariat, un parrainage ou une relation commerciale avec CaboVerde Conecta. Nous pourrons inviter ces organisations à participer à des partenariats, campagnes ou offres spéciales, toujours sous réserve d’un accord formel.",
  "Os endereços e serviços podem mudar. Confirme sempre que está no domínio correto da entidade antes de fornecer dados pessoais ou efetuar pagamentos. Alguns endereços empresariais podem exigir confirmação adicional antes da publicação definitiva.": "Les adresses web et les services peuvent changer. Vérifiez toujours que vous êtes sur le domaine officiel de l’organisme avant de communiquer des données personnelles ou d’effectuer un paiement. Certaines coordonnées professionnelles peuvent nécessiter une vérification supplémentaire avant publication définitive.",
  "Bancos comerciais autorizados em Cabo Verde": "Banques commerciales agréées au Cap-Vert",
  "Regulação, pagamentos e mercado financeiro": "Réglementation, paiements et marchés financiers",
  "Empresas nacionais, energia e telecomunicações": "Entreprises nationales, énergie et télécommunications",
  "Transportes, viagens e mobilidade": "Transports, voyages et mobilité",
  "Estado, documentos e comunidade": "État, documents et communauté",
  "Serviços essenciais e utilidades": "Services essentiels et services publics",
  "Saúde, segurança e informação": "Santé, sécurité et information",
  "Economia, finanças e conhecimento": "Économie, finance et connaissance",
  "Contas, poupança, crédito, cartões e banca digital.": "Comptes, épargne, crédit, cartes et services bancaires numériques.",
  "Serviços bancários para particulares e empresas.": "Services bancaires pour les particuliers et les entreprises.",
  "Contas, crédito, cartões, serviços digitais e soluções empresariais.": "Comptes, crédit, cartes, services numériques et solutions pour les entreprises.",
  "Serviços bancários e soluções financeiras.": "Services bancaires et solutions financières.",
  "Banca para particulares, empresas, emigrantes e não residentes.": "Services bancaires pour particuliers, entreprises, émigrés et non-résidents.",
  "Instituição bancária anteriormente denominada Banco Interatlântico; consulte o portal institucional.": "Établissement bancaire auparavant dénommé Banco Interatlântico ; consultez le site institutionnel.",
  "Serviços bancários e soluções para clientes particulares e empresas.": "Services bancaires et solutions pour les particuliers et les entreprises.",
  "Serviços bancários e financeiros em Cabo Verde.": "Services bancaires et financiers au Cap-Vert.",
  "Banco central, supervisão bancária, câmbios e proteção do consumidor financeiro.": "Banque centrale, supervision bancaire, taux de change et protection des consommateurs de services financiers.",
  "Sistemas interbancários e pagamentos eletrónicos em Cabo Verde.": "Systèmes interbancaires et paiements électroniques au Cap-Vert.",
  "Mercado de capitais, emitentes e informação sobre investimentos.": "Marchés de capitaux, émetteurs et informations sur les investissements.",
  "Garantias para facilitar o acesso ao financiamento das empresas.": "Garanties facilitant l’accès des entreprises au financement.",
  "Telecomunicações, internet e soluções de conectividade.": "Télécommunications, internet et solutions de connectivité.",
  "Serviços móveis, internet e comunicações.": "Services mobiles, internet et communications.",
  "Serviços de eletricidade e água, informação e apoio ao cliente.": "Services d’électricité et d’eau, informations et assistance clientèle.",
  "Combustíveis, lubrificantes e serviços energéticos.": "Carburants, lubrifiants et services énergétiques.",
  "Seguros para particulares e empresas.": "Assurances pour les particuliers et les entreprises.",
  "Soluções de seguros para pessoas e empresas.": "Solutions d’assurance pour les particuliers et les entreprises.",
  "Serviços públicos digitais, documentos, transportes, vistos e serviços para empresas.": "Services publics numériques, documents, transports, visas et services aux entreprises.",
  "Informações e reservas de voos internacionais.": "Informations et réservations de vols internationaux.",
  "Informações e reservas de ligações aéreas domésticas.": "Informations et réservations de vols intérieurs.",
  "Rotas, horários e bilhetes de barco entre ilhas.": "Itinéraires, horaires et billets de ferry entre les îles.",
  "Aeroportos, informação aos passageiros e companhias aéreas.": "Aéroports, informations aux passagers et compagnies aériennes.",
  "Portos de Cabo Verde e informação portuária.": "Ports du Cap-Vert et informations portuaires.",
  "Serviços consulares, passaportes, registos e agendamentos para a diáspora.": "Services consulaires, passeports, registres et rendez-vous pour la diaspora.",
  "Segurança social, contribuições, prestações e informação aos beneficiários.": "Sécurité sociale, cotisations, prestations et informations aux bénéficiaires.",
  "Informações fiscais e serviços de receitas do Estado.": "Informations fiscales et services des recettes de l’État.",
  "Tecnologias e serviços digitais da administração pública.": "Technologies et services numériques de l’administration publique.",
  "Eletricidade e água: serviços e informações aos clientes.": "Électricité et eau : services et informations aux clients.",
  "Serviços de abastecimento de água na região de Santiago.": "Services d’approvisionnement en eau dans la région de Santiago.",
  "Serviços postais e informação sobre envios.": "Services postaux et informations sur les envois.",
  "Telecomunicações e serviços de conectividade.": "Télécommunications et services de connectivité.",
  "Regulação e informação sobre saúde, medicamentos e segurança sanitária.": "Réglementation et informations sur la santé, les médicaments et la sécurité sanitaire.",
  "Alertas, prevenção, informação de risco e emergência.": "Alertes, prévention, informations sur les risques et urgences.",
  "Meteorologia, clima e informação meteorológica.": "Prévisions météorologiques, climat et informations météo.",
  "Estatísticas oficiais e indicadores de Cabo Verde.": "Statistiques officielles et indicateurs du Cap-Vert.",
  "Banco central, câmbios, supervisão e informação financeira.": "Banque centrale, taux de change, supervision et informations financières.",
  "Mercado de capitais e informação sobre investimentos.": "Marchés de capitaux et informations sur les investissements.",
  "Informações académicas, cursos e candidaturas.": "Informations académiques, formations et candidatures.",
  "Ecossistema tecnológico, inovação e oportunidades.": "Écosystème technologique, innovation et opportunités.",
  "Notícias, rádio e televisão pública.": "Actualités, radio et télévision publique.",
  "Agência Cabo-verdiana de Notícias.": "Agence cap-verdienne de presse."
});
Object.assign(extendedTranslations.es, {
  "Como me deslocar dentro das ilhas?": "¿Cómo desplazarse por las islas?",
  "Existem táxis, hiaces/carrinhas coletivas, aluguer de viaturas e transfers privados. Combine o preço do táxi antes da viagem quando não houver taxímetro e confirme seguro, condições e documentos no aluguer.": "Hay taxis, minibuses colectivos (hiaces), alquiler de vehículos y traslados privados. Acuerde el precio del taxi antes del trayecto si no hay taxímetro y compruebe el seguro, las condiciones y la documentación al alquilar.",
  "A disponibilidade dos serviços e os tempos de resposta podem variar. Tenha seguro de viagem e confirme a unidade de saúde mais próxima do seu alojamento.": "La disponibilidad de los servicios y los tiempos de respuesta pueden variar. Contrate un seguro de viaje e identifique el centro sanitario más cercano a su alojamiento.",
  "Os contactos abaixo foram reunidos como referência inicial e devem ser confirmados diretamente antes de serem usados. Em emergência, ligue para os números de emergência acima.": "Los contactos siguientes se ofrecen como referencia inicial y deben confirmarse directamente antes de utilizarlos. En caso de emergencia, llame a los números de emergencia indicados arriba.",
  "A escala de serviço muda. Confirme sempre a farmácia de plantão no próprio dia com a ERIS ou os serviços locais.": "Los turnos de farmacia cambian. Confirme siempre el mismo día qué farmacia está de guardia con ERIS o los servicios locales.",
  "Um diretório de acesso rápido a serviços públicos, transportes e entidades importantes para residentes, visitantes, empresas e comunidade cabo-verdiana no estrangeiro. Os links encaminham para plataformas externas; compras, pedidos e pagamentos são realizados diretamente nos respetivos sites.": "Un directorio de acceso rápido a servicios públicos, transportes y entidades importantes para residentes, visitantes, empresas y la comunidad caboverdiana en el extranjero. Los enlaces llevan a plataformas externas; las compras, solicitudes y pagos se realizan directamente en sus sitios web.",
  "Este diretório é independente e informativo. A presença de uma entidade não significa que exista parceria, patrocínio ou relação comercial com o CaboVerde Conecta. No futuro, poderemos convidar estas organizações para parcerias, campanhas e condições especiais para os utilizadores, sempre mediante acordo formal.": "Este directorio es independiente e informativo. La inclusión de una entidad no implica que exista una asociación, patrocinio o relación comercial con CaboVerde Conecta. En el futuro podremos invitar a estas organizaciones a participar en asociaciones, campañas y ofertas especiales para los usuarios, siempre mediante acuerdo formal.",
  "Os endereços e serviços podem mudar. Confirme sempre que está no domínio correto da entidade antes de fornecer dados pessoais ou efetuar pagamentos. Alguns endereços empresariais podem exigir confirmação adicional antes da publicação definitiva.": "Las direcciones web y los servicios pueden cambiar. Compruebe siempre que está en el dominio correcto de la entidad antes de facilitar datos personales o realizar pagos. Algunos datos de contacto empresariales pueden requerir una verificación adicional antes de su publicación definitiva.",
  "Bancos comerciais autorizados em Cabo Verde": "Bancos comerciales autorizados en Cabo Verde",
  "Regulação, pagamentos e mercado financeiro": "Regulación, pagos y mercado financiero",
  "Empresas nacionais, energia e telecomunicações": "Empresas nacionales, energía y telecomunicaciones",
  "Transportes, viagens e mobilidade": "Transporte, viajes y movilidad",
  "Estado, documentos e comunidade": "Estado, documentos y comunidad",
  "Serviços essenciais e utilidades": "Servicios esenciales y suministros",
  "Saúde, segurança e informação": "Salud, seguridad e información",
  "Economia, finanças e conhecimento": "Economía, finanzas y conocimiento",
  "Contas, poupança, crédito, cartões e banca digital.": "Cuentas, ahorro, crédito, tarjetas y banca digital.",
  "Serviços bancários para particulares e empresas.": "Servicios bancarios para particulares y empresas.",
  "Contas, crédito, cartões, serviços digitais e soluções empresariais.": "Cuentas, crédito, tarjetas, servicios digitales y soluciones empresariales.",
  "Serviços bancários e soluções financeiras.": "Servicios bancarios y soluciones financieras.",
  "Banca para particulares, empresas, emigrantes e não residentes.": "Servicios bancarios para particulares, empresas, emigrantes y no residentes.",
  "Instituição bancária anteriormente denominada Banco Interatlântico; consulte o portal institucional.": "Entidad bancaria anteriormente denominada Banco Interatlântico; consulte el portal institucional.",
  "Serviços bancários e soluções para clientes particulares e empresas.": "Servicios bancarios y soluciones para clientes particulares y empresas.",
  "Serviços bancários e financeiros em Cabo Verde.": "Servicios bancarios y financieros en Cabo Verde.",
  "Banco central, supervisão bancária, câmbios e proteção do consumidor financeiro.": "Banco central, supervisión bancaria, tipos de cambio y protección del consumidor financiero.",
  "Sistemas interbancários e pagamentos eletrónicos em Cabo Verde.": "Sistemas interbancarios y pagos electrónicos en Cabo Verde.",
  "Mercado de capitais, emitentes e informação sobre investimentos.": "Mercado de capitales, emisores e información sobre inversiones.",
  "Garantias para facilitar o acesso ao financiamento das empresas.": "Garantías para facilitar el acceso de las empresas a la financiación.",
  "Telecomunicações, internet e soluções de conectividade.": "Telecomunicaciones, internet y soluciones de conectividad.",
  "Serviços móveis, internet e comunicações.": "Servicios móviles, internet y comunicaciones.",
  "Serviços de eletricidade e água, informação e apoio ao cliente.": "Servicios de electricidad y agua, información y atención al cliente.",
  "Combustíveis, lubrificantes e serviços energéticos.": "Combustibles, lubricantes y servicios energéticos.",
  "Seguros para particulares e empresas.": "Seguros para particulares y empresas.",
  "Soluções de seguros para pessoas e empresas.": "Soluciones de seguros para personas y empresas.",
  "Serviços públicos digitais, documentos, transportes, vistos e serviços para empresas.": "Servicios públicos digitales, documentos, transporte, visados y servicios para empresas.",
  "Informações e reservas de voos internacionais.": "Información y reservas de vuelos internacionales.",
  "Informações e reservas de ligações aéreas domésticas.": "Información y reservas de vuelos nacionales.",
  "Rotas, horários e bilhetes de barco entre ilhas.": "Rutas, horarios y billetes de barco entre islas.",
  "Aeroportos, informação aos passageiros e companhias aéreas.": "Aeropuertos, información para pasajeros y compañías aéreas.",
  "Portos de Cabo Verde e informação portuária.": "Puertos de Cabo Verde e información portuaria.",
  "Serviços consulares, passaportes, registos e agendamentos para a diáspora.": "Servicios consulares, pasaportes, registros y citas para la diáspora.",
  "Segurança social, contribuições, prestações e informação aos beneficiários.": "Seguridad social, cotizaciones, prestaciones e información para los beneficiarios.",
  "Informações fiscais e serviços de receitas do Estado.": "Información fiscal y servicios de ingresos del Estado.",
  "Tecnologias e serviços digitais da administração pública.": "Tecnologías y servicios digitales de la administración pública.",
  "Eletricidade e água: serviços e informações aos clientes.": "Electricidad y agua: servicios e información para clientes.",
  "Serviços de abastecimento de água na região de Santiago.": "Servicios de abastecimiento de agua en la región de Santiago.",
  "Serviços postais e informação sobre envios.": "Servicios postales e información sobre envíos.",
  "Telecomunicações e serviços de conectividade.": "Telecomunicaciones y servicios de conectividad.",
  "Regulação e informação sobre saúde, medicamentos e segurança sanitária.": "Regulación e información sobre salud, medicamentos y seguridad sanitaria.",
  "Alertas, prevenção, informação de risco e emergência.": "Alertas, prevención, información sobre riesgos y emergencias.",
  "Meteorologia, clima e informação meteorológica.": "Pronósticos, clima e información meteorológica.",
  "Estatísticas oficiais e indicadores de Cabo Verde.": "Estadísticas oficiales e indicadores de Cabo Verde.",
  "Banco central, câmbios, supervisão e informação financeira.": "Banco central, tipos de cambio, supervisión e información financiera.",
  "Mercado de capitais e informação sobre investimentos.": "Mercado de capitales e información sobre inversiones.",
  "Informações académicas, cursos e candidaturas.": "Información académica, cursos y solicitudes de admisión.",
  "Ecossistema tecnológico, inovação e oportunidades.": "Ecosistema tecnológico, innovación y oportunidades.",
  "Notícias, rádio e televisão pública.": "Noticias, radio y televisión pública.",
  "Agência Cabo-verdiana de Notícias.": "Agencia Caboverdiana de Noticias."
});

Object.assign(extendedTranslations.en, {
  "Turismo e Guia de Viagem de Cabo Verde": "Cabo Verde Tourism and Travel Guide",
  "Um lugar para começar: Cidade Velha, Santiago": "A place to begin: Cidade Velha, Santiago",
  "Explore o Pelourinho, a Rua Banana e o Forte Real de São Filipe, respeitando o património e as regras de visita.": "Explore the pillory square, Rua Banana and the Royal Fort of São Filipe, respecting the heritage site and visitor rules.",
  "Informação geral de apoio ao viajante. Regras de entrada, horários, contactos, disponibilidade de serviços e condições de segurança podem mudar. Confirme sempre com entidades oficiais, transportadoras e prestadores antes de viajar ou reservar.": "General travel information. Entry rules, schedules, contact details, service availability and safety conditions may change. Always confirm with official bodies, transport operators and service providers before travelling or booking.",
  "Descubra Cabo Verde: guia turístico, ilhas, cultura, roteiros, serviços públicos, transportes, saúde, bancos, telecomunicações e links úteis oficiais.": "Discover Cabo Verde: travel guide, islands, culture, itineraries, public services, transport, healthcare, banks, telecommunications and useful official links."
});
Object.assign(extendedTranslations.fr, {
  "Turismo e Guia de Viagem de Cabo Verde": "Tourisme et guide de voyage du Cap-Vert",
  "Um lugar para começar: Cidade Velha, Santiago": "Un lieu pour commencer : Cidade Velha, Santiago",
  "Explore o Pelourinho, a Rua Banana e o Forte Real de São Filipe, respeitando o património e as regras de visita.": "Découvrez le pilori, la rue Banana et le fort royal de São Filipe, dans le respect du patrimoine et des règles de visite.",
  "Informação geral de apoio ao viajante. Regras de entrada, horários, contactos, disponibilidade de serviços e condições de segurança podem mudar. Confirme sempre com entidades oficiais, transportadoras e prestadores antes de viajar ou reservar.": "Informations générales pour les voyageurs. Les règles d’entrée, horaires, coordonnées, disponibilités et conditions de sécurité peuvent changer. Vérifiez toujours auprès des autorités officielles, transporteurs et prestataires avant de voyager ou de réserver.",
  "Descubra Cabo Verde: guia turístico, ilhas, cultura, roteiros, serviços públicos, transportes, saúde, bancos, telecomunicações e links úteis oficiais.": "Découvrez le Cap-Vert : guide touristique, îles, culture, itinéraires, services publics, transports, santé, banques, télécommunications et liens officiels utiles."
});
Object.assign(extendedTranslations.es, {
  "Turismo e Guia de Viagem de Cabo Verde": "Turismo y guía de viaje de Cabo Verde",
  "Um lugar para começar: Cidade Velha, Santiago": "Un lugar para empezar: Cidade Velha, Santiago",
  "Explore o Pelourinho, a Rua Banana e o Forte Real de São Filipe, respeitando o património e as regras de visita.": "Explore la picota, Rua Banana y el Fuerte Real de São Filipe, respetando el patrimonio y las normas de visita.",
  "Informação geral de apoio ao viajante. Regras de entrada, horários, contactos, disponibilidade de serviços e condições de segurança podem mudar. Confirme sempre com entidades oficiais, transportadoras e prestadores antes de viajar ou reservar.": "Información general para viajeros. Las normas de entrada, horarios, contactos, disponibilidad de servicios y condiciones de seguridad pueden cambiar. Confirme siempre con organismos oficiales, transportistas y proveedores antes de viajar o reservar.",
  "Descubra Cabo Verde: guia turístico, ilhas, cultura, roteiros, serviços públicos, transportes, saúde, bancos, telecomunicações e links úteis oficiais.": "Descubra Cabo Verde: guía turística, islas, cultura, itinerarios, servicios públicos, transporte, salud, bancos, telecomunicaciones y enlaces oficiales útiles."
});

Object.assign(extendedTranslations.en, {
  "10 ilhas": "10 islands",
  "Dois grupos: Barlavento e Sotavento": "Two groups: Barlavento and Sotavento",
  "Património Mundial da UNESCO": "UNESCO World Heritage Site",
  "Altitude do Pico do Fogo": "Pico do Fogo elevation",
  "Hospitalidade e acolhimento cabo-verdiano": "Cabo Verdean hospitality and warm welcome",
  "Eugénio Tavares, Baltasar Lopes da Silva, Manuel Lopes, Orlanda Amarílis, Arménio Vieira, Germano Almeida e Dina Salústio, entre muitas outras vozes, marcaram a literatura cabo-verdiana.": "Eugénio Tavares, Baltasar Lopes da Silva, Manuel Lopes, Orlanda Amarílis, Arménio Vieira, Germano Almeida and Dina Salústio, among many other voices, have shaped Cabo Verdean literature.",
  "Consultar lista oficial de países isentos de visto ↗": "Check the official visa-exemption list ↗",
  "Portal EASE — pré-registo e TSA ↗": "EASE portal — pre-registration and TSA ↗",
  "Banco de Cabo Verde — câmbios oficiais ↗": "Bank of Cabo Verde — official exchange rates ↗",
  "ERIS — Entidade Reguladora Independente da Saúde ↗": "ERIS — Independent Health Regulatory Authority ↗",
  "Proteção Civil ↗": "Civil Protection ↗"
});
Object.assign(extendedTranslations.fr, {
  "10 ilhas": "10 îles",
  "Dois grupos: Barlavento e Sotavento": "Deux groupes : Barlavento et Sotavento",
  "Património Mundial da UNESCO": "Patrimoine mondial de l’UNESCO",
  "Altitude do Pico do Fogo": "Altitude du Pico do Fogo",
  "Hospitalidade e acolhimento cabo-verdiano": "Hospitalité et accueil cap-verdiens",
  "Eugénio Tavares, Baltasar Lopes da Silva, Manuel Lopes, Orlanda Amarílis, Arménio Vieira, Germano Almeida e Dina Salústio, entre muitas outras vozes, marcaram a literatura cabo-verdiana.": "Eugénio Tavares, Baltasar Lopes da Silva, Manuel Lopes, Orlanda Amarílis, Arménio Vieira, Germano Almeida et Dina Salústio, parmi de nombreuses autres voix, ont marqué la littérature cap-verdienne.",
  "Consultar lista oficial de países isentos de visto ↗": "Consulter la liste officielle des exemptions de visa ↗",
  "Portal EASE — pré-registo e TSA ↗": "Portail EASE — pré-enregistrement et TSA ↗",
  "Banco de Cabo Verde — câmbios oficiais ↗": "Banque du Cap-Vert — taux de change officiels ↗",
  "ERIS — Entidade Reguladora Independente da Saúde ↗": "ERIS — Autorité indépendante de régulation de la santé ↗",
  "Proteção Civil ↗": "Protection civile ↗"
});
Object.assign(extendedTranslations.es, {
  "10 ilhas": "10 islas",
  "Dois grupos: Barlavento e Sotavento": "Dos grupos: Barlavento y Sotavento",
  "Património Mundial da UNESCO": "Patrimonio Mundial de la UNESCO",
  "Altitude do Pico do Fogo": "Altitud del Pico do Fogo",
  "Hospitalidade e acolhimento cabo-verdiano": "Hospitalidad y acogida caboverdianas",
  "Eugénio Tavares, Baltasar Lopes da Silva, Manuel Lopes, Orlanda Amarílis, Arménio Vieira, Germano Almeida e Dina Salústio, entre muitas outras vozes, marcaram a literatura cabo-verdiana.": "Eugénio Tavares, Baltasar Lopes da Silva, Manuel Lopes, Orlanda Amarílis, Arménio Vieira, Germano Almeida y Dina Salústio, entre muchas otras voces, han marcado la literatura caboverdiana.",
  "Consultar lista oficial de países isentos de visto ↗": "Consultar la lista oficial de países exentos de visado ↗",
  "Portal EASE — pré-registo e TSA ↗": "Portal EASE — prerregistro y TSA ↗",
  "Banco de Cabo Verde — câmbios oficiais ↗": "Banco de Cabo Verde — tipos de cambio oficiales ↗",
  "ERIS — Entidade Reguladora Independente da Saúde ↗": "ERIS — Autoridad Reguladora Independiente de Salud ↗",
  "Proteção Civil ↗": "Protección Civil ↗"
});
export default function TourismGuide({onExplore,onPublish,language}:Props) {
  const tr = (value:string) => language === "pt" ? value : (extendedTranslations[language]?.[value] || translations[language]?.[value] || value);
  const [active,setActive] = useState<string>("overview");
  const [openFaq,setOpenFaq] = useState<number>(0);
  const current = tr(tabs.find(t=>t[0]===active)?.[1] ?? "Guia de Cabo Verde");
  useEffect(()=>{
    document.title = current + " | " + tr("Turismo e Guia de Viagem de Cabo Verde") + " — CaboVerde Conecta";
    let desc = document.querySelector('meta[name="description"]');
    if(!desc){ desc=document.createElement("meta"); desc.setAttribute("name","description"); document.head.appendChild(desc); }
    desc.setAttribute("content",tr("Descubra Cabo Verde: guia turístico, ilhas, cultura, roteiros, serviços públicos, transportes, saúde, bancos, telecomunicações e links úteis oficiais."));
    return ()=>{ document.title="CaboVerde Conecta | O mercado digital de Cabo Verde"; };
  },[current,language]);
  const action = (category:string) => onExplore(category);
  const btn:React.CSSProperties={border:"1px solid rgba(148,163,184,.35)",borderRadius:999,padding:".7rem 1rem",fontWeight:800,cursor:"pointer",background:"#17243A",color:"#F8FAFC"};
  const card:React.CSSProperties={background:"linear-gradient(145deg,#17243A,#111C2E)",border:"1px solid rgba(148,163,184,.24)",borderRadius:18,padding:"1rem",minWidth:0};
  return <div style={{color:"#F8FAFC"}}>
    <section style={{borderRadius:24,padding:"clamp(1.25rem,4vw,2.5rem)",background:"radial-gradient(circle at 90% 10%,rgba(16,185,129,.22),transparent 35%),linear-gradient(125deg,#15243A,#0D1728 72%)",border:"1px solid rgba(148,163,184,.28)",marginBottom:"1.2rem"}}>
      <div style={{color:"#6EE7B7",fontSize:".75rem",fontWeight:900,letterSpacing:".16em",textTransform:"uppercase"}}>{tr("CABOVERDE CONECTA · TURISMO & VIAGEM")}</div>
      <h1 style={{fontSize:"clamp(2rem,6vw,3.4rem)",lineHeight:1.05,letterSpacing:"-.045em",margin:".65rem 0",fontWeight:900}}>Descubra Cabo Verde. <span style={{color:"#6EE7B7"}}>{tr("Conecte-se às ilhas.")}</span></h1>
      <p style={{color:"#D4DFEC",maxWidth:780,lineHeight:1.7,fontSize:"1.02rem",margin:"0 0 1.2rem"}}>{tr("Um guia para conhecer a história, as pessoas, a cultura e as paisagens do arquipélago — e encontrar alojamento, transporte e experiências anunciadas no nosso portal.")}</p>
      <div style={{display:"flex",gap:".65rem",flexWrap:"wrap"}}>
        <button style={{...btn,background:"#10B981",borderColor:"#6EE7B7",color:"#052E27"}} onClick={()=>action("Hospedagem")}>{tr("Encontrar alojamento")}</button>
        <button style={btn} onClick={()=>action("Serviços")}>{tr("Transfers & passeios")}</button>
        <button style={btn} onClick={onPublish}>{tr("Divulgar um serviço turístico")}</button>
      </div>
    </section>
    <nav aria-label="Secções do guia de turismo" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,190px),1fr))",gap:".65rem",padding:".25rem 0 1.15rem",alignItems:"stretch"}}>
      {tabs.map(([key,label,icon])=><button key={key} onClick={()=>{setActive(key);document.getElementById("tourism-content")?.scrollIntoView({behavior:"smooth",block:"start"});}} aria-current={active===key?"page":undefined} style={{display:"flex",alignItems:"center",justifyContent:"flex-start",gap:".75rem",minWidth:0,minHeight:58,padding:".8rem .95rem",borderRadius:14,border:active===key?"2px solid #A7F3D0":"1px solid rgba(148,163,184,.38)",background:active===key?"linear-gradient(135deg,#34D399,#10B981)":"linear-gradient(145deg,#1B2B43,#142238)",color:active===key?"#052E27":"#F8FAFC",fontWeight:850,fontSize:".94rem",lineHeight:1.25,textAlign:"left",whiteSpace:"normal",overflowWrap:"anywhere",cursor:"pointer",boxShadow:active===key?"0 7px 18px rgba(16,185,129,.2)":"0 2px 7px rgba(0,0,0,.12)",transition:"background .18s ease,border-color .18s ease,box-shadow .18s ease"}}><span aria-hidden="true" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",flex:"0 0 1.65rem",width:"1.65rem",height:"1.65rem",borderRadius:8,background:active===key?"rgba(5,46,39,.12)":"rgba(110,231,183,.12)",color:active===key?"#064E3B":"#6EE7B7",fontSize:"1.05rem",fontWeight:900}}>{icon}</span><span style={{minWidth:0}}>{tr(label)}</span></button>)}
    </nav>
    <section id="tourism-content" style={{...card,padding:"clamp(1rem,3vw,1.6rem)"}}>
      {active==="overview"&&<><h2 style={{fontSize:"1.8rem",marginTop:0}}>{tr("Guia de viagem de Cabo Verde")}</h2><p style={{color:"#CBD5E1",lineHeight:1.75}}>{tr("Dez ilhas vulcânicas no Atlântico, uma identidade crioula singular e uma diversidade de experiências que vai das praias de areia clara aos trilhos de montanha. Este guia ajuda a preparar a visita e a descobrir oportunidades locais.")}</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:".8rem",marginTop:"1rem"}}>{[["10 ilhas","Dois grupos: Barlavento e Sotavento"],["Cidade Velha","Património Mundial da UNESCO"],["2.829 m","Altitude do Pico do Fogo"],["Morabeza","Hospitalidade e acolhimento cabo-verdiano"]].map(([a,b])=><div key={a} className="tourism-info-card" style={{...card,background:"#0F1B2D"}}><strong style={{fontSize:"1.45rem",color:"#6EE7B7"}}>{tr(a)}</strong><p style={{margin:".3rem 0 0",color:"#CBD5E1"}}>{tr(b)}</p></div>)}</div><h3>{tr("Comece a planear")}</h3><div style={{display:"flex",gap:".6rem",flexWrap:"wrap"}}><button style={btn} onClick={()=>setActive("islands")}>{tr("Conhecer as ilhas")}</button><button style={btn} onClick={()=>setActive("routes")}>{tr("Ver roteiros")}</button><button style={btn} onClick={()=>setActive("practical")}>{tr("Preparar a viagem")}</button></div></>}
      {active==="history"&&<><h2 style={{marginTop:0}}>{tr("História de Cabo Verde")}</h2><p style={{lineHeight:1.8,color:"#D4DFEC"}}>{tr("A história documentada do arquipélago começa na segunda metade do século XV, com a chegada de navegadores ao serviço da Coroa portuguesa. As ilhas encontravam-se sem população permanente conhecida e o povoamento iniciou-se em Santiago, com destaque para Ribeira Grande, hoje Cidade Velha — um dos primeiros centros urbanos coloniais europeus nos trópicos.")}</p><p style={{lineHeight:1.8,color:"#D4DFEC"}}>{tr("A posição atlântica transformou Cabo Verde num ponto estratégico das rotas marítimas e do comércio transatlântico, incluindo o tráfico de pessoas escravizadas. Do encontro forçado e continuado de povos africanos e europeus nasceu uma sociedade crioula, com língua, música e identidade próprias. A seca, a emigração e a ligação à diáspora marcaram profundamente a história das ilhas.")}</p><p style={{lineHeight:1.8,color:"#D4DFEC"}}>{tr("No século XX, a luta anticolonial, associada a Amílcar Cabral e ao PAIGC, conduziu à independência em 5 de julho de 1975. Em 1991 ocorreu a transição para o pluralismo político e a democracia multipartidária.")}</p><div className="tourism-info-card" style={card}><strong>{tr("Um lugar para começar: Cidade Velha, Santiago")}</strong><p style={{color:"#CBD5E1"}}>{tr("Explore o Pelourinho, a Rua Banana e o Forte Real de São Filipe, respeitando o património e as regras de visita.")}</p></div></>}
      {active==="islands"&&<><h2 style={{marginTop:0}}>{tr("As dez ilhas de Cabo Verde")}</h2><p style={{color:"#CBD5E1"}}>{tr("O arquipélago divide-se em Barlavento, a norte, e Sotavento, a sul. Santa Luzia é desabitada e protegida.")}</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:".7rem"}}>{islands.map(([name,group,desc])=><article key={name} className="tourism-info-card" style={card}><span style={{color:"#6EE7B7",fontSize:".72rem",fontWeight:900,textTransform:"uppercase"}}>{tr(group)}</span><h3 style={{margin:".35rem 0"}}>{name}</h3><p style={{color:"#CBD5E1",lineHeight:1.55,margin:0}}>{tr(desc)}</p><button style={{...btn,marginTop:".8rem"}} onClick={()=>action("Hospedagem")}>{tr("Ver alojamento")}</button></article>)}</div></>}
      {active==="culture"&&<><h2 style={{marginTop:0}}>{tr("Cultura, tradições e literatura")}</h2><p style={{lineHeight:1.75,color:"#D4DFEC"}}>{tr("A cultura cabo-verdiana cruza raízes africanas e europeias e manifesta-se na morabeza, nas festas populares, no artesanato, na dança, na oralidade e na literatura.")}</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:".8rem"}}><div className="tourism-info-card" style={card}><h3>{tr("Festas e expressões")}</h3><p style={{color:"#CBD5E1"}}>{tr("Carnaval do Mindelo, Festival da Baía das Gatas, festas de São João e São Filipe, batuque e manifestações artísticas contemporâneas. Datas e programas variam todos os anos.")}</p></div><div style={card}><h3>{tr("Literatura")}</h3><p style={{color:"#CBD5E1"}}>{tr("Eugénio Tavares, Baltasar Lopes da Silva, Manuel Lopes, Orlanda Amarílis, Arménio Vieira, Germano Almeida e Dina Salústio, entre muitas outras vozes, marcaram a literatura cabo-verdiana.")}</p></div></div></>}
      {active==="food"&&<><h2 style={{marginTop:0}}>{tr("Gastronomia cabo-verdiana")}</h2><p style={{lineHeight:1.75,color:"#D4DFEC"}}>{tr("A cozinha das ilhas combina produtos do mar e da terra: milho, feijão, mandioca, batata, banana, peixe fresco e mariscos, preparados com receitas e sabores que variam entre famílias e ilhas.")}</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:".8rem"}}>{[["Cachupa","O prato mais emblemático, preparado lentamente com milho, feijão e, conforme a receita, carne ou peixe e legumes."],["Peixe e mariscos","Peixe grelhado ou frito, lagosta, moreia e pastéis de peixe — sempre de acordo com a disponibilidade local."],["Xerém, cuscuz e doces","Preparações tradicionais à base de milho, mandioca e outros ingredientes locais."],["Grogue e pontche","Bebidas tradicionais; o grogue é uma aguardente de cana. Consumo apenas por adultos e com moderação."]].map(([a,b])=><div key={a} className="tourism-info-card" style={card}><h3>{a}</h3><p style={{color:"#CBD5E1"}}>{b}</p></div>)}</div><button style={{...btn,marginTop:"1rem"}} onClick={()=>action("Serviços")}>{tr("Descobrir restaurantes e experiências")}</button></>}
      {active==="music"&&<><h2 style={{marginTop:0}}>{tr("Música e desporto")}</h2><h3>{tr("A música das ilhas")}</h3><p style={{lineHeight:1.75,color:"#D4DFEC"}}>Morna, coladeira, funaná e batuque acompanham a vida quotidiana e a memória da diáspora. Cesária Évora, Bana, Ildo Lobo e Travadinha ajudaram a levar a música cabo-verdiana ao mundo.</p><h3>{tr("Desporto e natureza")}</h3><p style={{lineHeight:1.75,color:"#D4DFEC"}}>O futebol tem enorme importância social. Em 2026, a seleção masculina estreou-se no Campeonato do Mundo: terminou em segundo lugar no Grupo H, com três empates, e foi eliminada pela Argentina nos 16 avos de final após prolongamento. O litoral e os ventos também favorecem kitesurf, windsurf, mergulho, pesca desportiva e caminhadas.</p><p style={{color:"#94A3B8",fontSize:".85rem"}}>Consulte calendários e resultados desportivos em fontes oficiais, pois a informação muda com as competições.</p></>}
      {active==="places"&&<><h2 style={{marginTop:0}}>{tr("Principais pontos turísticos por ilha")}</h2><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:".8rem"}}>{places.map(([name,desc])=><article key={name} className="tourism-info-card" style={card}><h3 style={{marginTop:0}}>{name}</h3><p style={{color:"#CBD5E1",lineHeight:1.65}}>{tr(desc)}</p><button style={btn} onClick={()=>action("Serviços")}>{tr("Procurar guia ou passeio")}</button></article>)}</div></>}
      {active==="routes"&&<><h2 style={{marginTop:0}}>{tr("Roteiros recomendados")}</h2><p style={{color:"#CBD5E1"}}>{tr("Sugestões flexíveis. Confirme voos, ferries, condições meteorológicas, acessibilidade, guias e tempo de deslocação antes de reservar.")}</p>{routes.map((r,i)=><details key={r.title} open={i===0} className="tourism-info-card" style={{...card,marginBottom:".8rem"}}><summary style={{cursor:"pointer",fontWeight:900,fontSize:"1.08rem"}}>{tr(r.title)} <span style={{color:"#6EE7B7"}}>· {tr(r.duration)}</span></summary><p style={{color:"#CBD5E1"}}>{tr(r.profile)}</p><ol style={{paddingLeft:"1.25rem",color:"#D4DFEC",lineHeight:1.7}}>{r.days.map(d=><li key={d}>{tr(d)}</li>)}</ol><button style={btn} onClick={()=>action("Serviços")}>{tr("Encontrar transfers e guias")}</button></details>)}</>}
      {active==="practical"&&<><h2 style={{marginTop:0}}>{tr("Informações úteis antes de viajar")}</h2><div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",minWidth:280}}><tbody>{[["Entrada e visto","Verifique a sua nacionalidade na lista oficial de isenção. Pré-registo EASE obrigatório para viajantes estrangeiros; TSA quando aplicável."],["Passaporte","A validade exigida depende da situação e das regras aplicáveis. Confirme no Portal Único e junto da transportadora; não assuma uma regra universal de seis meses."],["Moeda","Escudo cabo-verdiano (CVE). Paridade fixa: 1 EUR = 110,265 CVE."],["Clima","Clima seco a semiárido; condições variam por ilha e estação. Consulte a previsão antes de trilhos e atividades no mar."],["Transportes entre ilhas","Avião e ferry. Horários e rotas mudam; confirme junto das operadoras."],["Línguas","Português oficial e Crioulo Cabo-verdiano no quotidiano."],["Telecomunicações","SIM/eSIM e Wi-Fi podem estar disponíveis; confirme pacotes e cobertura com a operadora."],["Eletricidade","Geralmente 220–230 V / 50 Hz; verifique a ficha e a tensão indicadas no carregador."]] .map(([a,b])=><tr key={a} style={{borderBottom:"1px solid rgba(148,163,184,.2)"}}><th scope="row" style={{textAlign:"left",padding:".85rem .6rem",verticalAlign:"top",color:"#6EE7B7",width:"32%"}}>{tr(a)}</th><td style={{padding:".85rem .6rem",color:"#D4DFEC",lineHeight:1.55}}>{tr(b)}</td></tr>)}</tbody></table></div><p style={{marginTop:"1rem"}}><a href="https://www.gov.cv/en/paises-isentos-de-visto-para-cabo-verde" target="_blank" rel="noreferrer" style={{color:"#6EE7B7",fontWeight:800}}>{tr("Consultar lista oficial de países isentos de visto ↗")}</a></p><p><a href="https://www.ease.gov.cv/" target="_blank" rel="noreferrer" style={{color:"#6EE7B7",fontWeight:800}}>{tr("Portal EASE — pré-registo e TSA ↗")}</a></p><p><a href="https://www.bcv.cv/pt/Paginas/Homepage.aspx" target="_blank" rel="noreferrer" style={{color:"#6EE7B7",fontWeight:800}}>{tr("Banco de Cabo Verde — câmbios oficiais ↗")}</a></p></>}
      {active==="emergency"&&<><h2 style={{marginTop:0}}>{tr("Emergências, saúde e farmácias")}</h2><div className="tourism-info-card tourism-alert-card" style={{...card,background:"#2A1C25",borderColor:"rgba(248,113,113,.45)"}}><strong style={{color:"#FCA5A5"}}>{tr("Em caso de emergência")}</strong><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:".8rem",marginTop:".65rem"}}>{[["Ambulância / assistência médica","130"],["Bombeiros","131"],["Polícia","132"],["Linha Verde de Proteção Civil","800 11 12"],["Número nacional de emergência previsto","112"]].map(([label,number])=><div key={number} style={{background:"rgba(15,23,42,.55)",border:"1px solid rgba(248,113,113,.25)",borderRadius:12,padding:".7rem"}}><div style={{color:"#FEE2E2",fontWeight:800,marginBottom:".45rem"}}>{tr(label)}</div><PhoneActions numbers={number} t={tr}/></div>)}</div><p style={{color:"#FEE2E2",fontSize:".85rem",lineHeight:1.5,marginBottom:0}}>{tr("O número 112 está previsto como número nacional de emergência. Se não conseguir completar a chamada, procure assistência local imediata.")}</p></div><p style={{color:"#CBD5E1",lineHeight:1.65}}>{tr("A disponibilidade dos serviços e os tempos de resposta podem variar. Tenha seguro de viagem e confirme a unidade de saúde mais próxima do seu alojamento.")}</p><h3>{tr("Unidades de saúde e contactos indicados para confirmação")}</h3><p style={{color:"#CBD5E1"}}>{tr("Os contactos abaixo foram reunidos como referência inicial e devem ser confirmados diretamente antes de serem usados. Em emergência, ligue para os números de emergência acima.")}</p><div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",minWidth:420}}><tbody>{[["Hospital Dr. Agostinho Neto","Praia, Santiago","+238 261 21 42"],["Hospital Baptista de Sousa","Mindelo, São Vicente","+238 231 18 79"],["Hospital Regional Dr. Ramiro Figueira","Sal","+238 241 11 30"],["Delegação de Saúde da Boa Vista","Boa Vista","+238 251 11 67"],["Clínica Espaço Saúde+","Praia","+238 263 80 90 / 988 86 86"],["Clínica Espaço Saúde+","Mindelo","+238 231 67 00 / 995 96 67"]] .map(([a,b,c])=><tr key={a+b} style={{borderBottom:"1px solid rgba(148,163,184,.2)"}}><td style={{padding:".7rem",color:"#F8FAFC",fontWeight:800}}>{a}</td><td style={{padding:".7rem",color:"#CBD5E1"}}>{b}</td><td style={{padding:".7rem"}}><PhoneActions numbers={c} t={tr}/></td></tr>)}</tbody></table></div><h3>{tr("Farmácias por localidade")}</h3><p style={{color:"#CBD5E1"}}>{tr("A escala de serviço muda. Confirme sempre a farmácia de plantão no próprio dia com a ERIS ou os serviços locais.")}</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:".6rem"}}>{[["Tarrafal (Santiago)","Farmácia Tarrafal","356 64 96 / 994 73 09"],["Santa Maria (Sal)","Farmácia Santa Maria","242 13 82 / 910 10 91"],["Ribeira Brava (São Nicolau)","Farmácia Gabi","235 11 73 / 993 47 75"],["Tarrafal (São Nicolau)","Farmácia Duarte Lopes","236 11 12 / 598 66 11"],["São Filipe (Fogo)","Farmácia Ficae","281 12 06 / 926 63 66"],["Mosteiros (Fogo)","Farmácia Ilda","283 20 76 / 956 11 57"],["Nova Sintra (Brava)","Farmácia Nova Sintra","285 13 09 / 592 30 46"],["Porto Inglês (Maio)","Farmácia Porto Inglês","255 15 81 / 974 40 66"],["Ribeira Grande (Santo Antão)","Farmácia São Lucas","221 13 10 / 981 58 24"]] .map(([a,b,c])=><div key={a} className="tourism-info-card" style={card}><strong>{a}</strong><p style={{margin:".3rem 0",color:"#CBD5E1"}}>{b}</p><PhoneActions numbers={c} t={tr}/></div>)}</div><p style={{marginTop:"1rem"}}><a href="https://eris.cv/" target="_blank" rel="noreferrer" style={{color:"#6EE7B7",fontWeight:800}}>{tr("ERIS — Entidade Reguladora Independente da Saúde ↗")}</a> · <a href="https://snpcb.cv/" target="_blank" rel="noreferrer" style={{color:"#6EE7B7",fontWeight:800}}>{tr("Proteção Civil ↗")}</a></p></>}
      {active==="links"&&<div className="info-directory"><h2 style={{marginTop:0}}>{tr("Links úteis de Cabo Verde")}</h2><p style={{color:"#CBD5E1",lineHeight:1.7}}>{tr("Um diretório de acesso rápido a serviços públicos, transportes e entidades importantes para residentes, visitantes, empresas e comunidade cabo-verdiana no estrangeiro. Os links encaminham para plataformas externas; compras, pedidos e pagamentos são realizados diretamente nos respetivos sites.")}</p>
      {[
        {title:"Bancos comerciais autorizados em Cabo Verde",items:[
          ["Banco BAI Cabo Verde","Contas, poupança, crédito, cartões e banca digital.","https://www.bancobai.cv/","Banco comercial","+238 260 23 00"],
          ["Banco Caboverdiano de Negócios (BCN)","Serviços bancários para particulares e empresas.","https://www.bcn.cv/","Banco comercial","+238 260 49 20 / 800 11 20"],
          ["Banco Comercial do Atlântico (BCA)","Contas, crédito, cartões, serviços digitais e soluções empresariais.","https://www.bca.cv/","Banco comercial","+238 260 09 00"],
          ["BFI Bank","Serviços bancários e soluções financeiras.","https://www.bfibank.com/","Banco comercial","+238 260 40 90"],
          ["Caixa Económica de Cabo Verde","Banca para particulares, empresas, emigrantes e não residentes.","https://www.caixa.cv/","Banco comercial","+238 260 36 00"],
          ["Caixa Geral de Depósitos Cabo Verde (antigo Banco Interatlântico)","Instituição bancária anteriormente denominada Banco Interatlântico; consulte o portal institucional.","https://www.bi.cv/","Banco comercial","+238 261 40 08"],
          ["Ecobank Cabo Verde","Serviços bancários e soluções para clientes particulares e empresas.","https://www.ecobank.com/cv/personal-banking/countries","Banco comercial","+238 260 36 60","ecobankcv@ecobank.com"],
          ["Intercontinental Investment Bank (IIB)","Serviços bancários e financeiros em Cabo Verde.","https://www.iibanks.com/westafrica/","Banco comercial","+238 260 26 26","geral@iibanks.com"]
        ]},
        {title:"Regulação, pagamentos e mercado financeiro",items:[
          ["Banco de Cabo Verde (BCV)","Banco central, supervisão bancária, câmbios e proteção do consumidor financeiro.","https://www.bcv.cv/","Banco central e regulador"],
          ["SISP / Vinti4","Sistemas interbancários e pagamentos eletrónicos em Cabo Verde.","https://www.sisp.cv/","Pagamentos","+238 262 63 10 / 800 24 24"],
          ["Bolsa de Valores de Cabo Verde","Mercado de capitais, emitentes e informação sobre investimentos.","https://www.bvc.cv/","Mercado de capitais"],
          ["Pró-Garante","Garantias para facilitar o acesso ao financiamento das empresas.","https://progarante.cv/","Apoio empresarial","+238 333 80 12 / 333 80 65"]
        ]},
        {title:"Empresas nacionais, energia e telecomunicações",items:[
          ["CVTelecom","Telecomunicações, internet e soluções de conectividade.","https://www.cvtelecom.cv/","Telecomunicações","+238 800 10 10"],
          ["Unitel T+","Serviços móveis, internet e comunicações.","https://uniteltmais.cv/","Telecomunicações","+238 330 30 30 / 555"],
          ["Electra","Serviços de eletricidade e água, informação e apoio ao cliente.","https://www.electra.cv/","Energia e serviços","+238 800 51 11"],
          ["ENACOL","Combustíveis, lubrificantes e serviços energéticos.","https://www.enacol.cv/","Energia e combustíveis","+238 260 90 30"],
          ["Garantia Seguros","Seguros para particulares e empresas.","https://www.garantia.cv/","Seguros","+238 260 86 00"],
          ["Impar Seguros","Soluções de seguros para pessoas e empresas.","https://www.impar.cv/","Seguros","+238 261 37 65 / 261 14 05 / 261 42 70","comercial@impar.cv"]
        ]},
        {title:"Transportes, viagens e mobilidade",items:[
          ["Portal Único GOV.CV","Serviços públicos digitais, documentos, transportes, vistos e serviços para empresas.","https://govt.cv/","Oficial",null,"servicosonline@gov.cv"],
          ["Cabo Verde Airlines","Informações e reservas de voos internacionais.","https://www.caboverdeairlines.com/","Companhia aérea"],
          ["CVsky","Informações e reservas de ligações aéreas domésticas.","https://www.cvsky.cv/","Companhia aérea","+238 808 20 26","customer@cvskyairways.cv"],
          ["CV Interilhas","Rotas, horários e bilhetes de barco entre ilhas.","https://www.cvinterilhas.cv/","Operador marítimo","+238 350 03 30","info@cvinterilhas.cv"],
          ["Cabo Verde Airports","Aeroportos, informação aos passageiros e companhias aéreas.","https://www.caboverde-airports.cv/","Infraestrutura aeroportuária"],
          ["ENAPOR","Portos de Cabo Verde e informação portuária.","https://www.enapor.cv/","Autoridade portuária","+238 230 75 00 / 260 90 60"]
        ]},
        {title:"Estado, documentos e comunidade",items:[
          ["Portal Consular","Serviços consulares, passaportes, registos e agendamentos para a diáspora.","https://portalconsular.mnec.gov.cv/","Oficial"],
          ["INPS","Segurança social, contribuições, prestações e informação aos beneficiários.","https://inps.cv/","Instituição pública","+238 260 91 57 / 800 20 08"],
          ["Direção Nacional de Receitas do Estado","Informações fiscais e serviços de receitas do Estado.","https://www.dnre.gov.cv/","Instituição pública","+238 800 66 66 / 261 77 58 / 261 77 59"],
          ["NOSI","Tecnologias e serviços digitais da administração pública.","https://www.nosi.cv/","Entidade pública","+238 333 62 66 / 333 62 73"]
        ]},
        {title:"Serviços essenciais e utilidades",items:[
          ["Electra","Eletricidade e água: serviços e informações aos clientes.","https://www.electra.cv/","Empresa de serviços","+238 800 51 11"],
          ["Águas de Santiago","Serviços de abastecimento de água na região de Santiago.","https://www.ads.cv/","Empresa de serviços"],
          ["Correios de Cabo Verde","Serviços postais e informação sobre envios.","https://www.correios.cv/","Empresa pública","+238 800 10 09","contactcenter@correios.cv"],
          ["CVTelecom","Telecomunicações e serviços de conectividade.","https://www.cvtelecom.cv/","Operador de telecomunicações"]
        ]},
        {title:"Saúde, segurança e informação",items:[
          ["ERIS","Regulação e informação sobre saúde, medicamentos e segurança sanitária.","https://eris.cv/","Regulador","+238 262 64 10 / 262 24 53 / 231 30 00"],
          ["Proteção Civil e Bombeiros","Alertas, prevenção, informação de risco e emergência.","https://snpcb.cv/","Oficial"],
          ["INMG","Meteorologia, clima e informação meteorológica.","https://www.inmg.gov.cv/","Instituição pública","+238 241 16 58 / 241 12 76"],
          ["Instituto Nacional de Estatística","Estatísticas oficiais e indicadores de Cabo Verde.","https://ine.cv/","Instituição pública","+238 333 65 20"]
        ]},
        {title:"Economia, finanças e conhecimento",items:[
          ["Banco de Cabo Verde","Banco central, câmbios, supervisão e informação financeira.","https://www.bcv.cv/","Banco central"],
          ["Bolsa de Valores de Cabo Verde","Mercado de capitais e informação sobre investimentos.","https://www.bvc.cv/","Instituição financeira","+238 260 30 30 / 260 30 31 / 260 30 32"],
          ["Universidade de Cabo Verde","Informações académicas, cursos e candidaturas.","https://www.unicv.edu.cv/","Universidade pública","+238 334 02 00"],
          ["TechPark Cabo Verde","Ecossistema tecnológico, inovação e oportunidades.","https://techpark.cv/","Inovação e tecnologia"],
          ["RTC — Rádio e Televisão Cabo-verdiana","Notícias, rádio e televisão pública.","https://rtc.cv/","Comunicação social","+238 260 52 00 / 260 52 50 / 260 52 58","comercial@rtc.cv"],
          ["Inforpress","Agência Cabo-verdiana de Notícias.","https://inforpress.cv/","Agência de notícias"]
        ]}
      ].map(group=><div key={group.title} className="info-directory-group" style={{marginTop:"1.25rem"}}><h3 style={{color:"#6EE7B7",fontSize:"1.12rem",marginBottom:".7rem"}}>{tr(group.title)}</h3><div className="info-directory-grid" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,245px),1fr))",gap:".7rem"}}>{group.items.map(([name,description,url,type,phone,email])=><article key={name} className="info-directory-card" style={{...card,background:"#101D30",display:"flex",flexDirection:"column",gap:".45rem"}}><div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:".5rem",flexWrap:"wrap"}}><strong style={{fontSize:"1rem"}}>{name}</strong><span style={{fontSize:".68rem",fontWeight:850,color:"#A7F3D0",background:"rgba(16,185,129,.12)",border:"1px solid rgba(52,211,153,.25)",padding:".2rem .45rem",borderRadius:999}}>{tr(type)}</span></div><p style={{color:"#CBD5E1",fontSize:".88rem",lineHeight:1.55,margin:"0 0 .2rem"}}>{tr(description)}</p>{phone&&<div className="info-directory-phone" style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:".35rem",paddingTop:".1rem"}}><span style={{fontSize:".72rem",fontWeight:800,color:"#A7F3D0"}}>{tr("Telefone:")}</span><PhoneActions numbers={phone} t={tr}/></div>}{email&&<div className="info-directory-email" style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:".4rem",fontSize:".8rem",color:"#D4DFEC"}}><strong style={{color:"#A7F3D0"}}>{tr("Email:")}</strong><a href={`mailto:${email}`} style={{color:"#E2E8F0",textDecoration:"underline",overflowWrap:"anywhere"}}>{email}</a></div>}<div className="info-directory-actions"><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} Cabo Verde`)}`} target="_blank" rel="noopener noreferrer" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",minHeight:36,padding:".45rem .7rem",borderRadius:10,background:"#1E293B",border:"1px solid rgba(148,163,184,.45)",color:"#F8FAFC",fontWeight:800,fontSize:".8rem",textDecoration:"none"}}>{tr("Ver no mapa ↗")}</a><a href={url} target="_blank" rel="noopener noreferrer" style={{marginTop:"auto",display:"inline-flex",alignItems:"center",justifyContent:"center",minHeight:40,padding:".55rem .75rem",borderRadius:10,background:"#0F766E",border:"1px solid #34D399",color:"#ECFDF5",fontWeight:850,fontSize:".84rem",textDecoration:"none"}}>{tr("Aceder ao site ↗")}</a></div></article>)}</div></div>)}
      <div className="tourism-info-card" style={{...card,marginTop:"1.2rem",background:"#102B2A",borderColor:"rgba(52,211,153,.35)"}}><strong style={{color:"#A7F3D0"}}>{tr("Informação sobre parcerias")}</strong><p style={{color:"#D4DFEC",lineHeight:1.65,marginBottom:0}}>{tr("Este diretório é independente e informativo. A presença de uma entidade não significa que exista parceria, patrocínio ou relação comercial com o CaboVerde Conecta. No futuro, poderemos convidar estas organizações para parcerias, campanhas e condições especiais para os utilizadores, sempre mediante acordo formal.")}</p></div>
      <p style={{color:"#94A3B8",fontSize:".8rem",lineHeight:1.55,marginTop:".8rem"}}>{tr("Os endereços e serviços podem mudar. Confirme sempre que está no domínio correto da entidade antes de fornecer dados pessoais ou efetuar pagamentos. Alguns endereços empresariais podem exigir confirmação adicional antes da publicação definitiva.")}</p></div>}
      {active==="faq"&&<><h2 style={{marginTop:0}}>{tr("Perguntas frequentes para turistas")}</h2>{faqs.map(([q,a],i)=><div key={q} style={{borderBottom:"1px solid rgba(148,163,184,.22)",padding:".85rem 0"}}><button onClick={()=>setOpenFaq(openFaq===i?-1:i)} aria-expanded={openFaq===i} style={{display:"flex",justifyContent:"space-between",gap:"1rem",width:"100%",textAlign:"left",border:0,background:"transparent",color:"#F8FAFC",fontWeight:850,fontSize:"1rem",cursor:"pointer",padding:".25rem 0"}}>{tr(q)}<span style={{color:"#6EE7B7"}}>{openFaq===i?"−":"+"}</span></button>{openFaq===i&&<p style={{color:"#CBD5E1",lineHeight:1.7,margin:".55rem 0 .2rem"}}>{tr(a)}</p>}</div>)}</>}
    </section>
    <section style={{...card,marginTop:"1rem",display:"flex",gap:"1rem",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",background:"linear-gradient(110deg,#153B38,#17243A)"}}>
      <div><h2 style={{margin:"0 0 .35rem"}}>{tr("A sua viagem começa com uma conexão.")}</h2><p style={{margin:0,color:"#D4DFEC"}}>{tr("Encontre alojamentos, transfers, viaturas, guias e experiências anunciados no CaboVerde Conecta.")}</p></div>
      <div style={{display:"flex",gap:".55rem",flexWrap:"wrap"}}><button style={{...btn,background:"#10B981",color:"#052E27",borderColor:"#A7F3D0"}} onClick={()=>action("Hospedagem")}>{tr("Ver alojamentos")}</button><button style={btn} onClick={()=>action("Serviços")}>{tr("Ver serviços")}</button></div>
    </section>
    <p style={{color:"#94A3B8",fontSize:".78rem",lineHeight:1.55,marginTop:"1rem"}}>{tr("Informação geral de apoio ao viajante. Regras de entrada, horários, contactos, disponibilidade de serviços e condições de segurança podem mudar. Confirme sempre com entidades oficiais, transportadoras e prestadores antes de viajar ou reservar.")}</p>
  </div>;
}
