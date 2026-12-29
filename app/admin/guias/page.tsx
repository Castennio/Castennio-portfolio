'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Guide } from '@/lib/guides';

const EMPTY = { title: '', excerpt: '', body: '', category: '', published: false };
type Draft = typeof EMPTY;

export default function AdminGuiasPage() {
  const [guides, setGuides] = useState<Guide[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    const res = await fetch('/api/guides');
    if (res.ok) setGuides(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  function startNew() {
    setEditingId(null);
    setDraft(EMPTY);
    setError(null);
  }

  function startEdit(guide: Guide) {
    setEditingId(guide.id);
    setDraft({
      title: guide.title,
      excerpt: guide.excerpt,
      body: guide.body,
      category: guide.category ?? '',
      published: guide.published,
    });
    setError(null);
  }

  async function save() {
    if (!draft.title.trim()) {
      setError('El título es obligatorio.');
      return;
    }
    setSaving(true);
    setError(null);

    const res = await fetch(editingId ? `/api/guides/${editingId}` : '/api/guides', {
      method: editingId ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...draft, category: draft.category || null }),
    });

    setSaving(false);
    if (!res.ok) {
      setError((await res.json()).error ?? 'No se pudo guardar.');
      return;
    }
    const saved: Guide = await res.json();
    setEditingId(saved.id);
    await load();
  }

  async function remove(guide: Guide) {
    if (!confirm(`¿Eliminar "${guide.title}"? Esta acción no se puede deshacer.`)) return;
    await fetch(`/api/guides/${guide.id}`, { method: 'DELETE' });
    if (editingId === guide.id) startNew();
    await load();
  }

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto">
      <div className="flex items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-semibold">Guías</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Se publican sin desplegar. El cuerpo admite Markdown.
          </p>
        </div>
        <Button onClick={startNew} variant="outline" className="gap-2">
          <Plus className="w-4 h-4" />
          Nueva guía
        </Button>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-8">
        <aside className="space-y-2">
          {guides.length === 0 && (
            <p className="text-muted-foreground text-sm">Todavía no hay guías.</p>
          )}
          {guides.map((guide) => (
            <div
              key={guide.id}
              className={`rounded-lg border p-3 text-sm ${
                editingId === guide.id ? 'border-foreground' : 'border-border'
              }`}
            >
              <button
                onClick={() => startEdit(guide)}
                className="text-start w-full font-medium cursor-pointer hover:underline"
              >
                {guide.title}
              </button>
              <div className="flex items-center justify-between mt-2">
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-full border ${
                    guide.published
                      ? 'border-green-600 text-green-700'
                      : 'border-border text-muted-foreground'
                  }`}
                >
                  {guide.published ? 'Publicada' : 'Borrador'}
                </span>
                <div className="flex items-center gap-2">
                  {guide.published && (
                    <a
                      href={`/guias/${guide.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground"
                      title="Ver publicada"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    onClick={() => remove(guide)}
                    className="text-muted-foreground hover:text-destructive cursor-pointer"
                    title="Eliminar"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </aside>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium" htmlFor="title">
              Título
            </label>
            <input
              id="title"
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm"
              placeholder="¿Cuánto cuesta el software a medida en Perú?"
            />
          </div>

          <div>
            <label className="text-sm font-medium" htmlFor="category">
              Categoría
            </label>
            <input
              id="category"
              value={draft.category}
              onChange={(e) => setDraft({ ...draft, category: e.target.value })}
              className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm"
              placeholder="Precios"
            />
          </div>

          <div>
            <label className="text-sm font-medium" htmlFor="excerpt">
              Bajada
            </label>
            <textarea
              id="excerpt"
              value={draft.excerpt}
              onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })}
              rows={3}
              className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm"
              placeholder="Resumen que aparece en el landing y en el listado."
            />
          </div>

          <div>
            <label className="text-sm font-medium" htmlFor="body">
              Contenido (Markdown)
            </label>
            <textarea
              id="body"
              value={draft.body}
              onChange={(e) => setDraft({ ...draft, body: e.target.value })}
              rows={20}
              className="mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm font-mono"
              placeholder={'## Un subtítulo\n\nTexto normal con **negrita** y [un enlace](https://castennio.com).\n\n- Punto uno\n- Punto dos'}
            />
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={draft.published}
              onChange={(e) => setDraft({ ...draft, published: e.target.checked })}
            />
            Publicada (visible en el sitio)
          </label>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button onClick={save} disabled={saving}>
            {saving ? 'Guardando…' : editingId ? 'Guardar cambios' : 'Crear guía'}
          </Button>
        </div>
      </div>
    </div>
  );
}
