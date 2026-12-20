# Modelo de anúncios imobiliários por agência

Estado: especificação técnica de implementação; ainda não aplicada ao produto nem à base de dados.
Data da auditoria: 17-12-2026.

## Decisão de produto

O mesmo imóvel físico pode ter várias ofertas comerciais independentes no CaboVerde Conecta. Cada agência, mediador, promotor ou proprietário autorizado pode apresentar a sua própria oferta. Uma oferta de uma empresa nunca deve ocultar, fundir, substituir ou apagar a oferta de outra empresa.

O cliente vê as ofertas separadamente e escolhe com quem pretende negociar.

## Auditoria do estado atual

Foi feita uma leitura apenas de metadados da base Supabase do projeto CaboVerde-Conecta-V2; não foram alterados dados nem executadas migrações.

A tabela `public.listings` tem atualmente `owner_id` e `owner_email`, mas não tem `company_id` nem `property_id`. Os índices/constraints únicos observados são:
- chave primária `id`;
- `reference_code`;
- `slot_number`.

Não foi encontrada uma constraint única baseada em morada, título, localização ou identidade do imóvel. Portanto, a base de dados não impõe atualmente uma deduplicação global do mesmo imóvel. A separação atual é por registo/anunciante (`owner_id`), não por entidade empresarial com membros.

No código de preview, `Listing` usa `ownerAccountId` e `ownerEmail`; os helpers de gestão filtram por proprietário. A política de edição/estado não contém uma regra de deduplicação por imóvel. Esta camada de preview não é autorização de servidor.

## Modelo recomendado antes de integrar contas empresariais

Separar três conceitos:

1. **Imóvel físico (opcional/canónico)** — identidade descritiva para relacionar ofertas sobre o mesmo bem. Pode conter localização, tipo, características e identificadores verificados. Não é, por si só, um anúncio público.
2. **Empresa/agência** — entidade comercial verificada, com dados legais, licença aplicável, contactos institucionais e estado de verificação.
3. **Oferta/anúncio** — publicação comercial autónoma, pertencente a uma empresa ou anunciante autorizado, com preço, descrição, fotografias, contacto, disponibilidade, condições e estado próprios.

A oferta pode referenciar um imóvel físico quando a identidade for conhecida, mas essa referência não deve ser obrigatória para publicar nem ser única.

## Regras que a implementação deve respeitar

- Nunca criar `UNIQUE(property_id)`, `UNIQUE(address)` ou outra unicidade global que impeça várias agências de anunciar o mesmo imóvel.
- Cada oferta recebe o seu próprio `id` e mantém o seu próprio `company_id` (ou proprietário individual autorizado).
- Duas empresas diferentes podem publicar ofertas para o mesmo `property_id`, mesmo com preços, fotografias, descrições e disponibilidade diferentes.
- A deteção de possível duplicado pode gerar um aviso para a mesma empresa; não deve apagar nem bloquear automaticamente a oferta. Deve existir revisão/justificação quando necessário.
- A publicação exige confirmação de que o anunciante tem autorização para divulgar o imóvel e de que os dados comerciais estão atualizados.
- Alterar ou retirar uma oferta só afeta essa oferta. Não altera as ofertas de outras empresas.
- A página pública pode agrupar visualmente ofertas do mesmo imóvel, mas cada cartão, preço, contacto e ação de contacto deve permanecer independente. Não agrupar se a identidade do imóvel for incerta.
- Empreendimentos com várias unidades devem distinguir o projeto das unidades; cada unidade precisa de referência própria quando disponível.

## Segurança e permissões a implementar

- Criar entidade empresarial e associação de utilizadores/membros com papéis (proprietário, administrador, editor).
- RLS deve validar a associação ativa à empresa para criar, editar, suspender ou apagar ofertas dessa empresa.
- Utilizadores de uma empresa não podem editar ofertas de outra empresa, mesmo quando se referem ao mesmo imóvel.
- Apenas ofertas publicadas e aprovadas aparecem na pesquisa pública.
- Verificação documental da empresa, licença de mediação quando aplicável, poderes de representação e autorização do proprietário/promotor antes de ativar a publicação profissional.
- Não confiar em campos enviados pelo cliente para definir empresa, estado de verificação, pagamento ou permissões.

## Sequência segura de implementação

1. Confirmar todos os fluxos atuais de criação/edição e as políticas RLS da tabela `listings`.
2. Desenhar a migração de empresas, membros e ofertas; decidir compatibilidade com os anúncios atuais de proprietários individuais.
3. Testar em ambiente de desenvolvimento isolado com dados sintéticos claramente identificados.
4. Validar RLS, permissões e o cenário de duas empresas a publicar o mesmo imóvel.
5. Só depois propor migração para produção, com autorização explícita e plano de reversão.

## Limites desta auditoria

A consulta atual foi apenas de leitura a colunas, índices e constraints. Não foram examinados todos os dados de anúncios, não foi alterado o esquema, não foram criadas contas ou anúncios e não foi feita qualquer alteração no Supabase de produção. A presença de `owner_id` permite ofertas em registos separados, mas não substitui um verdadeiro modelo de empresa com vários utilizadores.
