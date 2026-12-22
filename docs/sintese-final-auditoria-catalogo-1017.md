# Síntese final da auditoria do catálogo nacional — 1.017 referências

Data: 19/12/2026  
Repositório: `Jnivaldo/caboverde-conecta-v2`  
Branch: `feat/audit-national-catalogue-1017`  
PR: #105 — Draft, não integrado.

## 1. Conclusão executiva

A leitura e a documentação das 1.017 referências de origem foram concluídas. O catálogo permanece um conjunto editorial de trabalho, não uma lista pronta para publicação nem um ficheiro de importação. A decisão recomendada é avançar para reconciliação técnica e revisão administrativa privada, sem publicar automaticamente qualquer registo.

A contagem bruta preserva a proveniência e antecede a deduplicação. Por isso, 1.017 não equivale a 1.017 entidades únicas.

## 2. Composição original

| Conjunto | Registos |
|---|---:|
| Alojamento | 372 |
| Restaurantes | 247 |
| Transportes | 46 |
| Construção (diretório) | 79 |
| Fornecedores de materiais | 17 |
| Pequenas empresas de construção | 14 |
| Líderes nacionais de construção | 3 |
| Empresas do setor da construção | 4 |
| Pesquisa imobiliária de imóveis | 17 |
| Candidatos adicionais de pesquisa | 119 |
| Perfis imobiliários adicionais (82 empresas + 17 profissionais) | 99 |
| **Total** | **1.017** |

Subtotal estruturado: 799. Candidatos adicionais de pesquisa: 119. Perfis imobiliários adicionais: 99.

## 3. Cobertura de contacto na matriz original

A auditoria estrutural dos campos da matriz encontrou:

- 721 registos com pelo menos um campo preenchido entre telefone, email ou website;
- 296 sem qualquer desses campos preenchido;
- 1.017 com pelo menos um campo de localização entre ilha, município ou localização.

A presença de um campo não comprova que o contacto esteja ativo, pertença à entidade ou seja um canal utilizável. Websites e formulários precisam de teste e atribuição à entidade. Os 296 sem contacto permanecem preservados para enriquecimento.

Distribuição dos 721 com algum campo de contacto por conjunto:
- Alojamento 243/372;
- Restaurantes 192/247;
- Transportes 33/46;
- Construção 79/79;
- Fornecedores 17/17;
- Empresas do setor da construção 3/4;
- Pequenas empresas de construção 0/14;
- Líderes nacionais 1/3;
- Pesquisa imobiliária de imóveis 1/17;
- Candidatos adicionais de pesquisa 57/119;
- Perfis imobiliários adicionais 95/99.

## 4. Reconciliação preliminar com a fila privada V2 (691 registos)

A comparação por nome normalizado produziu:
- 143 correspondências exatas por registo de origem (141 nomes normalizados distintos);
- 23 candidatos com telefone coincidente, sem nome exato, para revisão;
- 2 candidatos com nome semelhante, para revisão;
- 849 sem correspondência forte nesta passagem.

Os 103 pares de telefone encontrados na análise alargada incluem sobreposições com correspondências exatas; não representam 103 entidades novas. Foram identificados dois conflitos claros de ilha (JMP e CERPA). Oito pares de email coincidente também se sobrepõem a outros sinais. Não houve correspondência exata pelo website nesta passagem.

**Importante:** 849 sem correspondência forte não significa 849 ausentes da fila. Não se pode concluir que existem 326 registos novos pela subtração 1.017 - 691. É necessária reconciliação por ID de origem, nome comercial/legal, telefone, email, URL individual, localização e categoria.

## 5. Resultado das rondas editoriais

As rondas documentadas nos relatórios individuais classificam referências para revisão provisória, não como publicação final. As contagens por ronda não devem ser somadas como número de entidades únicas: há registos repetidos, candidatos de origem que podem representar a mesma entidade, contactos partilhados e ressalvas de atribuição. As rondas mais recentes estão registadas nos relatórios:
- `docs/vigesimo-primeiro-bloco-validacao-misto-100.md`;
- `docs/vigesimo-segundo-bloco-validacao-misto-100.md`;
- `docs/vigesimo-terceiro-bloco-validacao-final-6-perfis-imobiliarios.md`.

O último bloco teve 5 referências provisoriamente elegíveis para revisão e 1 pendente. Este resultado aplica-se apenas às seis referências finais, não ao catálogo inteiro.

Não se publica aqui um total agregado de “válidos” porque os relatórios por lote usam evidência e ressalvas diferentes, e a soma simples poderia contar duas vezes a mesma entidade. A matriz original continua a ser a fonte para uma consolidação por identificador de origem, com decisão editorial individual.

## 6. Regra editorial mínima

Para ser elegível para revisão, uma referência deve ter:
1. nome identificável;
2. pelo menos um canal de contacto utilizável e atribuível à entidade (telefone, WhatsApp, email, formulário/site funcional ou contacto mediado por plataforma ligado ao perfil);
3. localização identificável (ilha, município, localidade ou morada).

Não exigir website se houver outro canal utilizável. Um URL genérico, uma página de diretório partilhada ou uma linha num registo de licenças, sem canal de contacto atribuível, não satisfaz por si só o requisito de contacto.

“Elegível para revisão” não significa licença verificada, entidade ativa, titularidade confirmada, duplicado resolvido ou autorização de publicação.

## 7. Atenção legal específica — mediação imobiliária

A documentação oficial da IGOTCI informa que a atividade de mediação imobiliária depende de licença e que as licenças têm validade de cinco anos, sujeita a suspensão/cancelamento por incumprimento dos requisitos. A lista pública de fevereiro de 2026 é uma fotografia datada, não uma garantia de estado atual.

O Decreto-Lei n.º 47/2026, publicado em outubro de 2026, reestrutura a IGOTCI e altera a designação para Inspeção-Geral da Construção e da Imobiliária (IGCI), transferindo competências. Assim, antes de classificar uma agência como licenciada ou apresentar uma credencial, deve confirmar-se o registo mais recente junto da autoridade competente e não depender exclusivamente de PDFs antigos.

Fontes oficiais:
- https://igotci.gov.cv/servicos/licenca-de-mediacao-imobiliaria
- https://igotci.gov.cv/
- https://boe.incv.cv/Bulletins/View/114033
- Lista pública IGOTCI de fevereiro de 2026: https://igotci-backend.gov.cv/uploads/4_Rel_Empresas_Licenc_Mediac_Imobiliaria_Valida_Fev2026_410c633410.pdf

## 8. Modelo recomendado para integração V2

A fila privada `national_directory_review_queue` já desenhada na branch `feat/v2-national-directory-consolidation` separa:
- `source_dataset` e `source_record_id` para proveniência estável;
- dados de identificação, categoria, localização, contactos e fonte;
- estados `pending`, `needs_source`, `needs_info`, `approved_for_editorial`, `rejected` e `duplicate`;
- nota de revisão, revisor e data.

A fila é distinta das listagens comerciais criadas pelos utilizadores. A aprovação `approved_for_editorial` significa apenas aptidão para revisão editorial posterior; não deve publicar automaticamente.

### Plano técnico recomendado (sem execução nesta etapa)

1. Fixar uma versão imutável da matriz de 1.017 e dos ficheiros de origem.
2. Exportar em leitura a fila de 691 registos do Supabase de desenvolvimento, incluindo IDs e campos usados para comparação.
3. Construir uma matriz de reconciliação por registo com decisão explícita: já representado, candidato a novo, possível duplicado, conflito, ou falta de fonte.
4. Confirmar os identificadores estáveis. Não usar IDs gerados apenas por convenção como chave de importação sem provar a correspondência ao ID de origem.
5. Preparar um seed/migration idempotente apenas para registos comprovadamente novos, preservando fonte, dataset e record ID.
6. Testar RLS, paginação, pesquisa, atualização de estado e contagens exclusivamente em desenvolvimento.
7. Rever uma amostra por categoria e ilha e confirmar que a aprovação editorial não gera anúncios nem altera pagamentos/reservas.
8. Só depois solicitar autorização separada para qualquer promoção ou publicação.

## 9. Salvaguardas e estado

- Não foram escritos dados no Supabase de produção.
- A migração da fila foi aplicada apenas em desenvolvimento, conforme a documentação técnica anterior.
- Não houve importação das 1.017 referências, publicação pública, fusão, eliminação, merge ou deployment de produção nesta auditoria.
- A confirmação de backup completo da base de dados e cópia independente dos 113 objetos Storage continua pendente; backups de base de dados não substituem cópia de ficheiros Storage.
- PR #105 permanece Draft e não integrado.

## 10. Decisão recomendada

Prosseguir com a **reconciliação técnica dos 1.017 contra os 691 registos existentes na fila de desenvolvimento**, em modo somente leitura. Não iniciar importação até existir lista verificável de registos novos, chaves estáveis, relatório de conflitos e aprovação explícita.


## 11. Fotografia de leitura da fila V2 de desenvolvimento

Foi consultada em modo somente leitura a tabela `public.national_directory_review_queue` no projeto Supabase de desenvolvimento (`lpbpziplgnlpburevtyx`). A tabela existe, tem RLS ativo e contém 691 linhas. Distribuição por origem e estado observada nesta consulta:

| Origem | Por rever (pending) | Sem fonte confirmada (needs_source) | Total |
|---|---:|---:|---:|
| prospecting | 553 | 17 | 570 |
| research | 0 | 104 | 104 |
| property | 3 | 14 | 17 |
| **Total** | **556** | **135** | **691** |

Não foram observadas linhas com os estados `needs_info`, `approved_for_editorial`, `rejected` ou `duplicate` nesta fotografia. Isto descreve o estado atual da fila de desenvolvimento, não a qualidade final dos registos. A tabela não contém, nesta estrutura, os 1.017 registos completos como um conjunto equivalente: antes de inserir qualquer coisa é preciso reconciliar as chaves `source_dataset + source_record_id` com a matriz e identificar exatamente quais referências já estão representadas.

A consulta foi apenas SELECT. Não foram feitas atualizações de estado nem escritas.
