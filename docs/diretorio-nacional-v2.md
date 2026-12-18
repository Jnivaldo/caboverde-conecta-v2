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

### Auditoria técnica do fluxo comercial — 18/12/2026

A revisão de código identificou dependências que impedem uma simples troca de texto ou preço:

- O formulário de publicação consulta `get_launch_campaign_status`, calcula as vagas restantes e escolhe entre `submit_listing` e `submit_paid_listing`.
- A função `submit_listing` ainda reserva uma das 50 vagas e cria o anúncio com `free_launch`; a função `submit_paid_listing` rejeita a submissão enquanto ainda existirem vagas da campanha. Portanto, a campanha faz parte da lógica transacional da base de dados, não apenas da interface.
- A migração `20261126200000_secure_listing_payment_workflow.sql` define pagamentos por anúncio com valor fixo inicial de 1.500 CVE. A migração `20261128084728_admin_revenue_summary_and_payment_amounts.sql` limita os valores aceites para pagamentos por anúncio a 1.500 ou 2.500 CVE.
- A tabela e a função de pedidos de destaque Premium também têm valores e duração próprios (incluindo 2.500 CVE/30 dias e 1.000 CVE para atualizações adicionais em partes da interface). Estes pedidos não são a mesma coisa que a Página Premium mensal.
- O componente `ListingPaymentsPanel` cria pedidos de pagamento através de RPC, apresenta códigos CVC e permite confirmação administrativa. O fluxo exige que os montantes e as regras do servidor sejam coerentes com o que a interface promete.

**Decisão pendente antes de alterar o modelo de pagamentos:** confirmar se a Página Premium a 2.000 CVE/mês substitui os pagamentos por anúncio e os destaques pagos, ou se é um produto separado. Não inferir esta relação nem criar novos preços, benefícios, prazos, renovações ou regras de ativação.

Até essa decisão, manter intactas as RPCs e tabelas de pagamento, não criar pagamentos fictícios e não executar migrações na base de dados.

### Validação técnica atualizada

- A execução GitHub Actions nº 128, no commit `f86d5b7ba0431d2335155385e5d6a6bb9801011e`, concluiu com sucesso: TypeScript e build Vite aprovados.
- A correção incluiu sete separadores em falta no diretório interno e a tipagem opcional dos campos `email` e `website` de prospeção.
- Ainda não foi encontrado um deployment Preview Vercel para este commit; a validação visual desktop/mobile permanece pendente.
- A PR continua em Draft e não foi integrada na `main`.
