'use client';
import { useEffect, useState } from 'react';

type Dash = {
  totalClientes: number;
  agendamentosHoje: number;
  agendamentosHojeLista: { client_name?: string; service_type?: string; appointment_time?: string; service_value?: number; payment_status?: string }[];
  servicosPendentes: number;
  orcamentosAguardando: number;
  faturamentoMes: number;
  despesasMes: number;
  lucroMes: number;
  aReceber: number;
};

const brl = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export default function DashboardPage() {
  const [d, setD] = useState<Dash | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    fetch('/api/dashboard')
      .then((r) => r.json())
      .then((data) => (data.error ? setError(data.error) : setD(data)))
      .catch((e) => setError(String(e)));
  }, []);

  if (error) return <div className="error">{error}</div>;
  if (!d) return <p className="muted">Carregando dashboard…</p>;

  return (
    <div>
      <div className="topbar">
        <h2>Dashboard</h2>
      </div>
      <div className="grid kpis">
        <div className="card kpi">
          <span>Faturamento do mês</span>
          <b>{brl(d.faturamentoMes)}</b>
        </div>
        <div className="card kpi">
          <span>Despesas do mês</span>
          <b>{brl(d.despesasMes)}</b>
        </div>
        <div className="card kpi">
          <span>Lucro estimado do mês</span>
          <b style={{ color: d.lucroMes >= 0 ? '#86efac' : '#fca5a5' }}>{brl(d.lucroMes)}</b>
        </div>
        <div className="card kpi">
          <span>A receber (não pagos)</span>
          <b>{brl(d.aReceber)}</b>
        </div>
        <div className="card kpi">
          <span>Clientes</span>
          <b>{d.totalClientes}</b>
        </div>
        <div className="card kpi">
          <span>Agendamentos hoje</span>
          <b>{d.agendamentosHoje}</b>
        </div>
        <div className="card kpi">
          <span>Ordens abertas</span>
          <b>{d.servicosPendentes}</b>
        </div>
        <div className="card kpi">
          <span>Orçamentos aguardando</span>
          <b>{d.orcamentosAguardando}</b>
        </div>
      </div>
      <div className="card" style={{ marginTop: 14 }}>
        <h3 style={{ marginTop: 0 }}>Agenda de hoje</h3>
        {d.agendamentosHojeLista.length === 0 ? (
          <p className="muted">Nenhum agendamento hoje.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Serviço</th>
                <th>Hora</th>
                <th>Valor</th>
                <th>Pagamento</th>
              </tr>
            </thead>
            <tbody>
              {d.agendamentosHojeLista.map((a, i) => (
                <tr key={i}>
                  <td>{a.client_name}</td>
                  <td>{a.service_type}</td>
                  <td>{a.appointment_time}</td>
                  <td>{brl(Number(a.service_value || 0))}</td>
                  <td>
                    <span className={`badge ${a.payment_status}`}>{a.payment_status === 'pago' ? 'Pago' : 'Não pago'}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <p className="muted" style={{ marginTop: 10 }}>
        Faturamento conta apenas agendamentos pagos + entradas do financeiro. Lucro = faturamento − despesas − saídas.
      </p>
    </div>
  );
}
