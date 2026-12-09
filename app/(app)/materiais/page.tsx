'use client';
import { useEffect, useState } from 'react';
import CrudPage from '@/components/CrudPage';

type PriceRow = { id: string; value: number; recorded_at: string };

export default function MateriaisPage() {
  const [materials, setMaterials] = useState<{ id: string; name: string; current_value: number }[]>([]);
  const [selected, setSelected] = useState('');
  const [history, setHistory] = useState<PriceRow[]>([]);

  useEffect(() => {
    fetch('/api/tables/materials')
      .then((r) => r.json())
      .then((d) => setMaterials(d.rows || []));
  }, []);

  useEffect(() => {
    if (!selected) {
      setHistory([]);
      return;
    }
    fetch(`/api/material-prices?material_id=${selected}`)
      .then((r) => r.json())
      .then((d) => setHistory(d.rows || []));
  }, [selected]);

  const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const prev = history[1];
  const curr = history[0];

  return (
    <div>
      <CrudPage tableKey="materials" />
      <div className="card" style={{ marginTop: 14 }}>
        <h3 style={{ marginTop: 0 }}>Comparar preços ao longo do tempo</h3>
        <label>Material</label>
        <select value={selected} onChange={(e) => setSelected(e.target.value)}>
          <option value="">— escolha um material —</option>
          {materials.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name} — {brl(Number(m.current_value || 0))}
            </option>
          ))}
        </select>
        {selected && (
          <>
            {curr && prev && (
              <p>
                Variação: <b>{brl(Number(curr.value) - Number(prev.value))}</b> (
                {(((Number(curr.value) - Number(prev.value)) / Number(prev.value)) * 100).toFixed(1)}%) em relação ao
                registro anterior.
              </p>
            )}
            {history.length === 0 ? (
              <p className="muted">Sem histórico de preços registrado ainda.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Data</th>
                    <th>Valor</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((h) => (
                    <tr key={h.id}>
                      <td>{new Date(h.recorded_at).toLocaleString('pt-BR')}</td>
                      <td>{brl(Number(h.value))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}
      </div>
    </div>
  );
}
