# Páginas empresariais gratuitas e Premium

Estado: proposta de produto e arquitetura; não aplicada à base de dados nem a pagamentos.

## Objetivo

Dar a cada empresa uma presença institucional no CaboVerde Conecta, com uma página básica gratuita após reivindicação, validação e autorização. Numa fase posterior, oferecer uma página Premium paga, com maior apresentação e destaque comercial.

O diretório de prospeção não deve converter automaticamente leads em páginas oficiais. A empresa tem de reivindicar ou solicitar o perfil, provar que a representa e autorizar a publicação.

## Separação obrigatória de estados

A validação legal e o plano comercial são dimensões independentes.

### Estado de validação
- identified: referência pública encontrada; não contactada.
- contacted: contacto iniciado.
- documents_pending: faltam documentos ou confirmação.
- verified: identidade, representante e licença aplicável confirmados.
- published: página aprovada e visível.
- suspended: página temporariamente oculta ou limitada.
- rejected: pedido recusado, com motivo interno.

### Estado comercial
- free: página básica sem pagamento.
- premium_trial: período experimental autorizado, se vier a existir.
- premium_active: plano pago ativo e dentro do período.
- premium_past_due: pagamento em atraso.
- premium_cancelled: plano cancelado; a página regressa ao nível gratuito se continuar elegível.
- premium_expired: período pago terminou.

Pagar nunca substitui a verificação. Uma empresa verificada não é obrigada a contratar Premium.

## Modelo de dados proposto

### companies
Entidade legal/comercial canónica:
- id
- legal_name
- trade_name
- company_type (agency, developer, construction, service_provider, retailer, other)
- tax_identifier (privado; acesso restrito)
- website
- public_email
- public_phone
- public_whatsapp
- island / municipality / address
- verification_status
- verified_at / verified_by
- created_at / updated_at

### company_members
Associação de utilizadores à empresa:
- id
- company_id
- user_id
- role (owner, admin, editor)
- membership_status
- invited_at / accepted_at

Um utilizador só pode gerir páginas e anúncios de empresas às quais pertence com associação ativa.

### company_profiles
Conteúdo público da página:
- company_id
- slug
- headline
- description
- logo_path
- cover_path
- gallery
- service_areas
- categories
- public_contact_preferences
- publication_status
- consent_record / consent_at

### company_subscriptions
Plano comercial:
- id
- company_id
- plan_code (free, premium)
- status
- starts_at / ends_at
- billing_period
- payment_reference
- created_at / updated_at

### company_media
Galeria com proprietário, tipo, ordem, direitos de utilização e estado de moderação. Não publicar imagens sem autorização.

### company_featured_placements
Destaques Premium:
- company_id
- placement_type
- starts_at / ends_at
- status

A promoção deve ser claramente identificada como destaque patrocinado/Premium e nunca alterar a ordem orgânica de forma enganosa.

## Conteúdo gratuito e Premium

### Página gratuita
- nome comercial e atividade;
- descrição breve;
- ilha/concelho;
- logótipo, quando autorizado;
- contactos públicos autorizados;
- website;
- anúncios associados à empresa, quando aplicável.

### Página Premium
Tudo o que a gratuita oferece, mais:
- capa personalizada e identidade visual;
- descrição institucional ampliada;
- galeria de fotografias e vídeos;
- projetos e ofertas em destaque;
- botões de contacto e chamada à ação;
- secção de equipa ou especialidades;
- maior visibilidade em espaços assinalados como Premium;
- métricas de visitas e contactos, se tecnicamente suportadas.

A mensalidade, os limites de conteúdo, o preço e as regras de renovação serão definidos numa fase comercial posterior.

## Regras de segurança e publicação

- Só administradores da plataforma podem alterar o estado de validação.
- A empresa só pode editar a sua própria página através de um membro ativo.
- Campos privados (NIF, documentos, dados de verificação) nunca aparecem no perfil público.
- A página só é publicada com consentimento e prova de representação.
- Logótipos, fotografias e vídeos exigem autorização de utilização.
- A licença deve ser confirmada na fonte oficial e a data da consulta guardada; não assumir que um registo histórico garante validade atual.
- A subscrição Premium não pode ativar automaticamente uma página não verificada.
- O cancelamento do Premium não apaga a empresa nem os seus anúncios; apenas retira funcionalidades pagas e destaques, respeitando os termos acordados.

## Integração com anúncios imobiliários

- Uma empresa pode ter vários utilizadores.
- Cada anúncio pertence a uma empresa (ou a um proprietário individual autorizado).
- Uma propriedade pode ter ofertas independentes de várias empresas.
- Preço, fotografias, descrição, disponibilidade e contacto pertencem à oferta, não à propriedade canónica.
- Não aplicar unicidade global por morada ou propriedade.
- A suspensão de uma empresa afeta apenas as ofertas e página dessa empresa, sem apagar ofertas de outras empresas sobre o mesmo imóvel.

## Sequência recomendada

1. Diretório informativo e processo de reivindicação/adesão.
2. Revisão manual e validação de identidade/licença/autorização.
3. Página empresarial gratuita.
4. Gestão de anúncios por empresa e membros.
5. Oferta Premium, pagamento e renovação.
6. Destaques patrocinados com métricas e regras de transparência.

Esta especificação não autoriza nem executa migrações, criação de tabelas, cobrança ou alterações em produção.
