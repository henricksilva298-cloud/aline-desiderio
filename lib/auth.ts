import { cookies } from 'next/headers';
import { supabaseAdmin } from './supabase';

export const SESSION_COOKIE = 'aline_session';

export type SessionUser = {
  id: string;
  email: string;
  name: string | null;
  role: string;
};

export async function getSessionUser(): Promise<SessionUser | null> {
  const token = cookies().get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const sb = supabaseAdmin();
  const { data: session } = await sb
    .from('sessions')
    .select('user_id, expires_at')
    .eq('token', token)
    .maybeSingle();
  if (!session) return null;
  if (session.expires_at && new Date(session.expires_at) < new Date()) return null;
  const { data: user } = await sb
    .from('users')
    .select('id, email, name, role')
    .eq('id', session.user_id)
    .maybeSingle();
  if (!user) return null;
  return user as SessionUser;
}

export async function requireUser(): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) throw new Error('Não autenticado');
  return user;
}
