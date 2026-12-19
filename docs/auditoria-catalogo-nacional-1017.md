# Auditoria e reconciliação do catálogo nacional — 1.017 referências

Data da auditoria: 19/12/2026

## Objetivo

Preservar o catálogo nacional consolidado na investigação anterior e preparar a sua integração na V2 através da fila privada de revisão. Este documento é uma auditoria de proveniência e contagens; não é uma ordem de importação nem uma autorização para publicar referências.

## Composição confirmada do catálogo de trabalho

A PR #25 do repositório histórico `Jnivaldo/CaboVerdeConecta` documenta 1.017 referências brutas, antes da deduplicação:

| Conjunto | Registos |
|---|---:|
| Alojamento | 372 |
| Restaurantes | 247 |
| Transportes | 46 |
| Construção, fornecedores e empresas do setor | 117 |
| Pesquisa imobiliária de imóveis | 17 |
| **Subtotal estruturado** | **799** |
| Candidatos adicionais de pesquisa nacional | 119 |
| Empresas/agências imobiliárias | 82 |
| Perfis/candidatos profissionais imobiliários | 17 |
| **Total bruto de trabalho** | **1.017** |

Os 117 registos de construção e cadeia de fornecimento são compostos por:
- constructionDirectory: 79
- constructionMaterialSuppliers: 17
- constructionSmallBusinesses: 14
- constructionNationalLeaders: 3
- constructionSectorCompanies: 4

Os 99 registos imobiliários adicionais provêm da PR #24:
- 82 empresas e fontes imobiliárias;
- 17 perfis/candidatos profissionais.

## Ficheiros e proveniência histórica

Repositório histórico: `Jnivaldo/CaboVerdeConecta`

- PR #25: `https://github.com/Jnivaldo/CaboVerdeConecta/pull/25`
- PR #24: `https://github.com/Jnivaldo/CaboVerdeConecta/pull/24`
- Branch de consolidação: `feat/national-directory-consolidation`
- Branch do diretório imobiliário: `feat/imobiliarias-directory`

Ficheiros de origem identificados:
- `lib/public-directory-data.ts`
- `lib/construction-directory-data.ts`
- `lib/construction-material-suppliers.ts`
- `lib/construction-national-leaders.ts`
- `lib/construction-sector-companies.ts`
- `lib/property-directory-data.ts`
- `lib/national-directory-research-leads.ts`
- `lib/national-directory-master.ts`
- `lib/national-directory-catalogue.ts`
- `lib/real-estate-agencies.ts` (branch `feat/imobiliarias-directory`)

A coleção unificada histórica preserva IDs e fontes. A documentação da PR #25 declara expressamente que os 1.017 são contagem bruta anterior à deduplicação e que nenhum candidato deve ser publicado automaticamente.

## Estado da fila privada já preparada na V2

Repositório V2: `Jnivaldo/caboverde-conecta-v2`

A migração `supabase/migrations/20261219194500_national_directory_review_queue.sql`, na branch `feat/v2-national-directory-consolidation`, contém um seed de 691 referências:

| Origem na fila V2 | Registos |
|---|---:|
| prospecting | 570 |
| research | 104 |
| property | 17 |
| **Total** | **691** |

A migração foi aplicada apenas no projeto Supabase de desenvolvimento, segundo o registo de validação da PR #102. Não foi aplicada em produção. A fila tem RLS e é privada a administradores Conecta ativos. A aprovação editorial não publica automaticamente fichas.

## Comparação preliminar por nome normalizado

Foi feita uma comparação de nomes entre os 1.017 registos de origem e as 691 linhas existentes na fila do Supabase de desenvolvimento. A normalização remove acentos, diferenças entre maiúsculas/minúsculas e pontuação, mas preserva as palavras.

- Correspondências exatas encontradas: 143 nomes.
- Pesquisa estruturada (799): 22 correspondências exatas em 782 registos não imobiliários; os 17 candidatos imobiliários correspondem aos 17 registos da origem já presentes na fila.
- Candidatos adicionais de pesquisa (119): 104 correspondências exatas; 15 nomes não tiveram correspondência exata.
- Diretório imobiliário adicional (99): não foram encontradas correspondências exatas por nome nesta comparação.

Este resultado é apenas um primeiro filtro. Variações de nome, abreviaturas, nomes comerciais/legais diferentes e entidades com contactos partilhados podem esconder correspondências adicionais. Por isso, os 874 nomes sem correspondência exata **não devem ser importados automaticamente** nem considerados automaticamente ausentes. A próxima comparação deve cruzar telefone, URL, ilha/município e similaridade de nome, e gerar uma lista de candidatos para revisão humana.

## Diferença a reconciliar — não assumir ausência sem comparar

A diferença aritmética entre 1.017 e 691 é 326 referências. Isto **não prova** que existam exatamente 326 registos ausentes: os conjuntos podem conter sobreposições, fontes repetidas, registos com identificadores diferentes ou entidades representadas em mais de uma investigação.

A reconciliação deve comparar cada registo por:
1. identificador de origem e conjunto original;
2. nome normalizado, sem eliminar o nome original;
3. ilha e município;
4. telefone e email;
5. URL da fonte;
6. categoria e natureza do registo.

O resultado deve classificar cada correspondência como:
- já representado na fila V2;
- novo registo para a fila;
- possível duplicado para decisão humana;
- dados contraditórios que exigem confirmação;
- referência sem fonte suficiente.

Não fazer fusão ou eliminação automática. Preservar em particular as referências com conflito de ilha/contacto, incluindo os casos conhecidos de entidades com nomes semelhantes.

## Regras editoriais e de publicação

- Alojamento, restaurantes, transportes, empresas, fornecedores e profissionais são referências de diretório, não anúncios colocados por utilizadores.
- Os 119 candidatos adicionais de pesquisa mantêm estado não verificado e visibilidade pública falsa.
- Os 17 candidatos imobiliários históricos permanecem na fila privada até revisão.
- As 82 empresas/agências e 17 perfis profissionais do diretório imobiliário não devem ser apresentados como licenciados/ativos apenas por constarem de uma fonte pública histórica. Para mediação imobiliária, validar a situação e o enquadramento legal junto da fonte competente.
- Não copiar fotografias, descrições ou anúncios de terceiros sem autorização.
- Não converter referências externas em anúncios, reservas, pagamentos ou contas.
- A publicação pública exige validação editorial explícita e revisão de cada registo.

## Próximos passos técnicos

1. Extrair a lista de identificadores e nomes já existentes nos 691 registos da fila V2.
2. Reconciliar os 1.017 registos históricos contra essa lista e produzir um relatório de correspondências/duplicados.
3. Preparar uma migração incremental idempotente apenas com os registos comprovadamente novos, mantendo `(source_dataset, source_record_id)` estável.
4. Testar a migração e RLS exclusivamente no Supabase de desenvolvimento.
5. Verificar contagens e amostras por categoria/ilha antes de solicitar aprovação para qualquer passo posterior.

## Limites desta etapa

- Nenhuma escrita foi feita na base de dados de produção.
- Nenhum anúncio ou referência foi publicado.
- Nenhuma migração foi aplicada em produção.
- Nenhum registo foi fundido ou apagado.
- O backup Supabase e a cópia independente dos objetos Storage ainda precisam de confirmação verificável antes de qualquer operação de escrita em produção.


## Segunda passagem técnica — cruzamento parcial por contactos e nomes semelhantes

Data: 19/12/2026. Esta passagem foi executada em modo de leitura sobre os ficheiros históricos acessíveis na branch `feat/national-directory-consolidation` e as 691 linhas da fila do Supabase de desenvolvimento.

**Âmbito efetivamente processado:** 736 objetos com campo `name` recuperados de seis ficheiros de origem estruturados. Esta extração não cobriu integralmente os 799 registos estruturados: alguns conjuntos usam arrays/tuplos em vez de objetos, e os 99 registos imobiliários adicionais pertencem a outra branch. Por isso, os números seguintes são um subconjunto técnico e não substituem a comparação global anterior.

Resultados no subconjunto processado:
- 23 registos com nome normalizado exatamente igual a uma linha da fila: 22 em `prospecting` e 1 em `research`.
- 43 combinações distintas de nome de origem + nome da fila + telefone coincidente encontradas. Um registo pode gerar mais de uma combinação.
- 12 candidatos de nome semelhante com pontuação igual ou superior a 0,84; são pistas para revisão, não confirmações.
- Exemplos de semelhança forte: “Casa Beira Mar” / “Casa Beiramar” (0,929); “Palmeira da Cruz Ecolodge” / “Palmeira da Cruz Eco-Lodge” (0,962); “SCI — Spencer Construções e Imobiliária” / versão com “&” (0,946); “CONST-ROL” / “Constrol” (0,882).

**Colisões de telefone observadas:** alguns números aparecem associados a nomes diferentes, por exemplo Casa Ramiro/Casa David, SS Travel/Residencial Bela Sombra e Bellcantoo Snack Bar Restaurante/U ACONCHEGO. Isto pode resultar de contactos partilhados, erro de origem, reatribuição de número ou dados históricos. Um telefone coincidente, isoladamente, não prova identidade.

**Falsos positivos da similaridade:** nomes genéricos e palavras comuns produziram candidatos pouco fiáveis, incluindo “Bar Restaurante Vanny” / “Bar Restaurante Zeny” e “Restaurante Mar Azul” / “Restaurante Mar & Sol”. A ilha e a categoria ajudam a rejeitar ou baixar a prioridade destes pares, mas também não provam identidade.

Conclusão desta passagem: os cruzamentos por telefone e semelhança aumentam a cobertura da investigação, mas não permitem uma fusão automática. A próxima etapa deve completar a extração dos conjuntos em formato de tuplo e da branch imobiliária, acrescentar comparação de email/website/URL e localização, e gerar uma folha de revisão com a evidência de cada par. Nenhuma linha foi escrita ou alterada no Supabase; não houve fusões, eliminações nem publicação.
