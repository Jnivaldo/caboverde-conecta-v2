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


## Reconciliação integral dos 1.017 registos — passagem por nomes e contactos

Data: 19/12/2026. Foram novamente extraídos os ficheiros históricos das branches `feat/national-directory-consolidation` e `feat/imobiliarias-directory`, e comparados em modo de leitura com as 691 linhas da fila no Supabase de desenvolvimento.

### Cobertura da extração

A extração recuperou os **1.017 registos**, com a seguinte composição:

| Conjunto | Extraídos |
|---|---:|
| Alojamento | 372 |
| Restaurantes | 247 |
| Transportes | 46 |
| Construção | 79 |
| Fornecedores de materiais | 17 |
| Pequenas empresas/líderes de construção | 17 |
| Empresas do setor da construção | 4 |
| Pesquisa imobiliária de imóveis | 17 |
| Diretório imobiliário adicional | 99 |
| Candidatos adicionais de pesquisa | 119 |
| **Total extraído** | **1.017** |

### Correspondências por nome

Foi aplicada normalização conservadora: remoção de acentos, caixa e pontuação, preservando as palavras e os sufixos empresariais.

- **143 correspondências exatas por registo de origem**, correspondentes a 141 nomes normalizados distintos (há nomes repetidos entre conjuntos de origem).
- Nos 799 registos estruturados: 22 correspondências nos 782 registos não imobiliários — alojamento 8, restaurantes 4, transportes 1, construção 7, fornecedores 0, pequenas empresas/líderes 0 e empresas do setor 2 — e os 17 imóveis coincidem com os 17 registos `property` da fila.
- Nos 119 candidatos adicionais de pesquisa: 104 correspondências exatas e 15 sem correspondência exata.
- Nos 99 registos imobiliários adicionais: 0 correspondências exatas por nome.
- Restam 874 registos de origem sem correspondência exata por nome. Isto não prova que estejam ausentes da fila: podem existir nomes comerciais diferentes, contactos partilhados, abreviaturas ou variações de identificação.

### Cruzamento por contacto

- Foram encontrados **103 pares distintos de nome de origem + nome da fila + telefone coincidente**. Este número conta pares de evidência, não entidades únicas nem registos novos.
- Dois pares apresentam conflito claro de ilha e ficam sinalizados para revisão: **JMP** (origem indica São Vicente; fila indica Santiago) e **CERPA** (origem indica Boa Vista; fila indica Santiago).
- Os restantes pares têm ilha igual ou compatível, mas um telefone partilhado continua a não provar identidade. Há casos de números associados a nomes diferentes e casos de uma mesma referência aparecer em mais de uma categoria.
- Foram encontrados 8 pares com email exatamente coincidente.
- Não foi obtida correspondência exata pelo campo website nesta passagem. URLs de páginas de diretório ou listagens oficiais partilhadas por muitas entidades não foram usadas como prova de identidade.

### Nomes semelhantes para revisão humana

Foram destacados três pares com elevada semelhança textual e ilha compatível:
- Casa Beira Mar / Casa Beiramar — Fogo;
- Palmeira da Cruz Ecolodge / Palmeira da Cruz Eco-Lodge — Santo Antão;
- CONST-ROL — Projetos e Fiscalizações / Constrol — Projetos e Fiscalização — Santiago.

Estes pares são candidatos a correspondência, não confirmações. A validação deve consultar também município, morada, categoria, contacto e fonte original.

### Conclusão e limites

A reconciliação integral confirma que a fila de 691 e o catálogo histórico de 1.017 têm sobreposições reais, mas não permite calcular o número final de novos registos apenas por subtração ou por um único campo. A classificação correta deve continuar a ser feita por registo, preservando a origem e assinalando conflitos.

**Nenhuma escrita foi executada no Supabase.** Não houve importação, atualização, fusão, eliminação, publicação, merge ou deploy de produção. A PR continua Draft. A próxima etapa é produzir uma matriz linha a linha com identificador original, candidato da fila, campos coincidentes, campos contraditórios e decisão editorial pendente; só depois se poderá desenhar uma importação incremental para desenvolvimento.


## Matriz linha a linha — 1.017 referências

Foi criada a matriz `docs/reconciliacao-catalogo-1017-vs-fila-691.csv`, com uma linha por referência de origem e colunas para identificador, conjunto, nome, categoria, localização, contactos, fonte, classificação preliminar e IDs/nomes candidatos na fila.

Classificação automática preliminar da matriz:
- 143 `exact_name` — correspondência exata por nome normalizado;
- 23 `phone_match_review` — sem nome exato, mas com telefone coincidente;
- 2 `similar_name_review` — sem nome exato ou telefone identificado, mas com elevada semelhança de nome e ilha compatível;
- 849 `no_exact_match_review` — sem correspondência forte encontrada pelos critérios desta passagem.

A classificação `no_exact_match_review` **não significa que o registo seja novo ou esteja ausente**. Significa apenas que esta comparação não encontrou evidência suficiente. Os 103 pares de telefone reportados na secção anterior incluem sobreposições com correspondências exatas; apenas 23 referências ficaram classificadas como correspondência por telefone sem nome exato. Os cruzamentos por email observados já coincidem com pares encontrados por nome/telefone, não acrescentando uma classe separada nesta versão da matriz.

A matriz é um instrumento de revisão, não um ficheiro de importação. Não deve ser carregada diretamente para a fila nem usada para criar anúncios. A validação humana continua necessária, em especial nos conflitos de ilha, contactos partilhados, categorias repetidas e fontes sem URL individual.
