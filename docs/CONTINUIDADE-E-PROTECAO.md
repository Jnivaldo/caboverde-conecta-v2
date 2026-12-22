# CaboVerde Conecta — Continuidade e Proteção do Projeto

> Documento de referência operacional. Atualizado em 2026-12-19.
> Objetivo: evitar perda de trabalho, mistura de versões e alterações acidentais nos dados.

## 1. Regra principal

**Não apagar, substituir, migrar, publicar ou fundir dados/versões sem primeiro identificar a origem, comparar o conteúdo e confirmar que existe uma cópia recuperável.**

Este documento é um índice de continuidade; não é, por si só, uma cópia de segurança dos dados nem prova de que todos os ficheiros e imagens estão duplicados.

## 2. Repositório de trabalho atual

- Repositório V2: [Jnivaldo/caboverde-conecta-v2](https://github.com/Jnivaldo/caboverde-conecta-v2)
- Branch de trabalho identificada: `feat/v2-national-directory-consolidation`
- PR principal em aberto: [PR #102](https://github.com/Jnivaldo/caboverde-conecta-v2/pull/102)
- Estado conhecido da PR #102: Draft; não fundida.
- HEAD conhecido na última validação: `2058dd42055ba2c844ce99af04dca4f63a2d7c1d`.
- Branch desta documentação: `docs/protecao-e-continuidade`. Esta branch foi criada a partir da branch de trabalho, apenas para acrescentar este documento.
- PRs #100, #101 e #103 também foram identificadas como Draft/abertas no levantamento anterior. Não as fechar nem fundir sem rever dependências e conteúdo.

## 3. Ambientes e dados — separar rigorosamente

### Supabase

- Produção: projeto `CaboVerde-Conecta-V2`, ref `kozimeiwfioesvxyielu`.
- Desenvolvimento: projeto `Jnivaldo's Project`, ref `lpbpziplgnlpburevtyx`.
- A migração da fila de revisão nacional foi aplicada apenas no projeto de desenvolvimento.
- Não foi aplicada migração de produção nesta implementação.
- A configuração geral das variáveis Preview da Vercel apontava para o Supabase de produção; algumas branches tinham configurações específicas de desenvolvimento. A branch atual deve ser novamente verificada antes de qualquer teste que possa escrever dados.
- **Nunca assumir que Preview usa desenvolvimento.** Confirmar as variáveis efetivas da deployment antes de testar autenticação, formulários ou operações de escrita.

### Vercel

- Projeto V2: `caboverde-conecta-v2`
- Project ID: `prj_xVH3QJxjAQyAPseUTSlNkkNiO5nJ`
- Preview conhecido: https://caboverde-conecta-v2-git-feat-v2-na-5c36b6-jnivaldoliveira-3917.vercel.app/
- Em 2026-12-19, o bot da Vercel reportou uma Preview como Ready.
- O workflow GitHub Actions #169 passou TypeScript + Vite build no commit `2058dd4`.
- O teste visual completo da interface ainda não estava concluído. “Ready” e build aprovado não significam que todos os fluxos foram testados.

## 4. Inventário nacional — números que não podem ser misturados

### Inventário histórico reportado na PR #25 do repositório antigo

Repositório antigo: [Jnivaldo/CaboVerdeConecta](https://github.com/Jnivaldo/CaboVerdeConecta)

A PR #25 documentou **1.017 referências brutas antes de deduplicação**, compostas por:
- 799 registos estruturados;
- 119 candidatos adicionais;
- 99 referências provenientes da PR #24 (82 empresas/agências e 17 perfis profissionais).

Importante:
- Estes 1.017 elementos não devem ser descritos automaticamente como 1.017 anúncios publicados ou clientes ativos.
- A deduplicação e reconciliação entre conjuntos ainda precisam de validação.
- Um levantamento turístico separado de 321 referências e uma alegação de inventário superior a 1.500 continuam pendentes de localização e reconciliação. Não somar estes números aos 1.017 sem comparação registo a registo.
- A PR #25 estava em Draft e dependia de trabalho anterior; não integrar isoladamente na branch principal.

### Catálogo e fila de revisão do V2

No estado documentado para a PR #102:
- O catálogo mestre carregado no cliente ficou com 782 registos após retirar 17 referências imobiliárias do conjunto público.
- A fila privada de revisão contém 691 registos: 570 de prospeção, 104 pistas de pesquisa e 17 referências imobiliárias.
- Na verificação da base de desenvolvimento, a fila tinha 556 itens `pending` e 135 `needs_source`.
- Nenhum destes registos é publicado automaticamente.
- Os dados públicos passam por filtros de visibilidade/confirmação.
- Estes números descrevem conjuntos técnicos distintos e **não devem ser somados** para afirmar um total de anúncios.

## 5. O que a PR #102 acrescentou

- Migração: `supabase/migrations/20261219194500_national_directory_review_queue.sql`.
- Tabela: `public.national_directory_review_queue`.
- Painel administrativo: `src/components/NationalDirectoryReviewPanel.tsx`.
- Integração: `src/App.tsx`.
- A fila permite pesquisar, filtrar e rever referências, registar notas e classificar estado.
- A fila não publica diretamente no diretório público.
- RLS está ativado; o acesso de revisão depende de utilizador autenticado com permissões de administrador.
- A migração foi aplicada apenas ao Supabase de desenvolvimento.
- PR #102 continua Draft e não foi fundida.

## 6. Protocolo obrigatório antes de qualquer alteração

1. Identificar o repositório, branch, commit e ambiente exatos.
2. Confirmar se a tarefa é apenas leitura, documentação, código, dados ou publicação.
3. Verificar se o conteúdo já existe noutro branch/repositório antes de criar ou substituir.
4. Para dados: exportar uma cópia recuperável e confirmar contagens e amostras antes de qualquer transformação.
5. Comparar por identificador/origem e detetar duplicados antes de consolidar.
6. Não apagar registos incompletos: marcá-los para revisão, mantendo origem e histórico.
7. Executar alterações primeiro em desenvolvimento; não usar produção como ambiente de teste.
8. Registar neste documento o que mudou, em que commit/PR, em que ambiente e como reverter.
9. Só declarar concluído depois de validar build, deployment e os fluxos relevantes.
10. Não fundir PRs, alterar produção, apagar branches ou modificar dados reais sem autorização explícita.

## 7. Proteção adicional ainda necessária

Este registo não substitui backups. Próximas ações de proteção, a executar separadamente e com confirmação:
- Fazer snapshot/export do catálogo de ficheiros versionados e guardar o commit SHA correspondente.
- Exportar os conjuntos de dados do Supabase de desenvolvimento e produção separadamente, com data, projeto e contagens; guardar as cópias num local persistente controlado pelo proprietário.
- Inventariar imagens e respetivas referências/IDs, não apenas os textos.
- Criar uma tabela de reconciliação entre os conjuntos históricos (1.017, 321, 1.500+ e os catálogos V2), sem apagar nem fundir registos.
- Confirmar as variáveis de ambiente da Preview atual para impedir que testes atinjam produção.

## 8. Registo de alterações

| Data | Alteração | Referência | Impacto |
|---|---|---|---|
| 2026-12-19 | Criada esta documentação numa branch separada | `docs/protecao-e-continuidade` | Apenas documentação; sem alterações a dados, produção ou branches de trabalho |

## 9. Como retomar numa nova conversa

Começar por abrir este documento e verificar o estado atual do repositório/PR/branch, porque os estados podem ter avançado desde a última atualização. Não assumir que o estado histórico acima continua atual sem nova verificação.

**Ponto prioritário:** proteger e reconciliar o inventário e os respetivos ficheiros/imagens antes de acrescentar funcionalidades ou fazer limpeza.
