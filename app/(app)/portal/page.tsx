'use client';
import { useState } from 'react';

export default function PortalPage() {
  const [phone, setPhone] = useState('');
  const [client, setClient] = useState<Record<string, unknown> | null>(null);
  const [appts, setAppts] = useState<Record<string, unknown>[]>([]);
  const [budgets, setBudgets] = useState<Record<string, unknown>[]>([]);
  const [error, setError] = useState('');

  async function search(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setClient(null);
    const res = await fetch('/api/tables/clients');
    const data = await res.json();
    const digits = phone.replace(/\D/g, '');
    const found = (data.rows || []).find((c: Record<string, unknown>) =>
      String(c.phone || '').replace(/\D/g, '').includes(digits)
    );
    if (!found) {
      setError('Cliente não encontrado com esse telefone.');
      return;
    }
    setClient(found);
    const [a, b] = await Promise.all([
      fetch('/api/tables/appointments').then((r) => r.json()),
      fetch('/api/tables/budgets').then((r) => r.json()),
    ]);
    setAppts((a.rows || []).filter((x: Record<string, unknown>) => x.client_name === found.name));
    setBudgets((b.rows || []).filter((x: Record<string, unknown>) => x.client_id === found.id));
  }

  return (
    <div>
      <div className="topbar">
        <h2>Portal do Cliente</h2>
      </div>
      <p className="muted">Consulte seus agendamentos e orçamentos pelo telefone cadastrado.</p>
      <div className="card">
        <form onSubmit={search}>
          <label>Telefone cadastrado</label>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(86) 99999-9999" required />
          <div style={{ marginTop: 12 }}>
            <button className="btn" type="submit">
              Consultar
            </button>
          </div>
        </form>
        {error && <div className="error">{error}</div>}
      </div>
      {client && (
        <>
          <div className="card" style={{ marginTop: 14 }}>
            <h3 style={{ marginTop: 0 }}>{String(client.name)}</h3>
            <p className="muted">
              {String(client.email || '')} • {String(client.address || '')}
            </p>
            <h4>Meus agendamentos</h4>
            {appts.length === 0 ? (
              <p className="muted">Nenhum agendamento.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Serviço</th>
                    <th>Data</th>
                    <th>Hora</th>
                    <th>Status</th>
                    <th>Pagamento</th>
                  </tr>
                </thead>
                <tbody>
                  {appts.map((a) => (
                    <tr key={String(a.id)}>
                      <td>{String(a.service_type || '')}</td>
                      <td>{String(a.appointment_date || '')}</td>
                      <td>{String(a.appointment_time || '')}</td>
                      <td>{String(a.status || '')}</td>
                      <td>{a.payment_status === 'pago' ? 'Pago' : 'Não pago'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            <h4>Meus orçamentos</h4>
            {budgets.length === 0 ? (
              <p className="muted">Nenhum orçamento.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Descrição</th>
                    <th>Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {budgets.map((b) => (
                    <tr key={String(b.id)}>
                      <td>{String(b.description || '')}</td>
                      <td>R$ {Number(b.total_value || 0).toFixed(2)}</td>
                      <td>{String(b.status || '')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </div>
  );
}
