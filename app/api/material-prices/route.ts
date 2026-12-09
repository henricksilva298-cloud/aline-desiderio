import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabase';

export async function GET(req: Request) {
  try {
    await requireUser();
    const url = new URL(req.url);
    const materialId = url.searchParams.get('material_id');
    if (!materialId) return NextResponse.json({ error: 'material_id obrigatório.' }, { status: 400 });
    const { data, error } = await supabaseAdmin()
      .from('material_prices')
      .select('*')
      .eq('material_id', materialId)
      .order('recorded_at', { ascending: false })
      .limit(50);
    if (error) throw error;
    return NextResponse.json({ rows: data ?? [] });
  } catch (e: unknown) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Erro.' }, { status: 500 });
  }
}
