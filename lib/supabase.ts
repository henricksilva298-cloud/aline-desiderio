import { createClient } from '@supabase/supabase-js';

// Acesso ao Supabase SOMENTE no servidor (API routes / Server Components).
// Usa a service-role key, pois o RLS nega acesso direto pela chave pública.
// Nunca importe este módulo em código de cliente.
export function supabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error(
      'Variáveis de ambiente do Supabase não configuradas (NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY).'
    );
  }
  return createClient(url, key, { auth: { persistSession: false } });
}

export function supabaseProjectUrl() {
  return process.env.NEXT_PUBLIC_SUPABASE_URL || '';
}
