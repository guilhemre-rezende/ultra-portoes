export const mockUser = {
  name: 'Gustavo Vita',
  email: 'gustavo@vita.co',
  company: 'Vita Consultoria',
  plan: 'Pro',
  generationsUsed: 347,
  generationsLimit: 500,
};

export const mockTemplates = [
  { id: 1, name: 'Contrato de Prestação de Serviços', category: 'Jurídico',      vars: 12, uses: 89,  lastUsed: '2 dias atrás',   pinned: true  },
  { id: 2, name: 'Proposta Comercial',                category: 'Vendas',         vars: 8,  uses: 45,  lastUsed: '1 semana atrás', pinned: true  },
  { id: 3, name: 'Boleto de Cobrança',                category: 'Financeiro',     vars: 6,  uses: 203, lastUsed: 'Hoje',           pinned: false },
  { id: 4, name: 'Atestado de Trabalho',              category: 'RH',             vars: 5,  uses: 31,  lastUsed: '3 dias atrás',   pinned: false },
  { id: 5, name: 'Declaração de Renda',               category: 'Contábil',       vars: 9,  uses: 17,  lastUsed: '2 semanas atrás',pinned: false },
  { id: 6, name: 'Convite para Reunião',              category: 'Geral',          vars: 4,  uses: 8,   lastUsed: '1 mês atrás',    pinned: false },
  { id: 7, name: 'Recibo de Pagamento',               category: 'Financeiro',     vars: 7,  uses: 56,  lastUsed: '5 dias atrás',   pinned: false },
  { id: 8, name: 'Ficha de Cadastro',                 category: 'Administrativo', vars: 11, uses: 23,  lastUsed: '3 semanas atrás',pinned: false },
];

export const mockDataFiles = [
  { id: 1, name: 'Clientes Q2 2025',    rows: 82,  cols: 14, lastUpdated: 'Hoje',           size: '48 KB', templates: ['Contrato de Prestação de Serviços', 'Proposta Comercial'] },
  { id: 2, name: 'Fornecedores Ativos', rows: 34,  cols: 8,  lastUpdated: '3 dias atrás',   size: '22 KB', templates: ['Boleto de Cobrança', 'Recibo de Pagamento'] },
  { id: 3, name: 'Funcionários TI',     rows: 28,  cols: 11, lastUpdated: '1 semana atrás', size: '31 KB', templates: ['Atestado de Trabalho', 'Declaração de Renda'] },
  { id: 4, name: 'Parceiros 2025',      rows: 15,  cols: 9,  lastUpdated: '2 semanas atrás',size: '18 KB', templates: [] },
  { id: 5, name: 'Leads Junho',         rows: 127, cols: 7,  lastUpdated: 'Ontem',          size: '67 KB', templates: ['Ficha de Cadastro'] },
];

export const mockDataColumns = {
  1: [
    { name: 'Nome Completo', type: 'texto' }, { name: 'CPF', type: 'CPF' },
    { name: 'E-mail', type: 'e-mail' }, { name: 'Telefone', type: 'telefone' },
    { name: 'Endereço', type: 'texto' }, { name: 'Valor Serviço', type: 'moeda' },
    { name: 'Data Início', type: 'data' }, { name: 'Data Fim', type: 'data' },
    { name: 'Forma Pgto', type: 'texto' }, { name: 'CNPJ Empresa', type: 'CNPJ' },
    { name: 'Cidade', type: 'texto' }, { name: 'Estado', type: 'texto' },
    { name: 'CEP', type: 'CEP' }, { name: 'Observações', type: 'texto' },
  ],
  2: [
    { name: 'Razão Social', type: 'texto' }, { name: 'CNPJ', type: 'CNPJ' },
    { name: 'Contato', type: 'texto' }, { name: 'E-mail', type: 'e-mail' },
    { name: 'Telefone', type: 'telefone' }, { name: 'Valor', type: 'moeda' },
    { name: 'Vencimento', type: 'data' }, { name: 'Banco', type: 'texto' },
  ],
  3: [
    { name: 'Nome', type: 'texto' }, { name: 'CPF', type: 'CPF' },
    { name: 'Cargo', type: 'texto' }, { name: 'Departamento', type: 'texto' },
    { name: 'Data Admissão', type: 'data' }, { name: 'Salário', type: 'moeda' },
    { name: 'E-mail', type: 'e-mail' }, { name: 'Matrícula', type: 'texto' },
    { name: 'PIS', type: 'texto' }, { name: 'Banco', type: 'texto' },
    { name: 'Agência/Conta', type: 'texto' },
  ],
  4: [
    { name: 'Nome', type: 'texto' }, { name: 'Empresa', type: 'texto' },
    { name: 'Contato', type: 'texto' }, { name: 'E-mail', type: 'e-mail' },
    { name: 'Telefone', type: 'telefone' }, { name: 'Segmento', type: 'texto' },
    { name: 'Estado', type: 'texto' }, { name: 'Observações', type: 'texto' },
    { name: 'Status', type: 'texto' },
  ],
  5: [
    { name: 'Nome', type: 'texto' }, { name: 'E-mail', type: 'e-mail' },
    { name: 'Telefone', type: 'telefone' }, { name: 'Interesse', type: 'texto' },
    { name: 'Origem', type: 'texto' }, { name: 'Pontuação', type: 'número' },
    { name: 'Data Contato', type: 'data' },
  ],
};

export const mockPreviewRows = [
  { nome: 'Ana Silva',    cpf: '123.456.789-01', email: 'ana@empresa.com',  valor_servico: 'R$ 5.000,00', data_inicio: '01/07/2025', data_fim: '31/12/2025', forma_pagamento: 'Boleto',       endereco: 'Rua das Flores, 123, São Paulo – SP' },
  { nome: 'Bruno Santos', cpf: '234.567.890-12', email: 'bruno@corp.com',   valor_servico: 'R$ 8.500,00', data_inicio: '15/07/2025', data_fim: '15/01/2026', forma_pagamento: 'PIX',          endereco: 'Av. Paulista, 1000, São Paulo – SP' },
  { nome: 'Carla Mendes', cpf: '345.678.901-23', email: 'carla@biz.io',     valor_servico: 'R$ 3.200,00', data_inicio: '01/08/2025', data_fim: '31/07/2026', forma_pagamento: 'Transferência', endereco: 'Rua Augusta, 456, São Paulo – SP' },
];

export const mockHistory = [
  { id:  1, date: '17/06/2025 14:32', template: 'Contrato de Prestação de Serviços', dataFile: 'Clientes Q2 2025',    docs: 82,  time: '3.2s', status: 'done',  size: '12.4 MB' },
  { id:  2, date: '16/06/2025 09:15', template: 'Proposta Comercial',                dataFile: 'Clientes Q2 2025',    docs: 45,  time: '1.8s', status: 'done',  size: '6.7 MB'  },
  { id:  3, date: '15/06/2025 16:48', template: 'Boleto de Cobrança',                dataFile: 'Fornecedores Ativos', docs: 34,  time: '1.1s', status: 'done',  size: '2.1 MB'  },
  { id:  4, date: '14/06/2025 11:20', template: 'Atestado de Trabalho',              dataFile: 'Funcionários TI',     docs: 28,  time: '0.9s', status: 'done',  size: '3.4 MB'  },
  { id:  5, date: '13/06/2025 08:05', template: 'Declaração de Renda',               dataFile: 'Funcionários TI',     docs: 28,  time: '—',    status: 'error', size: '—'       },
  { id:  6, date: '12/06/2025 17:30', template: 'Proposta Comercial',                dataFile: 'Parceiros 2025',      docs: 15,  time: '0.6s', status: 'done',  size: '2.2 MB'  },
  { id:  7, date: '11/06/2025 14:11', template: 'Recibo de Pagamento',               dataFile: 'Fornecedores Ativos', docs: 34,  time: '1.0s', status: 'done',  size: '4.1 MB'  },
  { id:  8, date: '10/06/2025 09:45', template: 'Ficha de Cadastro',                 dataFile: 'Leads Junho',         docs: 127, time: '4.8s', status: 'done',  size: '18.2 MB' },
  { id:  9, date: '09/06/2025 16:22', template: 'Convite para Reunião',              dataFile: 'Parceiros 2025',      docs: 15,  time: '0.5s', status: 'done',  size: '1.8 MB'  },
  { id: 10, date: '08/06/2025 11:30', template: 'Contrato de Prestação de Serviços', dataFile: 'Funcionários TI',    docs: 28,  time: '1.1s', status: 'done',  size: '4.2 MB'  },
];

export const mockNotifs = [
  { id: 1, icon: '✅', title: 'Geração concluída',   desc: '82 contratos gerados — Clientes Q2 2025',       time: '14:32',      unread: true  },
  { id: 2, icon: '⚠️', title: 'Limite do plano',      desc: 'Você atingiu 69% do limite mensal (347/500)',    time: 'Ontem',      unread: true  },
  { id: 3, icon: '🎉', title: 'Novidade: export PDF', desc: 'Agora você pode exportar em PDF diretamente.',   time: '3 dias atrás', unread: false },
];

export const catColor = {
  Jurídico: 'blue', Vendas: 'orange', Financeiro: 'green',
  RH: 'yellow', Contábil: 'blue', Geral: 'default', Administrativo: 'default',
};

export const typeColor = {
  CPF: 'blue', CNPJ: 'blue', 'e-mail': 'orange', data: 'green',
  moeda: 'green', telefone: 'default', texto: 'default', número: 'yellow', CEP: 'default',
};
