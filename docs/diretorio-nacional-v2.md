# Diretório nacional — integração V2

## Objetivo
As cinco categorias que estruturam a homepage V2 são Alojamentos, Restaurantes, Transportes, Construção e Imóveis. As restantes categorias do marketplace continuam disponíveis como áreas complementares.

## Catálogo integrado
Os módulos em `src/data/` foram recuperados da branch de pesquisa `feat/national-directory-consolidation` do repositório principal, mantendo nomes, localização, contactos publicados, websites, fontes originais, metadados e notas de validação:
- alojamentos, restaurantes e transportes;
- empresas e profissionais de construção;
- fornecedores de materiais e equipamentos;
- referências de imóveis;
- 104 pistas adicionais de pesquisa separadas do catálogo principal.

As contagens da homepage são calculadas diretamente a partir de `nationalDirectorySourceCounts`; não são números escritos manualmente nem garantias de atividade atual.

## Política editorial e de publicação
- `confirmed_directly`: confirmado diretamente.
- `source_published`: informação encontrada numa fonte pública; a atualidade deve ser confirmada.
- `unverified`: ainda por confirmar.
- A página pública só apresenta entradas com `suggestedPublicVisibility === true` ou confirmação direta.
- O painel de consulta administrativa pode ver o catálogo completo para revisão.
- As 104 pistas sem fonte confirmada permanecem separadas e não são apresentadas como empresas confirmadas.
- Os candidatos imobiliários continuam ocultos do diretório público até revisão.
- Não são inventados contactos, endereços, preços ou URLs.

## Homepage
A secção `NationalDirectoryCore` apresenta as cinco áreas principais, pesquisa por nome e filtro por ilha. A seleção de uma categoria mostra apenas as referências elegíveis para o público; os registos em revisão são contabilizados e explicados, sem serem promovidos como entidades confirmadas.

## Limites desta entrega
- Os dados estão em ficheiros TypeScript versionados; não foram importados para Supabase.
- Não foram alterados registos reais nem contas.
- O PR permanece em draft e não foi integrado na branch `main`.
- A pré-visualização Vercel desta branch ainda não foi criada devido ao limite de builds da conta; a compilação final continua pendente.


## Consolidação de investigação — 18/12/2026

A branch `feat/v2-national-directory-consolidation` preserva também os módulos de investigação únicos da PR #100, sem os ligar automaticamente à listagem pública:

- diretório de prospeção de empresas e agências;
- ofertas imobiliárias e candidatos de prospeção;
- reconciliações de Boa Vista e reconciliações históricas entre fases/ilhas;
- auditorias das fichas históricas e das lacunas de recuperação;
- diretório de construção e de mobiliário/fornecedores;
- auditorias e crosswalks de reconciliação imobiliária.

Os ficheiros são mantidos como evidência de investigação e não como inventário confirmado. Os candidatos imobiliários da PR #100 são 71 referências internas, não 71 novos imóveis confirmados. A base histórica de 299 continua provisória e não foi recuperada integralmente; não somar as 71 referências aos 299. Existem referências com divergências de área/preço, empreendimentos com várias unidades, possíveis duplicados e fontes individuais em falta. A promoção para o diretório público exige reconciliação por referência original, empreendimento, localização, tipologia, área, preço e disponibilidade, seguida de confirmação editorial.

### Divergências e bloqueios de qualidade

- Restaurantes: a base desta integração contém 247 registos; documentação de pesquisa anterior refere 248. O total fica por validar até comparação dos IDs e fontes.
- Transportes: existem 46 registos de origem, mas apenas 43 estão marcados para visibilidade pública; os outros três não devem ser publicados por inferência.
- Construção: registos IGOTCI e contactos de fontes públicas são referências documentais; não garantem licença atual, atividade, disponibilidade ou autorização para reutilizar imagens.
- Alojamentos temporários continuam separados de Imóveis para compra/arrendamento.
- Não apagar nem fundir automaticamente duplicados. A função de deteção de coincidências é apenas uma fila de revisão humana.

### Modelo comercial e texto de homepage

A decisão comercial aprovada é **Página Premium — 2.000 CVE/mês**. Não reintroduzir como oferta principal a campanha antiga de 50 anúncios gratuitos nem 1.500 CVE por anúncio. O texto atual da PR #101 ainda contém traduções, chamadas e regras antigas da campanha, além de referências a tolerância de sete dias e destaques pagos por anúncio. Estas referências precisam de auditoria de ponta a ponta antes de qualquer integração: homepage, página Premium, formulários, estados de pagamento, funções RPC e mensagens de confirmação. Não alterar pagamentos, subscrições ou ativações reais nesta fase. Não presumir benefícios, tolerâncias ou regras que não tenham sido aprovados.

### Estado da consolidação

- Os módulos de investigação únicos da PR #100 foram copiados para esta branch de consolidação, preservando o conteúdo e os IDs de origem.
- Não foram copiados os componentes visuais alternativos da PR #100; o layout aprovado V2 continua a ser a referência.
- Os módulos de investigação continuam sem ligação à homepage e sem importação para Supabase.
- As PRs #100 e #101 permanecem abertas e em Draft.
- Build, TypeScript e validação visual da nova branch ainda têm de ser executados; não considerar esta consolidação pronta para produção.

### Modelo comercial aprovado — 18/12/2026

A decisão do proprietário do produto está confirmada:

- **Página Premium: 2.000 CVE por mês, por empresa/página.**
- Cada empresa ou profissional subscreve a sua própria Página Premium; não existe uma subscrição única que cubra várias empresas independentes.
- Uma Página Premium reúne a apresentação da empresa e os seus serviços e anúncios associados. Uma subscrição cobre os conteúdos associados àquela página, sem cobrança individual por anúncio, publicação ou destaque.
- A presença normal no diretório continua distinta da Página Premium; não se deve bloquear a publicação normal nem cobrar por anúncio.
- Não existe produto autónomo de destaque pago por anúncio. O destaque superior passa a fazer parte da Página Premium.
- Empresas diferentes, mesmo que tenham o mesmo proprietário, mantêm páginas e subscrições independentes.
- A Página Premium deve aproveitar os recursos já existentes em `professional_pages`, `professional_services` e `professional_page_listings`: identidade visual/logo, nome, setor, apresentação, localização, contactos, serviços, galeria, website/redes sociais e associação dos anúncios da empresa.
- O destaque deve ser claramente superior à presença normal e visualmente premium, mantendo o sistema visual V2 aprovado. Não prometer posições específicas, métricas, tráfego, verificação ou benefícios que ainda não estejam implementados.
- O valor mensal é fixo em 2.000 CVE. Não foram aprovados descontos, períodos de tolerância, planos anuais ou regras especiais de renovação.

### Auditoria técnica e plano de migração comercial — 18/12/2026

A revisão técnica confirmou que o modelo antigo está ligado a regras de servidor, não apenas a textos da interface:

- O formulário de publicação consulta `get_launch_campaign_status`, calcula as vagas restantes e escolhe entre `submit_listing` e `submit_paid_listing`.
- A função `submit_listing` reserva uma das 50 vagas e cria anúncios com `free_launch`; `submit_paid_listing` rejeita a submissão enquanto houver vagas da campanha.
- A migração `20261126200000_secure_listing_payment_workflow.sql` define pagamentos por anúncio de 1.500 CVE. A migração `20261128084728_admin_revenue_summary_and_payment_amounts.sql` limita os montantes a 1.500 ou 2.500 CVE.
- Os pedidos de destaque por anúncio têm RPCs, montantes e duração próprios. Estes fluxos deixam de ser um produto pago autónomo.
- `ListingPaymentsPanel` apresenta pedidos de pagamento e códigos CVC e precisa ser substituído/adaptado para gerir subscrições de Página Premium, com confirmação administrativa.

**Plano obrigatório antes do lançamento:**

1. Remover da interface, traduções e mensagens toda a campanha antiga de 50 vagas, cobranças por anúncio, cobranças por destaque e referências a tolerância de sete dias.
2. Criar um modelo de subscrição ligado ao ID da Página/empresa, não apenas ao utilizador. Cada página tem o seu próprio estado e histórico; uma empresa não pode ativar ou pagar a subscrição de outra por engano.
3. Implementar pedido de subscrição por 2.000 CVE/mês, geração de referência/código de pagamento, confirmação ou rejeição pelo administrador e registo auditável da decisão.
4. Associar todos os anúncios e serviços da empresa à sua página, sem criar cobranças individuais. A publicação normal não deve depender da subscrição Premium.
5. Aplicar o destaque superior apenas quando a subscrição daquela página estiver ativa. Quando terminar, a página regressa à apresentação normal sem apagar a página, os serviços ou os anúncios.
6. Atualizar o painel administrativo para mostrar cada página, empresa, estado da subscrição, pagamentos pendentes e histórico.
7. Testar expiração, renovação, rejeição, tentativas duplicadas, permissões do proprietário e isolamento entre empresas. Não ativar subscrições com dados fictícios.

A migração deverá preservar histórico financeiro existente e não apagar registos antigos. Pedidos e pagamentos antigos devem ser reconciliados antes de qualquer conversão. Não executar SQL nem alterar dados reais até a migração estar revista, testada em ambiente seguro e aprovada.

### Estado de segurança da alteração

A decisão comercial está aprovada, mas **a implementação ainda não foi aplicada**. As RPCs, tabelas e registos existentes permanecem intactos. Nenhuma subscrição ou pagamento foi criado, ativado, cancelado ou alterado nesta etapa.

### Auditoria adicional de arquitetura — 18/12/2026

A inspeção direta do esquema e do código confirmou dois bloqueios adicionais que precisam ser tratados antes de ativar o modelo comercial:

- A tabela `professional_pages` possui a restrição única `professional_pages_one_per_owner` sobre `owner_id`. Isto impede um proprietário de criar páginas para duas ou mais empresas independentes. A migração deverá substituir essa regra por permissões de propriedade por página, preservando o isolamento de cada `page_id`.
- O mapa antigo de slugs indexado apenas por `owner_id` foi removido do `src/App.tsx`. O novo painel carrega páginas por `id` e associa subscrições/serviços a `page_id`, permitindo várias páginas por conta depois de aplicada a migração.
- O formulário de publicação no frontend passou a chamar apenas `submit_listing`, sem consultar a campanha nem escolher uma rotina paga. A migração proposta substitui a função de servidor para publicação gratuita; essa alteração ainda não foi aplicada ao Supabase.
- O frontend deixou de criar pedidos de destaque individual. A migração proposta desativa a RPC de novos pedidos e mantém a revisão administrativa apenas para reconciliar pedidos históricos já existentes.
- As políticas RLS atuais de páginas, serviços e ligações usam `owner_id` e verificações da página. A alteração para várias páginas por proprietário deve manter validação conjunta de `auth.uid()`, `page_id` e `owner_id`, sem permitir que um proprietário associe anúncios de outra pessoa.

**Estado naquela fase da auditoria:** apenas leitura de esquema, funções e políticas. Depois dessa análise, o código do frontend foi atualizado na branch e a migração foi preparada como ficheiro SQL. Não foram executadas migrações, alterações de tabelas, criação de subscrições ou operações financeiras.

### Primeira migração técnica preparada — 18/12/2026

Foi adicionada à branch uma migração SQL proposta, ainda não aplicada a qualquer base de dados:

`supabase/migrations/20261218120000_company_page_premium_subscriptions.sql`

A proposta:
- remove a restrição de uma página profissional por proprietário;
- cria histórico de pedidos/subscrições Premium associados a `page_id`, com valor fixo de 2.000 CVE;
- mantém código de pagamento, banco, referência, estado, datas do período e auditoria de revisão;
- permite apenas um pedido pendente por página;
- separa a leitura pública do estado Premium dos dados privados de pagamento;
- cria RPCs de pedido pelo proprietário da página e de confirmação/rejeição por administrador;
- faz a renovação começar depois do período já pago, sem sobrepor ou perder dias.

**Bloqueios antes de aplicar esta migração:** apesar da atualização do frontend, ainda é necessário concluir a página pública da empresa e o destaque visual Premium, validar a migração/RLS/RPC num ambiente isolado e executar testes de integração. A migração continua sem ser aplicada ao projeto Supabase ligado.

A migração foi apenas escrita no GitHub. Não foi executada no Supabase; não foram criados pedidos, subscrições ou pagamentos reais. É necessária validação SQL em ambiente isolado, testes de RLS/RPC e integração do frontend antes de qualquer aplicação.

### Implementação inicial no frontend — 18/12/2026

A branch passou a incluir `src/components/ProfessionalPagePremiumPanel.tsx`, integrado em Minha Conta e no painel administrativo. A primeira versão permite:
- criar uma página por empresa/profissional com identidade, setor, contactos, localização, descrição e links;
- gerir páginas independentes da mesma conta (dependente da migração que remove a restrição antiga por proprietário);
- associar anúncios publicados do proprietário à página;
- adicionar serviços à página;
- solicitar Premium por página, com escolha BCA/BCN e código CVC;
- mostrar estado e histórico da subscrição;
- apresentar ao administrador os pedidos pendentes e permitir confirmar/rejeitar pela RPC.

O formulário de publicação foi alterado para usar apenas a rotina gratuita `submit_listing`. A migração substitui essa rotina para remover o limite da campanha e a validade de três meses, desativa a rotina antiga de anúncios pagos e impede novos pedidos de destaque individual. Os fluxos administrativos antigos permanecem apenas para reconciliação de pagamentos já existentes.

**Estado atual:** a página pública por slug (`/empresa/:slug`) foi integrada e apresenta identidade da empresa, contactos, galeria, serviços e anúncios associados; consulta a RPC de estado Premium para aplicar o destaque visual apenas quando a subscrição está ativa. O GitHub Actions nº 155 passou em TypeScript e build no commit `4668ebe63af59fee45b1cc83ab8e5beab72cce12`. Ainda faltam testes funcionais da página e dos fluxos de subscrição, bem como testes da migração/RLS/RPC em ambiente isolado. O Preview Vercel para este commit não existe; o READY encontrado pertence a um commit anterior. Nenhuma migração foi executada no projeto Supabase ligado.

### Validação de código e estado do Preview — 18/12/2026

- O GitHub Actions nº 145 concluiu com sucesso **TypeScript and production build** no commit `b2346b89472107d33d6633ba55d8cc4c3cb6bc20`, que já incluía o novo painel de páginas e a integração em Minha Conta/Administração.
- Foi feita depois uma pequena correção adicional no cartão de anúncios da conta para deixar de apresentar o estado de pagamento individual; essa alteração está no commit `6f4e54fe90774190ef8fcf138c0fe6e800738537` e aguarda a sua própria execução CI.
- A notificação Vercel READY encontrada corresponde ao commit antigo `ee96f231bc29fbb01d228614c198903d3cdb3624`, não ao código atual. A consulta por SHA ao HEAD atual não encontrou deployment. Portanto, não existe Preview atual validado para esta implementação.
- A Vercel continua a reportar o limite diário de deployments da conta. Não se deve usar o Preview antigo para validar alterações posteriores.

A branch permanece em Draft. Não houve promoção, merge ou alteração da base de dados Supabase.

### Página pública de empresa integrada — 18/12/2026

Foi criada a rota `/empresa/:slug` através de `src/components/PublicProfessionalPage.tsx`. A página carrega apenas páginas ativas, apresenta identidade, localização, contactos, website/redes sociais, galeria, serviços ativos e anúncios publicados associados. O estado Premium é consultado pela função pública segura `professional_page_has_active_premium`; quando a subscrição está ativa, a apresentação usa uma moldura e identidade visual Premium mais destacada. Quando não está ativa, a página continua disponível com apresentação normal.

O painel de gestão inclui agora um link para abrir a página pública. A integração foi compilada com sucesso no GitHub Actions nº 155. Não foi possível fazer validação visual, porque não existe deployment Vercel para o SHA atual.

### Limite de testes Supabase

A consulta de branches do projeto encontrou apenas a branch principal; não existe uma branch de desenvolvimento isolada. A criação de uma branch Supabase pode gerar custo horário, pelo que não será criada sem o custo exato ser apresentado e aceite. A migração proposta continua apenas no GitHub.

## Auditoria adicional do esquema Supabase (2026-12-19, somente leitura)

- Confirmado no projeto principal: `professional_page_subscriptions` ainda não existe e a constraint `professional_pages_one_per_owner` continua ativa. A migração não foi aplicada.
- Confirmadas as assinaturas existentes das RPCs antigas: `submit_listing(text,text,text,text,text,text,text,text,text,text)`, `submit_paid_listing(text,text,text,text,text,text,text,text,text,text,boolean)` e `request_listing_featured_promotion(uuid,text)`. A migração preparada corresponde às assinaturas existentes e revoga o acesso dos utilizadores às duas rotas de cobrança individual antigas.
- A tabela `listings` aceita `listing_status='pending'`, `payment_status='confirmed'` e `payment_method='other'`; `slot_number` e `expires_at` são anuláveis. O novo RPC grava anúncios gratuitos como pendentes, sem reservar vaga de campanha nem atribuir expiração.
- O trigger `listings_auto_publish_after_payment` é `AFTER UPDATE OF payment_status`, não `AFTER INSERT`; a inserção inicial com pagamento confirmado não publica automaticamente o anúncio. A moderação manual continua a ser necessária.
- As políticas atuais de `professional_pages`, `professional_services` e `professional_page_listings` já limitam criação/gestão ao proprietário e mantêm a leitura pública condicionada ao estado ativo/publicado. A migração ainda precisa de teste integrado após aplicar num ambiente isolado.
- GitHub Actions #157 passou (TypeScript e build) no commit `89f8703e20fc21e712dc92af9c2cf5d1fa3e6073`; Vercel Preview do mesmo commit está READY. A revisão visual manual desktop/mobile continua pendente.
- Estas consultas foram exclusivamente SELECT/read-only. Nenhum registo, função, política, tabela ou pagamento foi alterado no Supabase.
- A auditoria da função `get_admin_revenue_summary()` encontrou que o painel de receitas atual soma apenas pagamentos de anúncios e destaques antigos. A migração foi complementada para incluir cada subscrição Premium confirmada, pela data de revisão, sem contar pedidos pendentes ou rejeitados. Continua por testar em ambiente isolado.


## Auditoria quantitativa de reconciliação — 19/12/2026

Contagem refeita diretamente sobre os arrays versionados nesta branch, sem somar inventários independentes:

| Conjunto | Registos | Tratamento |
|---|---:|---|
| Alojamentos | 372 | Catálogo estruturado; fonte original preservada |
| Restaurantes | 247 | Catálogo estruturado; divergência histórica de 248 continua por reconciliar |
| Transportes | 46 | 43 com `publicVisible: true`; 3 mantidos fora da publicação |
| Construção | 117 | 79 diretório-base + 17 fornecedores + 17 referências em líderes/pequenos operadores + 4 empresas setoriais |
| Imóveis no inventário antes da separação | 17 | Candidatos transferidos para a fila privada; já não entram no master enviado ao navegador |
| **Inventário estruturado identificado antes da separação** | **799** | 782 continuam no master de categorias e 17 candidatos imobiliários passaram para a fila privada |

A soma 372 + 247 + 46 + 117 + 17 = 799 confirma a dimensão do inventário identificado antes da separação dos candidatos imobiliários. Após a alteração de segurança, o master carregado no navegador contém 782 registos; os 17 candidatos imobiliários estão destinados à fila privada da migração. Os 799 registos não devem ser apresentados como 799 empresas ativas ou verificadas: a maior parte conserva estado de fonte pública e exige confirmação de atualidade.

### Inventários separados — não somar ao master

- `national-directory-research-leads.ts`: 104 pistas sem URL/fonte individual e sem visibilidade pública. A versão histórica da PR #19 documentava 119 candidatos; faltam identificar e reconciliar 15 referências dessa versão.
- `national-prospecting-directory.ts`: foram encontrados 570 IDs `CV-NAT-####` no ficheiro atual. A documentação/histórico anterior referia 571; a diferença de uma referência precisa de reconciliação. Estas fichas têm fontes públicas registadas, mas não estão integradas no master nem ligadas ao componente público.
- PR #24 do repositório anterior: 82 referências de empresas/fontes imobiliárias + 17 perfis profissionais. A PR #25 descreveu a incorporação destas 99 referências no catálogo de trabalho antigo, antes de deduplicação. Não adicionar automaticamente 99 aos 799 atuais.
- O levantamento turístico separado de 321 referências, referido na documentação histórica da PR #25, ainda não foi localizado como conjunto identificável nesta branch ou nos ficheiros consultados. Não foi recuperado nem contabilizado nesta auditoria.
- A base imobiliária histórica de 299 referências e os 71 candidatos internos associados à investigação da PR #100 continuam conjuntos distintos e não reconciliados. O ficheiro imobiliário atualmente ligado ao master contém 17 fichas; não assumir que representa os 299 ou os 71.

### Lacunas de produto identificadas

1. O componente `NationalDirectoryCore` apresenta até 12 resultados por categoria e permite pesquisa/filtro por ilha. Não oferece paginação nem uma fila operacional para decidir individualmente sobre todas as pistas.
2. O modo `canAdmin` permite consultar o master completo, mas as 104 pistas adicionais são apenas contabilizadas no ecrã; não existe ali uma revisão individual dessas pistas.
3. O conjunto de 570 registos de prospeção está num ficheiro separado e não é importado nem apresentado por uma interface de revisão.
4. A reconciliação de duplicados continua a ser uma tarefa editorial manual. Não eliminar, fundir ou publicar automaticamente registos com base apenas em semelhança de nome/contacto.
5. A validação de fontes, contactos, licenças, atividade atual e autorização editorial deve preceder a promoção pública de cada registo.

### Estado desta auditoria

Esta atualização é documental e baseada nos ficheiros da branch `feat/v2-national-directory-consolidation`. Não altera o catálogo, não cria nem elimina registos, não executa migrações, não altera Supabase e não publica em produção. A PR #102 deve continuar Draft até à criação/teste da fila de revisão, reconciliação dos inventários pendentes e validação visual e funcional.


### Salvaguarda adicional do bundle público — 19/12/2026

A revisão do componente confirmou que o ficheiro `national-directory-research-leads.ts` estava importado diretamente em `NationalDirectoryCore`, embora a interface só utilizasse a contagem das pistas. Como o componente é executado no cliente, importar o módulo completo podia incluir os 104 registos internos (incluindo contactos) no bundle enviado ao navegador, mesmo sem os mostrar nos cartões.

Foi corrigido no commit seguinte: o componente passou a utilizar apenas o metadado numérico de 104 pistas e deixou de importar o ficheiro com os respetivos registos. A lista de pistas continua preservada no repositório, mas já não é necessária para renderizar a homepage.

**Limite ainda existente:** `national-directory-master.ts` continua a ser importado pelo componente público e contém registos que a interface filtra apenas no cliente. Por isso, `suggestedPublicVisibility === false` é atualmente uma regra de apresentação, não uma barreira de confidencialidade. Antes de tratar candidatos ou dados internos como confidenciais, será necessário separar os dados públicos dos dados de revisão e servir estes últimos por uma camada protegida no servidor, com autorização/RLS. Não considerar a atual filtragem visual como controlo de acesso.


## Implementação da fila privada de revisão — 19/12/2026

Foi criada a migração proposta `supabase/migrations/20261219194500_national_directory_review_queue.sql` e a interface `NationalDirectoryReviewPanel`, integrada no painel administrativo da V2.

### Inventário carregado na fila privada

A migração prepara 691 referências para revisão, sem as publicar:
- 570 fichas do inventário de prospeção nacional;
- 104 pistas de pesquisa histórica sem fonte individual;
- 17 candidatos imobiliários recuperados do histórico.

As fichas sem URL direta começam em `needs_source`; as restantes começam em `pending`. O identificador de origem é preservado e existe unicidade por conjunto + identificador, permitindo reaplicar a migração sem duplicar registos.

### Funcionalidades da interface

- Pesquisa por nome, filtro por ilha, origem e estado editorial.
- Paginação de 20 fichas.
- Abertura da fonte original, website e notas de investigação.
- Nota interna por ficha.
- Decisões individuais: pedir confirmação, assinalar falta de fonte, possível duplicado, rejeitar ou marcar como apto para validação editorial.
- Registo do administrador e data da revisão.

**Apto para validação editorial não significa publicado.** A fila não cria anúncios, não altera o diretório público e não toca em páginas Premium ou pagamentos.

### Segurança e separação do bundle público

- A tabela tem RLS ativo e políticas de leitura/atualização limitadas a utilizadores autenticados que passem `public.is_conecta_admin()` (moderador/master ativo).
- A role `anon` não recebe privilégios. A role autenticada só recebe SELECT e UPDATE das colunas de revisão.
- Não existem operações client-side de INSERT ou DELETE.
- Os 17 candidatos imobiliários deixaram de ser importados pelo master carregado na homepage; ficam apenas na fila privada da base de dados quando a migração for aplicada.
- O componente público deixou de permitir que `canAdmin` contorne o filtro de visibilidade. Administradores veem a mesma seleção pública na homepage; a revisão dos candidatos acontece no painel administrativo.

### Limites antes da ativação

A migração está apenas versionada na PR. Ainda não foi aplicada nem testada em ambiente isolado. A fila só mostrará os 691 registos depois de a migração ser revista e aplicada num ambiente de desenvolvimento/branch Supabase. Não aplicar diretamente à produção. A área administrativa foi integrada no código, mas a compilação e o Preview do novo HEAD ainda têm de concluir.
