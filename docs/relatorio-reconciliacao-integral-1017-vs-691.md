# Relatório de reconciliação integral — catálogo 1.017 vs fila V2 691

Data: 19/12/2026  
Fonte de origem: `docs/reconciliacao-catalogo-1017-vs-fila-691.csv` (1.017 linhas)  
Destino: Supabase de desenvolvimento `lpbpziplgnlpburevtyx`, tabela `public.national_directory_review_queue`. Fotografia inicial: 691 linhas. Após implementação do staging: 1.565 linhas, incluindo 874 novas referências do catálogo.  
Modo: comparação inicial read-only, seguida de importação controlada apenas no ambiente de desenvolvimento; produção não foi alterada.

## 1. Resultado global

A matriz de origem foi comparada com todas as 691 linhas da fila privada V2. A classificação editorial já existente na matriz foi preservada e ligada aos IDs concretos da fila. O resultado cobre as 1.017 linhas:

| Classe | Registos de origem | Significado |
|---|---:|---|
| `exact_name` | 143 | Nome normalizado igual; provável representação existente, requer validação de identidade |
| `phone_match_review` | 23 | Telefone coincidente, mas nome diferente; revisão manual obrigatória |
| `similar_name_review` | 2 | Nome semelhante; revisão manual obrigatória |
| `no_exact_match_review` | 849 | Sem correspondência forte identificada nesta passagem |
| **Total** | **1.017** | |

Há 168 linhas de origem com pelo menos um candidato de correspondência (143 + 23 + 2). Essas linhas apontam para **163 IDs únicos da fila**. A diferença resulta de um mesmo registo da fila ser referenciado por mais de uma linha de origem e de alguns nomes de origem apontarem para mais de um candidato.

**Não** se deve interpretar 849 como 849 entidades novas ou ausentes. Também não se deve interpretar 143 como 143 duplicados confirmados. A correspondência nominal é uma indicação para reconciliação, não uma autorização para fundir.

## 2. Composição das 1.017 referências

| Conjunto de origem | Total | Nome exato | Telefone | Nome semelhante | Sem correspondência forte |
|---|---:|---:|---:|---:|---:|
| Alojamento | 372 | 8 | 5 | 1 | 358 |
| Restaurantes | 247 | 4 | 4 | 0 | 239 |
| Transportes | 46 | 1 | 2 | 1 | 42 |
| Construção | 79 | 7 | 11 | 0 | 61 |
| Fornecedores de materiais | 17 | 0 | 0 | 0 | 17 |
| Empresas do setor da construção | 4 | 2 | 0 | 0 | 2 |
| Pequenas empresas de construção | 14 | 0 | 0 | 0 | 14 |
| Líderes nacionais de construção | 3 | 0 | 0 | 0 | 3 |
| Pesquisa imobiliária de imóveis | 17 | 17 | 0 | 0 | 0 |
| Candidatos adicionais de pesquisa | 119 | 104 | 1 | 0 | 14 |
| Perfis imobiliários adicionais | 99 | 0 | 0 | 0 | 99 |
| **Total** | **1.017** | **143** | **23** | **2** | **849** |

## 3. Fotografia inicial da fila V2

A consulta integral inicial encontrou 691 linhas:

| Dataset na fila | Total | `pending` | `needs_source` |
|---|---:|---:|---:|
| `prospecting` | 570 | 553 | 17 |
| `research` | 104 | 0 | 104 |
| `property` | 17 | 3 | 14 |
| **Total** | **691** | **556** | **135** |

Nesta fotografia não foram encontrados registos nos estados `needs_info`, `approved_for_editorial`, `rejected` ou `duplicate`. Os 691 registos não eram todos aprovados: 135 estavam em `needs_source`.

## 4. Qualidade e limites da correspondência

- Não foi encontrada correspondência exata entre a chave completa `source_set + source_id` da matriz e a chave `source_dataset + source_record_id` da fila. A ligação atual usa nome, telefone ou semelhança, não uma chave de origem partilhada.
- Os 143 nomes exatos incluem 10 linhas de origem com mais do que um candidato de fila.
- Foram encontrados 163 IDs distintos da fila referenciados por 168 linhas de origem; 14 IDs da fila aparecem associados a mais de uma linha de origem.
- As 23 correspondências por telefone não provam que as entidades sejam as mesmas. Alguns exemplos exigem atenção especial: Fogo Marisa / Casa Marisa 2.0; Divin’Art / Hélder Bentub; Residencial Bela Sombra / SS Travel; Bellcantoo / U ACONCHEGO; Construções OÁSIS / Oasis Buildings.
- O telefone pode ser partilhado por várias atividades, receção, agência ou profissional. Nenhum destes casos deve ser fundido automaticamente.
- As duas semelhanças de nome são Casa Beira Mar / Casa Beiramar e Frank Imobiliária e Transportes / Frank — Imobiliária e Transportes.
- O caso **Serralharia Vidal** apresenta dois registos de fila com o mesmo nome, um associado a Sal e outro a Boa Vista. As duas referências de origem não devem ser fundidas nem atribuídas a uma só ilha sem confirmação.
- Os restantes nomes repetidos em duas fontes (por exemplo, Cabo Verde Diving Aquarium, No Limits Adventure Boa Vista, Diving Center Riamar, KulturaTour, Strela Tours, R&S Tours, Montour Cap Vert e Santo Antão Tours) apontam para um registo de prospeção e outro de pesquisa. Podem ser duplicação da mesma entidade no diretório, mas é preciso preservar fontes e verificar se os dois registos têm dados complementares antes de consolidar.
- Nenhuma correspondência foi considerada comprovada apenas por website genérico.

## 5. Ficheiro integral linha a linha

A matriz detalhada contém 1.017 linhas, com:
- ID e conjunto de origem;
- nome, categoria, ilha, município, localização e contactos da origem;
- classe de reconciliação;
- todos os IDs e nomes candidatos da fila;
- categorias, ilhas, municípios, contactos e estado de revisão do registo candidato;
- comparações de nome, ilha, município e telefone;
- decisão editorial recomendada.

Ficheiro: `docs/reconciliacao-completa-1017-vs-691-detalhada.csv`.

## 6. Implementação no ambiente de desenvolvimento

Foram carregadas **874 referências** na fila privada, com chave estável e idempotente `CAT1017:<source_id>`. A seleção incluiu os 849 sem correspondência forte e os 25 casos ambíguos (23 por telefone e 2 por nome semelhante). As 143 correspondências por nome exato não foram reinseridas como novos registos; permanecem associadas aos candidatos existentes através da matriz de reconciliação.

| Estado atribuído às 874 novas referências | Total | Regra aplicada |
|---|---:|---|
| `pending` | 535 | Referências com telefone/email e localização registada, sem correspondência forte/ambiguidade |
| `needs_source` | 2 | Website como único contacto, mas localização disponível; validar funcionamento e atribuição |
| `needs_info` | 337 | 217 sem contacto + 25 ambiguidades + 95 perfis website-only sem localização + 4 perfis sem contacto/localização |
| **Total importado** | **874** | |

Distribuição dos novos registos: `prospecting` 760 (521 pending, 2 needs_source, 237 needs_info), `research` 15 (14 pending, 1 needs_info), `property` 99 (todos needs_info). O campo `source_label` preserva o conjunto original e as notas guardam a classe de reconciliação e os IDs candidatos, sem modificar as notas dos 691 registos anteriores.

**Correção de qualidade geográfica:** a verificação direta das 1.017 linhas encontrou 99 referências sem ilha, município e localização preenchidos — todas no conjunto `realEstateProfiles`. A informação anterior de que todos os 1.017 tinham localização estava incorreta. Por isso, os 99 perfis foram colocados em `needs_info`, mesmo quando têm website, até ser recolhida uma localização identificável. Apenas 2 outros registos com website como único contacto e localização presente ficaram em `needs_source`.

**Verificação posterior:** 1.565 linhas no total; 874 com prefixo `CAT1017:`; 1.565 chaves de origem distintas; zero linhas malformadas. Estados globais após correção geográfica: 1.091 `pending`, 137 `needs_source`, 337 `needs_info`. RLS continua ativa na tabela. A importação foi feita em lotes de até 100 linhas com `ON CONFLICT DO NOTHING`.

Seed reproduzível guardado em `supabase/seeds/national-directory-candidates-1017.sql`.

## 7. Próxima etapa segura — revisão e integração editorial

Antes de qualquer escrita, é necessário produzir um plano de decisão por registo:
1. **Já representado**: correspondência nominal confirmada com identidade, atividade e localização compatíveis.
2. **Possível duplicado**: nome/telefone semelhantes, contacto partilhado ou mais de um candidato; exige decisão humana.
3. **Candidato novo**: sem par na fila após comparação por nome, contacto, domínio/URL, localização e categoria, e com a fonte mínima comprovada.
4. **Enriquecimento necessário**: falta contacto, localização ou fonte individual.
5. **Conflito**: ilha, categoria, identidade ou contacto divergente.

A lista de 849 sem correspondência forte deve ser examinada por grupos e por evidência. Não pode ser convertida diretamente num lote de importação.

A integração deverá usar uma chave idempotente própria e estável, por exemplo `source_dataset + source_record_id`, depois de reconciliar e fixar os IDs canónicos. A matriz de origem usa atualmente IDs compostos diferentes dos IDs da fila; não se deve improvisar uma migração baseada apenas no nome.

## 8. Salvaguardas

- A fila original de 691 registos foi preservada; os novos registos foram adicionados com prefixo próprio.
- Nenhuma das 874 referências importadas foi publicada automaticamente.
- Nenhuma escrita no Supabase de produção.
- Nenhuma fusão, eliminação, alteração de anúncios, pagamentos ou reservas.
- RLS permanece ativa; o acesso continua condicionado pelas políticas de administração Conecta.
- PR #105 e PR #102 continuam Draft; nenhum merge nem deployment de produção foi executado.

**Conclusão:** a reconciliação integral está documentada e os 874 casos sem correspondência forte ou ambíguos estão agora disponíveis para revisão privada no Supabase de desenvolvimento. As 143 correspondências nominais não foram duplicadas. O passo seguinte é validar a experiência do painel administrativo e rever os casos em lote, sem publicar automaticamente.
