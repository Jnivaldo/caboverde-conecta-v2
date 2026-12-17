# Auditoria técnica inicial — 17/12/2026

Estado: auditoria de leitura. Nenhuma alteração foi feita na base de dados Supabase. Os resultados abaixo são observações para revisão, não uma declaração de exploração ou incidente.

## Âmbito
- Repositório: Jnivaldo/caboverde-conecta-v2
- Branch de trabalho: feat/national-core-five-categories
- Commit de arquitetura: 0354967648d88cdf305ea184b300de2acd7e81ad
- Supabase: projeto CaboVerde Conecta (kozimeiwfioesvxyielu)
- Inspeção: tabelas/colunas/FKs, histórico de migrações e avisos dos Database Advisors.
- Não foram lidos registos pessoais de candidatos, documentos, contactos privados ou conteúdo de encomendas.

## Inventário observado
O schema public contém 35 tabelas, todas com RLS ativado. Existem domínios já implementados para:
- autenticação e perfis;
- anúncios, media, categorias, pagamentos, destaques, denúncias e auditoria;
- Procuro & Ofereço;
- páginas e serviços profissionais;
- perfis de candidatos, recrutamento e documentos;
- lojas, produtos, moderação, dados bancários privados e encomendas;
- diretório editorial de alojamentos.

O histórico contém migrações até 2026-12-14, incluindo fundações de marketplace, segurança, Procuro & Ofereço, pagamentos, profissionais, recrutamento, Loja Conecta e diretório de alojamentos.

## Achados de segurança — prioridade de revisão

### S1. Funções SECURITY DEFINER expostas por RPC
O advisor assinala 4 funções SECURITY DEFINER executáveis por anon e 17 executáveis por authenticated. SECURITY DEFINER não é automaticamente uma vulnerabilidade: algumas funções são RPCs intencionais e devem validar autorização no corpo. Contudo, cada função precisa de revisão individual de finalidade, grants, validação de identidade, controlo de acesso, search_path e dados devolvidos.

Casos que merecem revisão prioritária:
- create_conecta_store_order: executável por anon e authenticated. Pode ser intencional para permitir encomendas sem conta; confirmar limites anti-spam, validação de produtos/preços/quantidades, proteção contra abuso e não exposição de dados de outros clientes.
- get_public_candidate_details: executável por anon e authenticated e devolve campos que podem incluir data de nascimento, nacionalidade e carta de condução quando constam de public_fields. Mesmo com opção de visibilidade, estes atributos são sensíveis para um perfil público. Recomenda-se não os disponibilizar na RPC pública; manter apenas campos estritamente necessários e consentimento granular.
- get_public_candidate_contact: executável publicamente, mas filtra os contactos pelos campos públicos selecionados e por perfis públicos. Confirmar que a escolha é explícita, reversível e compreendida pelo candidato.
- get_launch_campaign_status: endpoint público pode ser adequado se devolver apenas contagens públicas agregadas.

As funções administrativas identificadas (por exemplo revisão de pagamentos, verificação de anúncios e gestão de estado) devem manter verificação explícita de utilizador autenticado e papel administrativo dentro da própria função. Não basta esconder a ação na interface.

### S2. Tabelas com RLS mas sem políticas
O advisor identificou:
- launch_campaign_state;
- travel_offer_receipts.

A ausência de políticas pode ser intencional para impedir acesso direto. Confirmar que a aplicação usa apenas RPCs/serviços autorizados e que não existe funcionalidade legítima bloqueada. Não abrir políticas públicas por conveniência.

### S3. Extensão no schema public
pg_net está instalada no schema public. Rever se é necessária e se pode ser movida para schema não exposto, de acordo com as dependências existentes.

## Achados de desempenho

O advisor identificou:
- 16 chaves estrangeiras sem índice de cobertura;
- 1 política RLS de listings com chamada auth reavaliada por linha;
- 15 casos de políticas permissivas múltiplas para a mesma tabela/ação;
- 23 índices sem utilização observada.

Estes avisos não devem ser corrigidos em lote. Alguns índices podem ainda ser úteis em fluxos pouco usados; políticas múltiplas podem ser intencionais para separar proprietário, administrador e público. Rever com consultas e testes reais antes de alterar.

Prioridades iniciais:
1. Avaliar e reduzir os dados pessoais devolvidos pela RPC pública de perfis de candidatos.
2. Rever individualmente todas as funções SECURITY DEFINER, começando pelas funções públicas e pelas administrativas.
3. Confirmar a intenção das duas tabelas sem políticas RLS.
4. Rever índices de FKs e política RLS de listings.
5. Só depois otimizar políticas múltiplas e índices não utilizados.

## Observações de produto e arquitetura
- O sistema já tem vários domínios ativos; a maior prioridade é consolidar contratos, taxonomia, pesquisa e permissões, não criar mais tabelas por impulso.
- A Loja Conecta já tem estrutura de lojas, produtos, moderação, dados bancários privados, encomendas, itens e eventos.
- O diretório editorial de alojamentos está separado dos anúncios de clientes, o que é coerente com a regra atual de não transformar alojamento num sistema de reservas.
- O diretório de empresas em investigação deve continuar separado das empresas reivindicadas, verificadas e autorizadas.
- O modelo de organizações/membros proposto na arquitetura global ainda não deve ser migrado até ser comparado com as tabelas e relações existentes.

## Limitações desta auditoria
- Não foi feita revisão integral do código de cada função, de cada política RLS ou de cada rota frontend.
- Os advisors mostram avisos, não provam por si só que exista exploração.
- Não foi executado teste de penetração nem teste com contas de diferentes papéis.
- O acesso atual ao Vercel devolveu 403 Forbidden, pelo que o estado do preview do commit atual não foi confirmado nesta auditoria.

## Próxima etapa segura
Fazer uma revisão função a função e política a política, documentando para cada uma: quem pode chamar, que identidade valida, que dados lê/escreve, que campos devolve, se é SECURITY DEFINER, grants efetivos e testes necessários. Depois preparar correções isoladas em migrations reversíveis e só aplicar após aprovação explícita.
