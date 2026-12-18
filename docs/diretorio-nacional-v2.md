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
