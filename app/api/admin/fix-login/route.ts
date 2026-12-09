import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// TEMPORARY one-time route to fix the admin password hash. Remove after use.
// Protected by a one-time token (checked below); the route is deleted
// immediately after the fix and the token becomes useless.
const ONE_TIME_TOKEN = '741e524c001a4bad8f2f51e2b6a2b7c31991bbc2484a8f4d48f39061e5e91d01';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (body.token !== ONE_TIME_TOKEN) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }
  const passwordHash = String(body.passwordHash || '');
  if (!/^\$2[ab]\$10\$[./A-Za-z0-9]{53}$/.test(passwordHash)) {
    return NextResponse.json({ error: 'bad hash format' }, { status: 400 });
  }
  const sb = supabaseAdmin();
  const { data: user } = await sb
    .from('users')
    .select('id, email, name, role, password_hash')
    .eq('email', 'aline@gmail.com')
    .maybeSingle();
  if (!user) {
    return NextResponse.json({ error: 'user not found' }, { status: 404 });
  }
  const oldHash: string = user.password_hash || '';
  const diagnosis = {
    userExists: true,
    oldHashLength: oldHash.length,
    oldHashPrefix: oldHash.slice(0, 7),
    oldHashLooksBcrypt: oldHash.startsWith('$2a$') || oldHash.startsWith('$2b$'),
    oldHashLooksHex: /^[0-9a-f]+$/i.test(oldHash),
  };
  const { error } = await sb
    .from('users')
    .update({ password_hash: passwordHash })
    .eq('id', user.id);
  if (error) {
    return NextResponse.json({ ...diagnosis, error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ...diagnosis, updated: true });
}
