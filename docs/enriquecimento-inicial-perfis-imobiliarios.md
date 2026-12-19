# Enriquecimento inicial dos perfis imobiliários — fontes públicas

Data: 2026-12-19  
Branch: `feat/audit-national-catalogue-1017`  
PR: #105 — Draft  
Âmbito: consulta de fontes públicas e registo documental. Sem escrita no Supabase, sem importação, sem fusão, sem publicação e sem deploy de produção.

## 1. Regra aplicada

Uma referência cumpre a validade mínima editorial quando contém:
- nome identificável;
- pelo menos um meio de contacto utilizável (telefone, WhatsApp, email, formulário ou website funcional que permita contactar a entidade);
- localização identificável (ilha, município, cidade, localidade ou morada).

O website conta como meio de contacto apenas quando permite efetivamente chegar à entidade; um URL genérico de diretório ou de plataforma que não identifique o contacto não basta. A ausência de telefone não invalida automaticamente o registo se existir outro canal de contacto e localização.

## 2. Correção da contagem da matriz

A matriz CSV contém 99 linhas com `source_set=realEstateProfiles`, embora o inventário histórico de origem tenha sido descrito como 99 perfis adicionais. A diferença de uma linha deve ser reconciliada com os ficheiros de origem antes de qualquer importação. Não se presume que o 99.º registo tenha sido eliminado ou seja duplicado.

Dos 99 registos presentes na matriz:
- 94 têm um URL no campo website;
- nenhum tem ilha, município ou localização preenchidos na matriz;
- nenhum tem telefone ou email preenchidos nessa matriz.

Isto é uma lacuna de extração/campos, não prova de que as empresas não tenham contacto ou localização. Os dados devem ser enriquecidos a partir das páginas e registos originais, preservando a proveniência.

## 3. Primeira ronda de confirmação em fontes públicas

| Referência | Contacto público encontrado | Localização encontrada | Resultado |
|---|---|---|---|
| IMOR | +238 918 18 07; +238 261 71 14; imor@sapo.cv | Avenida do Palmarejo, n.º 16, Praia | Cumpre mínimo |
| SIGMA Imobiliária | +238 261 91 77; +238 987 37 17; sigma@sigma.cv | Av. Santiago n.º 61, Palmarejo, Praia | Cumpre mínimo |
| KAPS HABITAT | +238 346 49 52; +238 952 29 58; info@kaps-habitat.com; WhatsApp/Viber indicado no site | Palmarejo, Rua Santa Luzia, Praia | Cumpre mínimo |
| Sina Imobiliária | +238 230 05 50; +238 992 31 12; info@sinaimobiliaria.cv | Mindelo, São Vicente | Cumpre mínimo |
| Island Homes Cabo Verde | +238 970 00 08; info@islandhomes.cv; formulário no site | Av. Capitão Ambrósio, n.º 19, 1.º andar esquerdo, Mindelo | Cumpre mínimo |
| Terra Cabo Verde | +238 998 78 53; info@terracaboverde.com | Av. 4 de Julho, Palácio Entrada, Sal Rei, Boa Vista | Cumpre mínimo |
| Porta Aberta | +238 994 11 11; +238 975 91 91; emails/formulário no site | Página de contactos indica Palmarejo, mas também apresenta dados postais contraditórios de Lisboa; confirmar morada antes de fixar município | Contacto confirmado; localização pendente de confirmação |

### Fontes diretas consultadas
- IMOR: https://www.imor.cv/contactos/
- SIGMA: https://www.sigma.cv/contacto/
- KAPS HABITAT: https://kaps-habitat.com/pt/
- Sina Imobiliária: https://sinaimobiliaria.cv/contacto/
- Island Homes: https://www.islandhomes.cv/pt/contactos
- Terra Cabo Verde: https://www.terracaboverde.com/contacts/
- Porta Aberta: https://imobiliariaportaaberta.cv/contactos


## 3.2 Segunda ronda de confirmação em fontes públicas

| Referência | Contacto público encontrado | Localização encontrada | Resultado |
|---|---|---|---|
| IFH — Imobiliária, Fundiária e Habitat | +238 262 64 30; +238 333 79 00; info.ifh@gov.cv; formulário institucional | Sede em Achada Santo António, Praia; delegação em Mindelo e escritórios no Sal e Boa Vista | Cumpre mínimo; registar sede e filiais separadamente |
| Imoflex | +238 958 22 63; +238 996 97 21; imoflex.cv@gmail.com; WhatsApp | Palmarejo, Av. São Vicente, Praia, Santiago | Cumpre mínimo |
| Urban Property | +238 598 44 52; info@urbanproperty.cv; formulário/WhatsApp | Mindelo, São Vicente | Cumpre mínimo |
| Sal Property Services | +238 597 59 23; info@salpropertyservices.com; formulário | c/o Atlantis, Avenida dos Hotéis, Santa Maria, Sal | Cumpre mínimo |
| AMICV | +238 231 48 67; +238 971 68 20; info@amicv.cv; formulário | Avenida 5 de Julho, Mindelo, São Vicente | Cumpre mínimo |
| CCore Investments | +238 998 95 59; +351 918 090 801; geral@ccoreinvestments.com; formulário | Santa Maria, ilha do Sal | Cumpre mínimo |
| Ocean Property 24 | +238 954 47 00; info@oceanproperty24.com; WhatsApp | Rua 1 de Junho, Santa Maria, Sal | Cumpre mínimo |
| Cape Verde Property24 | +238 996 75 81; WhatsApp/formulário | Sal Rei, Boa Vista | Cumpre mínimo |

### Fontes diretas consultadas nesta ronda
- IFH: https://www.ifh.cv/?page_id=2799
- Imoflex: https://imoflexcv.com/contacto.html
- Urban Property: https://urbanproperty.cv/contactos
- Sal Property Services: https://www.salpropertyservices.com/pt-pt/contatos/
- AMICV: https://amicv.cv/agency/
- CCore Investments: https://www.ccoreinvestments.com/pt/contacte-nos
- Ocean Property 24: https://www.oceanproperty24.com/agents/ocean-property-24-2/
- Cape Verde Property24: https://www.capeverdeproperty24.com/en/contacts

Nota: IFH tem presença em várias ilhas. Para a referência da empresa, a sede é Praia; as outras localizações devem ser representadas como delegações/escritórios, não como entidades distintas, salvo prova de autonomia.



## 3.3 Terceira ronda de confirmação em fontes públicas

| Referência | Contacto público encontrado | Localização encontrada | Resultado |
|---|---|---|---|
| NH21 Investment / News Homes 21 Services | +238 971 70 77; info@nh21investments.com; também nh21invest@gmail.com | Largo Santa Isabel, Sal Rei, Boa Vista | Cumpre mínimo; marca e razão social relacionadas no próprio site |
| Vista Real Estate | +238 954 45 44; comercial@vista.cv | Rua Infante Dom Henrique, Edifício Império 21, Palmarejo, Praia, Santiago | Cumpre mínimo |
| NF Boutique Imobiliária | +238 977 55 14; nadinefortes@nfboutique.cv; formulário | Palmarejo, Praia, Santiago | Cumpre mínimo |
| Cabo House Property | +238 995 32 45; info@cabohouseproperty.com; WhatsApp | Porto Antigo II, Rua 15 de Agosto, Santa Maria, Sal | Cumpre mínimo |
| Homes Casa Verde / Casa Verde Homes LDA | +238 954 22 86; info@homescasaverde.com; WhatsApp/formulário | Travessa Amílcar Cabral 10, Santa Maria, Sal | Cumpre mínimo |
| Simply Cape Verde / Simply Property CV | +238 959 29 56; enquire@simplycapeverde.com; formulário | Prédio Elite 3A, Av. João de Deus Maximiano, Santa Maria, Sal | Cumpre mínimo; o próprio aviso legal identifica a sociedade |

### Fontes diretas consultadas nesta ronda
- NH21 Investment: https://www.nh21investment.com/contact-us/
- Vista Real Estate: https://vista.cv/contacto/
- NF Boutique: https://www.nfboutique.cv/
- Cabo House Property: https://www.cabohouseproperty.com/property-slider/contact/
- Homes Casa Verde: https://www.homescasaverde.com/contact/
- Simply Cape Verde: https://simplycapeverde.com/terms-and-conditions-simply-capeverde-real-estate/

### Nota de identidade e cautela
- NH21 Investment usa no próprio website a razão social New Homes 21 Services Mediação Imobiliária, Lda. A referência NH21 e a entidade legal devem manter ligação de proveniência, não ser duplicadas sem rever os IDs de origem.
- Homes Casa Verde apresenta também a forma legal Casa Verde Homes Mediação Imobiliária, LDA.
- Simply Cape Verde identifica a sociedade Simply Property CV, Lda. A designação comercial e a razão social devem ficar relacionadas no mesmo perfil, salvo prova de entidades autónomas.
- RE/MAX Cabo Verde surgiu numa página de diretório com telefone e localização em Santa Maria, Sal, mas não foi usada como confirmação primária nesta ronda; falta validar os dados no site oficial da agência.

## 4. Registo oficial IGOTCI — localização e situação temporal

Foi consultada a relação oficial intitulada “Relação de Empresas Detentoras da Licença para o Exercício da Atividade de Mediação Imobiliária”, com versão indicada no documento de 27-02-2026. A lista inclui município e validade da licença. Exemplos de correspondência de município:
- IMO-MAIO — Maio;
- CAPO VERDE CASE — São Vicente;
- MORADA E Morabeza — Sal;
- CABO VERDE RENTALS — Sal;
- AIMCV — São Vicente;
- BOAVISTARE — Boa Vista;
- SIGMA — Praia;
- LAS ROCHAS MINDELO — São Vicente;
- CAPO VERDE PROPERTY — Sal;
- BVE — Boa Vista;
- OCEAN PROPERTY — Sal;
- THE BLUE BANANA GROUP — Boa Vista;
- VIENA — Praia;
- SAL4RENT — Sal;
- MEDEA — Sal;
- NH21 / News Homes 21 Services — Boa Vista;
- TERRA — Boa Vista.

Fonte oficial: https://igotci-backend.gov.cv/uploads/4_Rel_Empresas_Licenc_Mediac_Imobiliaria_Valida_Fev2026_410c633410.pdf

**Cuidado temporal:** o documento apresenta validade em 27-02-2026. Algumas datas de validade listadas são anteriores a 19-12-2026. Não se deve afirmar que uma licença continua válida hoje sem consultar a versão oficial mais recente ou confirmar renovação. O município no registo oficial é evidência de localização administrativa da empresa, não necessariamente a morada física do escritório.

## 5. Próximos passos

1. Continuar a consulta dos websites dos restantes perfis empresariais e profissionais, por lotes.
2. Extrair contacto e localização apenas quando a fonte identifica claramente a entidade.
3. Usar o município do IGOTCI como localização administrativa para as empresas que coincidam inequivocamente com o nome legal, anotando a data e a fonte.
4. Distinguir empresa licenciada, profissional individual e marca comercial; não converter um profissional numa empresa nem vice-versa.
5. Marcar conflitos de nome, marca, morada ou validade para confirmação.
6. Reconciliar a diferença entre 99 registos do inventário histórico e 98 linhas da matriz.
7. Só depois validar os identificadores de origem e desenhar eventual importação idempotente para desenvolvimento.

## 6. Salvaguardas

- Este documento é relatório de investigação, não ficheiro de importação.
- Não foram feitas escritas no Supabase.
- Não foram alterados anúncios, contactos ou registos existentes.
- Nenhum registo foi fundido, eliminado ou publicado.
- PR #105 permanece Draft e não integrada.


## 3.4 Quarta ronda — referências empresariais e profissionais adicionais

Consulta efetuada em 2026-12-19, privilegiando páginas oficiais. Esta ronda acrescenta referências que não constavam das três rondas anteriores; não altera a classificação de licenciamento nem confirma a situação operacional para além do que as páginas consultadas demonstram.

| Referência de origem | Contacto público | Localização pública | Avaliação editorial |
|---|---|---|---|
| RE/MAX Cabo Verde / RE/MAX Tropical Assets | Formulário de contacto na página oficial da agência; a página oficial também convida a contactar pelo formulário ou visitar o escritório | Santa Maria, ilha do Sal | Cumpre mínimo através do formulário e localização oficial; o telefone completo não ficou visível na extração da página |
| Estate CV / Cape Verde Real Estate | +420 736 446 317; info@estatecv.com; formulário | Cidadela, Rua Ilha da Brava, Praia, Santiago | Cumpre mínimo; sede legal indicada na República Checa e escritório em Cabo Verde |
| Checkka | +238 950 03 00; info@checkka.com; WhatsApp e formulário | Mindelo, São Vicente | Cumpre mínimo |
| Real Estate Boa Vista — Marina Valenzi | +238 971 70 77; marinavalenziinvest@gmail.com | Sal Rei, Boa Vista | Cumpre mínimo para perfil profissional; a página apresenta Marina Valenzi como responsável/consultora e identifica a localização |
| António Monteiro — Island Homes | +238 591 11 62; acmonteiro48@gmail.com | Escritório da Island Homes: Av. Capitão Ambrósio, n.º 19, 1.º andar esquerdo, Mindelo, São Vicente | Cumpre mínimo; localização associada ao escritório da entidade empregadora, não morada residencial |
| Janice Alves — Island Homes | +238 970 00 08; janicejardim.97@gmail.com | Escritório da Island Homes, Mindelo, São Vicente | Cumpre mínimo |
| Marlene Monteiro — Island Homes | +238 953 78 72 | Escritório da Island Homes, Mindelo, São Vicente | Cumpre mínimo |
| Onésimo Silveira — Island Homes | +238 974 50 29; onesime_melicio2@yahoo.fr | Escritório da Island Homes, Mindelo, São Vicente | Cumpre mínimo |
| Idilza Santos — Overseas Cape Verde | +41 78 751 26 44 (WhatsApp); santos@overseascapeverde.com | Escritório da empresa: Rua 1 de Junho, Unidade 50, Edifício Bazamore, Santa Maria, Sal | Cumpre mínimo; a página identifica-a como fundadora/CEO e Broker |
| Giovani Bridler — Overseas Cape Verde | bridler@overseascapeverde.com | Escritório da empresa: Rua 1 de Junho, Unidade 50, Edifício Bazamore, Santa Maria, Sal | Cumpre mínimo; a página de equipa identifica-o como angariador e a ficha profissional apresenta carteira de imóveis |

### Fontes diretas consultadas nesta ronda
- RE/MAX Cabo Verde: https://www.remax.cv/blog/remax-chega-a-cabo-verde e página da equipa/agência: https://www.remax.cv/team/73/1703
- Estate CV: https://estatecv.com/pt-pt/kontakt/
- Checkka: https://checkka.com/contact/ e https://checkka.com/pt-pt/sobre-nos/
- Real Estate Boa Vista: https://www.real-estate-boavista.com/
- Island Homes — equipa: https://www.islandhomes.cv/pt/quem-somos
- Overseas Cape Verde — equipa: https://www.overseascapeverde.com/equipe
- Overseas Cape Verde — contactos: https://www.overseascapeverde.com/contattaci

### Casos que permanecem pendentes ou exigem cuidado
- A matriz contém ainda a referência NhaKaza como empresa. A pesquisa confirmou que NhaKaza é uma plataforma online de anúncios e diretório, não uma agência imobiliária identificada como mediadora. O site tem FAQ e formulário/ticket de suporte, mas nesta passagem não foi confirmada uma localização física da entidade operadora. Não a classificar como agência imobiliária nem como perfil empresarial válido segundo a regra nome-contacto-localização até obter identificação e localização da entidade responsável. Preservar a referência e a fonte para revisão.
- Maria De Pina aparece na equipa da Overseas Cape Verde como angariadora, mas a página consultada não expõe contacto individual nem ficha com canal direto. O contacto geral da empresa não foi atribuído a ela como se fosse pessoal. Mantém-se pendente de contacto individual ou confirmação explícita de que o canal geral é o meio indicado para a contactar.
- Os contactos e localização de António Monteiro, Janice Alves, Marlene Monteiro e Onésimo Silveira são publicados pela Island Homes na página da equipa. A morada física vem da página de contactos da agência, não da página individual de cada consultor.
- RE/MAX: a localização de Santa Maria está documentada pela própria marca. Um diretório externo apresenta números de telefone, mas estes não foram promovidos a contacto confirmado nesta tabela porque a página oficial consultada expõe formulário e não os números completos.
- Estate CV apresenta sede na República Checa e escritório em Praia; para a localização cabo-verdiana foi usada a morada do escritório, não a sede legal.
- Real Estate Boa Vista publica contacto de Marina Valenzi no próprio site; a referência original é profissional individual, não deve ser convertida automaticamente numa empresa.

## 5.1 Progresso da quarta ronda
- 2 perfis empresariais adicionais com contacto e localização: RE/MAX Cabo Verde e Checkka.
- 1 empresa adicional com escritório em Praia e sede legal estrangeira: Estate CV.
- 1 perfil profissional individual adicional: Marina Valenzi / Real Estate Boa Vista.
- 4 perfis profissionais individuais com contactos diretos publicados pela Island Homes.
- 2 perfis profissionais da Overseas Cape Verde com canal de contacto publicado (Idilza Santos e Giovani Bridler).
- 2 referências mantidas pendentes: NhaKaza (identidade/localização da entidade operadora) e Maria De Pina (contacto individual).
- Nenhuma fusão, eliminação, importação, publicação ou escrita no Supabase.


## 5.2 Verificação regulatória — atualização de 19-12-2026

Foi feita uma nova pesquisa no portal institucional. A página oficial de licenciamento continua a indicar que o exercício da mediação imobiliária depende de licença emitida pela comissão competente e que as licenças/cartões têm validade de cinco anos, sem prejuízo de caducidade, suspensão ou cancelamento. A página também esclarece que empresas estrangeiras só podem requerer se tiverem sucursal legalmente constituída em Cabo Verde.

Fonte oficial consultada:
- https://igotci.gov.cv/servicos/licenca-de-mediacao-imobiliaria

A pesquisa pública não encontrou uma relação de empresas licenciadas mais recente do que o PDF identificado como versão de **27-02-2026**. Portanto, esse PDF continua a ser a última lista nominal recuperada nesta ronda, mas não pode ser tratado como confirmação atual de validade em 19-12-2026. Várias licenças listadas têm datas de validade já ultrapassadas; outras continuam com datas futuras no documento, mas é necessário confirmar se houve suspensão/cancelamento ou atualização posterior.

Também foi encontrada informação institucional de que o organismo foi reestruturado pelo Decreto-Lei n.º 47/2026, publicado em 12-10-2026, passando a designar-se Inspeção-Geral da Construção e da Imobiliária (IGCI), com transição de competências. Isto reforça a necessidade de pedir/consultar a lista atual junto do organismo sucessor, em vez de assumir que o PDF de fevereiro permanece completo.

Fontes:
- Portal institucional IGOTCI/IGCI: https://igotci.gov.cv/
- Boletim Oficial, Decreto-Lei n.º 47/2026, 12-10-2026: https://boe.incv.cv/Bulletins/View/114033
- Lista nominal mais recente localizada nesta pesquisa (27-02-2026): https://igotci-backend.gov.cv/uploads/4_Rel_Empresas_Licenc_Mediac_Imobiliaria_Valida_Fev2026_410c633410.pdf

**Regra de tratamento:** o cumprimento editorial (nome + contacto + localização) e a licença regulatória são dois estados distintos. Um perfil pode ser editorialmente completo e continuar com o estado de licença por confirmar. Não apresentar qualquer empresa como “licenciada atualmente” com base apenas no PDF de fevereiro de 2026. A verificação regulatória deve ser registada com data, fonte e validade individual, sem converter o município administrativo em morada de escritório.


## 5.3 Quinta ronda — consultores e perfis profissionais adicionais

Consulta efetuada em 19-12-2026. Foram verificadas páginas de agência, páginas de equipa e perfis profissionais publicados em plataformas imobiliárias. A existência de anúncios ativos demonstra presença de carteira na plataforma consultada, mas não substitui confirmação de licença nem prova, isoladamente, que o profissional mantém atividade hoje.

| Referência de origem | Contacto publicado | Localização | Avaliação |
|---|---|---|---|
| Heider Spencer — Morali Property | spencer@moraliproperty.com; +34 602 595 014 | Perfil profissional anuncia atividade em Cabo Verde, Portugal e Espanha; não foi confirmada morada física cabo-verdiana | Contacto e atividade no mercado cabo-verdiano encontrados, mas falta localização física identificável em Cabo Verde. Manter pendente segundo a regra mínima |
| Marco Braga — RE/MAX Tropical Assets | +238 589 84… (número parcialmente oculto na página pública consultada); formulário de contacto da agência | Santa Maria, Sal | Identidade e associação à agência confirmadas, mas telefone incompleto e contacto individual não reproduzível. Usar apenas canal geral oficial da agência após confirmação de que encaminha para o consultor |
| Telma Felix — Pegadarápida - Unipessoal Lda. | Perfil de agente na Properstar; sem telefone/email completo extraído nesta consulta | Cabo Verde; município/morada não confirmados | Perfil e agência identificados, mas falta contacto utilizável e localização concreta. Pendente |
| Helmut Tschapeller — RE/MAX Tropical Assets | Equipa ProMAX da RE/MAX; telefone e email individuais aparecem truncados/ocultos na página pública | Santa Maria, Sal | Associação à equipa e localização da agência confirmadas; contacto individual não confirmado. Não atribuir automaticamente telefone geral |
| Olavo Figueiredo — RE/MAX Tropical Assets | Perfil de agente na Properstar e anúncios; telefone oculto até ação de mostrar número | Santa Maria, Sal, associado à agência RE/MAX Tropical Assets | Identidade e agência identificadas; contacto utilizável não exposto na extração. Pendente de contacto público completo |
| Luana Barros — MUDDA Mass | Perfil de agente e contacto parcialmente oculto na plataforma de imóveis | Santa Maria, ilha do Sal, Rua Amílcar Cabral 508 (morada indicada em anúncio da agência) | Associação à MUDDA Mass e localização de atendimento identificadas; falta contacto completo exposto na fonte. Pendente |
| Rui Vasconcelos | Página de agência/perfil Properstar com carteira de imóveis; sem telefone/email ou localização cabo-verdiana confirmados | Um anúncio em Santa Maria, Sal, mas a carteira inclui também imóveis em Portugal | Não inferir que a morada do anúncio é escritório do consultor. Pendente de contacto e localização profissional |
| Nelson Monteiro — Vista Real Estate | +238 954 45 44; comercial@vista.cv | Rua Infante Dom Henrique, Edifício Império 21, Palmarejo, Praia, Santiago | Cumpre mínimo; contacto e localização publicados pela própria empresa |
| Paulo Rocha — Ayodele Imobiliária | +238 587 84 44; info@ayodele.cv; formulário | Mindelo, São Vicente | Cumpre mínimo; contacto e localização publicados pela própria empresa |

### Fontes consultadas
- Heider Spencer / Morali Property: https://www.properstar.pt/corretor-de-imoveis/heider-spencer1
- Marco Braga — anúncio com contacto WhatsApp parcialmente mascarado e formulário: https://www.realtor.com/international/cv/santa-maria-sal-310109688442/
- Lista de agentes em Cabo Verde (inclui Telma Felix, Marco Braga, Helmut Tschapeller, Olavo Figueiredo e Luana Barros): https://www.properstar.co.uk/cape-verde/real-estate-agents
- RE/MAX ProMAX / Tropical Assets, Santa Maria, Sal: https://www.remax.cv/team/73/1703
- Olavo Figueiredo — anúncio Properstar em Santa Maria: https://www.properstar.pt/anuncio/119668810
- Luana Barros / MUDDA Mass — anúncio com localização e contactos mascarados: https://www.centralimo.pt/Empreendimento/EDIFICIO-DOMA-HOLIDAY/2196
- Rui Vasconcelos — página Properstar: https://www.properstar.pt/ag%C3%AAncia/rui-vasconcelos/5754678
- Nelson Monteiro — Vista Real Estate: https://vista.cv/quem-somos/
- Paulo Rocha — contacto oficial: https://ayodele.cv/imobiliaria/contact/ e https://ayodele.cv/imobiliaria/about/

### Notas de integridade
- A página de equipa RE/MAX identifica o escritório ProMAX em Santa Maria e expõe os contactos de equipa de forma parcialmente truncada. Não inventar dígitos nem atribuir os mesmos contactos a cada agente.
- A lista Properstar é uma plataforma de terceiros; serve para confirmar a associação profissional/perfil e a carteira apresentada, não para validar licença, endereço comercial ou estado operacional.
- A localização de Luana Barros vem de anúncio comercial da MUDDA Mass; não é uma morada residencial nem necessariamente sede legal.
- Rui Vasconcelos tem imóveis anunciados em Cabo Verde e Portugal; não atribuir localização profissional em Cabo Verde sem confirmação independente.
- Nelson Monteiro já aparece como contacto da empresa Vista Real Estate. Esta ronda reforça o perfil individual, mas não representa uma nova entidade empresarial.
- Paulo Rocha é o fundador/consultor identificado pela Ayodele; manter entidade empresarial e pessoa como registos relacionados, sem fundir nem duplicar a mesma entidade.

## 5.4 Progresso da quinta ronda
- 2 perfis adicionais cumprem o critério mínimo com contacto e localização: Nelson Monteiro e Paulo Rocha.
- 7 referências adicionais foram verificadas, mas todas as 7 permanecem pendentes por falta de contacto completo e/ou localização física/profissional suficientemente confirmada.
- Não se converteu nenhum perfil pendente em válido apenas por ter anúncios ou um perfil numa plataforma de terceiros.
- Nenhuma fusão, eliminação, importação, publicação ou escrita no Supabase.
