# Plano de integração Vinti4 — Loja Conecta

Estado: preparação técnica; pagamentos reais DESATIVADOS.

## Objetivo
Preparar o checkout da Loja Conecta para aceitar futuramente pagamentos online através do serviço Pagamentos Online Vinti4/SISP, sem simular transações e sem assumir condições comerciais ou técnicas ainda não confirmadas pela SISP.

## Estado atual identificado
- O checkout está protegido pela variável de ambiente `VITE_LOJA_CHECKOUT_ENABLED`; só fica ativo quando definida explicitamente como `true`.
- O carrinho e a encomenda pertencem a uma única loja. O checkout chama a função `create_conecta_order`, que recalcula os preços no servidor.
- A encomenda começa com estado de pagamento pendente; a confirmação atual é manual e autorizada.
- O painel de encomendas apresenta estados de pagamento e histórico. WhatsApp é apenas contacto, não prova de pagamento.
- Não foi encontrada uma integração Vinti4 ativa no código pesquisado.

## Princípios obrigatórios
1. Não ativar pagamentos reais, não recolher dados de cartões no CaboVerde Conecta e não armazenar credenciais de pagamento no frontend.
2. A confirmação do pagamento deverá vir de uma notificação servidor-a-servidor autenticada pela SISP, ou de outro mecanismo oficial que a SISP documente. Nunca confiar apenas no redirecionamento do navegador.
3. Cada pedido deverá ter referência única, valor em CVE, moeda, loja, estado e registo de eventos idempotente.
4. O estado só muda para pago após validação da resposta oficial. Repetições de notificações não podem duplicar pagamentos nem encomendas.
5. Manter o checkout desativado até contrato, credenciais de teste, documentação, callbacks e autorização da SISP.
6. Não fazer alterações à base de dados de produção. Qualquer futura migração será primeiro revista e aplicada apenas ao projeto Supabase de teste, após validação do desenho.

## Decisões e confirmações necessárias com a SISP
- A SISP permite marketplace com várias lojas independentes?
- O contrato e a conta comerciante ficam em nome do CaboVerde Conecta ou de cada loja?
- É permitida liquidação repartida/automática para vários vendedores? Se sim, como são calculadas comissões, estornos e reembolsos?
- Que métodos são aceites no serviço contratado (Vinti4, cartões internacionais, outros)?
- Existe ambiente sandbox/teste, documentação API, SDK, credenciais de teste e processo de certificação?
- Como funcionam notificações de pagamento, consulta de estado, cancelamento, reembolso, chargeback e reconciliação?
- Quais são taxas, custos fixos, prazos de liquidação e requisitos legais/comerciais?

## Arquitetura proposta, sujeita à documentação SISP
1. Interface de pagamento no checkout, mostrando apenas métodos efetivamente contratados.
2. Endpoint backend seguro para criar uma sessão/transação com a SISP.
3. Redirecionamento para página de pagamento alojada/fornecida pela SISP, se esse for o fluxo oficial. O site não deve recolher dados de cartão.
4. Endpoint backend para receber e validar notificações oficiais.
5. Serviço de reconciliação que consulta o estado oficial quando necessário.
6. Painel da loja com estados claros: aguardando pagamento, pago, falhado, cancelado ou reembolsado.
7. Registo de auditoria para cada mudança de estado.

## Estratégia de implementação
- Fase 1 (agora): documentação, revisão de arquitetura e manutenção do checkout desativado.
- Fase 2 (após resposta SISP): escolher modelo de liquidação (centralizado ou direto por loja), confirmar requisitos e preparar ambiente sandbox.
- Fase 3: implementar backend e interface no mesmo projeto e branch de teste, sem credenciais reais.
- Fase 4: executar testes sandbox e testes de segurança; só depois solicitar autorização explícita para produção.

## Limite desta preparação
Este documento não ativa pagamentos, não cria transações, não altera a base de dados e não constitui confirmação de que a SISP aprovou o marketplace.
