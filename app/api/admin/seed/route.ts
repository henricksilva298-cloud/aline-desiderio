import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { supabaseAdmin } from '@/lib/supabase';

// ONE-TIME seed route. Created only to bootstrap the first admin account.
// DELETE THIS FILE immediately after use and redeploy.
const ONE_TIME_TOKEN = 'seed-once-7f3a9c2e5b1d48a6';

export async function POST(req: Request) {
  try {
    const { token, email, password, name } = await req.json();
    if (token !== ONE_TIME_TOKEN) {
      return NextResponse.json({ error: 'Não autorizado.' }, { status: 403 });
    }
    if (!email || !password) {
      return NextResponse.json({ error: 'E-mail e senha obrigatórios.' }, { status: 400 });
    }
    const sb = supabaseAdmin();
    const hash = bcrypt.hashSync(String(password), 10);
    const normalized = String(email).trim().toLowerCase();
    const { data: existing } = await sb
      .from('users')
      .select('id')
      .eq('email', normalized)
      .maybeSingle();
    if (existing) {
      const { error } = await sb
        .from('users')
        .update({ password_hash: hash, name: name || 'Aline', role: 'admin' })
        .eq('id', existing.id);
      if (error) throw error;
      return NextResponse.json({ ok: true, updated: true });
    }
    const { data, error } = await sb
      .from('users')
      .insert({ email: normalized, password_hash: hash, name: name || 'Aline', role: 'admin' })
      .select('id, email, role')
      .single();
    if (error) throw error;
    return NextResponse.json({ ok: true, created: true, id: data.id, email: data.email, role: data.role });
  } catch (e: unknown) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Erro.' }, { status: 500 });
  }
}
