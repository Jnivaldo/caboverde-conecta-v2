# Conecta Encomendas & Rotas — especificação simplificada (ambiente privado)

## Regra de lançamento
- Desenvolvimento exclusivamente em branch e Preview.
- Não integrar na produção nem expor ao público sem testes completos e autorização explícita.
- Não criar envios, pagamentos, contas ou dados reais de demonstração.
- CaboVerde Conecta atua exclusivamente como plataforma de divulgação e contacto entre pessoas.

## Modelo de funcionamento
O serviço é um mural de anúncios de viagens com disponibilidade para transportar pequenas encomendas/bagagens. O viajante publica a viagem e a pessoa interessada contacta-o diretamente para combinar todos os detalhes.

A partir do primeiro contacto, as partes tratam diretamente entre si de preço, aceitação da encomenda, entrega, recolha, pagamento, alterações, atrasos, danos, perda ou não entrega. CaboVerde Conecta não recebe nem guarda mercadorias, não organiza o transporte, não cobra ou intermedeia pagamentos, não acompanha entregas e não garante a execução do acordo.

## Dados de uma oferta de viagem
- Meio de transporte obrigatório: avião, barco, carro ou mota.
- Origem e destino: localidade e ilha, aeroporto, porto ou ponto de encontro. Permitir percursos dentro da mesma ilha (ex.: Praia–Tarrafal) e entre ilhas (conforme ligações disponíveis).
- Data da viagem e hora prevista.
- Nome de apresentação do viajante.
- Número de telefone/WhatsApp para contacto direto.
- Espaço/disponibilidade e descrição opcional (ex.: bagagem pequena, volume sujeito a confirmação).
- Preço/condições: opcional, definido diretamente entre as partes.
- Estado do anúncio: ativo, concluído ou cancelado.

## Pesquisa
- Pesquisar por origem, destino, meio de transporte (avião, barco, carro, mota) e data.
- Mostrar apenas ofertas publicadas pelos utilizadores (sem rotas fictícias ou cartões de demonstração apresentados como reais).
- Contacto direto por telefone/WhatsApp; não existe chat ou negociação dentro da plataforma nesta fase.

## Fluxo
1. Viajante publica uma oferta com dados da viagem e contacto.
2. Interessado pesquisa e consulta os detalhes.
3. Interessado contacta diretamente o viajante.
4. As partes decidem livremente se aceitam e como executam o acordo.
5. Viajante pode atualizar o anúncio para concluído ou cancelado.

## Avisos e limites do serviço
- A plataforma limita-se a divulgar informações e facilitar o contacto.
- CaboVerde Conecta não é transportadora, agente de viagens, operador aéreo ou marítimo, nem representante das partes.
- Não recebe, guarda, manuseia ou entrega encomendas.
- Não define preços nem recebe, retém ou processa pagamentos relativos ao transporte.
- Não verifica a aceitação de cada artigo pela companhia aérea, armador, operador ou autoridade competente. O utilizador deve confirmar previamente as regras aplicáveis, limites de bagagem e artigos proibidos.
- Acordos, pagamentos, entrega, recolha, atrasos, cancelamentos, danos, extravio e reclamações são da responsabilidade exclusiva das pessoas envolvidas, nos limites permitidos pela lei.
- Não prometer imunidade jurídica da plataforma: termos e avisos devem ser revistos juridicamente em Cabo Verde antes do lançamento.

## Privacidade e segurança mínima da plataforma
- Mostrar apenas os dados de contacto que o próprio anunciante escolheu publicar, com consentimento explícito.
- Não pedir documentos de identidade, dados de destinatários, moradas privadas, descrição detalhada de bens ou PINs.
- Validar campos e limitar spam/anúncios abusivos; permitir denunciar anúncio e bloquear/remover conteúdo.
- Dar opção para editar, concluir ou apagar o próprio anúncio.
- Definir retenção e remoção automática/administrativa de anúncios antigos.
- Não publicar anúncios de artigos ilegais, perigosos ou proibidos pelas regras do transporte.

## Fora do âmbito (não implementar)
- Pedidos de transporte ou reservas dentro da plataforma.
- Aceitação formal de encomenda, custódia, rastreio ou estados de entrega.
- Códigos de recolha ou PIN de entrega.
- Verificação documental de transportadores.
- Avaliações de entregas, mediação de conflitos ou reclamações de transporte.
- Pagamentos, escrow, comissões ou seguros.

## Etapas de construção
A. Atualizar a interface para mural de ofertas de viagem (avião/barco), filtros e publicação.
B. Contacto direto externo (WhatsApp/telefone), com aviso de responsabilidade visível.
C. Backend, autenticação, permissões, moderação e expiração de anúncios em ambiente de testes isolado.
D. Testes de segurança, privacidade, acessibilidade, mobile e regressão.
E. Revisão dos termos e autorização explícita antes de qualquer lançamento público.

## Critérios de aceitação
- Não há rotas fictícias apresentadas como ofertas reais.
- O formulário exige meio (avião, barco, carro ou mota), origem, destino, data, hora, nome e contacto.
- A pessoa interessada consegue contactar diretamente o anunciante.
- Não existe fluxo de encomenda, pagamento, recolha, entrega, rastreio ou PIN.
- Avisos deixam claro o papel limitado da plataforma e que o acordo é entre as partes.
- Dados pessoais só aparecem mediante publicação voluntária e consentida.
- Anúncios podem ser editados, concluídos, removidos e denunciados.
- Testes não alteram produção nem usam dados reais.
