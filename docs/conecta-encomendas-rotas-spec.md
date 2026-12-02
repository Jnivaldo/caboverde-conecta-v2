# Conecta Encomendas & Rotas — especificação inicial (ambiente privado)

## Regra de lançamento
- Desenvolvimento exclusivamente em branch e Preview.
- Não integrar na produção nem expor ao público.
- Não utilizar dados reais nem criar transações reais.
- Publicação apenas após testes completos e autorização explícita.

## Objetivo
Facilitar o transporte colaborativo de encomendas entre ilhas e concelhos de Cabo Verde, ligando remetentes a viajantes e transportadores.

## MVP
1. Mural de rotas/transportes disponíveis.
2. Publicação de oferta de transporte: origem (ilha/concelho), destino, data/intervalo, tipo de rota (interilhas/interconcelhos), capacidade/limites, descrição, contacto e estado.
3. Pesquisa e filtros por origem, destino, datas e tipo de transporte.
4. Pedido de transporte de encomenda: descrição não sensível, dimensões/peso aproximados, remetente/destinatário, origem/destino e contacto; nunca aceitar itens proibidos.
5. Fluxo de estados: pedido criado, aceite, em transporte, entregue, cancelado/recusado.
6. PIN de entrega de quatro dígitos: armazenar de forma segura (hash), revelar/validar apenas no fluxo de entrega, limitar tentativas, expirar e registar eventos.
7. Perfil transportador: telefone confirmado; estado de verificação manual/documental separado de distintivo público. Documentos privados, minimização e retenção definida.
8. Avaliações apenas após entrega validada; prevenção de avaliações duplicadas/abuso.
9. Denúncias, bloqueio, moderação e regras/termos.
10. Ligação contextual nos anúncios elegíveis com CTA para pesquisar rotas, inicialmente apenas no Preview.

## UX / navegação
- Módulo separado com destaque: “Encomendas & Rotas”.
- Abas: Procurar transporte, Oferecer transporte, Pedidos/entregas, Perfil e segurança.
- Filtros por ilha/concelho, origem/destino, data e tipo de transporte.
- CTA contextual: “Precisa de envio para a sua ilha? Ver rotas disponíveis”.
- Mobile-first e acessibilidade; contraste coerente com o Conecta.

## Segurança / confiança
- RLS por proprietário e participantes, sem exposição de contactos/documentos privados.
- Verificação telefónica e processo de verificação de identidade com armazenamento privado.
- PIN não guardado em texto simples; rate limit, expiração, tentativa e auditoria.
- Limites de responsabilidade e lista de artigos proibidos; confirmar regras de companhias aéreas, marítimas e operadores antes do transporte.
- Não incluir pagamentos protegidos ou comissões no MVP.

## Etapas de construção
A. UX, componentes e mural de rotas.
B. Schema, RLS e APIs no ambiente de testes isolado (requer confirmar custo de branch Supabase, se houver).
C. Pedido, aceite e estados.
D. PIN e entrega.
E. Verificação, avaliações, moderação.
F. Integração contextual em anúncios.
G. Testes de segurança, funcionalidade, mobile e regressão; revisão de lançamento.

## Testes obrigatórios antes de lançamento
- Criar/editar/cancelar oferta e pesquisar filtros.
- Pedido, aceite, recusa, cancelamento e estados.
- PIN correto, incorreto, expirado, tentativas excedidas e confirmação de entrega.
- Permissões e RLS: utilizadores não acedem a dados de terceiros nem documentos.
- Telefone/verificação, denúncias e avaliações.
- Compatibilidade mobile/desktop e acessibilidade.
- Teste regressivo do marketplace existente.

## Fluxo de custódia e confirmação de entrega (MVP)

### 1. Registo e rastreio
- Ao criar um pedido, gerar um identificador de rastreio aleatório e não sequencial.
- Registar apenas os dados mínimos necessários. A página pública, se existir, mostra apenas código, estado e marcos temporais; nunca nomes completos, telefones, moradas ou descrição detalhada.
- Remetente e destinatário consultam detalhes através de sessão autenticada ou ligação temporária protegida.

### 2. Confirmação de recolha (código A)
- Gerar um código de recolha de utilização única, separado do PIN de entrega.
- O código A é enviado ao remetente por canal verificado e só é revelado ao transportador no momento da entrega física da encomenda.
- O transportador introduz o código A; o servidor valida-o e regista hora, utilizador e evento de recolha. Só então o estado passa para `recolhida`.
- Invalidar o código após uso, expiração ou cancelamento. Nunca pode confirmar a entrega final.

### 3. Confirmação de entrega (código B)
- Gerar PIN de quatro dígitos para o destinatário; armazenar apenas hash com salt adequado.
- Enviar o PIN diretamente ao destinatário, nunca ao remetente nem ao transportador.
- O destinatário só comunica o PIN ao transportador depois de receber fisicamente a encomenda.
- A validação ocorre no servidor, com limite de tentativas, bloqueio temporário e auditoria.
- PIN correto confirma `entregue`, com data/hora e transportador responsável, e notifica o remetente.
- PIN incorreto, expirado ou bloqueado nunca altera o estado para entregue. O PIN não aparece em páginas públicas, logs ou notificações ao remetente.

### 4. Exceções e resolução
- Destinatário ausente: estado `tentativa_de_entrega`, motivo e nova tentativa; sem marcar entregue.
- Destinatário recusa: estado `recusada_pelo_destinatario`, com registo do motivo.
- Código perdido ou telefone inacessível: suporte com verificação reforçada; nunca permitir que o transportador marque unilateralmente como entregue.
- Encomenda danificada ou extraviada: abrir ocorrência, recolher descrição e evidências consentidas, e suspender avaliações até resolução.
- Transportador não comparece à recolha: pedido expira ou é cancelado sem prova de recolha.
- Transições críticas guardam ator, data/hora, estado anterior/novo e motivo; auditoria não editável pelo utilizador.

### 5. Regras de confiança
- Verificação telefónica obrigatória antes de ações críticas. Telefone confirmado não equivale a identidade verificada.
- Selo de identidade verificada só após revisão real.
- Avaliações apenas após entrega confirmada por PIN, uma por participante e entrega.
- Para bens de valor elevado, informar que o sistema prova etapas, mas não oferece seguro nem indemnização no MVP.
- Não aceitar artigos proibidos nem prometer transporte por ferry, avião ou operador sem confirmar regras aplicáveis.
- Sem pagamentos, custódia de dinheiro ou promessa de compensação no MVP.

### 6. Estados oficiais
`pedido_criado` → `aceite` → `recolhida` → `em_transito` → `entregue`.

Estados alternativos: `recusado`, `cancelado`, `tentativa_de_entrega`, `recusada_pelo_destinatario`, `em_ocorrencia`, `expirado`.

A transição para `entregue` só pode ser executada pelo servidor após validação do código B. A transição para `recolhida` só pode ser executada após validação do código A.

### 7. Critérios de aceitação
- Código A e PIN B são distintos, aleatórios, de uso único, expiráveis e nunca guardados em texto simples.
- Não é possível reutilizar códigos nem confirmar recolha/entrega fora de ordem.
- O transportador não consegue obter o PIN B por API, interface, logs ou notificações.
- O remetente não consegue obter o PIN B.
- Limites de tentativas e bloqueio são aplicados no servidor, não apenas na interface.
- Testes cobrem código errado, expirado, reutilizado, excesso de tentativas, destinatário ausente e tentativa de confirmação unilateral.
- A interface esclarece que confirmação digital e histórico não equivalem a garantia física, seguro ou indemnização.