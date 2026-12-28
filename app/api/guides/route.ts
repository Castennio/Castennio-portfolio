import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { createGuide, listGuides } from '@/lib/guides';

export async function POST(req: NextRequest) {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });

  const body = await req.json();
  if (!body.title?.trim()) {
    return NextResponse.json({ error: 'title requerido' }, { status: 400 });
  }

  const guide = await createGuide(body);
  return NextResponse.json(guide, { status: 201 });
}

export async function GET() {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });

  return NextResponse.json(await listGuides());
}
