# Diretório nacional — integração V2

## Objetivo
As cinco categorias que estruturam a homepage V2 são Alojamentos, Restaurantes, Transportes, Construção e Imóveis. As restantes categorias do marketplace continuam disponíveis como áreas complementares.

## Catálogo integrado
Os módulos em `src/data/` foram recuperados da branch de pesquisa `feat/national-directory-consolidation` do repositório principal, mantendo nomes, localização, contactos publicados, websites, fontes originais, metadados e notas de validação:
- alojamentos, restaurantes e transportes;
- empresas e profissionais de construção;
- fornecedores de materiais e equipamentos;
- referências de imóveis;
- 104 pistas adicionais de pesquisa separadas do catálogo principal.

As contagens da homepage são calculadas diretamente a partir de `nationalDirectorySourceCounts`; não são números escritos manualmente nem garantias de atividade atual.

## Política editorial e de publicação
- `confirmed_directly`: confirmado diretamente.
- `source_published`: informação encontrada numa fonte pública; a atualidade deve ser confirmada.
- `unverified`: ainda por confirmar.
- A página pública só apresenta entradas com `suggestedPublicVisibility === true` ou confirmação direta.
- O painel de consulta administrativa pode ver o catálogo completo para revisão.
- As 104 pistas sem fonte confirmada permanecem separadas e não são apresentadas como empresas confirmadas.
- Os candidatos imobiliários continuam ocultos do diretório público até revisão.
- Não são inventados contactos, endereços, preços ou URLs.

## Homepage
A secção `NationalDirectoryCore` apresenta as cinco áreas principais, pesquisa por nome e filtro por ilha. A seleção de uma categoria mostra apenas as referências elegíveis para o público; os registos em revisão são contabilizados e explicados, sem serem promovidos como entidades confirmadas.

## Limites desta entrega
- Os dados estão em ficheiros TypeScript versionados; não foram importados para Supabase.
- Não foram alterados registos reais nem contas.
- O PR permanece em draft e não foi integrado na branch `main`.
- A pré-visualização Vercel desta branch ainda não foi criada devido ao limite de builds da conta; a compilação final continua pendente.
