import { notFound } from 'next/navigation';
import CrudPage from '@/components/CrudPage';

const MAP: Record<string, string> = {
  agenda: 'appointments',
  clientes: 'clients',
  ordens: 'service_orders',
  equipamentos: 'equipment',
  financeiro: 'finance_entries',
  despesas: 'expenses',
  orcamentos: 'budgets',
  estoque: 'stock_items',
  funcionarios: 'employees',
  avaliacoes: 'ratings',
};

export default function ModulePage({ params }: { params: { module: string } }) {
  const tableKey = MAP[params.module];
  if (!tableKey) notFound();
  return <CrudPage tableKey={tableKey} />;
}
