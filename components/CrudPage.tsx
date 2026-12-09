'use client';
import { useEffect, useState } from 'react';
import { TABLES, WHATSAPP_NUMBER, type TableDef } from '@/lib/tables';

function fmt(v: unknown): string {
  if (v === null || v === undefined) return '';
  if (typeof v === 'number') return v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (typeof v === 'string') return v;
  return JSON.stringify(v);
}

export default function CrudPage({ tableKey, extraFilter }: { tableKey: string; extraFilter?: string }) {
  const def: TableDef = TABLES[tableKey];
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState<Record<string, string>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  async function load() {
    setLoading(true);
    setError('');
    const q = new URLSearchParams();
    if (extraFilter) q.set('filter', extraFilter);
    const res = await fetch(`/api/tables/${tableKey}?${q.toString()}`);
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(data.error || 'Erro ao carregar.');
      return;
    }
    setRows(data.rows || []);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tableKey, extraFilter]);

  function startEdit(row: Record<string, unknown>) {
    const f: Record<string, string> = {};
    for (const field of def.fields) {
      const v = row[field.key];
      f[field.key] = v === null || v === undefined ? '' : String(v);
    }
    setForm(f);
    setEditingId(String(row.id));
  }

  function resetForm() {
    setForm({});
    setEditingId(null);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const method = editingId ? 'PATCH' : 'POST';
    const body = editingId ? { id: editingId, ...form } : form;
    const res = await fetch(`/api/tables/${tableKey}`, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || 'Erro ao salvar.');
      return;
    }
    resetForm();
    load();
  }

  async function remove(id: string) {
    if (!confirm('Excluir este registro?')) return;
    const res = await fetch(`/api/tables/${tableKey}?id=${id}`, { method: 'DELETE' });
    if (!res.ok) {
      const data = await res.json();
      setError(data.error || 'Erro ao excluir.');
      return;
    }
    load();
  }

  const filtered = rows.filter((r) => {
    if (statusFilter && String(r.payment_status || r.status || '') !== statusFilter) return false;
    if (!search) return true;
    return JSON.stringify(r).toLowerCase().includes(search.toLowerCase());
  });

  const hasPayment = def.fields.some((f) => f.key === 'payment_status');

  return (
    <div>
      <div className="topbar">
        <h2>{def.title}</h2>
      </div>
      {error && <div className="error">{error}</div>}
      <div className="card" style={{ marginBottom: 14 }}>
        <h3 style={{ marginTop: 0 }}>{editingId ? 'Editar' : 'Novo'} registro</h3>
        <form onSubmit={save}>
          <div className="form-row">
            {def.fields.map((f) => (
              <div key={f.key}>
                <label>{f.label}</label>
                {f.type === 'select' ? (
                  <select value={form[f.key] || ''} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}>
                    <option value="">—</option>
                    {f.options?.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                ) : f.type === 'textarea' ? (
                  <textarea value={form[f.key] || ''} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} rows={2} />
                ) : (
                  <input
                    type={f.type}
                    step={f.step}
                    value={form[f.key] || ''}
                    required={!!f.required}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  />
                )}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
            <button className="btn" type="submit">
              {editingId ? 'Salvar alterações' : 'Cadastrar'}
            </button>
            {editingId && (
              <button className="btn ghost" type="button" onClick={resetForm}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input placeholder="Pesquisar…" value={search} onChange={(e) => setSearch(e.target.value)} />
        {hasPayment && (
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ maxWidth: 200 }}>
            <option value="">Todos os pagamentos</option>
            <option value="pago">Pagos</option>
            <option value="nao_pago">Não pagos</option>
          </select>
        )}
      </div>
      <div className="card">
        {loading ? (
          <p className="muted">Carregando…</p>
        ) : filtered.length === 0 ? (
          <p className="muted">Nenhum registro ainda.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  {def.listColumns.map((c) => (
                    <th key={c.key}>{c.label}</th>
                  ))}
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={String(r.id)}>
                    {def.listColumns.map((c) => (
                      <td key={c.key}>
                        {c.key === 'payment_status' || c.key === 'status' ? (
                          <span className={`badge ${String(r[c.key] || '')}`}>{fmt(r[c.key])}</span>
                        ) : (
                          fmt(r[c.key])
                        )}
                      </td>
                    ))}
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <button className="btn ghost small" onClick={() => startEdit(r)}>
                        Editar
                      </button>{' '}
                      <button className="btn danger small" onClick={() => remove(String(r.id))}>
                        Excluir
                      </button>
                      {tableKey === 'clients' && r.phone ? (
                        <>
                          {' '}
                          <a
                            className="btn green small"
                            style={{ display: 'inline-block', color: '#fff', padding: '6px 10px' }}
                            href={`https://wa.me/55${String(r.phone).replace(/\D/g, '')}`}
                            target="_blank"
                            rel="noreferrer"
                          >
                            WhatsApp
                          </a>
                        </>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <p className="muted" style={{ marginTop: 10 }}>
        WhatsApp comercial: +55 86 99935-8780 (
        <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
          abrir conversa
        </a>
        )
      </p>
    </div>
  );
}
