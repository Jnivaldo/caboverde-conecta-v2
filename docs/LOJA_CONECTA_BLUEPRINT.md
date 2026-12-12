# Loja Conecta — arquitetura funcional e plano faseado

**Projeto oficial:** `Jnivaldo/caboverde-conecta-v2`  
**Aplicação:** React + Vite + Supabase  
**Objetivo:** adicionar um centro comercial digital ao CaboVerde Conecta, sem substituir o marketplace de anúncios.

## Conceito aprovado

O botão geral **Loja Conecta** leva o cliente a um diretório de empresas de várias categorias. O cliente escolhe uma loja e entra na página exclusiva dessa empresa. Cada loja tem catálogo, carrinho e encomendas independentes. Não existe carrinho global que misture empresas.

## Experiência do cliente

1. Abrir Loja Conecta a partir da navegação principal.
2. Descobrir lojas por categoria, pesquisa, ilha e município.
3. Abrir uma loja individual com identidade, contactos, catálogo, preços e disponibilidade.
4. Adicionar vários produtos dessa mesma loja ao carrinho.
5. Rever quantidades e total calculado.
6. Criar uma encomenda com código único.
7. Pagar diretamente à empresa por transferência bancária, fora da plataforma.
8. Abrir WhatsApp da loja com código e resumo pré-preenchidos; o cliente anexa o comprovativo manualmente.
9. A loja confirma a entrada efetiva do pagamento antes de preparar ou enviar os produtos.

## Regras essenciais

- Cada empresa terá uma loja associada à conta atual do proprietário; evitar contas duplicadas.
- Uma loja pode organizar vários produtos e, futuramente, subcategorias.
- Carrinho e encomenda são sempre exclusivos de uma loja.
- Preços e totais são recalculados no servidor no momento da criação da encomenda.
- Guardar snapshot do nome, preço e quantidade dos artigos na encomenda, para preservar o histórico.
- O código da encomenda é único e deve acompanhar a mensagem WhatsApp.
- A plataforma não recebe nem guarda dinheiro, PINs bancários ou códigos de autenticação.
- A mensagem WhatsApp não significa que o pagamento foi confirmado.
- A confirmação de pagamento é manual e exclusiva da loja proprietária ou administração autorizada.
- Entrega e custo de transporte são combinados diretamente, até existir uma etapa própria de integração com motoristas.
- Não misturar produtos de lojas diferentes no mesmo carrinho.

## Fases

1. **Diretório público:** botão geral, categorias, pesquisa e estado vazio real quando ainda não há lojas aprovadas.
2. **Lojas e catálogo:** perfil público individual, criação/gestão de lojas e produtos, moderação e armazenamento de imagens.
3. **Carrinho e encomendas:** carrinho por loja, validação de preço no servidor, snapshots e código único.
4. **Pagamento externo e WhatsApp:** dados bancários configurados pela empresa, instruções e mensagem pré-preenchida.
5. **Painel comercial e administração:** produtos, encomendas, confirmação manual e auditoria.
6. **Transportadores:** integração posterior com motoristas e táxis cadastrados.

## Segurança e privacidade

- Rever o esquema atual de perfis, autorização administrativa e Storage antes de criar tabelas.
- Novas tabelas devem ter RLS e políticas separadas por loja.
- Público só consulta lojas e produtos ativos/aprovados.
- Proprietários só gerem a própria loja, produtos e encomendas.
- Encomendas e dados pessoais de clientes não podem ser lidos por outras lojas.
- O cliente deve aceder ao estado da sua encomenda por mecanismo seguro; não expor telefone/morada em diretórios públicos.
- Não confiar em preços, quantidades ou totais enviados pelo browser.
- Não criar lojas, produtos, clientes, encomendas ou pagamentos fictícios.
- Não alterar tabelas, regras, dados ou pagamentos do marketplace de anúncios.

## Critérios de aceitação

- Lojas pendentes/suspensas nunca aparecem no diretório público.
- Cada loja tem página e catálogo próprios.
- Carrinho nunca mistura lojas.
- Total validado no servidor.
- Encomenda tem código único e cópia dos preços no momento da compra.
- A loja recebe o resumo por WhatsApp e confirma o pagamento manualmente.
- Ações administrativas ficam auditadas.
- A integração não altera o comportamento dos anúncios atuais.
