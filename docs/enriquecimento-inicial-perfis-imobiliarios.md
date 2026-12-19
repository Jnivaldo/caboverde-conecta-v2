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
