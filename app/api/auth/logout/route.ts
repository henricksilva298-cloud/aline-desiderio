import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { supabaseAdmin } from '@/lib/supabase';
import { SESSION_COOKIE } from '@/lib/auth';

export async function POST() {
  const token = cookies().get(SESSION_COOKIE)?.value;
  if (token) {
    await supabaseAdmin().from('sessions').delete().eq('token', token);
  }
  cookies().delete(SESSION_COOKIE);
  return NextResponse.json({ ok: true });
}
