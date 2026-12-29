import { buildStages } from "./landing";

export type Symptom = {
  id: string;
  text: string;
  /** Índice de la etapa en buildStages (0 = Etapa 01). */
  stage: number;
};

/**
 * Doce situaciones cotidianas, en primera persona. El cliente no reconoce
 * "gestión de contenido"; sí reconoce "mando fotos una por una".
 * El reparto 3-3-2-2-2 carga hacia las dos primeras etapas a propósito:
 * son las que más gente necesita y las que habilitan al resto.
 */
export const symptoms: Symptom[] = [
  { id: "fotos", stage: 0, text: "Mando las fotos de mis productos por WhatsApp, una por una" },
  { id: "precios", stage: 0, text: "Cada vez que cambio un precio tengo que avisarle a cada cliente" },
  { id: "pagina", stage: 0, text: "Me piden «tu página» y no tengo a dónde mandarlos" },

  { id: "pagos", stage: 1, text: "Mis clientes quieren pagar en línea y no tengo cómo cobrarles" },
  { id: "pedidos", stage: 1, text: "Los pedidos me llegan mezclados entre mensajes personales" },
  { id: "cotizaciones", stage: 1, text: "Anoto las cotizaciones en un cuaderno y algunas se me pierden" },

  { id: "manual", stage: 2, text: "Todas las mañanas hago la misma tarea a mano" },
  { id: "seguimiento", stage: 2, text: "Se me olvida hacerle seguimiento a los que preguntaron y no compraron" },

  { id: "repetir", stage: 3, text: "Contesto las mismas preguntas todo el día" },
  { id: "buscar", stage: 3, text: "Mis clientes no encuentran lo que buscan aunque sí lo tengo" },

  { id: "ganancia", stage: 4, text: "No sé cuál de mis productos me deja más ganancia" },
  { id: "olfato", stage: 4, text: "Decido las cosas del negocio a puro olfato" },
];

export const diagnosticoContent = {
  titleRegular: "¿Qué necesita ",
  titleStrong: "tu negocio?",
  subtitle:
    "Marca lo que te pasa en el día a día. No hay respuestas correctas: según lo que elijas te decimos por dónde conviene empezar y cuánto costaría.",
  platformQuestion: "Hoy mi negocio…",
  platformYes: "ya tiene página web o catálogo digital",
  platformNo: "no tiene nada en línea",
  symptomsTitle: "¿Cuáles de estas te suenan?",
  emptyTitle: "Todavía no has marcado nada",
  emptyText:
    "Marca las situaciones que reconozcas y aquí aparecerá por dónde empezar. Si ninguna te suena, cuéntanos tu caso directamente.",
  resultEyebrow: "Por lo que marcaste",
  resultStart: "Empezaría por",
  resolvesLabel: "Resuelve que…",
  nextLabel: "Y después",
  // Cuando ya tiene la etapa previa, el precio baja. No es una promoción:
  // es la tabla de precios publicada, aplicada a su caso.
  nextWithDiscount: "Como ya tendrías la etapa anterior, te costaría",
  allMarkedNote:
    "Marcaste casi todo. Eso no significa que necesites las cinco etapas de golpe: lo sensato es empezar por la primera y avanzar según el negocio lo pida.",
  oneMarkedNote: "Con una sola señal no alcanza para estar seguros. Conversémoslo.",
  // Cuando lo que marcó pertenece a una etapa posterior pero aún no tiene plataforma.
  forcedBaseNote:
    "Lo que marcaste se resuelve en la etapa siguiente, pero como todavía no tienes nada en línea hay que construir la base primero: es donde se monta todo lo demás.",
  analyze: "Analizar mis respuestas",
  analyzeHint: "Marca al menos una situación",
  reportTitle: "Tu diagnóstico",
  reportMarked: "Lo que marcaste",
  reportRecommend: "Lo que recomendamos",
  reportFirst: "Para empezar",
  reportThen: "Después, cuando lo necesites",
  reportInstead: "en vez de",
  reportSaving: "Te ahorras por llevar las dos",
  reportTotal: "Estimado desde",
  reportTotalNote:
    "Precios referenciales sin IGV. El monto final depende del alcance y se cierra en la propuesta, sin costo.",
  adjust: "Ajustar mis respuestas",
  cta: "Conversar por WhatsApp",
  ctaNote: "No pedimos tus datos. El mensaje va con tu resultado ya escrito.",
  restart: "Empezar de nuevo",
} as const;

export const stageCount = buildStages.length;
