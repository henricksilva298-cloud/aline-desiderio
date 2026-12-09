import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabase';
import { TABLES } from '@/lib/tables';

type Ctx = { params: { table: string } };

function clean(body: Record<string, unknown>, allowed: string[]) {
  const out: Record<string, unknown> = {};
  for (const key of allowed) {
    if (body[key] === undefined || body[key] === null || body[key] === '') continue;
    out[key] = body[key];
  }
  return out;
}

export async function GET(req: Request, { params }: Ctx) {
  try {
    await requireUser();
    const def = TABLES[params.table];
    if (!def) return NextResponse.json({ error: 'Tabela inválida.' }, { status: 400 });
    const sb = supabaseAdmin();
    const url = new URL(req.url);
    let q = sb.from(def.table).select('*').order('created_at', { ascending: false }).limit(200);
    const filter = url.searchParams.get('filter');
    if (filter) {
      const [k, v] = filter.split('=');
      if (k && v !== undefined) q = q.eq(k, v);
    }
    const { data, error } = await q;
    if (error) throw error;
    return NextResponse.json({ rows: data ?? [] });
  } catch (e: unknown) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Erro.' }, { status: 500 });
  }
}

export async function POST(req: Request, { params }: Ctx) {
  try {
    await requireUser();
    const def = TABLES[params.table];
    if (!def) return NextResponse.json({ error: 'Tabela inválida.' }, { status: 400 });
    const body = await req.json();
    const sb = supabaseAdmin();
    const allowed = def.fields.map((f) => f.key);
    const row = clean(body, allowed);
    const { data, error } = await sb.from(def.table).insert(row).select().single();
    if (error) throw error;
    // Materiais: registra o preço no histórico ao criar/atualizar o valor.
    if (def.table === 'materials' && data && row.current_value !== undefined) {
      await sb.from('material_prices').insert({ material_id: data.id, value: row.current_value });
    }
    return NextResponse.json({ row: data });
  } catch (e: unknown) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Erro.' }, { status: 500 });
  }
}

export async function PATCH(req: Request, { params }: Ctx) {
  try {
    await requireUser();
    const def = TABLES[params.table];
    if (!def) return NextResponse.json({ error: 'Tabela inválida.' }, { status: 400 });
    const body = await req.json();
    const { id, ...rest } = body as Record<string, unknown> & { id: string };
    if (!id) return NextResponse.json({ error: 'ID obrigatório.' }, { status: 400 });
    const sb = supabaseAdmin();
    const allowed = def.fields.map((f) => f.key);
    const row = clean(rest, allowed);
    const { data, error } = await sb.from(def.table).update(row).eq('id', id).select().single();
    if (error) throw error;
    if (def.table === 'materials' && data && row.current_value !== undefined) {
      await sb.from('material_prices').insert({ material_id: data.id, value: row.current_value });
    }
    return NextResponse.json({ row: data });
  } catch (e: unknown) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Erro.' }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: Ctx) {
  try {
    await requireUser();
    const def = TABLES[params.table];
    if (!def) return NextResponse.json({ error: 'Tabela inválida.' }, { status: 400 });
    const url = new URL(req.url);
    const id = url.searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'ID obrigatório.' }, { status: 400 });
    const { error } = await supabaseAdmin().from(def.table).delete().eq('id', id);
    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (e: unknown) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Erro.' }, { status: 500 });
  }
}
