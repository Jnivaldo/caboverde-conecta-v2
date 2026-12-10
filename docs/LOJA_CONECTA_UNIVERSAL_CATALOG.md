# Loja Conecta — catálogo universal

## Objetivo
A Loja Conecta é uma única plataforma comercial para negócios de Cabo Verde. Cada estabelecimento tem uma montra própria, mas o catálogo adapta as secções ao setor de atividade. Não se criam lojas separadas por setor.

## Categorias de estabelecimentos
- Restaurantes
- Cafés e pastelarias
- Bares e gelatarias
- Mercearias e supermercados
- Eletrónica
- Moda e acessórios
- Casa e mobiliário
- Beleza e cuidados
- Desporto e lazer
- Automóveis e peças
- Construção e ferragens
- Agricultura
- Livrarias e papelarias
- Saúde e bem-estar
- Bebidas e distribuição
- Outros negócios

## Secções de catálogo
Cada artigo tem uma secção (catalog_group) definida pelo comerciante. A interface sugere secções conforme a categoria da loja:
- Restauração: entradas, pratos principais, peixes e mariscos, carnes, acompanhamentos, bebidas, sobremesas e menus.
- Mercearias: frutas e legumes, mercearia, bebidas, laticínios, congelados e higiene/limpeza.
- Moda: vestuário, calçado, bolsas/acessórios e joalharia.
- Eletrónica: telemóveis, computadores, áudio/vídeo e acessórios.
- Casa: móveis, decoração, cozinha e eletrodomésticos.
- Beleza/saúde: cabelo, pele, maquilhagem e perfumes.
- Automóveis: peças, acessórios, pneus e manutenção.
- Construção: materiais, ferramentas, canalização e eletricidade.
- Papelarias: livros, material escolar e escritório.
O comerciante pode escolher a secção apropriada para cada artigo.

## Carrinho e encomenda
- O carrinho pertence a uma única loja.
- Pratos, bebidas e outros artigos podem ser selecionados em conjunto na mesma loja.
- O checkout calcula quantidades, extras selecionados e subtotal estimado; o valor final é recalculado no servidor a partir dos preços ativos e dos extras efetivamente configurados no produto.
- O comerciante define os extras em linhas no formato Nome | Preço. O cliente escolhe por produto; os preços enviados pelo navegador são ignorados pelo servidor.
- A mensagem WhatsApp inclui nome, secção e quantidade de cada artigo.
- O snapshot da encomenda preserva nome, secção, preço unitário, extras selecionados com os respetivos preços e quantidade no momento da compra.
- Para restaurantes, cafés, pastelarias, bares e gelatarias, o checkout oferece consumo no estabelecimento, levantamento ou entrega. Outros negócios recebem levantamento ou entrega.
- A modalidade é validada também no servidor; consumo no estabelecimento só é aceite para categorias de restauração.
- WhatsApp não confirma pagamento. A loja confirma manualmente depois de verificar o pagamento.
- A abertura do WhatsApp não envia a mensagem automaticamente; o cliente confirma o envio e anexa o comprovativo.

## Próximas extensões
- Opções configuráveis por artigo: tamanhos, cores, acompanhamentos, molhos e extras com preço adicional.
- Disponibilidade por horário e gestão de stock.
- Escolha entre consumo no local, levantamento e entrega para restaurantes.
- Correspondência de transportadores por ilha e concelho.
- Gestão e confirmação de encomendas pelo comerciante.

## Segurança e implementação
- catalog_group é um campo aditivo da tabela de produtos e só é incluído nas colunas públicas necessárias.
- As encomendas continuam isoladas por loja.
- Não foram criados dados fictícios.
- A migração ainda não foi aplicada ao Supabase; checkout permanece desativado até integração e validação das etapas anteriores.
- Os preços dos extras são lidos da configuração guardada no produto no servidor; o cliente envia apenas os nomes escolhidos. A encomenda guarda os preços dos extras no snapshot.
