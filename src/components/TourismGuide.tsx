import React, { useEffect, useState } from "react";

type Props = {
  onExplore: (category: string) => void;
  onPublish: () => void;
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

function PhoneActions({numbers}:{numbers:string}) {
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
        <button type="button" style={{...actionButton,background:"#1E293B",color:"#F8FAFC"}} onClick={async()=>{try{await navigator.clipboard.writeText(phone);setCopied(phone);window.setTimeout(()=>setCopied(current=>current===phone?"":current),1800);}catch{setCopied("erro");}}} aria-label={`Copiar número ${phone}`}>{copied===phone?"Copiado ✓":"Copiar"}</button>
        <a href={`tel:${phone}`} style={{...actionButton,background:"#065F46",borderColor:"#34D399",color:"#ECFDF5"}} aria-label={`Ligar para ${phone}`}>Ligar</a>
      </span>;
    })}
  </div>;
}

export default function TourismGuide({onExplore,onPublish}:Props) {
  const [active,setActive] = useState<string>("overview");
  const [openFaq,setOpenFaq] = useState<number>(0);
  const current = tabs.find(t=>t[0]===active)?.[1] ?? "Guia de Cabo Verde";
  useEffect(()=>{
    document.title = current + " | Turismo e Guia de Viagem de Cabo Verde — CaboVerde Conecta";
    let desc = document.querySelector('meta[name="description"]');
    if(!desc){ desc=document.createElement("meta"); desc.setAttribute("name","description"); document.head.appendChild(desc); }
    desc.setAttribute("content","Descubra Cabo Verde: guia turístico, ilhas, cultura, roteiros, serviços públicos, transportes, saúde, bancos, telecomunicações e links úteis oficiais.");
    return ()=>{ document.title="CaboVerde Conecta | O mercado digital de Cabo Verde"; };
  },[current]);
  const action = (category:string) => onExplore(category);
  const btn:React.CSSProperties={border:"1px solid rgba(148,163,184,.35)",borderRadius:999,padding:".7rem 1rem",fontWeight:800,cursor:"pointer",background:"#17243A",color:"#F8FAFC"};
  const card:React.CSSProperties={background:"linear-gradient(145deg,#17243A,#111C2E)",border:"1px solid rgba(148,163,184,.24)",borderRadius:18,padding:"1rem",minWidth:0};
  return <div style={{color:"#F8FAFC"}}>
    <section style={{borderRadius:24,padding:"clamp(1.25rem,4vw,2.5rem)",background:"radial-gradient(circle at 90% 10%,rgba(16,185,129,.22),transparent 35%),linear-gradient(125deg,#15243A,#0D1728 72%)",border:"1px solid rgba(148,163,184,.28)",marginBottom:"1.2rem"}}>
      <div style={{color:"#6EE7B7",fontSize:".75rem",fontWeight:900,letterSpacing:".16em",textTransform:"uppercase"}}>CABOVERDE CONECTA · TURISMO & VIAGEM</div>
      <h1 style={{fontSize:"clamp(2rem,6vw,3.4rem)",lineHeight:1.05,letterSpacing:"-.045em",margin:".65rem 0",fontWeight:900}}>Descubra Cabo Verde. <span style={{color:"#6EE7B7"}}>Conecte-se às ilhas.</span></h1>
      <p style={{color:"#D4DFEC",maxWidth:780,lineHeight:1.7,fontSize:"1.02rem",margin:"0 0 1.2rem"}}>Um guia para conhecer a história, as pessoas, a cultura e as paisagens do arquipélago — e encontrar alojamento, transporte e experiências anunciadas no nosso portal.</p>
      <div style={{display:"flex",gap:".65rem",flexWrap:"wrap"}}>
        <button style={{...btn,background:"#10B981",borderColor:"#6EE7B7",color:"#052E27"}} onClick={()=>action("Hospedagem")}>Encontrar alojamento</button>
        <button style={btn} onClick={()=>action("Serviços")}>Transfers & passeios</button>
        <button style={btn} onClick={onPublish}>Divulgar um serviço turístico</button>
      </div>
    </section>
    <nav aria-label="Secções do guia de turismo" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,190px),1fr))",gap:".65rem",padding:".25rem 0 1.15rem",alignItems:"stretch"}}>
      {tabs.map(([key,label,icon])=><button key={key} onClick={()=>{setActive(key);document.getElementById("tourism-content")?.scrollIntoView({behavior:"smooth",block:"start"});}} aria-current={active===key?"page":undefined} style={{display:"flex",alignItems:"center",justifyContent:"flex-start",gap:".75rem",minWidth:0,minHeight:58,padding:".8rem .95rem",borderRadius:14,border:active===key?"2px solid #A7F3D0":"1px solid rgba(148,163,184,.38)",background:active===key?"linear-gradient(135deg,#34D399,#10B981)":"linear-gradient(145deg,#1B2B43,#142238)",color:active===key?"#052E27":"#F8FAFC",fontWeight:850,fontSize:".94rem",lineHeight:1.25,textAlign:"left",whiteSpace:"normal",overflowWrap:"anywhere",cursor:"pointer",boxShadow:active===key?"0 7px 18px rgba(16,185,129,.2)":"0 2px 7px rgba(0,0,0,.12)",transition:"background .18s ease,border-color .18s ease,box-shadow .18s ease"}}><span aria-hidden="true" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",flex:"0 0 1.65rem",width:"1.65rem",height:"1.65rem",borderRadius:8,background:active===key?"rgba(5,46,39,.12)":"rgba(110,231,183,.12)",color:active===key?"#064E3B":"#6EE7B7",fontSize:"1.05rem",fontWeight:900}}>{icon}</span><span style={{minWidth:0}}>{label}</span></button>)}
    </nav>
    <section id="tourism-content" style={{...card,padding:"clamp(1rem,3vw,1.6rem)"}}>
      {active==="overview"&&<><h2 style={{fontSize:"1.8rem",marginTop:0}}>Guia de viagem de Cabo Verde</h2><p style={{color:"#CBD5E1",lineHeight:1.75}}>Dez ilhas vulcânicas no Atlântico, uma identidade crioula singular e uma diversidade de experiências que vai das praias de areia clara aos trilhos de montanha. Este guia ajuda a preparar a visita e a descobrir oportunidades locais.</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:".8rem",marginTop:"1rem"}}>{[["10 ilhas","Dois grupos: Barlavento e Sotavento"],["Cidade Velha","Património Mundial da UNESCO"],["2.829 m","Altitude do Pico do Fogo"],["Morabeza","Hospitalidade e acolhimento cabo-verdiano"]].map(([a,b])=><div key={a} style={{...card,background:"#0F1B2D"}}><strong style={{fontSize:"1.45rem",color:"#6EE7B7"}}>{a}</strong><p style={{margin:".3rem 0 0",color:"#CBD5E1"}}>{b}</p></div>)}</div><h3>Comece a planear</h3><div style={{display:"flex",gap:".6rem",flexWrap:"wrap"}}><button style={btn} onClick={()=>setActive("islands")}>Conhecer as ilhas</button><button style={btn} onClick={()=>setActive("routes")}>Ver roteiros</button><button style={btn} onClick={()=>setActive("practical")}>Preparar a viagem</button></div></>}
      {active==="history"&&<><h2 style={{marginTop:0}}>História de Cabo Verde</h2><p style={{lineHeight:1.8,color:"#D4DFEC"}}>A história documentada do arquipélago começa na segunda metade do século XV, com a chegada de navegadores ao serviço da Coroa portuguesa. As ilhas encontravam-se sem população permanente conhecida e o povoamento iniciou-se em Santiago, com destaque para Ribeira Grande, hoje Cidade Velha — um dos primeiros centros urbanos coloniais europeus nos trópicos.</p><p style={{lineHeight:1.8,color:"#D4DFEC"}}>A posição atlântica transformou Cabo Verde num ponto estratégico das rotas marítimas e do comércio transatlântico, incluindo o tráfico de pessoas escravizadas. Do encontro forçado e continuado de povos africanos e europeus nasceu uma sociedade crioula, com língua, música e identidade próprias. A seca, a emigração e a ligação à diáspora marcaram profundamente a história das ilhas.</p><p style={{lineHeight:1.8,color:"#D4DFEC"}}>No século XX, a luta anticolonial, associada a Amílcar Cabral e ao PAIGC, conduziu à independência em 5 de julho de 1975. Em 1991 ocorreu a transição para o pluralismo político e a democracia multipartidária.</p><div style={card}><strong>Um lugar para começar: Cidade Velha, Santiago</strong><p style={{color:"#CBD5E1"}}>Explore o Pelourinho, a Rua Banana e o Forte Real de São Filipe, respeitando o património e as regras de visita.</p></div></>}
      {active==="islands"&&<><h2 style={{marginTop:0}}>As dez ilhas de Cabo Verde</h2><p style={{color:"#CBD5E1"}}>O arquipélago divide-se em Barlavento, a norte, e Sotavento, a sul. Santa Luzia é desabitada e protegida.</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:".7rem"}}>{islands.map(([name,group,desc])=><article key={name} style={card}><span style={{color:"#6EE7B7",fontSize:".72rem",fontWeight:900,textTransform:"uppercase"}}>{group}</span><h3 style={{margin:".35rem 0"}}>{name}</h3><p style={{color:"#CBD5E1",lineHeight:1.55,margin:0}}>{desc}</p><button style={{...btn,marginTop:".8rem"}} onClick={()=>action("Hospedagem")}>Ver alojamento</button></article>)}</div></>}
      {active==="culture"&&<><h2 style={{marginTop:0}}>Cultura, tradições e literatura</h2><p style={{lineHeight:1.75,color:"#D4DFEC"}}>A cultura cabo-verdiana cruza raízes africanas e europeias e manifesta-se na morabeza, nas festas populares, no artesanato, na dança, na oralidade e na literatura.</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:".8rem"}}><div style={card}><h3>Festas e expressões</h3><p style={{color:"#CBD5E1"}}>Carnaval do Mindelo, Festival da Baía das Gatas, festas de São João e São Filipe, batuque e manifestações artísticas contemporâneas. Datas e programas variam todos os anos.</p></div><div style={card}><h3>Literatura</h3><p style={{color:"#CBD5E1"}}>Eugénio Tavares, Baltasar Lopes da Silva, Manuel Lopes, Orlanda Amarílis, Arménio Vieira, Germano Almeida e Dina Salústio, entre muitas outras vozes, marcaram a literatura cabo-verdiana.</p></div></div></>}
      {active==="food"&&<><h2 style={{marginTop:0}}>Gastronomia cabo-verdiana</h2><p style={{lineHeight:1.75,color:"#D4DFEC"}}>A cozinha das ilhas combina produtos do mar e da terra: milho, feijão, mandioca, batata, banana, peixe fresco e mariscos, preparados com receitas e sabores que variam entre famílias e ilhas.</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:".8rem"}}>{[["Cachupa","O prato mais emblemático, preparado lentamente com milho, feijão e, conforme a receita, carne ou peixe e legumes."],["Peixe e mariscos","Peixe grelhado ou frito, lagosta, moreia e pastéis de peixe — sempre de acordo com a disponibilidade local."],["Xerém, cuscuz e doces","Preparações tradicionais à base de milho, mandioca e outros ingredientes locais."],["Grogue e pontche","Bebidas tradicionais; o grogue é uma aguardente de cana. Consumo apenas por adultos e com moderação."]].map(([a,b])=><div key={a} style={card}><h3>{a}</h3><p style={{color:"#CBD5E1"}}>{b}</p></div>)}</div><button style={{...btn,marginTop:"1rem"}} onClick={()=>action("Serviços")}>Descobrir restaurantes e experiências</button></>}
      {active==="music"&&<><h2 style={{marginTop:0}}>Música e desporto</h2><h3>A música das ilhas</h3><p style={{lineHeight:1.75,color:"#D4DFEC"}}>Morna, coladeira, funaná e batuque acompanham a vida quotidiana e a memória da diáspora. Cesária Évora, Bana, Ildo Lobo e Travadinha ajudaram a levar a música cabo-verdiana ao mundo.</p><h3>Desporto e natureza</h3><p style={{lineHeight:1.75,color:"#D4DFEC"}}>O futebol tem enorme importância social. Em 2026, a seleção masculina estreou-se no Campeonato do Mundo: terminou em segundo lugar no Grupo H, com três empates, e foi eliminada pela Argentina nos 16 avos de final após prolongamento. O litoral e os ventos também favorecem kitesurf, windsurf, mergulho, pesca desportiva e caminhadas.</p><p style={{color:"#94A3B8",fontSize:".85rem"}}>Consulte calendários e resultados desportivos em fontes oficiais, pois a informação muda com as competições.</p></>}
      {active==="places"&&<><h2 style={{marginTop:0}}>Principais pontos turísticos por ilha</h2><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:".8rem"}}>{places.map(([name,desc])=><article key={name} style={card}><h3 style={{marginTop:0}}>{name}</h3><p style={{color:"#CBD5E1",lineHeight:1.65}}>{desc}</p><button style={btn} onClick={()=>action("Serviços")}>Procurar guia ou passeio</button></article>)}</div></>}
      {active==="routes"&&<><h2 style={{marginTop:0}}>Roteiros recomendados</h2><p style={{color:"#CBD5E1"}}>Sugestões flexíveis. Confirme voos, ferries, condições meteorológicas, acessibilidade, guias e tempo de deslocação antes de reservar.</p>{routes.map((r,i)=><details key={r.title} open={i===0} style={{...card,marginBottom:".8rem"}}><summary style={{cursor:"pointer",fontWeight:900,fontSize:"1.08rem"}}>{r.title} <span style={{color:"#6EE7B7"}}>· {r.duration}</span></summary><p style={{color:"#CBD5E1"}}>{r.profile}</p><ol style={{paddingLeft:"1.25rem",color:"#D4DFEC",lineHeight:1.7}}>{r.days.map(d=><li key={d}>{d}</li>)}</ol><button style={btn} onClick={()=>action("Serviços")}>Encontrar transfers e guias</button></details>)}</>}
      {active==="practical"&&<><h2 style={{marginTop:0}}>Informações úteis antes de viajar</h2><div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",minWidth:280}}><tbody>{[["Entrada e visto","Verifique a sua nacionalidade na lista oficial de isenção. Pré-registo EASE obrigatório para viajantes estrangeiros; TSA quando aplicável."],["Passaporte","A validade exigida depende da situação e das regras aplicáveis. Confirme no Portal Único e junto da transportadora; não assuma uma regra universal de seis meses."],["Moeda","Escudo cabo-verdiano (CVE). Paridade fixa: 1 EUR = 110,265 CVE."],["Clima","Clima seco a semiárido; condições variam por ilha e estação. Consulte a previsão antes de trilhos e atividades no mar."],["Transportes entre ilhas","Avião e ferry. Horários e rotas mudam; confirme junto das operadoras."],["Línguas","Português oficial e Crioulo Cabo-verdiano no quotidiano."],["Telecomunicações","SIM/eSIM e Wi-Fi podem estar disponíveis; confirme pacotes e cobertura com a operadora."],["Eletricidade","Geralmente 220–230 V / 50 Hz; verifique a ficha e a tensão indicadas no carregador."]] .map(([a,b])=><tr key={a} style={{borderBottom:"1px solid rgba(148,163,184,.2)"}}><th scope="row" style={{textAlign:"left",padding:".85rem .6rem",verticalAlign:"top",color:"#6EE7B7",width:"32%"}}>{a}</th><td style={{padding:".85rem .6rem",color:"#D4DFEC",lineHeight:1.55}}>{b}</td></tr>)}</tbody></table></div><p style={{marginTop:"1rem"}}><a href="https://www.gov.cv/en/paises-isentos-de-visto-para-cabo-verde" target="_blank" rel="noreferrer" style={{color:"#6EE7B7",fontWeight:800}}>Consultar lista oficial de países isentos de visto ↗</a></p><p><a href="https://www.ease.gov.cv/" target="_blank" rel="noreferrer" style={{color:"#6EE7B7",fontWeight:800}}>Portal EASE — pré-registo e TSA ↗</a></p><p><a href="https://www.bcv.cv/pt/Paginas/Homepage.aspx" target="_blank" rel="noreferrer" style={{color:"#6EE7B7",fontWeight:800}}>Banco de Cabo Verde — câmbios oficiais ↗</a></p></>}
      {active==="emergency"&&<><h2 style={{marginTop:0}}>Emergências, saúde e farmácias</h2><div style={{...card,background:"#2A1C25",borderColor:"rgba(248,113,113,.45)"}}><strong style={{color:"#FCA5A5"}}>Em caso de emergência</strong><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:".8rem",marginTop:".65rem"}}>{[["Ambulância / assistência médica","130"],["Bombeiros","131"],["Polícia","132"],["Linha Verde de Proteção Civil","800 11 12"],["Número nacional de emergência previsto","112"]].map(([label,number])=><div key={number} style={{background:"rgba(15,23,42,.55)",border:"1px solid rgba(248,113,113,.25)",borderRadius:12,padding:".7rem"}}><div style={{color:"#FEE2E2",fontWeight:800,marginBottom:".45rem"}}>{label}</div><PhoneActions numbers={number}/></div>)}</div><p style={{color:"#FEE2E2",fontSize:".85rem",lineHeight:1.5,marginBottom:0}}>O número 112 está previsto como número nacional de emergência. Se não conseguir completar a chamada, procure assistência local imediata.</p></div><p style={{color:"#CBD5E1",lineHeight:1.65}}>A disponibilidade dos serviços e os tempos de resposta podem variar. Tenha seguro de viagem e confirme a unidade de saúde mais próxima do seu alojamento.</p><h3>Unidades de saúde e contactos indicados para confirmação</h3><p style={{color:"#CBD5E1"}}>Os contactos abaixo foram reunidos como referência inicial e devem ser confirmados diretamente antes de serem usados. Em emergência, ligue para os números de emergência acima.</p><div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",minWidth:420}}><tbody>{[["Hospital Dr. Agostinho Neto","Praia, Santiago","+238 261 21 42"],["Hospital Baptista de Sousa","Mindelo, São Vicente","+238 231 18 79"],["Hospital Regional Dr. Ramiro Figueira","Sal","+238 241 11 30"],["Delegação de Saúde da Boa Vista","Boa Vista","+238 251 11 67"],["Clínica Espaço Saúde+","Praia","+238 263 80 90 / 988 86 86"],["Clínica Espaço Saúde+","Mindelo","+238 231 67 00 / 995 96 67"]] .map(([a,b,c])=><tr key={a+b} style={{borderBottom:"1px solid rgba(148,163,184,.2)"}}><td style={{padding:".7rem",color:"#F8FAFC",fontWeight:800}}>{a}</td><td style={{padding:".7rem",color:"#CBD5E1"}}>{b}</td><td style={{padding:".7rem"}}><PhoneActions numbers={c}/></td></tr>)}</tbody></table></div><h3>Farmácias por localidade</h3><p style={{color:"#CBD5E1"}}>A escala de serviço muda. Confirme sempre a farmácia de plantão no próprio dia com a ERIS ou os serviços locais.</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:".6rem"}}>{[["Tarrafal (Santiago)","Farmácia Tarrafal","356 64 96 / 994 73 09"],["Santa Maria (Sal)","Farmácia Santa Maria","242 13 82 / 910 10 91"],["Ribeira Brava (São Nicolau)","Farmácia Gabi","235 11 73 / 993 47 75"],["Tarrafal (São Nicolau)","Farmácia Duarte Lopes","236 11 12 / 598 66 11"],["São Filipe (Fogo)","Farmácia Ficae","281 12 06 / 926 63 66"],["Mosteiros (Fogo)","Farmácia Ilda","283 20 76 / 956 11 57"],["Nova Sintra (Brava)","Farmácia Nova Sintra","285 13 09 / 592 30 46"],["Porto Inglês (Maio)","Farmácia Porto Inglês","255 15 81 / 974 40 66"],["Ribeira Grande (Santo Antão)","Farmácia São Lucas","221 13 10 / 981 58 24"]] .map(([a,b,c])=><div key={a} style={card}><strong>{a}</strong><p style={{margin:".3rem 0",color:"#CBD5E1"}}>{b}</p><PhoneActions numbers={c}/></div>)}</div><p style={{marginTop:"1rem"}}><a href="https://eris.cv/" target="_blank" rel="noreferrer" style={{color:"#6EE7B7",fontWeight:800}}>ERIS — Entidade Reguladora Independente da Saúde ↗</a> · <a href="https://snpcb.cv/" target="_blank" rel="noreferrer" style={{color:"#6EE7B7",fontWeight:800}}>Proteção Civil ↗</a></p></>}
      {active==="links"&&<><h2 style={{marginTop:0}}>Links úteis de Cabo Verde</h2><p style={{color:"#CBD5E1",lineHeight:1.7}}>Um diretório de acesso rápido a serviços públicos, transportes e entidades importantes para residentes, visitantes, empresas e comunidade cabo-verdiana no estrangeiro. Os links encaminham para plataformas externas; compras, pedidos e pagamentos são realizados diretamente nos respetivos sites.</p>
      {[
        {title:"Bancos comerciais autorizados em Cabo Verde",items:[
          ["Banco BAI Cabo Verde","Contas, poupança, crédito, cartões e banca digital.","https://www.bancobai.cv/","Banco comercial","+238 260 23 00"],
          ["Banco Caboverdiano de Negócios (BCN)","Serviços bancários para particulares e empresas.","https://www.bcn.cv/","Banco comercial"],
          ["Banco Comercial do Atlântico (BCA)","Contas, crédito, cartões, serviços digitais e soluções empresariais.","https://www.bca.cv/","Banco comercial","+238 260 09 00"],
          ["BFI Bank","Serviços bancários e soluções financeiras.","https://www.bfibank.com/","Banco comercial","+238 260 40 90"],
          ["Caixa Económica de Cabo Verde","Banca para particulares, empresas, emigrantes e não residentes.","https://www.caixa.cv/","Banco comercial","+238 260 36 00"],
          ["Caixa Geral de Depósitos Cabo Verde (antigo Banco Interatlântico)","Instituição bancária anteriormente denominada Banco Interatlântico; consulte o portal institucional.","https://www.bi.cv/","Banco comercial","+238 261 40 08"],
          ["Ecobank Cabo Verde","Serviços bancários e soluções para clientes particulares e empresas.","https://www.ecobank.com/cv/personal-banking/countries","Banco comercial"],
          ["Intercontinental Investment Bank (IIB)","Serviços bancários e financeiros em Cabo Verde.","https://www.iibanks.com/westafrica/","Banco comercial"]
        ]},
        {title:"Regulação, pagamentos e mercado financeiro",items:[
          ["Banco de Cabo Verde (BCV)","Banco central, supervisão bancária, câmbios e proteção do consumidor financeiro.","https://www.bcv.cv/","Banco central e regulador"],
          ["SISP / Vinti4","Sistemas interbancários e pagamentos eletrónicos em Cabo Verde.","https://www.sisp.cv/","Pagamentos","+238 262 63 10 / 800 24 24"],
          ["Bolsa de Valores de Cabo Verde","Mercado de capitais, emitentes e informação sobre investimentos.","https://www.bvc.cv/","Mercado de capitais"],
          ["Pró-Garante","Garantias para facilitar o acesso ao financiamento das empresas.","https://progarante.cv/","Apoio empresarial","+238 333 80 12 / 333 80 65"]
        ]},
        {title:"Empresas nacionais, energia e telecomunicações",items:[
          ["CVTelecom","Telecomunicações, internet e soluções de conectividade.","https://www.cvtelecom.cv/","Telecomunicações"],
          ["Unitel T+","Serviços móveis, internet e comunicações.","https://uniteltmais.cv/","Telecomunicações","+238 330 30 30 / 555"],
          ["Electra","Serviços de eletricidade e água, informação e apoio ao cliente.","https://www.electra.cv/","Energia e serviços"],
          ["ENACOL","Combustíveis, lubrificantes e serviços energéticos.","https://www.enacol.cv/","Energia e combustíveis","+238 260 90 30"],
          ["Garantia Seguros","Seguros para particulares e empresas.","https://www.garantia.cv/","Seguros","+238 260 86 00"],
          ["Impar Seguros","Soluções de seguros para pessoas e empresas.","https://www.impar.cv/","Seguros","+238 261 37 65 / 261 14 05 / 261 42 70"]
        ]},
        {title:"Transportes, viagens e mobilidade",items:[
          ["Portal Único GOV.CV","Serviços públicos digitais, documentos, transportes, vistos e serviços para empresas.","https://govt.cv/","Oficial"],
          ["Cabo Verde Airlines","Informações e reservas de voos internacionais.","https://www.caboverdeairlines.com/","Companhia aérea"],
          ["CVsky","Informações e reservas de ligações aéreas domésticas.","https://www.cvsky.cv/","Companhia aérea","+238 808 20 26"],
          ["CV Interilhas","Rotas, horários e bilhetes de barco entre ilhas.","https://www.cvinterilhas.cv/","Operador marítimo","+238 350 03 30"],
          ["Cabo Verde Airports","Aeroportos, informação aos passageiros e companhias aéreas.","https://www.caboverde-airports.cv/","Infraestrutura aeroportuária"],
          ["ENAPOR","Portos de Cabo Verde e informação portuária.","https://www.enapor.cv/","Autoridade portuária"]
        ]},
        {title:"Estado, documentos e comunidade",items:[
          ["Portal Consular","Serviços consulares, passaportes, registos e agendamentos para a diáspora.","https://portalconsular.mnec.gov.cv/","Oficial"],
          ["INPS","Segurança social, contribuições, prestações e informação aos beneficiários.","https://inps.cv/","Instituição pública","+238 260 91 57 / 800 20 08"],
          ["Direção Nacional de Receitas do Estado","Informações fiscais e serviços de receitas do Estado.","https://www.dnre.gov.cv/","Instituição pública"],
          ["NOSI","Tecnologias e serviços digitais da administração pública.","https://www.nosi.cv/","Entidade pública","+238 333 62 66 / 333 62 73"]
        ]},
        {title:"Serviços essenciais e utilidades",items:[
          ["Electra","Eletricidade e água: serviços e informações aos clientes.","https://www.electra.cv/","Empresa de serviços"],
          ["Águas de Santiago","Serviços de abastecimento de água na região de Santiago.","https://www.ads.cv/","Empresa de serviços"],
          ["Correios de Cabo Verde","Serviços postais e informação sobre envios.","https://www.correios.cv/","Empresa pública","+238 800 10 09"],
          ["CVTelecom","Telecomunicações e serviços de conectividade.","https://www.cvtelecom.cv/","Operador de telecomunicações"]
        ]},
        {title:"Saúde, segurança e informação",items:[
          ["ERIS","Regulação e informação sobre saúde, medicamentos e segurança sanitária.","https://eris.cv/","Regulador","+238 262 64 10 / 262 24 53 / 231 30 00"],
          ["Proteção Civil e Bombeiros","Alertas, prevenção, informação de risco e emergência.","https://snpcb.cv/","Oficial"],
          ["INMG","Meteorologia, clima e informação meteorológica.","https://www.inmg.gov.cv/","Instituição pública"],
          ["Instituto Nacional de Estatística","Estatísticas oficiais e indicadores de Cabo Verde.","https://ine.cv/","Instituição pública"]
        ]},
        {title:"Economia, finanças e conhecimento",items:[
          ["Banco de Cabo Verde","Banco central, câmbios, supervisão e informação financeira.","https://www.bcv.cv/","Banco central"],
          ["Bolsa de Valores de Cabo Verde","Mercado de capitais e informação sobre investimentos.","https://www.bvc.cv/","Instituição financeira","+238 260 30 30 / 260 30 31 / 260 30 32"],
          ["Universidade de Cabo Verde","Informações académicas, cursos e candidaturas.","https://www.unicv.edu.cv/","Universidade pública","+238 334 02 00"],
          ["TechPark Cabo Verde","Ecossistema tecnológico, inovação e oportunidades.","https://techpark.cv/","Inovação e tecnologia"],
          ["RTC — Rádio e Televisão Cabo-verdiana","Notícias, rádio e televisão pública.","https://rtc.cv/","Comunicação social","+238 260 52 00 / 260 52 50 / 260 52 58"],
          ["Inforpress","Agência Cabo-verdiana de Notícias.","https://inforpress.cv/","Agência de notícias"]
        ]}
      ].map(group=><div key={group.title} style={{marginTop:"1.25rem"}}><h3 style={{color:"#6EE7B7",fontSize:"1.12rem",marginBottom:".7rem"}}>{group.title}</h3><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,245px),1fr))",gap:".7rem"}}>{group.items.map(([name,description,url,type,phone])=><article key={name} style={{...card,background:"#101D30",display:"flex",flexDirection:"column",gap:".45rem"}}><div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:".5rem",flexWrap:"wrap"}}><strong style={{fontSize:"1rem"}}>{name}</strong><span style={{fontSize:".68rem",fontWeight:850,color:"#A7F3D0",background:"rgba(16,185,129,.12)",border:"1px solid rgba(52,211,153,.25)",padding:".2rem .45rem",borderRadius:999}}>{type}</span></div><p style={{color:"#CBD5E1",fontSize:".88rem",lineHeight:1.55,margin:"0 0 .2rem"}}>{description}</p>{phone&&<div style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:".35rem",paddingTop:".1rem"}}><span style={{fontSize:".72rem",fontWeight:800,color:"#A7F3D0"}}>Telefone:</span><PhoneActions numbers={phone}/></div>}<a href={url} target="_blank" rel="noopener noreferrer" style={{marginTop:"auto",display:"inline-flex",alignItems:"center",justifyContent:"center",minHeight:40,padding:".55rem .75rem",borderRadius:10,background:"#0F766E",border:"1px solid #34D399",color:"#ECFDF5",fontWeight:850,fontSize:".84rem",textDecoration:"none"}}>Aceder ao site ↗</a></article>)}</div></div>)}
      <div style={{...card,marginTop:"1.2rem",background:"#102B2A",borderColor:"rgba(52,211,153,.35)"}}><strong style={{color:"#A7F3D0"}}>Informação sobre parcerias</strong><p style={{color:"#D4DFEC",lineHeight:1.65,marginBottom:0}}>Este diretório é independente e informativo. A presença de uma entidade não significa que exista parceria, patrocínio ou relação comercial com o CaboVerde Conecta. No futuro, poderemos convidar estas organizações para parcerias, campanhas e condições especiais para os utilizadores, sempre mediante acordo formal.</p></div>
      <p style={{color:"#94A3B8",fontSize:".8rem",lineHeight:1.55,marginTop:".8rem"}}>Os endereços e serviços podem mudar. Confirme sempre que está no domínio correto da entidade antes de fornecer dados pessoais ou efetuar pagamentos. Alguns endereços empresariais podem exigir confirmação adicional antes da publicação definitiva.</p></>}
      {active==="faq"&&<><h2 style={{marginTop:0}}>Perguntas frequentes para turistas</h2>{faqs.map(([q,a],i)=><div key={q} style={{borderBottom:"1px solid rgba(148,163,184,.22)",padding:".85rem 0"}}><button onClick={()=>setOpenFaq(openFaq===i?-1:i)} aria-expanded={openFaq===i} style={{display:"flex",justifyContent:"space-between",gap:"1rem",width:"100%",textAlign:"left",border:0,background:"transparent",color:"#F8FAFC",fontWeight:850,fontSize:"1rem",cursor:"pointer",padding:".25rem 0"}}>{q}<span style={{color:"#6EE7B7"}}>{openFaq===i?"−":"+"}</span></button>{openFaq===i&&<p style={{color:"#CBD5E1",lineHeight:1.7,margin:".55rem 0 .2rem"}}>{a}</p>}</div>)}</>}
    </section>
    <section style={{...card,marginTop:"1rem",display:"flex",gap:"1rem",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",background:"linear-gradient(110deg,#153B38,#17243A)"}}>
      <div><h2 style={{margin:"0 0 .35rem"}}>A sua viagem começa com uma conexão.</h2><p style={{margin:0,color:"#D4DFEC"}}>Encontre alojamentos, transfers, viaturas, guias e experiências anunciados no CaboVerde Conecta.</p></div>
      <div style={{display:"flex",gap:".55rem",flexWrap:"wrap"}}><button style={{...btn,background:"#10B981",color:"#052E27",borderColor:"#A7F3D0"}} onClick={()=>action("Hospedagem")}>Ver alojamentos</button><button style={btn} onClick={()=>action("Serviços")}>Ver serviços</button></div>
    </section>
    <p style={{color:"#94A3B8",fontSize:".78rem",lineHeight:1.55,marginTop:"1rem"}}>Informação geral de apoio ao viajante. Regras de entrada, horários, contactos, disponibilidade de serviços e condições de segurança podem mudar. Confirme sempre com entidades oficiais, transportadoras e prestadores antes de viajar ou reservar.</p>
  </div>;
}
