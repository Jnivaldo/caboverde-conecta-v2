# Auditoria de cobertura de contacto — catálogo nacional de 1.017 referências

Data: 19-12-2026  
Repositório: Jnivaldo/caboverde-conecta-v2  
Branch: feat/audit-national-catalogue-1017  
PR: #105 (Draft)  
Fonte de trabalho: `docs/reconciliacao-catalogo-1017-vs-fila-691.csv`

## Objetivo e limites

Foi feita uma leitura integral das 1.017 linhas da matriz para identificar, por conjunto de origem, a presença de pelo menos um campo de contacto (telefone, email ou website). Esta é uma triagem estrutural dos campos já extraídos, não uma confirmação de que todos os websites estão funcionais, de que os contactos continuam ativos, nem uma decisão automática de publicação.

A localização foi considerada presente quando existe pelo menos um dos campos ilha, município ou localização. A matriz tem pelo menos um destes campos preenchido nas 1.017 linhas; isso não significa que todas tenham morada detalhada.

## Cobertura por conjunto de origem

| Conjunto | Total | Telefone | Email | Website | Pelo menos um campo de contacto | Sem contacto nos campos |
|---|---:|---:|---:|---:|---:|---:|
| Alojamento | 372 | 237 | 159 | 101 | 243 | 129 |
| Restaurantes | 247 | 189 | 70 | 24 | 192 | 55 |
| Transportes | 46 | 33 | 0 | 0 | 33 | 13 |
| Construção | 79 | 79 | 12 | 13 | 79 | 0 |
| Fornecedores de materiais | 17 | 17 | 4 | 0 | 17 | 0 |
| Empresas do setor da construção | 4 | 3 | 2 | 0 | 3 | 1 |
| Pequenas empresas de construção | 14 | 0 | 0 | 0 | 0 | 14 |
| Líderes nacionais de construção | 3 | 0 | 1 | 0 | 1 | 2 |
| Pesquisa imobiliária de imóveis | 17 | 1 | 0 | 0 | 1 | 16 |
| Candidatos adicionais de pesquisa | 119 | 55 | 7 | 7 | 57 | 62 |
| Perfis imobiliários adicionais | 99 | 0 | 0 | 95 | 95 | 4 |
| **Total** | **1.017** | **614** | **255** | **240** | **721** | **296** |

Os totais de telefone, email e website são presenças de campo e sobrepõem-se: um mesmo registo pode ter mais de um canal. A coluna “pelo menos um” conta cada registo uma única vez.

## Prioridades para enriquecimento

1. **Alojamento — 129 sem contacto nos campos:** maior bloco de enriquecimento; confirmar canais nos websites/plataformas originais antes de marcar como válidos.
2. **Restaurantes — 55 sem contacto:** confirmar telefone, email ou formulário atribuível ao estabelecimento.
3. **Candidatos adicionais — 62 sem contacto:** preservar como leads não verificados até obter canal operacional.
4. **Pesquisa imobiliária de imóveis — 16 sem contacto:** não confundir imóvel com empresa/agência; procurar contacto do anunciante apenas quando a fonte o atribui claramente.
5. **Pequenas empresas de construção — 14 sem contacto:** necessitam de enriquecimento; não eliminar.
6. **Transportes — 13 sem contacto:** procurar contacto operacional da empresa/serviço.
7. **Perfis imobiliários adicionais — 4 sem website na matriz:** os campos telefone/email estão vazios para todo este conjunto; a validação documental por rondas já encontrou canais em fontes externas, pelo que a matriz necessita de atualização controlada, não de conclusão baseada apenas nos campos originais.

## Conclusões e salvaguardas

- 721 referências têm pelo menos um campo de contacto preenchido na matriz; não são automaticamente “válidas” até o canal ser testado/atribuído e a localização ser confirmada.
- 296 referências não têm telefone, email ou website nos campos extraídos. Permanecem no catálogo e entram na fila de enriquecimento.
- Todas as 1.017 linhas têm ilha, município ou localização preenchidos; a precisão da localização e a eventual necessidade de confirmar morada/localidade serão revistas por registo.
- O campo website pode conter URL que não seja canal de contacto; cada link precisa de validação funcional antes da classificação final.
- Não foram alterados os dados de origem, não houve fusão, eliminação, importação, publicação, escrita no Supabase, alteração em produção, merge ou deploy.
