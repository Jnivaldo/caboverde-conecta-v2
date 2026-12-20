# Arquitetura global — CaboVerde Conecta

Estado: documento de arquitetura e plano de evolução. Não altera a base de dados, pagamentos, permissões, nem o comportamento em produção.

## 1. Visão do produto
O CaboVerde Conecta deve funcionar como uma plataforma nacional de descoberta e ligação entre pessoas, empresas, profissionais, produtos, serviços e oportunidades. Não deve ser tratado como um conjunto de diretórios independentes.

A experiência pública deve parecer uma única plataforma. Internamente, cada área mantém regras próprias e partilha identidade, pesquisa, localização, contactos, media, moderação e métricas.

## 2. Áreas do produto
1. **Marketplace de anúncios** — imóveis, viaturas, produtos, equipamentos e oportunidades anunciados por particulares ou empresas.
2. **Empresas e profissionais** — páginas institucionais, especialidades, áreas de serviço, contactos e portefólio.
3. **Loja Conecta** — lojas, catálogos de produtos, disponibilidade declarada, encomendas e contacto direto com o comerciante.
4. **Turismo e descoberta local** — alojamentos, restaurantes, transportes e serviços turísticos, com informação e contacto.
5. **Procuro & Ofereço** — pedidos e ofertas que não se enquadram num anúncio tradicional.
6. **Emprego e recrutamento** — perfis/CV, vagas, candidaturas e área reservada para empregadores.
7. **Conteúdo e informação** — guias, informação útil e conteúdos editoriais.

Estas áreas não devem duplicar entidades sem necessidade. Uma empresa pode ter página institucional, loja, profissionais associados e vários anúncios, tudo ligado à mesma organização.

## 3. Navegação e experiência
A navegação principal deve ser curta e orientada à intenção:
- Explorar
- Imóveis e Viaturas
- Serviços e Profissionais
- Lojas
- Turismo
- Empresas
- Publicar
- Minha Conta

No telemóvel, usar navegação compacta e ações prioritárias visíveis. Cada área deve ter página própria, filtros coerentes e URL partilhável. Os filtros devem ser preservados quando o utilizador abre um resultado e regressa à pesquisa.

A pesquisa global deve aceitar nome, texto, categoria, ilha, concelho e tipo de entidade. Os resultados devem distinguir claramente anúncios, empresas, profissionais, lojas e locais.

## 4. Modelo de domínio partilhado

### Identidade e organizações
- users: identidade autenticada.
- organizations: empresa, comerciante, agência, associação ou entidade profissional.
- organization_members: utilizadores e respetivas funções dentro da organização.
- organization_profiles: conteúdo público e preferências de contacto.
- professional_profiles: especialidades, experiência declarada e áreas de serviço.

Uma pessoa pode pertencer a várias organizações. Uma organização pode ter vários utilizadores. A autorização deve ser verificada no servidor e nas políticas RLS, não apenas escondendo botões na interface.

### Conteúdo comercial
- listings: anúncios de imóveis, viaturas, produtos ou oportunidades.
- properties: entidade opcional para representar um imóvel físico quando necessário.
- listing_offers: oferta independente de cada anunciante sobre um imóvel.
- stores: perfil de loja ligado a uma organização.
- products: artigos de catálogo ligados a uma loja.
- orders: encomendas submetidas a uma loja, com estados próprios.
- service_requests: pedidos e ofertas de serviços.
- employer_companies: organizações empregadoras e respetivos responsáveis.
- job_vacancies: vagas publicadas por empregadores.
- candidate_profiles: perfis profissionais/CV com campos de visibilidade controlada.
- job_applications: candidaturas associadas a uma vaga e a um candidato.
- candidate_documents e job_application_documents: documentos privados com acesso estritamente controlado.

Uma mesma propriedade pode ter várias ofertas independentes de agências ou proprietários. Preço, descrição, fotografias, disponibilidade e contacto pertencem à oferta. Não impor unicidade global por morada ou imóvel. Detetar possíveis duplicados do mesmo anunciante apenas como aviso.

Alojamento nesta fase é diretório/anúncio informativo: mostrar detalhes e contacto direto. Não implementar reservas, pagamentos de estadias ou gestão de disponibilidade como marketplace sem decisão expressa posterior.

As encomendas da Loja Conecta são um fluxo distinto das reservas de alojamento e devem manter estados, confirmação e contacto do comerciante próprios.

### Taxonomia e localização
Manter uma taxonomia central com categoria principal, subcategoria, tipo de entidade, ilha, concelho, localidade, etiquetas e atributos específicos.

Evitar listas de categorias independentes em cada componente. As categorias visíveis podem variar por área, mas devem derivar de uma fonte controlada e partilhada. Guardar identificadores estáveis; não usar o texto traduzido como identificador.

### Media e direitos
- media_assets: ficheiro, proprietário, entidade associada, tipo, legenda, ordem e estado.
- Registar origem e contexto de cada imagem. Usar imagens fornecidas pela própria empresa, licenciadas ou cuja reutilização/publicação esteja autorizada; não copiar fotografias protegidas de terceiros apenas por estarem acessíveis na internet.
- Validar tipo, tamanho e acesso aos ficheiros.
- Uma ficha informativa de diretório pode existir sem galeria de fotografias: usar logótipo/imagem fornecida pela empresa, imagem genérica da categoria ou ausência de imagem.
- As melhores fotografias reais podem ser propostas para destaques de categoria apenas após aprovação e direitos confirmados.

## 5. Diretório público, confiança e transparência
A plataforma terá dois fluxos distintos, sem os confundir:

**A. Ficha pública de diretório (prospeção editorial)**
- Pode ser criada pela equipa a partir de informação empresarial pública e fontes abertas, sem exigir conta, adesão comercial, pagamento, envio de documentos ou reivindicação prévia.
- Campos-base: nome comercial, atividade/categoria, ilha, concelho/localidade, descrição factual curta, fonte e data da consulta. Contactos, site e redes sociais só são apresentados quando publicados como contactos empresariais pela própria entidade ou por fonte pública fiável.
- Identificar a ficha como "Informação recolhida em fontes públicas — perfil ainda não gerido pela empresa". Não usar linguagem que sugira parceria, recomendação, patrocínio, disponibilidade atual ou verificação.
- Incluir mecanismo simples e visível para a empresa pedir correção, atualização, gestão da página ou remoção. Registar e tratar pedidos com rapidez.
- Não publicar dados pessoais privados, contactos pessoais sem contexto empresarial, documentos, dados sensíveis ou alegações não sustentadas. Não inventar informação em falta.
- Respeitar direitos de autor: não copiar fotografias, textos extensos, logótipos ou materiais protegidos de terceiros sem base legítima/autorização. Uma ficha pode ser publicada sem fotografia, usando imagem genérica da categoria.

**B. Página reivindicada/gerida pela empresa**
- A empresa pode assumir a gestão da página, corrigir dados, adicionar descrição, contactos, imagens e ofertas, e escolher um plano gratuito ou pago.
- A reivindicação apenas concede gestão da página; não representa transferência de propriedade de anúncios, imóveis, marcas ou conteúdos de terceiros.
- Verificação documental ou de licença é um selo/atributo separado, aplicável quando necessário e confirmado. Não é requisito geral para a ficha básica de diretório.
- O estado comercial (gratuito, Premium, patrocinado) é independente do estado de verificação.

**Verificação setorial**
Quando a plataforma publica ou promove ofertas reguladas (por exemplo, mediação imobiliária), distinguir a ficha de diretório da prestação efetiva do serviço regulado. Não atribuir selo de licença nem afirmar conformidade sem consulta atual à fonte competente. Para construção, guardar o tipo de título habilitante, classe/subcategorias quando aplicável, fonte oficial e data da consulta. Estas verificações não bloqueiam uma ficha empresarial meramente informativa.

Os diretórios de prospeção deixam de ser apenas ferramentas internas: os registos com informação pública suficiente podem alimentar o diretório público, com fonte, data e estado transparente. Registos incompletos permanecem em enriquecimento até haver informação mínima para uma ficha correta.

## 6. Papéis e permissões
- Visitante: pesquisa e consulta conteúdo público.
- Utilizador: gere os seus dados, favoritos, denúncias e pedidos.
- Anunciante individual: cria e gere os seus anúncios.
- Membro de organização: gere apenas os recursos da organização a que pertence.
- Editor da organização: edita páginas, catálogo e anúncios autorizados.
- Administrador da organização: gere membros e recursos da organização.
- Moderador: analisa denúncias e conteúdos, sem acesso desnecessário a dados privados.
- Administrador da plataforma: gere validação, moderação, categorias e configurações globais.

Aplicar privilégio mínimo. Operações sensíveis devem ter registo de auditoria. Documentos de identificação, NIF, comprovativos e dados privados nunca devem ser devolvidos em consultas públicas.

## 7. Estados e fluxos

### Anúncios
Rascunho → submetido → em análise (quando aplicável) → publicado → expirado/arquivado/suspenso. Edições relevantes podem voltar a análise. O estado de pagamento deve ser separado do estado editorial.

### Empresas e diretório
Ficha editorial: recolha de fonte pública → revisão de informação mínima e direitos → publicada como "não reivindicada / informação de fontes públicas" → reivindicada/atualizada ou corrigida/retirada a pedido.
Página gerida: reivindicação da página → controlo de acesso → edição pela empresa → verificação setorial opcional quando aplicável.
A publicação de uma ficha editorial não depende de contacto prévio, documentos, pagamento ou reivindicação. Suspensão/remoção exige motivo e histórico.

### Loja e encomendas
Loja: rascunho → revisão → publicada → suspensa.
Produto: rascunho → publicado → indisponível/arquivado.
Encomenda: recebida → aceite/recusada → em preparação → pronta/enviada → concluída/cancelada. Os estados finais e notificações devem ser confirmados pelo comerciante e pelo cliente.

### Emprego e recrutamento
Perfil/CV: privado por defeito → publicação seletiva com campos públicos explícitos → ocultado/retirado.
Vaga: rascunho → revisão → publicada → encerrada/expirada.
Candidatura: submetida → em análise → em entrevista/decisão → encerrada. O candidato consulta as próprias candidaturas; o empregador consulta apenas candidaturas às suas vagas.
Documentos de candidatos devem ficar em armazenamento privado, com políticas de acesso e partilha explícita; nunca devem ser expostos por diretórios ou RPCs públicos.

### Denúncias
Recebida → triagem → em análise → ação tomada/sem infração → encerrada. Limites antiabuso e histórico devem existir sem expor o denunciante publicamente.

## 8. Pesquisa e descoberta
Criar uma camada de pesquisa partilhada com normalização de acentos e variações, pesquisa por nome/atividade/palavras-chave, filtros dependentes de categoria, ilha/concelho/localidade, ordenação por relevância/data/preço quando aplicável, distinção entre resultados orgânicos e patrocinados, páginas vazias úteis e limpeza de filtros.

Não misturar contagens de referências, empresas verificadas, anúncios ativos e produtos. Cada número deve ter uma definição explícita.

## 9. Monetização sem confusão
Manter dimensões separadas: elegibilidade/publicação, estado de moderação, estado de pagamento, plano comercial e destaque patrocinado.

As regras atuais de campanha e preços de anúncios devem ser centralizadas em configuração, não espalhadas por textos e componentes. Não alterar preços, duração, comissões ou regras de cobrança sem aprovação expressa.

Modelo de páginas empresariais:
- Ficha editorial básica gratuita, criada pela plataforma a partir de informação pública suficiente, com fonte/data e indicação de que ainda não é gerida pela empresa.
- Página reivindicada gratuita: a empresa pode assumir a gestão e atualizar os seus dados, sem obrigação de comprar Premium.
- Premium opcional com galeria autorizada, portefólio, conteúdo ampliado, estatísticas e ferramentas de contacto.
- Destaques pagos devem estar identificados e não mascarar a ordenação orgânica.
- Receitas possíveis: subscrição Premium, destaque patrocinado, posição promocional, campanhas por categoria/ilha e ferramentas comerciais. A cobrança não pode comprar selo de verificação nem alterar factos editoriais.
- Cancelar Premium não apaga a ficha básica nem anúncios elegíveis.

## 10. Arquitetura técnica e organização do código
O projeto atual usa React, TypeScript, Vite e Supabase. A evolução deve reduzir a concentração de lógica em App.tsx e separar:
- app/: composição da aplicação, navegação e providers;
- features/marketplace/;
- features/companies/;
- features/professionals/;
- features/stores/;
- features/orders/;
- features/tourism/;
- features/requests/;
- features/admin/;
- shared/ui/, shared/search/, shared/location/, shared/media/;
- lib/: cliente Supabase, validação, permissões e utilitários;
- data/: taxonomias e dados editoriais controlados.

Cada feature deve separar componentes, hooks, serviços, tipos, validação e testes. Componentes visuais não devem conter regras de autorização ou lógica crítica de pagamentos.

Os dados de prospeção e os dados públicos verificados devem continuar separados. Migrar fontes estáticas para Supabase apenas após definir esquema, políticas RLS, migração reversível e testes.

## 11. Qualidade, segurança e operação
Antes de cada entrega: npm run typecheck; npm run build; testes de permissões e fluxos críticos; verificar navegação em ecrãs pequenos; validar estados vazios, carregamento e erro; verificar acessibilidade de formulários, contraste e foco; confirmar que dados privados não aparecem no cliente; verificar links externos e contactos; rever logs e erros do preview.

Nunca criar utilizadores, anúncios, encomendas ou pagamentos fictícios em dados reais. Usar fixtures e ambientes de teste isolados. Nunca declarar uma melhoria pronta sem build/preview do commit correspondente.

## 12. Plano de execução por fases

### Fase A — Auditoria e fundação
1. Inventariar páginas, componentes, tabelas, políticas RLS e funções existentes.
2. Mapear duplicações de categorias, tipos e estados.
3. Identificar lógica sensível atualmente concentrada em App.tsx.
4. Definir contratos partilhados e fluxos sem alterar dados reais.

### Fase B — Navegação e pesquisa
1. Unificar taxonomia e localização.
2. Consolidar pesquisa e filtros.
3. Normalizar navegação e páginas de detalhe.
4. Garantir URLs partilháveis e experiência móvel.

### Fase C — Diretório empresarial nacional
1. Criar/confirmar modelo de ficha pública editorial separado das páginas geridas por empresas.
2. Importar para revisão os registos de pesquisa já existentes, preservando fonte, data e qualidade dos dados.
3. Publicar em lotes as fichas com informação mínima suficiente, com estado "não reivindicada / fonte pública".
4. Criar pesquisa e filtros por empresa, atividade, ilha e concelho; permitir concorrência e múltiplas empresas por categoria/localidade.
5. Implementar pedido de correção, reivindicação e remoção.
6. Depois, ligar páginas reivindicadas, membros e planos Premium.

### Fase D — Loja e operações
1. Consolidar lojas e produtos.
2. Validar estados de encomenda e notificações.
3. Criar gestão de catálogo e stock apenas quando os requisitos estiverem definidos.
4. Testar com ambiente isolado.

### Fase E — Monetização
1. Centralizar configuração de preços e campanhas.
2. Definir pagamentos e reconciliação.
3. Implementar Premium e destaques com transparência.
4. Só ativar cobrança após testes e aprovação.

### Fase F — Lançamento e crescimento
1. Auditoria de segurança e privacidade.
2. Conteúdo e contactos verificados por ilha.
3. Monitorização, suporte e procedimentos de moderação.
4. Lançamento gradual e métricas de utilização.

## 13. Primeira auditoria recomendada
A primeira tarefa de implementação deve ser um mapa técnico do estado real: rotas/áreas, componentes, tabelas Supabase, políticas RLS, funções, integrações, estados e fluxos existentes. Só depois devemos propor migrações ou refatorações. Isto evita duplicar tabelas, quebrar funcionalidades já existentes ou redesenhar fluxos que já estão operacionais.
