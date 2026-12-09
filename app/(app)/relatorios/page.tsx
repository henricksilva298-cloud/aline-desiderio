'use client';
import { useEffect, useState } from 'react';

const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export default function RelatoriosPage() {
  const [dash, setDash] = useState<{ faturamentoMes: number; despesasMes: number; lucroMes: number; aReceber: number } | null>(null);
  const [expenses, setExpenses] = useState<{ category: string; amount: number }[]>([]);
  const [appts, setAppts] = useState<{ payment_status: string; service_value: number; status: string }[]>([]);

  useEffect(() => {
    fetch('/api/dashboard').then((r) => r.json()).then((d) => !d.error && setDash(d));
    fetch('/api/tables/expenses').then((r) => r.json()).then((d) => setExpenses(d.rows || []));
    fetch('/api/tables/appointments').then((r) => r.json()).then((d) => setAppts(d.rows || []));
  }, []);

  const byCategory: Record<string, number> = {};
  for (const e of expenses) byCategory[e.category] = (byCategory[e.category] || 0) + Number(e.amount || 0);
  const pagos = appts.filter((a) => a.payment_status === 'pago').length;
  const naoPagos = appts.filter((a) => a.payment_status === 'nao_pago').length;
  const concluidos = appts.filter((a) => a.status === 'concluido').length;

  return (
    <div>
      <div className="topbar">
        <h2>Relatórios</h2>
      </div>
      {dash && (
        <div className="grid kpis">
          <div className="card kpi">
            <span>Faturamento do mês</span>
            <b>{brl(dash.faturamentoMes)}</b>
          </div>
          <div className="card kpi">
            <span>Despesas do mês</span>
            <b>{brl(dash.despesasMes)}</b>
          </div>
          <div className="card kpi">
            <span>Lucro do mês</span>
            <b>{brl(dash.lucroMes)}</b>
          </div>
          <div className="card kpi">
            <span>A receber</span>
            <b>{brl(dash.aReceber)}</b>
          </div>
        </div>
      )}
      <div className="card" style={{ marginTop: 14 }}>
        <h3 style={{ marginTop: 0 }}>Despesas por categoria</h3>
        {Object.keys(byCategory).length === 0 ? (
          <p className="muted">Nenhuma despesa registrada.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Categoria</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(byCategory).map(([c, v]) => (
                <tr key={c}>
                  <td>{c}</td>
                  <td>{brl(v)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <div className="card" style={{ marginTop: 14 }}>
        <h3 style={{ marginTop: 0 }}>Agendamentos</h3>
        <p>
          Pagos: <b>{pagos}</b> • Não pagos: <b>{naoPagos}</b> • Concluídos: <b>{concluidos}</b> • Total:{' '}
          <b>{appts.length}</b>
        </p>
      </div>
    </div>
  );
}
