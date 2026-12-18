# CaboVerde Conecta — referência oficial e continuidade do projeto

> Documento de continuidade. Consultar este ficheiro antes de qualquer alteração visual ou de retomar o trabalho noutra conversa/modelo.

## 1. Referência visual oficial aprovada

O utilizador confirmou que o visual a preservar é o **CaboVerde Conecta V2**, no repositório:

- Repositório: https://github.com/Jnivaldo/caboverde-conecta-v2
- Website associado ao repositório: https://caboverde-conecta-v2.vercel.app
- Decisão do utilizador: esta é a referência visual aprovada; preservar e continuar a trabalhar sobre ela.
- A confirmação foi explícita: “É este mesmo, grava e não deixa perder”.

**Regra obrigatória:** nenhum outro Preview, branch experimental, redesign ou interpretação visual passa a ser referência oficial sem aprovação expressa do utilizador. Um deployment com estado READY comprova apenas que foi construído/publicado; não comprova aprovação visual.

### Nota de integridade sobre a referência técnica

Na verificação feita em 18-12-2026, o repositório existe e a branch `main` estava em `3a57a7f9e4128ef24a7b5b687ed95fbd48b84a50`. A branch anteriormente mencionada na conversa, `feat/restore-v2-visual`, não apareceu na listagem de branches consultada. O commit curto `6ac933a` existe, mas a sua mensagem é “Refine typography on Premium featured cards (#81)”; por isso, **não deve ser apresentado como snapshot integral do visual aprovado** sem validação adicional. Manter o repositório e o website V2 como referência confirmada e resolver o identificador exato do snapshot visual antes de qualquer restauração de código.

## 2. Regras visuais que não podem ser contrariadas

- Preservar a identidade visual V2 aprovada; não criar uma nova homepage por iniciativa própria.
- Manter contraste forte, tipografia elegante e legível, hierarquia visual clara e apresentação profissional.
- Evitar texto demasiado claro/desbotado sobre fundos claros ou escuros; garantir contraste real em títulos, rótulos, botões e navegação.
- Não escurecer excessivamente fotografias de categorias nem usar imagens genéricas de paisagens como substituto de imagens representativas dos serviços.
- As imagens devem representar o assunto da categoria (por exemplo: alojamento, restaurante, transporte, construção, imóveis).
- Quando existirem anúncios reais, considerar as melhores fotografias reais aprovadas para destaques de categoria.
- O painel administrativo deve ser claro, robusto e elegante, com texto legível e separação/contornos de colunas visíveis; evitar um tema excessivamente escuro.
- Não remover, reorganizar ou redesenhar elementos aprovados sem pedido/autorização do utilizador.
- A experiência deve continuar mobile-first.

As cores e medidas exatas devem ser extraídas do próprio V2 aprovado; não inventar novos tokens quando os existentes puderem ser reutilizados.

## 3. Processo obrigatório para alterações visuais

1. Antes de editar, consultar este documento e inspecionar a implementação V2 existente.
2. Reutilizar os componentes, estilos, tokens e estrutura visual existentes.
3. Fazer alterações pequenas e localizadas, sem substituir a homepage ou o sistema visual inteiro.
4. Comparar o Preview com a referência V2 em desktop e telemóvel.
5. Se a alteração divergir do V2, corrigir antes de a apresentar como concluída.
6. Apresentar o URL do Preview e identificar claramente o commit/branch testado.
7. Pedir aprovação antes de promover, fundir ou substituir a referência visual.
8. Nunca declarar uma alteração “concluída” apenas porque o CI ou Vercel indicou READY.

## 4. Decisões de produto que devem permanecer

- Nome: **CaboVerde Conecta**.
- Slogan: “A maior plataforma digital de conexões, negócios e oportunidades de Cabo Verde.”
- Portal nacional, mobile-first, para anúncios, diretório de empresas/profissionais e oportunidades.
- Categorias principais definidas: Alojamentos, Restaurantes, Transportes, Construção e Imóveis; preservar também categorias secundárias e INFO.
- Alojamentos são anúncios informativos: interessados contactam diretamente o proprietário. Não criar um marketplace de reservas/pagamentos sem nova autorização.
- Não duplicar uma empresa apenas porque atua em várias categorias.
- Não inventar empresas, anúncios, tarifas bancárias, avaliações, pagamentos ou dados reais.
- Não executar alterações irreversíveis em produção, base de dados ou dados de utilizadores sem autorização explícita.

## 5. Modelo comercial aprovado — Página Premium

Decisão confirmada pelo utilizador em 18-12-2026:
- Manter a **Página Premium de 2.000 CVE por mês** como modelo comercial.
- Não manter a campanha antiga das 50 vagas gratuitas durante 3 meses nem a cobrança de 1.500 CVE por anúncio como oferta principal da homepage.
- A comunicação comercial deve apresentar a Página Premium com clareza, sem inventar funcionalidades, benefícios ou condições ainda não aprovados.
- O pagamento e a ativação devem respeitar o fluxo já definido no projeto; não simular pagamentos nem ativar subscrições sem confirmação real.
- Esta decisão comercial não autoriza redesenhar o visual V2: integrar a comunicação Premium na estrutura e identidade visual já aprovadas.

## 6. Continuidade entre conversas e limitações do plano

Este ficheiro é a fonte persistente de continuidade, independente do histórico disponível numa conversa específica. Ao iniciar uma nova conversa, abrir primeiro este documento e os documentos técnicos referenciados nele. Atualizar este ficheiro quando o utilizador aprovar uma nova decisão; não depender apenas da memória do chat.

**Instrução de arranque para qualquer sessão futura:** “Continuar o CaboVerde Conecta a partir do documento docs/REFERENCIA-VISUAL-E-CONTINUIDADE.md. A referência visual oficial é o V2 aprovado. Não redesenhar nem substituir o visual; primeiro inspecionar a implementação existente e preservar as decisões registadas.”

---
Última atualização: 18-12-2026 — modelo Página Premium confirmado.
