# Revisão do critério mínimo de validade e dos 25 candidatos de reconciliação

Data: 2026-12-19  
Branch: `feat/audit-national-catalogue-1017`  
PR: #105 — Draft  
Âmbito: análise documental e consultas SELECT à fila de revisão no Supabase de desenvolvimento. Sem alterações à base de dados, sem importação, sem fusão, sem publicação e sem deploy de produção.

## 1. Regra editorial mínima aprovada

Uma referência é **válida para permanecer no catálogo de trabalho** quando reúne:
- nome identificável;
- pelo menos um meio de contacto (telefone, WhatsApp, email ou outro contacto utilizável);
- localização identificável (ilha, município, cidade, localidade ou morada).

Website não é obrigatório. A ausência de descrição, horário, website ou outros campos secundários não invalida uma referência que cumpra os três requisitos.

Esta regra significa validade mínima do registo, não confirmação de que o negócio continua operacional, não prova de titularidade do contacto e não autorização automática para publicação pública. Os casos incompletos ficam pendentes de enriquecimento, não são eliminados.

## 2. Aplicação aos 849 sem correspondência forte por nome

A matriz contém 849 linhas classificadas como `no_exact_match_review`. Aplicando mecanicamente a regra acima aos campos disponíveis na matriz:
- **537** cumprem já o critério mínimo (nome + contacto + localização);
- **312** não o cumprem ainda, por falta de contacto e/ou localização.

Distribuição por conjunto de origem:

| Conjunto | Sem correspondência forte | Cumprem o mínimo | Incompletos |
|---|---:|---:|---:|
| Alojamento | 358 | 230 | 128 |
| Restaurantes | 239 | 184 | 55 |
| Transportes | 42 | 29 | 13 |
| Construção | 61 | 61 | 0 |
| Fornecedores de materiais | 17 | 17 | 0 |
| Empresas do setor da construção | 2 | 1 | 1 |
| Pequenas empresas de construção | 14 | 0 | 14 |
| Líderes nacionais de construção | 3 | 1 | 2 |
| Candidatos de pesquisa | 14 | 14 | 0 |
| Perfis imobiliários adicionais | 99 | 0 | 99 |
| **Total** | **849** | **537** | **312** |

Nota: “incompleto” não significa falso ou inválido em definitivo. Significa que, nos campos presentes nesta matriz, falta pelo menos um dos requisitos mínimos. Os 99 perfis imobiliários adicionais exigem uma passagem própria de enriquecimento de contactos e localização; não devem ser descartados só por esta contagem.

## 3. Revisão dos 23 candidatos com telefone coincidente

O telefone coincidente é um indício de ligação, não prova suficiente para fundir dois registos. A consulta à fila de desenvolvimento foi apenas de leitura.

### 3.1 Correspondência forte ou muito provável — manter ligados para revisão

| Registo de origem | Registo na fila | Leitura preliminar |
|---|---|---|
| Alto Mira Restaurant | Restaurant Alto Mira | Nome, telefone e localidade compatíveis; provável mesma referência. |
| Hotel Château Georgette | Hotel Restaurant Château Georgette | Nome, telefone e município compatíveis; provável mesma entidade. |
| Palmeira da Cruz Ecolodge | Palmeira da Cruz Eco-Lodge | Variação de escrita, telefone e ilha compatíveis; provável mesma entidade. |
| Atelier Bar Sampadiu | Atelier Bar Restaurante Made in Sampadiu | Nome, telefone e município compatíveis; provável mesma entidade. |
| Construções Daltre, Lda. | Daltre | Nome abreviado e telefone coincidente; ilha compatível. |
| Cimpor Cabo Verde — Armazém da Boa Vista | CIMPOR | Marca e telefone coincidentes; o registo de origem especifica o armazém/localização. |
| MJ — Materiais de Construção (Mindelo) | MJ | Nome abreviado, telefone e ilha compatíveis. |
| SCI — Spencer Construções e Imobiliária | SCI — Spencer Construções & Imobiliária | Nome, telefone e presença territorial compatíveis. |
| Construções OÁSIS, Lda. | Oasis Buildings | Nome/marca e telefone coincidentes; Boa Vista compatível. |
| SEFI — Sociedade de Electricidade e Frio Industrial | SEFI | Sigla, telefone e ilha coincidentes. |
| SINA Construções | SINA | Nome abreviado, telefone e ilha coincidentes. |
| Construções Metálicas de Cabo Verde | CMCV | Sigla e telefone coincidentes; ilha compatível. |
| CONST-ROL — Projetos e Fiscalizações | Constrol — Projetos e Fiscalização | Variação de denominação, telefone e Praia coincidentes. |
| CARPILUX — Serviços de Carpintaria | Carpilux | Nome abreviado, telefone e ilha coincidentes. |
| Martinho Fernandes — Construção Civil | Martinho Fernandes — Construção Civil | Nome e telefone coincidentes; Praia/Santiago compatível. |
| G.M.C. — Escavações e Transporte | G.M.C. | Nome abreviado, telefone e Boa Vista compatíveis. |

Estes 16 casos são candidatos fortes a representar a mesma entidade ou o mesmo estabelecimento. A decisão final deve preservar os dois registos de origem e os respetivos campos até validação editorial; não executar fusão automática.

### 3.2 Telefone partilhado, mas identidade não demonstrada

| Registo de origem | Registo na fila | Motivo para não fundir |
|---|---|---|
| Fogo Marisa | Casa Marisa 2.0 | Um dos telefones coincide e a zona/categoria são compatíveis, mas os nomes diferem. Pode ser a mesma operação, uma marca relacionada ou contacto partilhado. |
| Alojamento Turístico Divin’Art | Hélder Bentub — Guia de Turismo | Telefone e zona coincidem, mas as categorias e identidades são diferentes. Pode ser contacto pessoal/profissional partilhado. |
| Divin’Art — Saberes & Sabores | Hélder Bentub — Guia de Turismo | Mesmo contacto e região, mas restaurante e guia não são automaticamente a mesma entidade. |
| Residencial Bela Sombra | SS Travel | O telefone aparece entre vários contactos da agência, que opera em mais de uma ilha; não prova que sejam a mesma entidade. |
| Bellcantoo Snack Bar Restaurante | U ACONCHEGO | Telefone e município coincidem, mas os nomes e categorias diferem. Necessária confirmação. |
| Transporte local — contacto Ribeira Grande | Transpinto & Conceição | O número coincide, mas o registo de origem é genérico; pode ser o contacto do operador, sem equivalência de nome demonstrada. |

O registo de pesquisa “Construções OÁSIS, Lda.” também aponta para “Oasis Buildings” com o mesmo telefone da linha de construção; é uma segunda referência de origem que reforça o candidato, mas não constitui uma entidade adicional confirmada.

## 4. Os dois casos classificados por semelhança de nome

| Registo de origem | Candidato na fila | Evidência | Decisão preliminar |
|---|---|---|---|
| Casa Beira Mar — Fogo, São Filipe | Casa Beiramar — Fogo, São Filipe | Nome muito semelhante e mesma localidade, mas os telefones disponíveis são diferentes. | Possível duplicado, não fundir; confirmar morada, operador e fonte. |
| Frank Imobiliária e Transportes, Lda. — Sal | Frank — Imobiliária e Transportes — Sal | Nome e ilha compatíveis. A linha da fila não apresenta contacto no registo consultado. | Possível correspondência; falta evidência de contacto/localização detalhada. |

## 5. Correções e cautelas para a próxima fase

1. Não interpretar os 849 como 849 novos registos nem como 849 referências inválidas.
2. Aplicar a regra mínima de validade aos campos de cada origem, e não exigir website.
3. Enriquecer primeiro os 312 incompletos, começando pelos 99 perfis imobiliários e pelos conjuntos com maior falta de localização/contacto.
4. Manter os 16 candidatos fortes ligados para revisão, sem apagar ou fundir qualquer linha.
5. Manter os 6 casos de contacto partilhado como ambíguos.
6. Manter os 2 casos de semelhança como candidatos, sem os classificar como duplicados confirmados.
7. Corrigir a classificação de “válido” no relatório editorial sem alterar os estados operacionais da fila Supabase.
8. Antes de qualquer importação, validar que os identificadores da matriz correspondem aos `sourceRecordId` originais e produzir um plano idempotente separado para o diretório nacional.

## 6. Integridade e escopo

- O CSV de reconciliação continua a ser uma matriz de análise, não um ficheiro de importação.
- As consultas à base de desenvolvimento foram SELECT.
- Nenhum dado de produção foi alterado.
- Nenhum anúncio foi publicado, eliminado ou fundido.
- PR #105 permanece Draft e não integrada.
