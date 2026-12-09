import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET() {
  try {
    await requireUser();
    const sb = supabaseAdmin();
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().slice(0, 10);
    const today = now.toISOString().slice(0, 10);

    const [clients, appointments, expenses, finance, budgets, orders] = await Promise.all([
      sb.from('clients').select('id', { count: 'exact', head: true }),
      sb.from('appointments').select('service_value, payment_status, appointment_date, status'),
      sb.from('expenses').select('amount, expense_date').gte('expense_date', monthStart),
      sb.from('finance_entries').select('kind, amount, entry_date').gte('entry_date', monthStart),
      sb.from('budgets').select('id', { count: 'exact', head: true }).eq('status', 'aguardando'),
      sb.from('service_orders').select('id', { count: 'exact', head: true }).eq('status', 'aberta'),
    ]);

    const appts = appointments.data ?? [];
    const faturamentoMes = appts
      .filter((a) => a.payment_status === 'pago' && a.appointment_date && a.appointment_date.slice(0, 7) === today.slice(0, 7))
      .reduce((s, a) => s + Number(a.service_value || 0), 0);
    const aReceber = appts
      .filter((a) => a.payment_status === 'nao_pago')
      .reduce((s, a) => s + Number(a.service_value || 0), 0);
    const despesasMes = (expenses.data ?? []).reduce((s, e) => s + Number(e.amount || 0), 0);
    const entradasFin = (finance.data ?? [])
      .filter((f) => f.kind === 'entrada')
      .reduce((s, f) => s + Number(f.amount || 0), 0);
    const saidasFin = (finance.data ?? [])
      .filter((f) => f.kind === 'saida')
      .reduce((s, f) => s + Number(f.amount || 0), 0);
    const receitaMes = faturamentoMes + entradasFin;
    const lucroMes = receitaMes - despesasMes - saidasFin;
    const hoje = appts.filter((a) => a.appointment_date === today);

    return NextResponse.json({
      totalClientes: clients.count ?? 0,
      agendamentosHoje: hoje.length,
      agendamentosHojeLista: hoje,
      servicosPendentes: orders.count ?? 0,
      orcamentosAguardando: budgets.count ?? 0,
      faturamentoMes: receitaMes,
      despesasMes: despesasMes + saidasFin,
      lucroMes,
      aReceber,
    });
  } catch (e: unknown) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Erro.' }, { status: 500 });
  }
}
