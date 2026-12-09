// Configuração das tabelas expostas pela API genérica /api/tables/[table].
// Somente estas tabelas podem ser lidas/escritas pelo app.
export type FieldDef = {
  key: string;
  label: string;
  type: 'text' | 'number' | 'date' | 'time' | 'select' | 'textarea';
  options?: { value: string; label: string }[];
  required?: boolean;
  step?: string;
};

export type TableDef = {
  table: string;
  title: string;
  fields: FieldDef[];
  listColumns: { key: string; label: string }[];
};

export const WHATSAPP_NUMBER = '5586999358780';

export const TABLES: Record<string, TableDef> = {
  clients: {
    table: 'clients',
    title: 'Clientes',
    fields: [
      { key: 'name', label: 'Nome', type: 'text', required: true },
      { key: 'phone', label: 'Telefone / WhatsApp', type: 'text' },
      { key: 'email', label: 'E-mail', type: 'text' },
      { key: 'address', label: 'Endereço', type: 'text' },
      { key: 'notes', label: 'Observações internas', type: 'textarea' },
    ],
    listColumns: [
      { key: 'name', label: 'Nome' },
      { key: 'phone', label: 'Telefone' },
      { key: 'email', label: 'E-mail' },
    ],
  },
  appointments: {
    table: 'appointments',
    title: 'Agendamentos',
    fields: [
      { key: 'client_name', label: 'Cliente', type: 'text', required: true },
      { key: 'phone', label: 'Telefone / WhatsApp', type: 'text' },
      { key: 'address', label: 'Endereço', type: 'text' },
      { key: 'service_type', label: 'Tipo de serviço', type: 'text' },
      { key: 'description', label: 'Descrição', type: 'textarea' },
      { key: 'service_value', label: 'Valor do serviço (R$)', type: 'number', step: '0.01' },
      {
        key: 'payment_status',
        label: 'Pagamento',
        type: 'select',
        options: [
          { value: 'pago', label: 'Pago' },
          { value: 'nao_pago', label: 'Não pago' },
        ],
      },
      { key: 'appointment_date', label: 'Data', type: 'date' },
      { key: 'appointment_time', label: 'Horário', type: 'time' },
      {
        key: 'status',
        label: 'Status',
        type: 'select',
        options: [
          { value: 'pendente', label: 'Pendente' },
          { value: 'confirmado', label: 'Confirmado' },
          { value: 'em_andamento', label: 'Em andamento' },
          { value: 'concluido', label: 'Concluído' },
          { value: 'cancelado', label: 'Cancelado' },
        ],
      },
      { key: 'notes', label: 'Observações', type: 'textarea' },
    ],
    listColumns: [
      { key: 'client_name', label: 'Cliente' },
      { key: 'service_type', label: 'Serviço' },
      { key: 'appointment_date', label: 'Data' },
      { key: 'appointment_time', label: 'Hora' },
      { key: 'service_value', label: 'Valor (R$)' },
      { key: 'payment_status', label: 'Pagamento' },
      { key: 'status', label: 'Status' },
    ],
  },
  service_orders: {
    table: 'service_orders',
    title: 'Ordens de Serviço',
    fields: [
      { key: 'order_number', label: 'Nº da OS', type: 'text' },
      { key: 'reported_defect', label: 'Defeito relatado', type: 'textarea' },
      { key: 'diagnosis', label: 'Diagnóstico técnico', type: 'textarea' },
      { key: 'service_done', label: 'Serviço executado', type: 'textarea' },
      { key: 'labor_value', label: 'Mão de obra (R$)', type: 'number', step: '0.01' },
      { key: 'total_value', label: 'Total (R$)', type: 'number', step: '0.01' },
      {
        key: 'status',
        label: 'Status',
        type: 'select',
        options: [
          { value: 'aberta', label: 'Aberta' },
          { value: 'em_andamento', label: 'Em andamento' },
          { value: 'concluida', label: 'Concluída' },
          { value: 'cancelada', label: 'Cancelada' },
        ],
      },
    ],
    listColumns: [
      { key: 'order_number', label: 'Nº' },
      { key: 'reported_defect', label: 'Defeito' },
      { key: 'total_value', label: 'Total (R$)' },
      { key: 'status', label: 'Status' },
    ],
  },
  equipment: {
    table: 'equipment',
    title: 'Equipamentos',
    fields: [
      { key: 'type', label: 'Tipo', type: 'text' },
      { key: 'brand', label: 'Marca', type: 'text' },
      { key: 'model', label: 'Modelo', type: 'text' },
      { key: 'serial_number', label: 'Nº de série', type: 'text' },
      { key: 'installed_at', label: 'Data de instalação', type: 'date' },
      { key: 'next_maintenance', label: 'Próxima manutenção', type: 'date' },
      { key: 'notes', label: 'Observações', type: 'textarea' },
    ],
    listColumns: [
      { key: 'type', label: 'Tipo' },
      { key: 'brand', label: 'Marca' },
      { key: 'model', label: 'Modelo' },
      { key: 'serial_number', label: 'Nº de série' },
      { key: 'next_maintenance', label: 'Próx. manutenção' },
    ],
  },
  finance_entries: {
    table: 'finance_entries',
    title: 'Financeiro',
    fields: [
      {
        key: 'kind',
        label: 'Tipo',
        type: 'select',
        options: [
          { value: 'entrada', label: 'Entrada' },
          { value: 'saida', label: 'Saída' },
        ],
      },
      { key: 'description', label: 'Descrição', type: 'text' },
      { key: 'amount', label: 'Valor (R$)', type: 'number', step: '0.01' },
      { key: 'payment_method', label: 'Forma de pagamento', type: 'text' },
      { key: 'entry_date', label: 'Data', type: 'date' },
    ],
    listColumns: [
      { key: 'kind', label: 'Tipo' },
      { key: 'description', label: 'Descrição' },
      { key: 'amount', label: 'Valor (R$)' },
      { key: 'entry_date', label: 'Data' },
    ],
  },
  expenses: {
    table: 'expenses',
    title: 'Despesas',
    fields: [
      { key: 'description', label: 'Descrição', type: 'text', required: true },
      {
        key: 'category',
        label: 'Categoria',
        type: 'select',
        options: [
          { value: 'material', label: 'Material' },
          { value: 'combustivel', label: 'Combustível' },
          { value: 'aluguel', label: 'Aluguel' },
          { value: 'manutencao', label: 'Manutenção' },
          { value: 'salario', label: 'Salário' },
          { value: 'outras', label: 'Outras' },
        ],
      },
      { key: 'amount', label: 'Valor (R$)', type: 'number', step: '0.01' },
      { key: 'expense_date', label: 'Data', type: 'date' },
      { key: 'payment_method', label: 'Forma de pagamento', type: 'text' },
      { key: 'notes', label: 'Observação', type: 'textarea' },
    ],
    listColumns: [
      { key: 'description', label: 'Descrição' },
      { key: 'category', label: 'Categoria' },
      { key: 'amount', label: 'Valor (R$)' },
      { key: 'expense_date', label: 'Data' },
      { key: 'payment_method', label: 'Pagamento' },
    ],
  },
  budgets: {
    table: 'budgets',
    title: 'Orçamentos',
    fields: [
      { key: 'description', label: 'Descrição do serviço', type: 'textarea' },
      { key: 'labor_value', label: 'Mão de obra (R$)', type: 'number', step: '0.01' },
      { key: 'discount', label: 'Desconto (R$)', type: 'number', step: '0.01' },
      { key: 'total_value', label: 'Total (R$)', type: 'number', step: '0.01' },
      { key: 'valid_until', label: 'Validade', type: 'date' },
      {
        key: 'status',
        label: 'Status',
        type: 'select',
        options: [
          { value: 'aguardando', label: 'Aguardando aprovação' },
          { value: 'aprovado', label: 'Aprovado' },
          { value: 'recusado', label: 'Recusado' },
        ],
      },
    ],
    listColumns: [
      { key: 'description', label: 'Descrição' },
      { key: 'total_value', label: 'Total (R$)' },
      { key: 'valid_until', label: 'Validade' },
      { key: 'status', label: 'Status' },
    ],
  },
  stock_items: {
    table: 'stock_items',
    title: 'Estoque',
    fields: [
      { key: 'name', label: 'Peça / produto', type: 'text', required: true },
      { key: 'description', label: 'Descrição', type: 'text' },
      { key: 'quantity', label: 'Quantidade', type: 'number', step: '0.01' },
      { key: 'cost_price', label: 'Custo (R$)', type: 'number', step: '0.01' },
      { key: 'sale_price', label: 'Preço de venda (R$)', type: 'number', step: '0.01' },
      { key: 'min_stock', label: 'Estoque mínimo', type: 'number', step: '0.01' },
    ],
    listColumns: [
      { key: 'name', label: 'Peça' },
      { key: 'quantity', label: 'Qtd.' },
      { key: 'cost_price', label: 'Custo (R$)' },
      { key: 'sale_price', label: 'Venda (R$)' },
      { key: 'min_stock', label: 'Mínimo' },
    ],
  },
  employees: {
    table: 'employees',
    title: 'Funcionários',
    fields: [
      { key: 'name', label: 'Nome', type: 'text', required: true },
      { key: 'phone', label: 'Telefone', type: 'text' },
      { key: 'role', label: 'Função', type: 'text' },
      { key: 'email', label: 'E-mail', type: 'text' },
    ],
    listColumns: [
      { key: 'name', label: 'Nome' },
      { key: 'role', label: 'Função' },
      { key: 'phone', label: 'Telefone' },
    ],
  },
  materials: {
    table: 'materials',
    title: 'Materiais',
    fields: [
      { key: 'name', label: 'Material', type: 'text', required: true },
      { key: 'current_value', label: 'Valor atual (R$)', type: 'number', step: '0.01' },
    ],
    listColumns: [
      { key: 'name', label: 'Material' },
      { key: 'current_value', label: 'Valor atual (R$)' },
    ],
  },
  ratings: {
    table: 'ratings',
    title: 'Avaliações',
    fields: [
      { key: 'stars', label: 'Estrelas (1–5)', type: 'number' },
      { key: 'comment', label: 'Comentário', type: 'textarea' },
    ],
    listColumns: [
      { key: 'stars', label: 'Estrelas' },
      { key: 'comment', label: 'Comentário' },
    ],
  },
};

export const MENU: { href: string; label: string }[] = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/agenda', label: 'Agenda' },
  { href: '/clientes', label: 'Clientes' },
  { href: '/ordens', label: 'Ordens de Serviço' },
  { href: '/equipamentos', label: 'Equipamentos' },
  { href: '/financeiro', label: 'Financeiro' },
  { href: '/despesas', label: 'Despesas' },
  { href: '/orcamentos', label: 'Orçamentos' },
  { href: '/estoque', label: 'Estoque' },
  { href: '/funcionarios', label: 'Funcionários' },
  { href: '/materiais', label: 'Materiais' },
  { href: '/relatorios', label: 'Relatórios' },
  { href: '/avaliacoes', label: 'Avaliações' },
  { href: '/portal', label: 'Portal do Cliente' },
  { href: '/supabase', label: 'Supabase' },
];
