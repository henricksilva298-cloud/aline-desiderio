import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { cookies } from 'next/headers';
import { supabaseAdmin } from '@/lib/supabase';
import { SESSION_COOKIE } from '@/lib/auth';

export async function POST(req: Request) {
  const { email, password } = await req.json();
  if (!email || !password) {
    return NextResponse.json({ error: 'Informe e-mail e senha.' }, { status: 400 });
  }
  const sb = supabaseAdmin();
  const { data: user } = await sb
    .from('users')
    .select('id, email, name, role, password_hash')
    .eq('email', String(email).trim().toLowerCase())
    .maybeSingle();
  if (!user || !bcrypt.compareSync(String(password), user.password_hash)) {
    return NextResponse.json({ error: 'E-mail ou senha inválidos.' }, { status: 401 });
  }
  const token = crypto.randomBytes(32).toString('hex');
  const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
  await sb.from('sessions').insert({ user_id: user.id, token, expires_at: expires });
  cookies().set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: new Date(expires),
  });
  return NextResponse.json({ ok: true, name: user.name, role: user.role });
}
