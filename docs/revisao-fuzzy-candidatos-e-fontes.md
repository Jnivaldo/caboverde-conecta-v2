# Segunda passagem: candidatos por semelhança e validação de fontes

Data: 2026-12-19  
Branch: `feat/audit-national-catalogue-1017`  
PR #105 — Draft

## Âmbito e método

Foi feita uma comparação exploratória dos 849 registos classificados como `no_exact_match_review` com as 691 linhas da fila privada V2 em desenvolvimento. A triagem considerou semelhança textual do nome, tokens em comum, ilha, município e categoria. O algoritmo produziu 84 pares candidatos numa primeira passagem ampla e 15 pares numa passagem mais restrita (nome semelhante e compatibilidade geográfica/categorial).

Estes números são **candidatos para revisão, não duplicados confirmados**. A comparação automática não substitui a leitura das fontes, e palavras genéricas como “Residencial”, “Construções”, “Engenharia” ou “Cabo Verde” podem gerar falsos positivos.

## Casos que receberam verificação adicional

### 1. Residencial Restaurante Tocely ↔ Residencial Tocely

- Origem: `accommodationDirectory:0132:residencial-restaurante-tocely`, Tarrafal de São Nicolau.
- Origem contém telefone histórico `+238 236 12 20`.
- Fila V2: `CV-NAT-0255`, telefone `+238 236 10 40`.
- Fontes atuais consultadas identificam Residencial Tocely na Rua António Assis Cadorio, Tarrafal, com `+238 236 10 40`; um guia histórico apresenta `236 12 20`.
- **Leitura:** muito provável que seja a mesma unidade, com contactos divergentes/atualizados. Preservar ambos os números com respetiva fonte; dar prioridade ao contacto mais recente e bem corroborado apenas após validação editorial.

### 2. Torre Sabina ↔ Torre de Sabina

- Origem: `accommodationDirectory:0223:torre-sabina`, Maio.
- A linha original do catálogo não trazia telefone nem email.
- Fila V2: `propertyResearch:...`? Não: a referência está na fila como `CV-NAT-0253`, com telefone `+238 256 12 99`.
- A página do alojamento Torre Sabina e outra fonte cartográfica usam o mesmo telefone `+238 256 12 99` e o email `torresabinacv@gmail.com`, em Calheta, Maio.
- **Leitura:** correspondência muito forte; enriquecer a origem com o contacto e email, guardando a proveniência. O nome “Torre de Sabina” é uma variação de apresentação.

### 3. Hotel Djabraba’s Eco-Lodge ↔ Djabraba’s Eco-Lodge

- O catálogo tem referências relacionadas: `Hotel Djabraba’s Eco-Lodge`, `Djabraba’s Triplex` e `Eco-lodge Djabraba`.
- Fila V2: `CV-NAT-0143`, “Djabraba's Eco-Lodge”, Brava, telefone `+238 979 49 34`.
- A fonte Visit Brava para Hotel Djabraba’s Eco-Lodge indica `+238 285 22 50` e email `marcogiandinoto@gmail.com`; outras fontes atuais apresentam `+238 979 49 34`.
- **Leitura:** mesma operação de alojamento é altamente provável. Os nomes “Triplex” e “Eco-Lodge” podem representar unidades/tipos de alojamento dentro da mesma operação; não transformar automaticamente em três empresas nem apagar as referências. Guardar os diferentes telefones e respetivas fontes para confirmação.

### 4. ARMANDO CUNHA, S.A. ↔ Armando Cunha

- Nome, ilha e município coincidem; a fila e o registo de pesquisa apontam para a mesma empresa.
- A fonte da origem no conjunto de construção apresenta `+238 232 96 77`; a fila, o registo de pesquisa e o site oficial indicam `+238 231 96 77`.
- O site oficial confirma a sede em Mindelo e o contacto `+238 231 96 77`. O número `232 96 77` aparece associado a uma referência de carpintaria industrial/Carpilux, pelo que pode ter sido transcrito para a linha errada.
- **Leitura:** mesma empresa confirmada por nome e fonte oficial; manter o contacto oficial `+238 231 96 77` como referência principal e assinalar `+238 232 96 77` como conflito de origem, não como contacto validado da Armando Cunha.

### 5. Pensão Paulo ↔ Pensão Paulo Sena — correspondência interna entre conjuntos

- Alojamento: `Pensão Paulo`, Brava, telefone `+238 285 13 12`, email `pensaopaulo@hotmail.com`.
- Restauração: `Pensão Paulo Sena — Restaurante Bar`, Brava, com o mesmo telefone e email.
- **Leitura:** provável mesma operação com alojamento e restauração, representada em duas categorias. Preservar as duas ofertas/categorias ou relacioná-las a uma entidade comum, sem apagar informação. A linha da fila “Hotel Pensão Paulo & Restaurant” tem outro telefone (`+238 580 73 04`) e não fica confirmada como a mesma entidade.

### 6. Pousada Bela Vista ↔ Pensão Bela Vista — manter separadas por enquanto

- A origem “Pousada Bela Vista”, São Filipe, indica `+238 281 17 34`.
- A referência “Pensão Bela Vista” na fila indica `+238 997 71 87`.
- Existem referências públicas a Bela Vista em São Filipe com contactos e moradas que não permitem concluir, com segurança, se é a mesma unidade ou duas designações/estabelecimentos.
- **Leitura:** não fundir. Exigir confirmação de morada/operador antes de qualquer relação.

## Outros candidatos da triagem restrita

Os seguintes pares surgiram por semelhança textual e/ou geográfica, mas não têm evidência suficiente para serem tratados como a mesma entidade. Devem continuar separados:
- Pensão Paulo / Hotel Pensão Paulo & Restaurant — diferença de telefone; identidade não demonstrada.
- SÓ-CONSTRÓI / Cá Constroi — nomes e contactos diferentes; sem evidência de identidade.
- SM CONSTRÓI / Cá Constroi — nomes e contactos diferentes; sem evidência de identidade.
- André Construções e Serviços / CASFER Construções e Serviços — palavras de atividade em comum, sem contacto coincidente.
- Batente Construções Imobiliária / SCI Spencer Construções & Imobiliária — atividade e geografia em comum, sem identidade demonstrada.
- Picos Construções / MELO Construções — termo genérico em comum, sem contacto coincidente.
- C-TE Engenharia e Construção / ENGARTE Engenharia e Construções — nomes semelhantes no setor, sem contacto coincidente.
- Secil Cabo Verde / NEUCE Cabo Verde — nomes com “Cabo Verde” e atividade de materiais; não são a mesma marca por esta evidência.
- PD Engenharia e Construção / A.M. Engenharia e Construção — descrição de atividade semelhante, sem contacto coincidente.
- SGL Sociedade de Construções / VILACELOS Construções — setor e localidade em comum, sem contacto coincidente.
- Placa Construções / MELO Construções — palavra genérica em comum, sem contacto coincidente.

## Resultado e salvaguardas

1. Quatro correspondências de nome/localização receberam forte confirmação adicional: Tocely, Torre Sabina, Djabraba e Armando Cunha. Há conflitos de contacto em três delas, que devem ser preservados e anotados.
2. Pensão Paulo e Pensão Paulo Sena são uma provável relação interna entre categorias, não uma confirmação da linha homónima na fila V2.
3. Pousada Bela Vista e Pensão Bela Vista permanecem separadas.
4. Os restantes pares automáticos não devem ser fundidos sem prova de contacto, morada ou fonte comum.
5. Nenhuma linha da matriz foi alterada por esta análise; nenhuma escrita foi feita na base de dados.
6. Não houve publicação, fusão, eliminação, importação ou deploy de produção.
