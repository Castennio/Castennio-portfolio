import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { deleteGuide, getGuideById, updateGuide } from '@/lib/guides';

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: Params) {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });

  const guide = await getGuideById(Number((await params).id));
  if (!guide) return NextResponse.json({ error: 'No encontrada' }, { status: 404 });
  return NextResponse.json(guide);
}

export async function PUT(req: NextRequest, { params }: Params) {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });

  const body = await req.json();
  if (!body.title?.trim()) {
    return NextResponse.json({ error: 'title requerido' }, { status: 400 });
  }

  const guide = await updateGuide(Number((await params).id), body);
  if (!guide) return NextResponse.json({ error: 'No encontrada' }, { status: 404 });
  return NextResponse.json(guide);
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });

  await deleteGuide(Number((await params).id));
  return NextResponse.json({ ok: true });
}
