import { sql } from './db';

export interface Guide {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string | null;
  published: boolean;
  publishedAt: string | null;
  updatedAt: string | null;
  /** Minutos estimados, derivados del cuerpo. No se almacena. */
  readingTime: number;
}

export interface GuideInput {
  title: string;
  excerpt?: string;
  body?: string;
  category?: string | null;
  published?: boolean;
}

const WORDS_PER_MINUTE = 200;

export function readingTimeOf(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function slugify(title: string): string {
  return title
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // quita tildes
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 150);
}

/** Añade un sufijo numérico si el slug ya existe (excluyendo la propia guía al editar). */
async function uniqueSlug(base: string, ignoreId?: number): Promise<string> {
  const candidate = base || 'guia';
  for (let i = 0; ; i++) {
    const slug = i === 0 ? candidate : `${candidate}-${i + 1}`;
    const rows = await sql`
      SELECT id FROM guides WHERE slug = ${slug}
    `;
    const taken = rows.some((r) => r.id !== ignoreId);
    if (!taken) return slug;
  }
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function toGuide(row: any): Guide {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt ?? '',
    body: row.body ?? '',
    category: row.category,
    published: row.published,
    publishedAt: row.published_at,
    updatedAt: row.updated_at ?? null,
    readingTime: readingTimeOf(row.body ?? ''),
  };
}

export async function listGuides(): Promise<Guide[]> {
  const rows = await sql`
    SELECT * FROM guides
    ORDER BY COALESCE(published_at, created_at) DESC
  `;
  return rows.map(toGuide);
}

export async function listPublishedGuides(limit?: number): Promise<Guide[]> {
  const rows = limit
    ? await sql`
        SELECT * FROM guides WHERE published = TRUE
        ORDER BY published_at DESC NULLS LAST LIMIT ${limit}
      `
    : await sql`
        SELECT * FROM guides WHERE published = TRUE
        ORDER BY published_at DESC NULLS LAST
      `;
  return rows.map(toGuide);
}

export async function getGuideBySlug(slug: string): Promise<Guide | null> {
  const rows = await sql`
    SELECT * FROM guides WHERE slug = ${slug} AND published = TRUE
  `;
  return rows[0] ? toGuide(rows[0]) : null;
}

export async function getGuideById(id: number): Promise<Guide | null> {
  const rows = await sql`SELECT * FROM guides WHERE id = ${id}`;
  return rows[0] ? toGuide(rows[0]) : null;
}

export async function createGuide(input: GuideInput): Promise<Guide> {
  const slug = await uniqueSlug(slugify(input.title));
  const published = input.published ?? false;
  const rows = await sql`
    INSERT INTO guides (slug, title, excerpt, body, category, published, published_at)
    VALUES (
      ${slug}, ${input.title}, ${input.excerpt ?? ''}, ${input.body ?? ''},
      ${input.category ?? null}, ${published},
      ${published ? new Date().toISOString() : null}
    )
    RETURNING *
  `;
  return toGuide(rows[0]);
}

export async function updateGuide(id: number, input: GuideInput): Promise<Guide | null> {
  const current = await getGuideById(id);
  if (!current) return null;

  // El slug sólo se regenera mientras la guía siga sin publicar: una URL
  // publicada no debe cambiar al corregir el título.
  const slug = current.published
    ? current.slug
    : await uniqueSlug(slugify(input.title), id);

  const published = input.published ?? current.published;
  // Se sella la fecha la primera vez que se publica y no se vuelve a tocar.
  const publishedAt =
    published && !current.publishedAt ? new Date().toISOString() : current.publishedAt;

  const rows = await sql`
    UPDATE guides SET
      slug = ${slug},
      title = ${input.title},
      excerpt = ${input.excerpt ?? ''},
      body = ${input.body ?? ''},
      category = ${input.category ?? null},
      published = ${published},
      published_at = ${publishedAt},
      updated_at = CURRENT_TIMESTAMP
    WHERE id = ${id}
    RETURNING *
  `;
  return toGuide(rows[0]);
}

export async function deleteGuide(id: number): Promise<void> {
  await sql`DELETE FROM guides WHERE id = ${id}`;
}
