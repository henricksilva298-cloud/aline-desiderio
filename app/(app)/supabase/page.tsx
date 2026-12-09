import { supabaseAdmin, supabaseProjectUrl } from '@/lib/supabase';

const TABLES = [
  'users',
  'sessions',
  'employees',
  'clients',
  'appointments',
  'equipment',
  'service_orders',
  'budgets',
  'finance_entries',
  'expenses',
  'stock_items',
  'stock_movements',
  'materials',
  'material_prices',
  'ratings',
];

export default async function SupabasePage() {
  let counts: Record<string, number> = {};
  let error = '';
  try {
    const sb = supabaseAdmin();
    for (const t of TABLES) {
      const { count } = await sb.from(t).select('id', { count: 'exact', head: true });
      counts[t] = count ?? 0;
    }
  } catch (e: unknown) {
    error = e instanceof Error ? e.message : 'Erro ao conectar ao Supabase.';
  }

  return (
    <div>
      <div className="topbar">
        <h2>Supabase</h2>
      </div>
      <div className="card">
        <p>
          <b>Projeto:</b> aline-desiderio (São Paulo)
        </p>
        <p>
          <b>URL:</b> {supabaseProjectUrl()}
        </p>
        <p>
          <b>Status:</b> {error ? 'não conectado — ' + error : 'conectado'}
        </p>
        <p className="muted">
          O acesso ao banco é feito somente no servidor, com a service-role key em variável de ambiente. Nenhuma chave
          fica no código nem no navegador.
        </p>
      </div>
      {!error && (
        <div className="card" style={{ marginTop: 14 }}>
          <h3 style={{ marginTop: 0 }}>Registros por tabela</h3>
          <table>
            <thead>
              <tr>
                <th>Tabela</th>
                <th>Registros</th>
              </tr>
            </thead>
            <tbody>
              {TABLES.map((t) => (
                <tr key={t}>
                  <td>{t}</td>
                  <td>{counts[t] ?? 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
