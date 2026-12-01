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
