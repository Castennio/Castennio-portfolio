import { symptoms, type Symptom } from "./content/diagnostico";

export type Diagnosis = {
  /** Índice de la etapa recomendada para empezar, o null si no marcó nada. */
  start: number | null;
  /** Siguiente etapa con señales, si la hay. */
  next: number | null;
  /** Síntomas marcados que resuelve la etapa inicial. */
  resolves: Symptom[];
  marked: number;
  allMarked: boolean;
  /** La etapa 1 se impuso por no tener plataforma, no por los síntomas. */
  forcedBase: boolean;
};

/**
 * Cada síntoma suma un punto a su etapa. Gana la de más puntos; si empatan,
 * gana la de número menor, porque es la que habilita a la otra.
 *
 * `hasPlatform` no es un síntoma sino un dato de estado: las etapas 2 a 5 se
 * construyen sobre la primera, así que sin plataforma no se puede recomendar
 * empezar por ellas aunque sea donde más duele.
 */
export function diagnose(selected: string[], hasPlatform: boolean): Diagnosis {
  const marked = selected.length;
  if (marked === 0) {
    return { start: null, next: null, resolves: [], marked: 0, allMarked: false, forcedBase: false };
  }

  const points = new Map<number, number>();
  for (const id of selected) {
    const s = symptoms.find((x) => x.id === id);
    if (!s) continue;
    points.set(s.stage, (points.get(s.stage) ?? 0) + 1);
  }

  // Más puntos primero; a igualdad, la etapa más temprana.
  const ranked = [...points.entries()]
    .sort((a, b) => (b[1] - a[1]) || (a[0] - b[0]))
    .map(([stage]) => stage);

  // Sin plataforma, la etapa 1 va siempre primero: lo demás se monta encima.
  let start = ranked[0];
  let forcedBase = false;
  if (!hasPlatform && start !== 0) {
    start = 0;
    forcedBase = true;
  }

  const next = ranked.find((s) => s !== start) ?? null;

  const resolves = selected
    .map((id) => symptoms.find((x) => x.id === id))
    .filter((s): s is Symptom => !!s && s.stage === start);

  return {
    start,
    next,
    resolves,
    marked,
    allMarked: marked >= symptoms.length - 1,
    forcedBase,
  };
}

/** Mensaje de WhatsApp con el resultado ya escrito: el cliente no llena nada. */
export function buildWhatsappMessage(
  d: Diagnosis,
  stageTitle: (i: number) => string,
  selected: string[],
): string {
  if (d.start === null) {
    return "Hola, hice el diagnóstico en castennio.com y quiero contarles mi caso.";
  }
  const marcados = selected
    .map((id) => symptoms.find((s) => s.id === id)?.text)
    .filter(Boolean)
    .join(" · ");

  return [
    "Hola, hice el diagnóstico en castennio.com.",
    `Me salió: ${stageTitle(d.start)}.`,
    d.next !== null ? `Y después: ${stageTitle(d.next)}.` : null,
    `Lo que marqué: ${marcados}.`,
  ]
    .filter(Boolean)
    .join("\n");
}

/** Extrae el monto de cadenas como "Desde S/ 2,420 + IGV - varía…". */
export function priceOf(text: string | undefined): number | null {
  if (!text) return null;
  const m = text.match(/S\/\s*([\d.,]+)/);
  if (!m) return null;
  const n = Number(m[1].replace(/,/g, ""));
  return Number.isFinite(n) ? n : null;
}

export function formatPEN(n: number): string {
  return `S/ ${n.toLocaleString("es-PE")}`;
}
