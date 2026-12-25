import React, { useMemo, useState } from "react";
import AlternativeFundingDirectory from "./AlternativeFundingDirectory";

type Purpose = {
  id: string;
  title: string;
  description: string;
  detail: string;
};

type Bank = {
  id: string;
  name: string;
  short: string;
  website: string;
  note?: string;
  address?: string;
  phone?: string;
  email?: string;
  contactSource?: string;
  swift?: string;
};

type BankOffer = {
  bankId: string;
  purposeId: string;
  title: string;
  rate: string;
  amount: string;
  term: string;
  conditions: string;
  costs: string;
  url: string;
  checkedAt: string;
};

const purposes: Purpose[] = [
  { id: "empresarial", title: "Crédito empresarial", description: "Financiar a atividade e o crescimento de negócios.", detail: "Investimento, equipamentos, tesouraria e expansão." },
  { id: "habitacao", title: "Crédito habitação", description: "Apoiar a compra, construção ou melhoria de uma casa.", detail: "Aquisição, construção, obras e reabilitação." },
  { id: "automovel", title: "Crédito automóvel", description: "Conhecer opções de financiamento para viaturas.", detail: "Compra de automóveis e outras viaturas." },
  { id: "pessoal", title: "Crédito pessoal", description: "Consultar soluções para necessidades e projetos pessoais.", detail: "Despesas pessoais e projetos familiares." },
  { id: "agricola", title: "Crédito agrícola", description: "Apoiar a produção e o investimento no setor agrícola.", detail: "Equipamentos, rega, produção e exploração agrícola." },
  { id: "emigrantes", title: "Crédito para emigrantes", description: "Encontrar informação para quem vive fora e quer investir em Cabo Verde.", detail: "Construir, investir ou adquirir bens em Cabo Verde." },
];

const banks: Bank[] = [
  { id: "bai", name: "Banco BAI Cabo Verde", short: "BAI", website: "https://www.bancobai.cv/", address: "Edifício BAICENTER, Chã de Areia, Praia", phone: "+238 260 23 00", email: "bai@bancobai.cv", swift: "BAIPCVCV", contactSource: "https://www.bcv.cv/pt/Supervisao/Institui%C3%A7%C3%B5es%20Financeiras%20Supervisionadas/Enderecos%20dos%20Bancos/Paginas/EnderecosFAQs.aspx" },
  { id: "bcn", name: "Banco Caboverdiano de Negócios", short: "BCN", website: "https://www.bcn.cv/", address: "Avenida Amílcar Cabral n.º 97, Praia", phone: "+238 260 49 20 / 73", email: "bcn@bcn.cv", swift: "CANBCVCV", contactSource: "https://www.bcv.cv/pt/Supervisao/Institui%C3%A7%C3%B5es%20Financeiras%20Supervisionadas/Enderecos%20dos%20Bancos/Paginas/EnderecosFAQs.aspx" },
  { id: "bca", name: "Banco Comercial do Atlântico", short: "BCA", website: "https://www.bca.cv/", address: "Praça Alexandre Albuquerque, CP 474, Praia", phone: "+238 260 09 00 / 261 30 93 / 261 55 27 / 261 24 00 / 260 85 23", email: "bca@bca.cv", swift: "BCATCVCV", contactSource: "https://www.bcv.cv/pt/Supervisao/Institui%C3%A7%C3%B5es%20Financeiras%20Supervisionadas/Enderecos%20dos%20Bancos/Paginas/EnderecosFAQs.aspx" },
  { id: "bfi", name: "BFI Bank", short: "BFI", website: "https://www.bfibank.com/", address: "Avenida São Vicente n.º 3, Palmarejo, Praia", phone: "+238 260 40 90", email: "info@bfibank.com", swift: "BFIICVCV", contactSource: "https://www.bcv.cv/pt/Supervisao/Institui%C3%A7%C3%B5es%20Financeiras%20Supervisionadas/Enderecos%20dos%20Bancos/Paginas/EnderecosFAQs.aspx" },
  { id: "caixa", name: "Caixa Económica de Cabo Verde", short: "CAIXA", website: "https://www.caixa.cv/", address: "Avenida Cidade de Lisboa, Praia", phone: "+238 260 36 00 / 261 55 61 / 261 46 39", email: "caixa@caixa.cv", swift: "CXECCVCV", contactSource: "https://www.bcv.cv/pt/Supervisao/Institui%C3%A7%C3%B5es%20Financeiras%20Supervisionadas/Enderecos%20dos%20Bancos/Paginas/EnderecosFAQs.aspx" },
  { id: "bi", name: "Caixa Geral de Depósitos Cabo Verde", short: "CGD", website: "https://www.bi.cv/", note: "Anteriormente Banco Interatlântico; denominação alterada em 2 de setembro de 2026.", address: "Rotunda Homem de Pedra, Chã d’Areia, Praia", phone: "+238 261 40 08 / 38 29 / 44 25", email: "bi@bi.cv", swift: "CGDICVCP", contactSource: "https://www.bcv.cv/pt/Supervisao/Institui%C3%A7%C3%B5es%20Financeiras%20Supervisionadas/Enderecos%20dos%20Bancos/Paginas/EnderecosFAQs.aspx" },
  { id: "ecobank", name: "Ecobank Cabo Verde", short: "ECO", website: "https://www.ecobank.com/cv/personal-banking", address: "Avenida Cidade de Lisboa, Várzea, Praia", phone: "+238 260 36 60", email: "ecobankcv@ecobank.com", swift: "ECOCCVCV", contactSource: "https://www.bcv.cv/pt/Supervisao/Institui%C3%A7%C3%B5es%20Financeiras%20Supervisionadas/Enderecos%20dos%20Bancos/Paginas/EnderecosFAQs.aspx" },
  { id: "iib", name: "Intercontinental Investment Bank", short: "iib", website: "https://www.iibanks.com/westafrica", address: "Avenida Cidade de Lisboa, Fazenda, Praia", phone: "+238 260 26 26", email: "geral@iibanks.com", contactSource: "https://www.bcv.cv/pt/Supervisao/Institui%C3%A7%C3%B5es%20Financeiras%20Supervisionadas/Enderecos%20dos%20Bancos/Paginas/EnderecosFAQs.aspx" },
];

const offers: BankOffer[] = [
  {
    bankId: "bca", purposeId: "habitacao", title: "BCA Imóveis",
    rate: "TAN variável 4,9%; TAEG 5,63% (exemplo publicado pelo banco)",
    amount: "Até 100%, sujeito à análise de risco",
    term: "Até 30 anos para habitação própria permanente; até 15 anos para arrendamento",
    conditions: "Hipoteca do imóvel; outras garantias podem ser exigidas.",
    costs: "Confirmar comissões, seguros e FIN em vigor junto do BCA.",
    url: "https://www.bca.cv/particulares/creditos/40-bca-imoveis", checkedAt: "19/12/2026",
  },
  {
    bankId: "bai", purposeId: "habitacao", title: "Crédito Habitação BAI",
    rate: "TAN fixa 9%; TAEG publicada 9,87%. Também existe modalidade variável.",
    amount: "Financiamento até 90% do valor do imóvel",
    term: "Até 360 meses (30 anos)",
    conditions: "Taxa variável: indexante + spread desde 2,5%; aprovação sujeita à análise do pedido.",
    costs: "Consultar preçário e Ficha de Informação Normalizada em vigor.",
    url: "https://www.bancobai.cv/Produtos/credito-habitacao", checkedAt: "19/12/2026",
  },
  {
    bankId: "caixa", purposeId: "habitacao", title: "Crédito Habitação Caixa",
    rate: "Taxa e comissões: consultar preçário da Caixa",
    amount: "Até 100% para aquisição ou construção de habitação própria permanente, se a taxa de esforço permitir",
    term: "Não indicado na página consultada",
    conditions: "Exige análise do rendimento e da situação laboral; pode exigir documentação do imóvel ou terreno.",
    costs: "Consultar preçário e lista documental diretamente com a Caixa.",
    url: "https://www.caixa.cv/private/credits?l=cv", checkedAt: "19/12/2026",
  },
  {
    bankId: "ecobank", purposeId: "habitacao", title: "Crédito à Habitação Ecobank",
    rate: "Não indicada na página pública consultada",
    amount: "A confirmar com o Ecobank",
    term: "Até 10 anos",
    conditions: "Destinado à compra ou renovação de casa; a página indica disponibilidade apenas para edifícios concluídos.",
    costs: "Contactar uma agência para obter taxas, comissões e requisitos atuais.",
    url: "https://ecobank.com/cv/personal-banking/products-services/loans", checkedAt: "19/12/2026",
  },
  {
    bankId: "bi", purposeId: "pessoal", title: "Crédito ao Consumo Banco Interatlântico",
    rate: "TAN máxima até 12%; TAEG publicada de 14,455% no exemplo do banco",
    amount: "50.000 a 5.000.000 CVE",
    term: "Até 120 meses",
    conditions: "Garantia por aval, penhor de aplicação financeira/Obrigação do Tesouro ou outra garantia aceite.",
    costs: "Abertura: 2% (mín. 1.500 CVE + imposto); reembolso antecipado: 2% taxa fixa ou 0,5% taxa variável.",
    url: "https://bi.cv/particulares/credito-pessoal/8-credito-ao-consumo", checkedAt: "19/12/2026",
  },
  {
    bankId: "ecobank", purposeId: "pessoal", title: "Crédito Pessoal Ecobank",
    rate: "Não indicada na página pública consultada",
    amount: "A confirmar com o Ecobank",
    term: "Planos de reembolso flexíveis; prazo a confirmar",
    conditions: "Crédito para fins gerais; a página indica que não é exigida garantia tangível.",
    costs: "Contactar uma agência para obter a ficha e o preçário em vigor.",
    url: "https://ecobank.com/cv/personal-banking/products-services/loans", checkedAt: "19/12/2026",
  },
  {
    bankId: "ecobank", purposeId: "automovel", title: "Crédito Automóvel / Aquisição de Ativos Ecobank",
    rate: "Não indicada na página pública consultada",
    amount: "Até 90% do custo do ativo",
    term: "A confirmar com o Ecobank",
    conditions: "A página refere viaturas ou geradores adquiridos a fornecedores aprovados pelo Ecobank.",
    costs: "Contactar uma agência para obter taxas, comissões e requisitos atuais.",
    url: "https://ecobank.com/cv/personal-banking/products-services/loans", checkedAt: "19/12/2026",
  },
  {
    bankId: "bai", purposeId: "pessoal", title: "Crédito Pessoal BAI",
    rate: "TAN fixa 12%; TAEG 13,94% no exemplo representativo publicado.",
    amount: "Exemplo representativo: 500.000 CVE; limite sujeito à análise da capacidade de reembolso.",
    term: "Até 60 meses (5 anos).",
    conditions: "Financiamento para projetos e despesas pessoais. Documentos indicados: identificação, NIF, declaração de vencimento líquido e autorização de consulta ao CRC.",
    costs: "Juros de mora indicados: 2%. Consultar preçário e Ficha de Informação Normalizada em vigor.",
    url: "https://www.bancobai.cv/Produtos/credito-pessoal", checkedAt: "25/12/2026",
  },
  {
    bankId: "bai", purposeId: "automovel", title: "Crédito Automóvel BAI",
    rate: "TAN fixa 7,50%; TAEG 8,49% no exemplo representativo publicado.",
    amount: "Financiamento até 90% do valor da viatura; exemplo representativo de 2.000.000 CVE.",
    term: "Até 96 meses (8 anos).",
    conditions: "Pode exigir hipoteca da viatura, seguro até 110% do valor do crédito, reserva de propriedade, livrança e aval quando aplicável.",
    costs: "Juros de mora indicados: 2%. Consultar preçário e Ficha de Informação Normalizada em vigor.",
    url: "https://www.bancobai.cv/Produtos/credito-automovel", checkedAt: "25/12/2026",
  },
  {
    bankId: "bai", purposeId: "pessoal", title: "Crédito Ordenado BAI",
    rate: "TAN fixa 14%; TAEG 16,71% no exemplo representativo publicado.",
    amount: "Exemplo representativo: 500.000 CVE.",
    term: "24 meses no exemplo representativo.",
    conditions: "Crédito associado ao salário. Exige identificação, NIF, comprovativo de rendimento e residência, finalidade do crédito e documentação/garantias adicionais sujeitas à análise.",
    costs: "Juros de mora indicados: 2%. Confirmar comissão de abertura, impostos, seguros e FIN aplicável no preçário em vigor.",
    url: "https://www.bancobai.cv/Produtos/credito-ordenado", checkedAt: "25/12/2026",
  },
  {
    bankId: "bca", purposeId: "pessoal", title: "Crédito ao Consumo BCA",
    rate: "Taxa de juro publicada entre 9,5% e 12%; confirmar a taxa individual e a TAEG no preçário em vigor.",
    amount: "Depende da capacidade de reembolso e da análise do banco.",
    term: "Até 5 anos.",
    conditions: "A página do produto indica domiciliação do salário no BCA, comprovação de rendimentos, NIF, justificação da finalidade e eventual avalista ou depósito como garantia.",
    costs: "A página consultada não apresenta exemplo TAEG completo. Confirmar comissões e encargos no preçário e na FIN atualizados.",
    url: "https://www.bca.cv/particulares/creditos/30-credito-ao-consumo", checkedAt: "25/12/2026",
  },
  {
    bankId: "bai", purposeId: "emigrantes", title: "Soluções BAI Nha Terra para Emigrantes",
    rate: "Preçário BAI 2026: Habitação Emigrante — clientes Prestige, TAN fixa 7,5% e TAEG 8,31%; clientes Geral, TAN fixa 9% e TAEG 9,87%. Taxa variável: indexante de cedência de liquidez + spread desde 1,5% (Prestige) ou 2,5% (Geral).",
    amount: "Financiamento sujeito à avaliação do imóvel, capacidade financeira e aprovação do banco.",
    term: "Taxa variável: entre 5 e 30 anos; taxa fixa: até 60 meses, conforme preçário.",
    conditions: "A Conta BAI Nha Terra dá acesso a Crédito Habitação Emigrante. Para adesão à conta, o banco pede prova de vínculo laboral e residência no estrangeiro (ou declaração consular), passaporte e contactos atualizados. Confirmar elegibilidade para a categoria Prestige.",
    costs: "Preçário BAI em vigor desde 27/07/2026: comissão de abertura de 1,5% (mínimo 12.000 CVE), acrescida de imposto do selo de 3,5%; imposto do selo sobre utilização de crédito de 0,5%, sujeito às isenções legais aplicáveis à primeira habitação própria permanente até 7.000.000 CVE. Pedir FIN personalizada.",
    url: "https://www.bancobai.cv/Produtos/conta-bai-nha-terra", checkedAt: "25/12/2026",
  },
  {
    bankId: "caixa", purposeId: "emigrantes", title: "Empréstimo Poupança Emigrante Caixa",
    rate: "Taxa e comissões dependem do preçário em vigor; confirmar com a Caixa.",
    amount: "Até ao saldo da Conta Poupança Emigrante, segundo as condições publicadas para este produto.",
    term: "Até 15 anos para construção/aquisição de habitação; até 10 anos para projetos de investimento.",
    conditions: "Destina-se a titulares de Conta Poupança Emigrante há pelo menos 6 meses. Finalidades publicadas incluem habitação, terrenos e desenvolvimento de atividades industriais, transporte e turismo.",
    costs: "Confirmar taxas, comissões, garantias e documentação na FIN e no preçário atual.",
    url: "https://www.caixa.cv/emigrants/credits?l=cv", checkedAt: "19/12/2026",
  },
  {
    bankId: "caixa", purposeId: "emigrantes", title: "Crédito Habitação Emigrante Caixa",
    rate: "TAN e TAEG não apresentadas na página pública consultada; solicitar FIN e preçário atualizado.",
    amount: "Possibilidade de financiamento até 100% do valor, condicionada à taxa de esforço e aprovação.",
    term: "Até 30 anos.",
    conditions: "Destinado a emigrantes. A página pede declaração de emigrante, comprovativos de emprego e rendimento no exterior, extratos e recibos dos últimos 3 meses e prova de transferência mensal para pagamento das prestações. O imóvel e o processo ficam sujeitos à análise documental e de risco.",
    costs: "Confirmar taxa, comissões, seguros, impostos, garantias e condições finais diretamente com a Caixa antes de assumir qualquer compromisso.",
    url: "https://www.caixa.cv/emigrants/credits?l=cv", checkedAt: "25/12/2026",
  },
  {
    bankId: "caixa", purposeId: "agricola", title: "Crédito Investimento Caixa — setor primário",
    rate: "Não indicada na página pública consultada.",
    amount: "Em regra, até 70% do investimento global do projeto.",
    term: "Definido conforme as características do projeto e o período de recuperação do investimento.",
    conditions: "A Caixa declara financiar projetos dos setores primário, secundário e terciário. É uma linha de investimento empresarial que pode abranger projetos agrícolas; não é apresentada como produto agrícola exclusivo.",
    costs: "Consultar preçário, garantias aceites e documentação diretamente com a Caixa.",
    url: "https://www.caixa.cv/companies/credits?l=cv", checkedAt: "19/12/2026",
  },
  {
    bankId: "bai", purposeId: "empresarial", title: "Crédito a Pequenos Negócios BAI",
    rate: "TAN 9%; TAEG 11,29% no exemplo publicado para CVE 100.000.",
    amount: "De CVE 100.000 a CVE 1.000.000",
    term: "Até 36 meses",
    conditions: "Destinado a particulares com pequenos negócios e microempresas. Documentos de identificação atualizados e cartão de comerciante ou comprovativo de atividade. O REMPE é indicado como condição preferencial.",
    costs: "Garantias publicadas: livrança e aval; domiciliação irrevogável do POS. Confirmar FIN e preçário em vigor.",
    url: "https://www.bancobai.cv/particulares/produtos-e-servicos/solucoes-de-credito/credito-a-pequenos-negocios", checkedAt: "19/12/2026",
  },
  {
    bankId: "caixa", purposeId: "empresarial", title: "Caixa Microcrédito",
    rate: "Taxas e comissões dependem da análise e do preçário; confirmar com a Caixa.",
    amount: "Até CVE 500.000, com montantes progressivos conforme necessidade e avaliação.",
    term: "A confirmar com a Caixa",
    conditions: "Para atividades lícitas geradoras de rendimento. Exige disponibilidade para visita dos agentes, situação regular de crédito e fiadores no crédito individual. Micro e pequenas empresas legalmente constituídas podem ter acesso a condições especiais.",
    costs: "A Caixa indica modalidades individuais ou em grupo; no crédito em grupo, os membros podem constituir garantia entre si. Confirmar condições e documentação atual.",
    url: "https://www.caixa.cv/micro-credit", checkedAt: "19/12/2026",
  },
  {
    bankId: "bai", purposeId: "empresarial", title: "Adiantamento de Facturas BAI",
    rate: "TAN 10%; TAEG 15,90% no exemplo publicado para CVE 1.000.000.",
    amount: "Montante sujeito à análise das faturas e do cliente.",
    term: "Até 6 meses no exemplo publicado.",
    conditions: "Solução de liquidez operacional para empresas através de adiantamento de faturas. Confirmar elegibilidade das faturas e documentação exigida.",
    costs: "Consultar FIN e preçário em vigor; o exemplo de TAEG depende do montante e prazo considerados.",
    url: "https://bancobai.cv/Produtos?audience=Empresas&category=credito", checkedAt: "19/12/2026",
  },
  {
    bankId: "bai", purposeId: "empresarial", title: "Crédito a Negócios e Empresas BAI",
    rate: "TAN fixa 10,75%; TAEG 11,8%. Variável: indexante + spread desde 5,25%, com mínimo de 10,5%.",
    amount: "Montante negociado com o cliente",
    term: "Até 96 meses (8 anos)",
    conditions: "Garantias podem incluir livrança avalizada, penhor de poupança/mercantil ou hipoteca.",
    costs: "Juros de mora indicados: 2%; confirmar FIN e preçário em vigor.",
    url: "https://www.bancobai.cv/empresas/produtos-e-servicos/solucoes-de-credito-1/credito-a-negocios-e-empresas", checkedAt: "19/12/2026",
  },
  {
    bankId: "bca", purposeId: "empresarial", title: "BCA Factoring",
    rate: "Taxa de juros não indicada na página do produto; consultar o preçário BCA em vigor.",
    amount: "Até 80% do valor das faturas, dentro do limite semestral aprovado ao aderente.",
    term: "6 meses, renováveis por períodos iguais e sucessivos.",
    conditions: "Financiamento sobre créditos comerciais cedidos. A empresa e os devedores devem ter conta no BCA; é exigida confirmação formal dos devedores e autorização de débito. O banco solicita contas dos últimos 3 anos, balancetes e informação financeira dos devedores.",
    costs: "Taxas e comissões devem ser confirmadas no preçário e na proposta individual.",
    url: "https://www.bca.cv/empresas/credito/35-bca-factoring", checkedAt: "19/12/2026",
  },
  {
    bankId: "ecobank", purposeId: "empresarial", title: "Ecobank — Financiamento de fornecedor, recebíveis e contratos",
    rate: "Não publicada na página consultada; solicitar proposta ao Ecobank.",
    amount: "Até 70%–80% do valor do contrato, custo de execução, ordem de compra local ou faturas aceites, conforme a solução.",
    term: "A confirmar conforme contrato, operação e análise do banco.",
    conditions: "Solução de fundo de maneio para fornecedores e empresas com contratos, ordens de compra ou faturas aceites. Elegibilidade e documentação dependem do comprador/devedor e da operação.",
    costs: "Taxa, comissões, garantias e prazo não publicados na página consultada; confirmar diretamente com o Ecobank.",
    url: "https://www.ecobank.com/cv/commercial-banking/small-medium-enterprise/trade-solutions", checkedAt: "19/12/2026",
  },
  {
    bankId: "ecobank", purposeId: "empresarial", title: "Ecobank — Financiamento de inventário e distribuidores",
    rate: "Não publicada na página consultada; solicitar proposta ao Ecobank.",
    amount: "Definido conforme inventário, mercadorias, fornecedor e avaliação de risco.",
    term: "A confirmar com o banco.",
    conditions: "Facilidade de fundo de maneio para financiar bens de consumo acabados de rápida rotação e operações de distribuidores. Pode envolver financiamento contra mercadorias sob gestão de garantias.",
    costs: "Taxa, comissões, garantias e documentos devem ser confirmados diretamente com o Ecobank.",
    url: "https://www.ecobank.com/cv/commercial-banking/small-medium-enterprise/trade-solutions", checkedAt: "19/12/2026",
  },
  {
    bankId: "ecobank", purposeId: "empresarial", title: "Ecobank — Financiamento do comércio internacional",
    rate: "Não publicada na página consultada; depende do instrumento e da operação.",
    amount: "A definir conforme importação, exportação, faturas, mercadorias ou contrato.",
    term: "A confirmar com o banco.",
    conditions: "A página comercial identifica cartas de crédito, cartas de crédito standby, cobranças documentárias, garantias, financiamento pré-exportação e pós-embarque. Alguns instrumentos são garantias ou meios de pagamento, não empréstimos em dinheiro.",
    costs: "Comissões, juros, garantias e documentos variam por instrumento; solicitar tarifário e proposta ao Ecobank.",
    url: "https://www.ecobank.com/cv/commercial-banking/small-medium-enterprise/trade-solutions", checkedAt: "19/12/2026",
  },

  {
    bankId: "bcn", purposeId: "pessoal", title: "BCN — Crédito Pessoal Consumo (referência de janeiro de 2025)",
    rate: "TAN 12,50%; TAEG indicada de 14,86% no exemplo do preçário.",
    amount: "Exemplo: 1.000.000 CVE.",
    term: "Exemplo calculado a 7 anos.",
    conditions: "O documento consultado é o preçário BCN de janeiro de 2025. Não foi possível confirmar que estas taxas continuam em vigor; solicitar a FIN e o preçário atual ao banco.",
    costs: "O documento indica Imposto do Selo de 3,50%. Valores históricos de referência, não usar como proposta atual.",
    url: "https://bcn.cv/pt_PT/wp-content/uploads/2025/01/Precario-BCN-Janeiro-2025-Taxas-de-Juro-Clientes-Particulares.pdf", checkedAt: "25/12/2026",
  },
  {
    bankId: "bcn", purposeId: "pessoal", title: "BCN — Crédito Pessoal Investimento (referência de janeiro de 2025)",
    rate: "TAN 13,00%; TAEG indicada de 15,08% no exemplo do preçário.",
    amount: "Exemplo: 25.000.000 CVE.",
    term: "Exemplo calculado a 10 anos.",
    conditions: "Preçário BCN de janeiro de 2025. A atualidade destas condições não foi confirmada; pedir ao BCN a versão em vigor antes de comparar propostas.",
    costs: "O documento indica Imposto do Selo de 3,50%. Valores históricos de referência.",
    url: "https://bcn.cv/pt_PT/wp-content/uploads/2025/01/Precario-BCN-Janeiro-2025-Taxas-de-Juro-Clientes-Particulares.pdf", checkedAt: "25/12/2026",
  },
  {
    bankId: "bcn", purposeId: "automovel", title: "BCN — Crédito Automóvel (referência de janeiro de 2025)",
    rate: "TAN 8,50%; TAEG 9,55% no exemplo Auto. A modalidade Auto Rendimento indica TAN 9,50% e TAEG 10,70%.",
    amount: "Exemplo: 2.500.000 CVE, com financiamento/garantia entre 90% e 100%.",
    term: "Exemplo calculado a 7 anos.",
    conditions: "Dados retirados do preçário BCN de janeiro de 2025. Confirmar se o produto e as taxas continuam disponíveis.",
    costs: "O documento indica Imposto do Selo de 3,50%. Não constitui uma cotação atual.",
    url: "https://bcn.cv/pt_PT/wp-content/uploads/2025/01/Precario-BCN-Janeiro-2025-Taxas-de-Juro-Clientes-Particulares.pdf", checkedAt: "25/12/2026",
  },
  {
    bankId: "caixa", purposeId: "pessoal", title: "Caixa — Crédito Pessoal / Consumo",
    rate: "A taxa e a TAEG não estão indicadas na página do produto; consultar o preçário.",
    amount: "Até 15 meses do vencimento bruto, sujeito à taxa de esforço.",
    term: "Curto/médio prazo; prazo exato a confirmar no preçário e na proposta.",
    conditions: "Destina-se a clientes com salário domiciliado na Caixa há mais de 3 meses, rendimento fixo e contrato efetivo há mais de um ano. A página refere bom histórico e ausência de responsabilidades irregulares.",
    costs: "Consultar preçário e FIN atuais para taxa, comissões, impostos e seguros.",
    url: "https://www.caixa.cv/private/credits?l=cv", checkedAt: "25/12/2026",
  },
  {
    bankId: "caixa", purposeId: "automovel", title: "Caixa — Crediviatura",
    rate: "Taxa e TAEG não indicadas na página do produto; consultar o preçário.",
    amount: "A página indica possibilidade de financiamento até 100%, sujeito à análise e taxa de esforço.",
    term: "Até 6 anos.",
    conditions: "Para clientes particulares, com rendimentos domiciliados na Caixa, bom histórico, vínculo laboral efetivo há mais de um ano e situação de crédito regular. A viatura pode ser aceite como garantia.",
    costs: "Confirmar taxa, comissões, seguros e despesas de registo no preçário e na FIN.",
    url: "https://www.caixa.cv/private/credits?l=cv", checkedAt: "25/12/2026",
  },
  {
    bankId: "caixa", purposeId: "empresarial", title: "Caixa — Crédito a Empresas",
    rate: "Taxa e TAEG dependem da operação; consultar preçário e proposta.",
    amount: "Definido conforme a natureza do projeto e avaliação da empresa.",
    term: "A definir conforme o investimento e plano de amortização.",
    conditions: "A Caixa disponibiliza financiamento empresarial e soluções para importação, capital circulante e investimento. Pode exigir demonstrações financeiras, registo comercial, NIF e garantias.",
    costs: "Taxas, comissões e garantias devem ser confirmadas no preçário em vigor.",
    url: "https://www.caixa.cv/companies/credits", checkedAt: "25/12/2026",
  },
  {
    bankId: "bi", purposeId: "habitacao", title: "BI — Crédito à Habitação",
    rate: "TAN de referência 11%; TAEG 12,298% no exemplo publicado.",
    amount: "Até 90% do valor do imóvel; pode chegar a 100% em protocolos e análise casuística.",
    term: "Até 360 meses (30 anos).",
    conditions: "Para compra, construção ou obras de beneficiação. A página oficial consultada continua publicada sob a marca BI; confirmar com o banco a designação institucional e as condições contratuais atuais.",
    costs: "Exemplo TAEG para 10.000.000 CVE a 30 anos. Comissão de abertura 1,25%, mínimo 10.000 CVE, acrescido de Imposto do Selo. Reembolso antecipado conforme taxa fixa ou variável.",
    url: "https://www.bi.cv/particulares/credito-pessoal/9-credito-a-habitacao", checkedAt: "25/12/2026",
  },
  {
    bankId: "bca", purposeId: "automovel", title: "BCA — Crédito Automóvel Usado",
    rate: "Taxa variável: BCAIndex 6M + spread de 1% a 3% (mínimo 7%); ou taxa fixa entre 8% e 10%.",
    amount: "Até 100% do valor da viatura, sujeito à taxa de esforço e análise do banco.",
    term: "Até 7 anos.",
    conditions: "Exige documentação da viatura, comprovativo de rendimentos e domiciliação do ordenado; a viatura pode ser hipotecada e outras garantias podem ser aceites.",
    costs: "A página não apresenta TAEG completa. Confirmar FIN, comissões, seguro e despesas de hipoteca junto do BCA.",
    url: "https://bca.cv/particulares/creditos/27-automovel-usado", checkedAt: "25/12/2026",
  },
  {
    bankId: "bca", purposeId: "pessoal", title: "BCA — Crédito ao Consumo (condições de acesso)",
    rate: "Taxa e TAEG dependem da tabela em vigor; o BCA disponibiliza simulação nas agências.",
    amount: "O banco indica que pode financiar até 100% das necessidades, após análise.",
    term: "Normalmente até 36 meses.",
    conditions: "Exige salário recebido formalmente no BCA, capacidade de reembolso, comprovativo de rendimentos e justificação da finalidade.",
    costs: "A FAQ do BCA indica comissão de antecipação de 2% sobre o valor antecipado, mediante comunicação prévia. Confirmar FIN e preçário atual.",
    url: "https://bca.cv/faqs", checkedAt: "25/12/2026",
  },
  {
    bankId: "bfi", purposeId: "empresarial", title: "BFI — Financiamentos Sindicados e Trade Finance",
    rate: "Taxas e TAEG não publicadas na página de produtos; dependem da estrutura e análise da operação.",
    amount: "Definido caso a caso, em função do projeto, consórcio bancário e garantias.",
    term: "A negociar com o BFI Bank.",
    conditions: "O BFI identifica publicamente financiamentos sindicados e Trade Finance entre as suas soluções. Não foi encontrada uma ficha pública de crédito pessoal ou habitação com condições comparáveis.",
    costs: "Solicitar proposta, preçário e condições contratuais diretamente ao BFI.",
    url: "https://bfibank.com/", checkedAt: "25/12/2026",
  },
  {
    bankId: "ecobank", purposeId: "pessoal", title: "Ecobank — Adiantamento de Salário",
    rate: "Taxa e TAEG não indicadas na página pública; as tarifas aplicam-se ao montante utilizado.",
    amount: "Até 40% do salário líquido mensal para funcionários de empresas aprovadas.",
    term: "Facilidade de descoberto por 30 dias.",
    conditions: "A página indica que o cliente deve ter conta Ecobank há pelo menos 3 meses e trabalhar numa empresa aprovada.",
    costs: "Confirmar tarifas, limites e condições junto do Ecobank antes da contratação.",
    url: "https://ecobank.com/cv/personal-banking/products-services/loans", checkedAt: "25/12/2026",
  },

];

const bankLogoDomains: Record<string, string> = { bai: "bancobai.cv", bcn: "bcn.cv", bca: "bca.cv", bfi: "bfibank.com", bi: "bi.cv", ecobank: "ecobank.com", iib: "iibanks.com" };
function BankMark({ bank, size = 46 }: { bank: Bank; size?: number }) {
  if (bank.id === "caixa") return <img src="/caixa-economica-cabo-verde.svg" alt="Caixa Económica" style={{ width: size, height: size, flex: "0 0 " + size + "px", objectFit: "contain", borderRadius: 10, background: "#4FAE32", padding: 3, boxSizing: "border-box" }} />;
  const domain = bankLogoDomains[bank.id] || new URL(bank.website).hostname;
  return <img src={"https://www.google.com/s2/favicons?domain=" + domain + "&sz=128"} alt={"Logótipo " + bank.name} loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; }} style={{ width: size, height: size, flex: "0 0 " + size + "px", objectFit: "contain", borderRadius: 12, background: "#fff", padding: 5, boxSizing: "border-box", border: "1px solid rgba(148,190,220,.28)" }} />;
}

const money = (value: number) =>
  new Intl.NumberFormat("pt-PT", { maximumFractionDigits: 0 }).format(value) + " CVE";

const fieldStyle: React.CSSProperties = {
  width: "100%", minHeight: 44, boxSizing: "border-box", borderRadius: 10,
  border: "1px solid rgba(148,163,184,.34)", background: "#0D192B",
  color: "#F8FAFC", padding: ".68rem .78rem", fontSize: ".94rem", outlineOffset: 2,
};

const cardStyle: React.CSSProperties = {
  border: "1px solid rgba(148,163,184,.22)", borderRadius: 16,
  background: "linear-gradient(145deg, rgba(18,32,53,.96), rgba(13,25,43,.96))",
  boxShadow: "0 12px 28px rgba(0,0,0,.14)",
};

const sectionTitle: React.CSSProperties = {
  margin: 0, color: "#F8FAFC", fontSize: "clamp(1.35rem, 3vw, 1.9rem)",
  lineHeight: 1.15, fontWeight: 850, letterSpacing: "-.035em",
};

export default function BanksFinanceCenter({ compact = false, onOpen }: { compact?: boolean; onOpen?: () => void }) {
  const [purposeId, setPurposeId] = useState("habitacao");
  const [bankQuery, setBankQuery] = useState("");
  const [activeBankId, setActiveBankId] = useState<string | null>(null);
  const [selectedBanks, setSelectedBanks] = useState<string[]>(["bca", "caixa", "bai"]);
  const [amount, setAmount] = useState("5000000");
  const [annualRate, setAnnualRate] = useState("");
  const [months, setMonths] = useState("240");

  const filteredBanks = useMemo(() => {
    const query = bankQuery.trim().toLocaleLowerCase("pt-PT");
    return banks.filter((bank) => !query || bank.name.toLocaleLowerCase("pt-PT").includes(query) || bank.short.toLocaleLowerCase("pt-PT").includes(query));
  }, [bankQuery]);

  const selectedBankRecords = banks.filter((bank) => selectedBanks.includes(bank.id));
  const principal = Number(amount);
  const rate = Number(annualRate);
  const term = Number(months);
  const monthlyRate = rate / 100 / 12;
  const validSimulation = Number.isFinite(principal) && principal > 0 && Number.isFinite(rate) && rate >= 0 && rate <= 100 && Number.isInteger(term) && term >= 1 && term <= 600 && annualRate.trim() !== "";
  const monthlyPayment = validSimulation
    ? monthlyRate === 0 ? principal / term : principal * monthlyRate / (1 - Math.pow(1 + monthlyRate, -term))
    : null;
  const totalPaid = monthlyPayment === null ? null : monthlyPayment * term;

  const toggleBank = (id: string) => {
    setSelectedBanks((current) => current.includes(id)
      ? current.filter((item) => item !== id)
      : current.length < 4 ? [...current, id] : current);
  };

  if (compact) {
    return (
      <section aria-labelledby="banks-teaser-title" style={{ ...cardStyle, margin: "1.3rem 0 1.8rem", padding: "clamp(1.1rem, 3vw, 1.55rem)", display: "grid", gridTemplateColumns: "minmax(0,1fr) auto", gap: "1rem", alignItems: "center" }}>
        <div>
          <div style={{ color: "#38D6A0", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".13em", textTransform: "uppercase", marginBottom: ".4rem" }}>NOVA ÁREA</div>
          <h2 id="banks-teaser-title" style={{ margin: 0, color: "#F8FAFC", fontSize: "clamp(1.15rem, 2.7vw, 1.55rem)", fontWeight: 850 }}>Bancos &amp; Financiamento</h2>
          <p style={{ margin: ".45rem 0 0", color: "#B5C3D8", lineHeight: 1.55, fontSize: ".9rem" }}>Compare informação de crédito, conheça os bancos de Cabo Verde e simule prestações.</p>
        </div>
        <button type="button" onClick={onOpen} style={{ border: "1px solid #38D6A0", borderRadius: 11, background: "#38D6A0", color: "#08251D", padding: ".75rem 1rem", fontWeight: 850, cursor: "pointer", whiteSpace: "nowrap" }}>Explorar área</button>
      </section>
    );
  }

  return (
    <div className="finance-premium" style={{ color: "#E2E8F0", display: "grid", gap: "1.8rem" }}>
      <style>{`
        .finance-premium { --finance-ink:#F8FAFC; --finance-muted:#C7D4E5; --finance-line:rgba(148,163,184,.28); }
        .finance-premium h1,.finance-premium h2,.finance-premium h3,.finance-premium h4,.finance-premium h5,.finance-premium h6 { color:#FCD34D !important; }
        .finance-premium .bank-compare-picker label { transition:transform .16s ease,border-color .16s ease,box-shadow .16s ease; }
        .finance-premium .bank-compare-picker label:hover { transform:translateY(-2px); }
        .finance-premium > section { border-radius:22px !important; }
        .finance-premium > section:first-of-type {
          position:relative; overflow:hidden; border:1px solid rgba(125,211,252,.28) !important;
          background:radial-gradient(ellipse at 88% 8%,rgba(45,212,191,.22),transparent 34%),linear-gradient(125deg,#071629 0%,#102B49 58%,#123B45 100%) !important;
          box-shadow:0 24px 60px rgba(2,8,23,.28),inset 0 1px 0 rgba(255,255,255,.08) !important;
        }
        .finance-premium > section:first-of-type h1 { max-width:850px; text-wrap:balance; }
        .finance-premium > section:first-of-type p { max-width:760px; font-size:clamp(1rem,1.7vw,1.12rem) !important; color:#D8E6F5 !important; }
        .finance-premium article {
          border:1px solid rgba(148,163,184,.26) !important; border-radius:18px !important;
          background:linear-gradient(155deg,rgba(25,43,67,.98),rgba(13,27,46,.98)) !important;
          box-shadow:0 12px 30px rgba(2,8,23,.16),inset 0 1px 0 rgba(255,255,255,.035) !important;
          transition:transform .2s ease,border-color .2s ease,box-shadow .2s ease;
        }
        .finance-premium article:hover { transform:translateY(-2px); border-color:rgba(94,234,212,.48) !important; box-shadow:0 18px 36px rgba(2,8,23,.24) !important; }
        .finance-premium button { transition:transform .18s ease,filter .18s ease,box-shadow .18s ease; }
        .finance-premium button:hover { filter:brightness(1.08); }
        .finance-premium button:focus-visible,.finance-premium a:focus-visible,.finance-premium input:focus-visible {
          outline:3px solid #67E8F9; outline-offset:3px;
        }
        .finance-premium input:not([type="checkbox"]) { border:1px solid rgba(148,190,220,.42) !important; background:#09182B !important; box-shadow:inset 0 1px 2px rgba(0,0,0,.2); }
        .finance-premium input::placeholder { color:#91A7C0 !important; }
        .finance-premium table { border-collapse:separate !important; border-spacing:0; }
        .finance-comparison-mobile { display:none; }
        .finance-comparison-desktop { max-width:100%; }
        .finance-bank-mobile-card { overflow:hidden; border:1px solid rgba(148,163,184,.22); border-radius:14px; background:linear-gradient(155deg,rgba(25,43,67,.98),rgba(13,27,46,.98)); }
        .finance-bank-mobile-heading { display:flex; align-items:center; gap:.75rem; padding:.9rem 1rem; color:#6EE7B7; border-bottom:1px solid rgba(148,163,184,.2); }
        .finance-bank-mobile-rows { display:grid; }
        .finance-bank-mobile-row { display:grid; grid-template-columns:minmax(0,.78fr) minmax(0,1.22fr); gap:.8rem; align-items:start; padding:.85rem 1rem; border-bottom:1px solid rgba(148,163,184,.14); }
        .finance-bank-mobile-row:last-child { border-bottom:0; }
        .finance-bank-mobile-row > span { color:#CBD5E1; font-weight:750; font-size:.84rem; }
        .finance-bank-mobile-row > div { min-width:0; color:#D5E2EF; font-size:.86rem; line-height:1.55; overflow-wrap:anywhere; word-break:normal; }
        .finance-bank-mobile-row a { color:#6EE7B7; font-weight:800; text-decoration:underline; text-underline-offset:3px; }
        .finance-bank-mobile-row small { display:block; margin-top:.2rem; color:#94A3B8; font-size:.72rem; }
        .finance-bank-no-offer { color:#94A3B8; }
        .finance-premium th,.finance-premium td { border-color:rgba(148,163,184,.22) !important; }
        .finance-premium tbody tr:nth-child(even) { background:rgba(148,163,184,.045); }
        .finance-premium tbody tr:hover { background:rgba(45,212,191,.055); }
        .finance-premium a { text-underline-offset:3px; }
        .finance-premium section[aria-labelledby="finance-simulator-title"] {
          background:radial-gradient(ellipse at 100% 0%,rgba(45,212,191,.13),transparent 38%),linear-gradient(145deg,#10263D,#0B1A2D) !important;
          border:1px solid rgba(94,234,212,.42) !important; box-shadow:0 20px 48px rgba(2,8,23,.22) !important;
        }
        @media (max-width:640px) {
          .finance-premium { gap:1.15rem !important; }
          .finance-premium > section:first-of-type { padding:1.15rem !important; }
          .finance-premium > section:first-of-type h1 { font-size:2.15rem !important; line-height:1.04 !important; }
          .finance-premium article { border-radius:15px !important; }
          .finance-comparison-desktop { display:none !important; }
          .finance-comparison-mobile { display:grid; gap:.75rem; }
          .finance-bank-mobile-row { grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr); gap:.65rem; padding:.8rem .85rem; }
          .finance-bank-mobile-row > span { font-size:.8rem; }
          .finance-bank-mobile-row > div { font-size:.82rem; }
        }
        @media (prefers-reduced-motion:reduce) {
          .finance-premium article,.finance-premium button { transition:none !important; }
          .finance-premium article:hover { transform:none; }
        }
      `}</style>
      <section style={{ ...cardStyle, padding: "clamp(1.2rem, 3.5vw, 2rem)", background: "radial-gradient(circle at 88% 12%, rgba(56,214,160,.16), transparent 34%), linear-gradient(135deg,#101B2F 0%,#152B43 65%,#102B35 100%)" }}>
        <div style={{ color: "#6EE7B7", fontSize: ".74rem", fontWeight: 850, letterSpacing: ".16em", textTransform: "uppercase" }}>CABOVERDE CONECTA · SERVIÇOS FINANCEIROS</div>
        <h1 style={{ margin: ".55rem 0 .7rem", color: "#F8FAFC", fontSize: "clamp(2rem, 5vw, 3.25rem)", lineHeight: 1.02, letterSpacing: "-.055em", fontWeight: 900 }}>Bancos &amp; Financiamento</h1>
        <p style={{ margin: 0, maxWidth: 780, color: "#C3D0E0", fontSize: "1rem", lineHeight: 1.7 }}>Uma área para conhecer os bancos que operam em Cabo Verde, explorar finalidades de crédito e comparar condições com informação divulgada pelas próprias instituições.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: ".55rem", marginTop: "1.15rem" }}>
          {["6 finalidades de crédito", "8 bancos comerciais", "Simulador de prestações"].map((label) => <span key={label} style={{ border: "1px solid rgba(110,231,183,.28)", borderRadius: 999, padding: ".38rem .7rem", color: "#D1FAE5", background: "rgba(16,185,129,.09)", fontSize: ".78rem", fontWeight: 750 }}>{label}</span>)}
        </div>
      </section>

      <section aria-labelledby="finance-purposes-title">
        <div style={{ marginBottom: "1rem" }}>
          <h2 style={sectionTitle} id="finance-purposes-title">Encontre o financiamento certo para o seu objetivo</h2>
          <p style={{ margin: ".45rem 0 0", color: "#AFC0D6", lineHeight: 1.6 }}>Escolha uma finalidade para orientar a pesquisa e a comparação.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))", gap: ".85rem" }}>
          {purposes.map((purpose) => {
            const active = purpose.id === purposeId;
            return (
              <button key={purpose.id} type="button" onClick={() => setPurposeId(purpose.id)} aria-pressed={active} style={{
                ...cardStyle, padding: "1rem", textAlign: "left", cursor: "pointer",
                border: active ? "1px solid rgba(56,214,160,.8)" : cardStyle.border,
                background: active ? "linear-gradient(145deg,rgba(16,65,59,.82),rgba(18,32,53,.98))" : cardStyle.background,
                minHeight: 128,
              }}>
                <span style={{ display: "block", color: active ? "#6EE7B7" : "#FFD43B", fontSize: ".7rem", fontWeight: 850, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: ".55rem" }}>{active ? "SELECIONADO" : "FINALIDADE"}</span>
                <strong style={{ display: "block", color: "#F8FAFC", fontSize: "1rem", marginBottom: ".35rem" }}>{purpose.title}</strong>
                <span style={{ display: "block", color: "#B5C3D8", fontSize: ".84rem", lineHeight: 1.5 }}>{purpose.description}</span>
              </button>
            );
          })}
        </div>
        <div style={{ ...cardStyle, padding: "1rem 1.1rem", marginTop: ".9rem", borderColor: "rgba(56,214,160,.25)" }}>
          <strong style={{ color: "#F8FAFC" }}>{purposes.find((item) => item.id === purposeId)?.title}</strong>
          <p style={{ margin: ".35rem 0 0", color: "#B5C3D8", lineHeight: 1.55, fontSize: ".9rem" }}>{purposes.find((item) => item.id === purposeId)?.detail}</p>
        </div>
      </section>

      <section aria-labelledby="bank-directory-title">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: "1rem", flexWrap: "wrap", marginBottom: "1rem" }}>
          <div>
            <h2 style={sectionTitle} id="bank-directory-title">Bancos a operar em Cabo Verde</h2>
            <p style={{ margin: ".45rem 0 0", color: "#AFC0D6", lineHeight: 1.55 }}>Consulte a página oficial de cada instituição. A lista segue o registo de bancos comerciais do Banco de Cabo Verde.</p>
          </div>
          <a href="https://www.bcv.cv/pt/Supervisao/Institui%C3%A7%C3%B5es%20Financeiras%20Supervisionadas/Enderecos%20dos%20Bancos/Paginas/EnderecosFAQs.aspx?catId=1" target="_blank" rel="noreferrer" style={{ color: "#6EE7B7", fontWeight: 800, fontSize: ".82rem" }}>Consultar registo do BCV ↗</a>
        </div>
        <label style={{ display: "block", color: "#CBD5E1", fontWeight: 750, fontSize: ".82rem", marginBottom: ".55rem" }} htmlFor="bank-directory-search">Pesquisar banco</label>
        <input id="bank-directory-search" value={bankQuery} onChange={(event) => setBankQuery(event.target.value)} placeholder="Escreva o nome do banco…" style={{ ...fieldStyle, maxWidth: 460, marginBottom: ".9rem" }} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,245px),1fr))", gap: ".85rem" }}>
          {filteredBanks.map((bank) => (
            <article key={bank.id} style={{ ...cardStyle, padding: "1rem", display: "flex", flexDirection: "column", gap: ".65rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: ".75rem" }}>
                <BankMark bank={bank} size={54} />
                <div>
                  <h3 style={{ margin: 0, color: "#F8FAFC", fontSize: ".96rem", lineHeight: 1.3 }}>{bank.name}</h3>
                  {bank.note && <p style={{ margin: ".2rem 0 0", color: "#AFC0D6", fontSize: ".74rem" }}>{bank.note}</p>}
                </div>
              </div>
              <div style={{ color: "#AFC0D6", fontSize: ".8rem", lineHeight: 1.5 }}>{offers.filter((offer) => offer.bankId === bank.id).length ? `${offers.filter((offer) => offer.bankId === bank.id).length} ficha(s) de crédito consultada(s); condições completas no comparador.` : "Ainda sem ficha de crédito publicada nesta área."}</div>
              {bank.address && <div style={{ color: "#CBD5E1", fontSize: ".78rem", lineHeight: 1.5 }}><strong style={{ color: "#F8FAFC" }}>Sede:</strong> {bank.address}</div>}
              {bank.phone && <div style={{ color: "#CBD5E1", fontSize: ".78rem" }}><strong style={{ color: "#F8FAFC" }}>Telefone:</strong> <a href={`tel:${bank.phone.replace(/[^+0-9]/g, "")}`} style={{ color: "#CBD5E1" }}>{bank.phone}</a></div>}
              {bank.email && <div style={{ color: "#CBD5E1", fontSize: ".78rem", overflowWrap: "anywhere" }}><strong style={{ color: "#F8FAFC" }}>Email:</strong> <a href={`mailto:${bank.email}`} style={{ color: "#CBD5E1" }}>{bank.email}</a></div>}
              {bank.contactSource && <a href={bank.contactSource} target="_blank" rel="noreferrer" style={{ color: "#94A3B8", fontSize: ".7rem" }}>Fonte dos contactos: Banco de Cabo Verde ↗</a>}
              <a href={bank.website} target="_blank" rel="noreferrer" style={{ marginTop: "auto", display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 40, borderRadius: 9, border: "1px solid rgba(56,214,160,.48)", color: "#6EE7B7", textDecoration: "none", fontWeight: 800, fontSize: ".82rem" }}>Visitar site oficial ↗</a>
              <button type="button" onClick={() => setActiveBankId((current) => current === bank.id ? null : bank.id)} aria-expanded={activeBankId === bank.id} style={{ minHeight: 40, borderRadius: 9, border: "1px solid rgba(148,163,184,.3)", background: activeBankId === bank.id ? "rgba(56,214,160,.13)" : "rgba(255,255,255,.035)", color: "#F8FAFC", fontWeight: 800, fontSize: ".82rem", cursor: "pointer" }}>{activeBankId === bank.id ? "Fechar ficha −" : "Ver ficha completa +"}</button>
            </article>
          ))}
        </div>
        {activeBankId && (() => {
          const activeBank = banks.find((item) => item.id === activeBankId);
          const bankOffers = offers.filter((offer) => offer.bankId === activeBankId);
          if (!activeBank) return null;
          return (
            <section aria-labelledby="active-bank-profile-title" style={{ ...cardStyle, marginTop: "1rem", padding: "clamp(1rem,3vw,1.5rem)", borderColor: "rgba(56,214,160,.42)" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
                <div>
                  <div style={{ color: "#6EE7B7", fontSize: ".7rem", fontWeight: 850, letterSpacing: ".13em", textTransform: "uppercase" }}>FICHA INSTITUCIONAL</div>
                  <div style={{ display: "flex", alignItems: "center", gap: ".8rem" }}>{activeBank.id === "caixa" && <img src="/caixa-economica-cabo-verde.svg" alt="Logótipo da Caixa Económica de Cabo Verde" style={{ width: 68, height: 88, objectFit: "contain", borderRadius: 9 }} />}<h3 id="active-bank-profile-title" style={{ margin: ".35rem 0", color: "#F8FAFC", fontSize: "clamp(1.2rem,3vw,1.65rem)", fontWeight: 900 }}>{activeBank.name}</h3></div>
                  {activeBank.note && <p style={{ margin: 0, color: "#AFC0D6", fontSize: ".86rem" }}>{activeBank.note}</p>}
                </div>
                <a href={activeBank.website} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 42, padding: "0 .9rem", borderRadius: 10, background: "#38D6A0", color: "#08251D", textDecoration: "none", fontWeight: 850, fontSize: ".84rem" }}>Site oficial do banco ↗</a>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))", gap: ".75rem", marginTop: "1rem" }}>
                <div style={{ ...cardStyle, padding: ".85rem", boxShadow: "none" }}>
                  <strong style={{ color: "#F8FAFC", fontSize: ".8rem" }}>Sede / contacto</strong>
                  <p style={{ margin: ".4rem 0 0", color: "#C3D0E0", fontSize: ".84rem", lineHeight: 1.55 }}>{activeBank.address || "Morada oficial ainda por confirmar nesta ficha."}</p>
                  {activeBank.phone && <p style={{ margin: ".35rem 0 0", fontSize: ".84rem" }}><a href={`tel:${activeBank.phone.replace(/[^+0-9]/g, "")}`} style={{ color: "#6EE7B7" }}>{activeBank.phone}</a></p>}
                  {activeBank.email && <p style={{ margin: ".35rem 0 0", fontSize: ".84rem", overflowWrap: "anywhere" }}><a href={`mailto:${activeBank.email}`} style={{ color: "#6EE7B7" }}>{activeBank.email}</a></p>}
                  {activeBank.swift && <p style={{ margin: ".35rem 0 0", color: "#C3D0E0", fontSize: ".8rem" }}><strong style={{ color: "#F8FAFC" }}>SWIFT/BIC:</strong> {activeBank.swift}</p>}
                  {activeBank.contactSource && <a href={activeBank.contactSource} target="_blank" rel="noreferrer" style={{ display: "inline-block", marginTop: ".45rem", color: "#94A3B8", fontSize: ".72rem" }}>Confirmar contacto no BCV ↗</a>}
                </div>
                <div style={{ ...cardStyle, padding: ".85rem", boxShadow: "none" }}>
                  <strong style={{ color: "#F8FAFC", fontSize: ".8rem" }}>Informação importante</strong>
                  <p style={{ margin: ".4rem 0 0", color: "#C3D0E0", fontSize: ".84rem", lineHeight: 1.55 }}>As condições dependem da análise do banco e podem ser alteradas. Solicite sempre a Ficha de Informação Normalizada (FIN), o preçário atualizado e a confirmação por escrito antes de tomar uma decisão.</p>
                </div>
              </div>
              <div style={{ marginTop: "1.1rem" }}>
                <h4 style={{ margin: 0, color: "#F8FAFC", fontSize: "1rem", fontWeight: 850 }}>Produtos e soluções com informação pública identificada</h4>
                {bankOffers.length ? (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,270px),1fr))", gap: ".75rem", marginTop: ".75rem" }}>
                    {bankOffers.map((offer) => (
                      <article key={offer.title} style={{ ...cardStyle, padding: ".9rem", boxShadow: "none" }}>
                        <div style={{ color: "#6EE7B7", fontSize: ".7rem", fontWeight: 850, letterSpacing: ".08em", textTransform: "uppercase" }}>{purposes.find((purpose) => purpose.id === offer.purposeId)?.title || "Financiamento"}</div>
                        <h5 style={{ margin: ".35rem 0", color: "#F8FAFC", fontSize: ".94rem", lineHeight: 1.35 }}>{offer.title}</h5>
                        <div style={{ display: "grid", gap: ".38rem", color: "#C3D0E0", fontSize: ".8rem", lineHeight: 1.5 }}>
                          <p style={{ margin: 0 }}><strong style={{ color: "#F8FAFC" }}>Taxa:</strong> {offer.rate}</p>
                          <p style={{ margin: 0 }}><strong style={{ color: "#F8FAFC" }}>Montante:</strong> {offer.amount}</p>
                          <p style={{ margin: 0 }}><strong style={{ color: "#F8FAFC" }}>Prazo:</strong> {offer.term}</p>
                          <p style={{ margin: 0 }}><strong style={{ color: "#F8FAFC" }}>Condições:</strong> {offer.conditions}</p>
                          <p style={{ margin: 0 }}><strong style={{ color: "#F8FAFC" }}>Custos:</strong> {offer.costs}</p>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: ".5rem", flexWrap: "wrap", marginTop: ".65rem", paddingTop: ".6rem", borderTop: "1px solid rgba(148,163,184,.16)" }}>
                          <span style={{ color: "#94A3B8", fontSize: ".7rem" }}>Consulta: {offer.checkedAt}</span>
                          <a href={offer.url} target="_blank" rel="noreferrer" style={{ color: "#6EE7B7", fontWeight: 800, fontSize: ".76rem" }}>Fonte oficial ↗</a>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div style={{ marginTop: ".65rem", padding: "1rem", borderRadius: 12, border: "1px dashed rgba(148,163,184,.35)", color: "#C3D0E0", fontSize: ".86rem", lineHeight: 1.6 }}>
                    Ainda não encontrámos uma ficha pública de crédito com condições confirmadas para este banco. Esta indicação não significa que a instituição não disponibilize financiamento. A ficha será enriquecida quando houver informação oficial verificável.
                  </div>
                )}
              </div>
            </section>
          );
        })()}
        {filteredBanks.length === 0 && <p style={{ color: "#AFC0D6" }}>Não encontrámos bancos com esse nome.</p>}
      </section>

      <section aria-labelledby="bank-compare-title" style={{ ...cardStyle, padding: "clamp(1rem,3vw,1.5rem)" }}>
        <h2 style={sectionTitle} id="bank-compare-title">Comparar bancos</h2>
        <p style={{ margin: ".45rem 0 1rem", color: "#AFC0D6", lineHeight: 1.6 }}>Escolha primeiro o tipo de crédito e depois selecione até quatro bancos. A comparação apresenta apenas as ofertas da finalidade escolhida, sem misturar produtos diferentes.</p>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr)", gap: ".45rem", maxWidth: 520, marginBottom: "1rem" }}>
          <label htmlFor="bank-compare-purpose" style={{ color: "#F8FAFC", fontSize: ".84rem", fontWeight: 800 }}>Tipo de crédito a comparar</label>
          <select id="bank-compare-purpose" value={purposeId} onChange={(event) => setPurposeId(event.target.value)} style={{ ...fieldStyle, width: "100%", minHeight: 48, fontWeight: 750, cursor: "pointer" }}>
            {purposes.map((purpose) => <option key={purpose.id} value={purpose.id}>{purpose.title}</option>)}
          </select>
          <span style={{ color: "#94A3B8", fontSize: ".76rem" }}>A seleção atualiza automaticamente os resultados no computador e no telemóvel.</span>
        </div>
        <div className="bank-compare-picker" role="group" aria-label="Escolher bancos para comparar">
          {banks.map((bank) => {
            const checked = selectedBanks.includes(bank.id);
            const disabled = !checked && selectedBanks.length >= 4;
            return <label key={bank.id} style={{ position: "relative", minWidth: 0, minHeight: 82, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: ".28rem", border: checked ? "2px solid #38D6A0" : "1px solid rgba(148,163,184,.28)", borderRadius: 12, padding: ".45rem .35rem", background: checked ? "linear-gradient(145deg,rgba(16,185,129,.16),rgba(15,35,52,.95))" : "linear-gradient(145deg,rgba(255,255,255,.055),rgba(255,255,255,.018))", color: "#F1F5F9", fontSize: ".74rem", fontWeight: 800, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? .48 : 1, boxShadow: checked ? "0 0 0 2px rgba(56,214,160,.07),0 6px 14px rgba(0,0,0,.13)" : "0 4px 10px rgba(0,0,0,.1)" }}>
              <input type="checkbox" checked={checked} onChange={() => toggleBank(bank.id)} disabled={disabled} style={{ position: "absolute", top: 9, right: 9, width: 17, height: 17, accentColor: "#10B981" }} />
              <BankMark bank={bank} size={32} />
              <span>{bank.short.toUpperCase()}</span>
              <span style={{ color: checked ? "#6EE7B7" : "#AFC0D6", fontSize: ".62rem", fontWeight: 650 }}>{checked ? "Selecionado" : "Selecionar"}</span>
            </label>;
          })}
        </div>
        <style>{'.bank-compare-picker{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:9px;margin:0 0 1.1rem;max-width:980px}.finance-premium .bank-compare-picker label{min-height:82px!important}@media(max-width:1100px){.bank-compare-picker{grid-template-columns:repeat(4,minmax(0,1fr));max-width:680px}}@media(max-width:640px){.bank-compare-picker{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.bank-compare-picker label{min-width:0!important;min-height:78px!important;padding:.4rem .25rem!important}}'}</style>
        <div style={{ marginBottom: ".75rem", color: "#94A3B8", fontSize: ".76rem" }}>Fontes oficiais consultadas em 19/12/2026. As condições podem mudar; confirme sempre a ficha e o preçário em vigor.</div>
        <div className="finance-comparison-desktop" style={{ overflowX: "auto", border: "1px solid rgba(148,163,184,.2)", borderRadius: 12 }}>
          <table style={{ width: "100%", minWidth: 680, borderCollapse: "collapse", fontSize: ".82rem" }}>
            <thead><tr style={{ background: "rgba(148,163,184,.1)" }}>
              <th style={{ textAlign: "left", padding: ".8rem", color: "#F8FAFC", borderBottom: "1px solid rgba(148,163,184,.22)" }}>Condição · {purposes.find((item) => item.id === purposeId)?.title}</th>
              {selectedBankRecords.map((bank) => <th key={bank.id} style={{ textAlign: "left", verticalAlign: "top", padding: ".8rem", color: "#6EE7B7", borderBottom: "1px solid rgba(148,163,184,.22)" }}><div style={{ display: "grid", justifyItems: "start", gap: ".45rem" }}><BankMark bank={bank} size={40} /><span>{bank.short.toUpperCase()}</span></div></th>)}
            </tr></thead>
            <tbody>
              {[
                { label: "Produto e fonte oficial", key: "title" },
                { label: "TAN / TAEG", key: "rate" },
                { label: "Montante", key: "amount" },
                { label: "Prazo", key: "term" },
                { label: "Condições e garantias", key: "conditions" },
                { label: "Comissões e custos", key: "costs" },
              ].map((row) => <tr key={row.key}>
                <th scope="row" style={{ textAlign: "left", padding: ".75rem .8rem", color: "#CBD5E1", fontWeight: 700, borderBottom: "1px solid rgba(148,163,184,.13)" }}>{row.label}</th>
                {selectedBankRecords.map((bank) => {
                  const bankPurposeOffers = offers.filter((item) => item.bankId === bank.id && item.purposeId === purposeId);
                  return <td key={bank.id} style={{ minWidth: 190, padding: ".75rem .8rem", color: bankPurposeOffers.length ? "#D5E2EF" : "#94A3B8", lineHeight: 1.5, verticalAlign: "top", borderBottom: "1px solid rgba(148,163,184,.13)" }}>
                    {bankPurposeOffers.length ? <div style={{ display: "grid", gap: ".8rem" }}>{bankPurposeOffers.map((offer) => <div key={offer.title} style={{ paddingBottom: ".7rem", borderBottom: bankPurposeOffers.length > 1 ? "1px solid rgba(148,163,184,.18)" : "none" }}>
                      {row.key === "title" ? <><a href={offer.url} target="_blank" rel="noreferrer" style={{ color: "#6EE7B7", fontWeight: 800, textDecoration: "underline" }}>{offer.title} ↗</a><div style={{ color: "#94A3B8", fontSize: ".7rem", marginTop: ".25rem" }}>Verificado em {offer.checkedAt}</div></> : offer[row.key as keyof BankOffer]}
                    </div>)}</div> : "Sem ficha de produto confirmada nesta finalidade"}
                  </td>;
                })}
              </tr>)}
            </tbody>
          </table>
        </div>
        <div className="finance-comparison-mobile">
          {selectedBankRecords.map((bank) => {
            const bankPurposeOffers = offers.filter((item) => item.bankId === bank.id && item.purposeId === purposeId);
            const rows = [
              { label: "Produto e fonte oficial", key: "title" },
              { label: "TAN / TAEG", key: "rate" },
              { label: "Montante", key: "amount" },
              { label: "Prazo", key: "term" },
              { label: "Condições e garantias", key: "conditions" },
              { label: "Comissões e custos", key: "costs" },
            ] as const;
            return <article key={bank.id} className="finance-bank-mobile-card">
              <header className="finance-bank-mobile-heading"><BankMark bank={bank} size={38} /><strong>{bank.name}</strong></header>
              <div className="finance-bank-mobile-rows">
                {rows.map((row) => <div className="finance-bank-mobile-row" key={row.key}>
                  <span>{row.label}</span>
                  <div>{bankPurposeOffers.length ? bankPurposeOffers.map((offer) => <div key={offer.title}>
                    {row.key === "title" ? <><a href={offer.url} target="_blank" rel="noreferrer">{offer.title} ↗</a><small>Verificado em {offer.checkedAt}</small></> : offer[row.key]}
                  </div>) : <span className="finance-bank-no-offer">Sem ficha de produto confirmada nesta finalidade</span>}</div>
                </div>)}
              </div>
            </article>;
          })}
        </div>
        <p style={{ margin: ".8rem 0 0", color: "#94A3B8", fontSize: ".76rem", lineHeight: 1.5 }}>A ausência de uma ficha nesta tabela não significa que o banco não conceda esse crédito. Significa apenas que ainda não encontrámos uma página oficial com condições publicadas para esta finalidade. Não compare taxas sem verificar se os montantes, prazos e encargos dos exemplos são equivalentes.</p>
      </section>

      <AlternativeFundingDirectory />

      <section aria-labelledby="finance-simulator-title" style={{ ...cardStyle, padding: "clamp(1rem,3vw,1.5rem)", borderColor: "rgba(56,214,160,.32)" }}>
        <div style={{ color: "#6EE7B7", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".13em", textTransform: "uppercase" }}>FERRAMENTA DE PLANEAMENTO</div>
        <h2 style={{ ...sectionTitle, marginTop: ".35rem" }} id="finance-simulator-title">Simulador de prestação mensal</h2>
        <p style={{ margin: ".45rem 0 1.1rem", color: "#AFC0D6", lineHeight: 1.6 }}>Introduza a taxa anual indicada pelo banco para obter uma estimativa. Não usamos uma taxa padrão para evitar apresentar uma simulação como se fosse uma oferta bancária.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,190px),1fr))", gap: ".85rem" }}>
          <label style={{ color: "#CBD5E1", fontSize: ".82rem", fontWeight: 750 }}>Montante pretendido (CVE)
            <input type="number" min="1" step="1000" value={amount} onChange={(event) => setAmount(event.target.value)} style={{ ...fieldStyle, display: "block", marginTop: ".4rem" }} />
          </label>
          <label style={{ color: "#CBD5E1", fontSize: ".82rem", fontWeight: 750 }}>Taxa anual (%)
            <input type="number" min="0" max="100" step="0.01" value={annualRate} onChange={(event) => setAnnualRate(event.target.value)} placeholder="Ex.: taxa indicada pelo banco" style={{ ...fieldStyle, display: "block", marginTop: ".4rem" }} />
          </label>
          <label style={{ color: "#CBD5E1", fontSize: ".82rem", fontWeight: 750 }}>Prazo (meses)
            <input type="number" min="1" max="600" step="1" value={months} onChange={(event) => setMonths(event.target.value)} style={{ ...fieldStyle, display: "block", marginTop: ".4rem" }} />
          </label>
        </div>
        <div aria-live="polite" style={{ marginTop: "1rem", borderRadius: 13, padding: "1rem", background: "rgba(7,18,31,.72)", border: "1px solid rgba(56,214,160,.22)" }}>
          {monthlyPayment === null || !Number.isFinite(monthlyPayment) || !Number.isFinite(totalPaid) ? <p style={{ margin: 0, color: "#CBD5E1" }}>Introduza uma taxa anual válida, o montante e o prazo para calcular a prestação estimada.</p> : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,180px),1fr))", gap: ".9rem" }}>
            <div><span style={{ color: "#94A3B8", fontSize: ".78rem" }}>Prestação mensal estimada</span><strong style={{ display: "block", marginTop: ".3rem", color: "#6EE7B7", fontSize: "clamp(1.45rem,3vw,2rem)" }}>{money(monthlyPayment)}</strong></div>
            <div><span style={{ color: "#94A3B8", fontSize: ".78rem" }}>Total estimado a pagar</span><strong style={{ display: "block", marginTop: ".3rem", color: "#F8FAFC", fontSize: "1.25rem" }}>{money(totalPaid ?? 0)}</strong></div>
            <div><span style={{ color: "#94A3B8", fontSize: ".78rem" }}>Juros estimados</span><strong style={{ display: "block", marginTop: ".3rem", color: "#F8FAFC", fontSize: "1.25rem" }}>{money((totalPaid ?? 0) - principal)}</strong></div>
          </div>}
        </div>
        <p style={{ margin: ".75rem 0 0", color: "#94A3B8", fontSize: ".76rem", lineHeight: 1.55 }}>Simulação indicativa pelo método de prestações constantes. Não inclui comissões, seguros, impostos, variações de taxa ou outras despesas. Não constitui proposta, aconselhamento financeiro nem aprovação de crédito; confirme sempre o plano final junto do banco.</p>
      </section>

      <section style={{ ...cardStyle, padding: "1rem 1.15rem" }}>
        <h2 style={{ margin: 0, color: "#F8FAFC", fontSize: "1.05rem", fontWeight: 850 }}>Informação clara e responsável</h2>
        <p style={{ margin: ".45rem 0 0", color: "#AFC0D6", fontSize: ".86rem", lineHeight: 1.6 }}>As taxas, os prazos, os montantes e os requisitos variam conforme o banco e o perfil do cliente. A CaboVerde Conecta só deverá publicar condições depois de receber confirmação oficial e registar a respetiva data de atualização.</p>
      </section>
    </div>
  );
}
