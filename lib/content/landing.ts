export const siteConfig = {
  name: "Castennio",
  tagline: "Plataformas web administrables para tu negocio",
  url: "https://castennio.com",
  whatsappUrl: "https://wa.me/51998162677",
  whatsappText: "Hola, me interesa una plataforma web administrable",
  contactEmail: "f4r3ver@gmail.com",
} as const;

// Rutas absolutas con ancla ("/#x") para que el menú también funcione
// desde /etapas, /guias y /equipo, no sólo dentro del landing.
export const navLinks = [
  { label: "Soluciones", href: "/#construimos" },
  { label: "Proceso", href: "/#proceso" },
  { label: "Proyectos", href: "/#proyectos" },
  { label: "Guías", href: "/guias" },
  { label: "FAQ", href: "/#faq" },
] as const;

export const heroContent = {
  titleStart: "Creamos tecnología que ",
  titleHighlight1: "impulsa",
  titleHighlight2: "negocios",
  subtitle:
    "Desarrollamos plataformas digitales para organizar procesos, conectar operaciones y mejorar la gestión de tu empresa.",
  cta: "Agenda una consulta gratuita",
  secondaryCta: "Ver proyectos",
  backgroundImage: "/images/hero-castennio.png",
  mockupImage: "/images/hero-complementario.png",
  mockupImageAlt: "Panel administrable y catálogo digital desarrollados por Castennio",
} as const;

export type FeatureTab = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const featureTabs: FeatureTab[] = [
  {
    title: "Gestiona tus productos",
    description:
      "Agrega, edita y organiza tus productos con fotos, descripciones y precios desde un panel sencillo. Sin necesidad de saber programar.",
    image: "/images/projects/kb-admin-1.png",
    imageAlt: "Panel de gestión de productos — KingBrake",
  },
  {
    title: "Organiza categorías y contenido",
    description:
      "Crea categorías, gestiona artículos de blog y mantén tu información ordenada. Todo desde un solo lugar, actualizado al instante.",
    image: "/images/projects/v-admin-1.png",
    imageAlt: "Gestión de blog y categorías — VerifiCARLO",
  },
  {
    title: "Comparte tu catálogo",
    description:
      "Genera un catálogo digital profesional que puedes compartir por WhatsApp o redes sociales. Tus clientes ven siempre la información actualizada.",
    image: "/images/projects/kb-cliente-3.png",
    imageAlt: "Catálogo digital público — KingBrake",
  },
];

export type Benefit = {
  title: string;
  description: string;
};

export type ProcessStep = {
  number: string;
  title: string;
  yourPart: string[];
  youGet: string[];
};

export const processContent = {
  titleRegular: "Cómo trabajamos ",
  titleStrong: "contigo",
  subtitle:
    "Un proceso claro, con comunicación constante y decisiones compartidas en cada etapa.",
  yourPartLabel: "Por tu parte",
  youGetLabel: "Recibes",
} as const;

export const processSteps: ProcessStep[] = [
  {
    number: "1",
    title: "Antes de desarrollar",
    yourPart: [
      "Compartir información sobre tu negocio y sus procesos.",
      "Revisar y aprobar la propuesta y el diseño.",
      "Facilitar los materiales y datos necesarios.",
    ],
    youGet: [
      "Una propuesta con alcance, cronograma y presupuesto.",
      "Una planificación de las funcionalidades.",
      "Un prototipo en Figma cuando el proyecto lo requiere.",
    ],
  },
  {
    number: "2",
    title: "Mientras construimos",
    yourPart: [
      "Participar en las reuniones y revisar los avances.",
      "Compartir observaciones y aprobar las funcionalidades.",
      "Realizar las gestiones y validaciones que correspondan a tu negocio.",
    ],
    youGet: [
      "Avances funcionales durante el desarrollo.",
      "Oportunidades para revisar y validar el producto.",
      "Una solución construida según el alcance acordado.",
    ],
  },
  {
    number: "3",
    title: "Después de finalizar el proyecto",
    // TODO: en Figma este "Por tu parte" repite el "Recibes" de la etapa 2 (nodo 30:15). Falta el copy real.
    yourPart: [
      "Avances funcionales durante el desarrollo.",
      "Oportunidades para revisar y validar el producto.",
      "Una solución construida según el alcance acordado.",
    ],
    youGet: [
      "La solución finalizada y publicada, según el alcance.",
      "Orientación para utilizar sus funcionalidades.",
      "14 días de mantenimiento gratuito.",
    ],
  },
];

export type Project = {
  client: string;
  /** Ausente mientras el proyecto no esté publicado. */
  url?: string;
  type: string;
  /** Badge opcional, p. ej. "En desarrollo". */
  status?: string;
  description: string;
  /** Ausente mientras no haya captura del proyecto. */
  image?: string;
  imageAlt?: string;
};

export const projectsContent = {
  // Figma dice "Proyectos desarrollado a"; corregida la concordancia.
  titleRegular: "Proyectos desarrollados a",
  titleStrong: " nuestros clientes",
  cta: "Ver proyecto",
  independentCta: "Ver también los proyectos que desarrollamos de forma independiente",
  independentHref: "/equipo",
} as const;

export const projects: Project[] = [
  {
    client: "Iglesia Cristiana Internacional Lima",
    url: "https://limaicc.org",
    type: "Sitio web institucional",
    description:
      "Sitio web para comunidad de iglesias en Lima con gestión de sedes, eventos, ministerios, estudios bíblicos y sistema de reservas con login.",
    image: "/images/projects/licc-cliente-1.png",
    imageAlt: "ICI Lima — Sitio web institucional de comunidad de iglesias",
  },
  {
    client: "KingBrake",
    url: "https://kingbrake.com",
    type: "Catálogo digital + panel administrable",
    description:
      "Plataforma completa para gestionar su catálogo de pastillas de freno, categorías, distribuidores y contenido multimedia. Incluye panel de administración y catálogo público.",
    image: "/images/projects/kb-cliente-1.png",
    imageAlt: "KingBrake — Sitio web y catálogo de sistemas de frenado",
  },
  {
    client: "Rideli Orgánico",
    type: "Tienda online + catálogo semanal",
    status: "En desarrollo",
    // TODO: añadir url cuando Rideli salga a producción.
    description:
      "Plataforma de venta de verduras orgánicas con catálogo semanal, carrito de compras, cuentas de cliente, reseñas y blog. Incluye contacto directo por WhatsApp.",
    image: "/images/projects/rideli.png",
    imageAlt: "Rideli Orgánico — Tienda de verduras orgánicas con catálogo semanal",
  },
];

export const guidesContent = {
  titleRegular: "Guías para ",
  titleStrong: "emprendedores",
  cta: "Leer la guía",
  allCta: "Ver todas las guías",
} as const;

export type Testimonial = {
  quote: string;
  name: string;
  company: string;
};

export const testimonials: Testimonial[] = [];

export type FAQItem = {
  question: string;
  answer: string;
};

export const faqItems: FAQItem[] = [
  {
    question: "¿Tengo que contratar las cinco etapas?",
    answer:
      "No. Cada etapa funciona por su cuenta y puedes quedarte en la que necesitas hoy. La mayoría empieza con la primera y decide más adelante si avanza. No firmas nada que te obligue a seguir con las siguientes.",
  },
  {
    question: "¿Puedo empezar por la etapa que quiera o tengo que seguir el orden?",
    answer:
      "Puedes empezar por la que te resuelva el problema de hoy. El orden existe porque unas se apoyan en otras: el carrito necesita un catálogo que administrar y la analítica necesita datos que medir. Si ya tienes una plataforma funcionando, conversemos antes: en algunos casos se puede construir sobre lo que ya tienes.",
  },
  {
    question: "Si solo contrato la primera etapa, ¿me queda el trabajo a medias?",
    answer:
      "No. La etapa 01 se entrega terminada y publicada: tu sitio, tu catálogo y tu panel funcionando. Las etapas siguientes agregan capacidades nuevas, no completan algo que haya quedado pendiente.",
  },
  {
    question: "¿Por qué una etapa me cuesta menos si ya contraté la anterior?",
    answer:
      "Porque buena parte del trabajo ya está hecha y no hay que repetirla. Si tu plataforma ya está con nosotros, no toca levantar de nuevo la base, el panel ni la estructura de la información: se construye encima. Por eso la conexión comercial pasa de S/ 1,120 a S/ 620 + IGV cuando ya tienes la etapa 01.",
  },
  {
    question: "¿Qué incluye el precio \"desde\" y qué hace que suba?",
    answer:
      "El \"desde\" cubre el alcance base de esa etapa, con las funcionalidades que aparecen listadas. Sube cuando tu negocio necesita más: muchas categorías con reglas distintas, integraciones con sistemas que ya usas o flujos que se salen de lo estándar. Antes de empezar recibes una propuesta con el alcance y el precio cerrado, sin costo.",
  },
  {
    question: "¿Cuánto tiempo toma tener mi plataforma lista?",
    answer:
      "Depende del alcance, pero la mayoría se entrega en 2 a 4 semanas. La fecha estimada va en la propuesta, antes de que empieces a pagar. Durante el desarrollo ves avances funcionales y los validas, no esperas a ciegas hasta el final.",
  },
  {
    question: "¿Puedo actualizar el contenido yo mismo?",
    answer:
      "Sí, para eso se entrega el panel. Agregas, editas o eliminas productos, categorías, imágenes y contenido sin tocar código ni depender de nosotros. Al entregar te enseñamos a usarlo.",
  },
  {
    question: "¿Qué pasa si necesito cambios después de la entrega?",
    answer:
      "Tienes 14 días de mantenimiento gratuito para ajustes y dudas. Después seguimos disponibles: los arreglos menores los vemos sobre la marcha y las funcionalidades nuevas se cotizan aparte, con su propio alcance y precio.",
  },
  {
    question: "¿Incluye hosting y dominio?",
    answer:
      "El hosting está incluido y nos encargamos de que tu plataforma esté en línea. El dominio lo compras tú por tu cuenta y nosotros lo conectamos a la plataforma, así queda registrado a tu nombre. Si no sabes cómo hacerlo, te guiamos en la compra.",
  },
];

export const ctaContent = {
  title: "¿Listo para profesionalizar tu negocio?",
  description:
    "Cuéntanos qué necesitas y te proponemos una solución a tu medida. Sin compromiso, sin lenguaje técnico.",
  cta: "Hablemos por WhatsApp",
  secondaryCta: "Escríbenos un correo",
  trust: "Sin compromiso · Respuesta en 24 h · Presupuesto sin costo",
} as const;

export const footerContent = {
  description:
    "Plataformas digitales a medida para pequeñas y medianas empresas en Perú. Las construimos por etapas, para que empieces por lo que necesitas hoy.",
  whatsappLabel: "WhatsApp +51 998 162 677",
  links: {
    empresa: [
      { label: "Quiénes somos", href: "/#nosotros" },
      { label: "El equipo", href: "/equipo" },
      { label: "Proyectos", href: "/#proyectos" },
    ],
    soluciones: [
      { label: "Las cinco etapas", href: "/#construimos" },
      { label: "CMS y plataforma web", href: "/etapas/cms-y-plataforma-web" },
      { label: "Cómo trabajamos", href: "/#proceso" },
    ],
    recursos: [
      { label: "Guías para emprendedores", href: "/guias" },
      { label: "Preguntas frecuentes", href: "/#faq" },
    ],
  },
  social: {
    instagram: "https://instagram.com/castennio",
    linkedin: "https://www.linkedin.com/company/115839176/",
  },
  copyright: `© ${new Date().getFullYear()} Castennio · Lima, Perú`,
  tagline: "Creamos tecnología que impulsa negocios.",
} as const;

export const aboutContent = {
  titleStrong: "Tu negocio necesita más que tecnología. ",
  titleRegular: "Necesita una dirección.",
  paragraphs: [
    "Muchos negocios saben que necesitan mejorar, pero no siempre tienen claro qué tecnología implementar ni por dónde empezar. En ocasiones, terminan invirtiendo en herramientas que no resuelven sus problemas o que pronto dejan de ser suficientes.",
    "En Castennio entendemos cómo funciona tu negocio y te orientamos para construir soluciones tecnológicas a su medida. Desarrollamos plataformas que evolucionan contigo, incorporando nuevas funcionalidades, automatizaciones e inteligencia artificial según tus necesidades.",
  ],
  highlight:
    "No se trata de desarrollar por desarrollar, sino de construir lo que tu negocio realmente necesita.",
  cta: "Conocer a Castennio",
  ctaHref: "/equipo",
  image: "/images/nosotros-castennio.png",
  imageAlt: "Equipo de Castennio desarrollando plataformas a medida",
} as const;

export type BuildStage = {
  /** Cada etapa tiene su página de detalle en /etapas/<slug>. */
  slug: string;
  badge: string;
  title: string;
  description: string;
  includes: string;
  price: string;
  priceNote?: string;
  image: string;
  imageAlt: string;
  /** Contenido exclusivo de la página de detalle. */
  detail: {
    /** Lo que se construye: tangible, se entrega. */
    deliverables: Benefit[];
    /** Lo que cambia en el negocio una vez que está funcionando. */
    outcomes: Benefit[];
  };
};

export const buildContent = {
  titleRegular: "Lo que",
  titleStrong: " construimos",
  subtitle:
    "Desarrollamos soluciones tecnológicas por etapas. Puedes comenzar con lo que necesitas hoy, contratar cada etapa por separado o avanzar con Castennio en un proceso de crecimiento tecnológico. No necesitas invertir en todo desde el principio.",
  cta: "Pedir propuesta",
  detailCta: "Ver en detalle qué incluye",
  helperStrong: "¿No sabes cuál elegir?",
  helperText: " Descubre qué solución se adapta mejor a las necesidades de tu negocio. ",
  helperCta: "Responder unas preguntas →",
  helperHref: "/diagnostico",
} as const;

/** Rótulos de las secciones que sólo viven en /etapas/<slug>. */
export const stageDetailContent = {
  signalsTitle: "¿Te suena alguna de estas?",
  signalsSubtitle:
    "Situaciones concretas que esta etapa resuelve. Si reconoces más de una, vas por buen camino.",
  signalsCta: "Ver todas las situaciones →",
  signalsHref: "/diagnostico",
  deliverablesTitle: "Qué incluye",
  deliverablesSubtitle: "Lo que se construye y queda funcionando en tu negocio.",
  outcomesTitle: "Qué cambia en tu día a día",
  outcomesSubtitle: "No es la lista de funciones: es lo que notas una vez que está andando.",
  navTitle: "Las etapas se construyen una sobre otra",
  prevLabel: "Etapa anterior",
  nextLabel: "Etapa siguiente",
  allStages: "Ver las cinco etapas",
} as const;

export const buildStages: BuildStage[] = [
  {
    slug: "cms-y-plataforma-web",
    badge: "ETAPA 01",
    title: "CMS y plataforma web",
    description:
      "Organiza la información de tu negocio en una plataforma propia. Administra productos, categorías, imágenes y contenido desde un panel diseñado para tu forma de trabajar.",
    includes:
      "Incluye: sitio web, catálogo digital, panel administrativo y gestión de contenido.",
    price: "Desde S/ 2,420 + IGV - varía según complejidad",
    image: "/images/construimos-cms.png",
    imageAlt: "Panel administrativo de productos en una laptop",
    detail: {
      deliverables: [
        {
          title: "Sitio web propio",
          description:
            "Tu negocio con dirección propia en internet: quién eres, qué vendes y cómo contactarte. No un perfil prestado en una red social.",
        },
        {
          title: "Catálogo digital",
          description:
            "Todos tus productos con foto, descripción y precio, en un enlace que mandas por WhatsApp y que siempre está al día.",
        },
        {
          title: "Panel administrativo",
          description:
            "Desde donde agregas, editas y ordenas lo que publicas. Pensado para que lo use tu equipo, no un programador.",
        },
        {
          title: "Gestión de contenido",
          description:
            "Categorías, artículos, imágenes y textos de tu sitio. Los cambias tú, cuando quieras, sin pedirle permiso a nadie.",
        },
      ],
      outcomes: [
        {
          title: "Actualizas sin depender de nadie",
          description:
            "Cambia precios, agrega productos o actualiza fotos cuando quieras. No necesitas llamar a un desarrollador cada vez.",
        },
        {
          title: "Todo en un solo lugar",
          description:
            "Olvídate de archivos sueltos, fotos en el celular y listas en Excel. Tu información vive en un solo sitio, siempre accesible.",
        },
        {
          title: "Catálogo profesional para tus clientes",
          description:
            "Comparte un enlace limpio y profesional en vez de fotos sueltas por WhatsApp. Tu negocio se ve como merece.",
        },
        {
          title: "Funciona en cualquier dispositivo",
          description:
            "Tu plataforma y catálogo se ven bien en celular, tablet y computadora. Tus clientes acceden desde donde sea.",
        },
      ],
    },
  },
  {
    slug: "conexion-comercial",
    badge: "ETAPA 02",
    title: "Conexión comercial",
    description:
      "Convierte tu plataforma en un canal de ventas. Facilita las compras, los pagos, las consultas y las solicitudes de cotización para conectar tu negocio con sus clientes.",
    includes:
      "Incluye: carrito de compras, pasarela de pagos, WhatsApp, formularios y gestión de prospectos.",
    price: "Desde S/ 1,120 + IGV",
    priceNote: "Desde S/ 620 + IGV si ya implementaste la etapa anterior.",
    image: "/images/construimos-conexion-comercial.png",
    imageAlt: "Tienda en línea y checkout móvil con pasarela de pagos",
    detail: {
      deliverables: [
        {
          title: "Carrito de compras",
          description:
            "Tus clientes arman su pedido solos, ven el total antes de confirmar y a ti te llega completo y ordenado.",
        },
        {
          title: "Pasarela de pagos",
          description:
            "Cobras con tarjeta, billetera o transferencia desde tu propia plataforma. El pago queda registrado junto al pedido.",
        },
        {
          title: "WhatsApp conectado",
          description:
            "El botón abre la conversación con el producto ya escrito. Dejas de preguntar «¿cuál de todos?» en cada chat.",
        },
        {
          title: "Formularios y cotizaciones",
          description:
            "Las solicitudes llegan a un solo lugar, con los datos que necesitas para responder. Ninguna se queda en un cuaderno.",
        },
        {
          title: "Gestión de prospectos",
          description:
            "Quién preguntó, por qué producto y en qué quedó. El historial de cada cliente en una sola vista.",
        },
      ],
      outcomes: [
        {
          title: "Vendes también cuando no estás",
          description:
            "Tu plataforma toma pedidos de madrugada, domingos y feriados. No dependes de tener el celular en la mano.",
        },
        {
          title: "Cobras más rápido",
          description:
            "El cliente paga en el momento en que decide, no dos días después cuando te acordaste de mandarle el número de cuenta.",
        },
        {
          title: "Dejas de perder pedidos",
          description:
            "Todo entra por el mismo canal y queda registrado. Se acaba el «creo que alguien me escribió por esto».",
        },
        {
          title: "Sabes en qué quedó cada consulta",
          description:
            "Ves quién preguntó, qué le interesó y si compró. Haces seguimiento con información, no de memoria.",
        },
      ],
    },
  },
  {
    slug: "automatizacion-empresarial",
    badge: "ETAPA 03",
    title: "Automatización empresarial",
    description:
      "Reduce tareas repetitivas y optimiza la gestión de tu negocio. Conectamos tus herramientas y automatizamos procesos para que la información fluya y tu equipo pueda enfocarse en lo importante.",
    includes:
      "Incluye: notificaciones automáticas, seguimiento de prospectos, flujos de trabajo e integraciones con otras plataformas.",
    price: "Desde S/ 420 + IGV - varía según complejidad",
    image: "/images/construimos-automatizacion.png",
    imageAlt: "Panel de automatizaciones y flujos de trabajo en una laptop",
    detail: {
      deliverables: [
        {
          title: "Notificaciones automáticas",
          description:
            "Tu cliente recibe la confirmación de su pedido y tú el aviso del movimiento, sin que nadie tenga que escribirlo.",
        },
        {
          title: "Seguimiento de prospectos",
          description:
            "Al que preguntó y no compró le llega un recordatorio en el momento adecuado. Sin que tú lleves la cuenta.",
        },
        {
          title: "Flujos de trabajo",
          description:
            "Las tareas que hoy haces a mano cada mañana se definen una vez y después se ejecutan solas.",
        },
        {
          title: "Integraciones",
          description:
            "Tu plataforma conversa con las herramientas que ya usas, para que no tengas que copiar la misma información dos veces.",
        },
      ],
      outcomes: [
        {
          title: "Recuperas horas de tu semana",
          description:
            "El tiempo que hoy se va en tareas repetitivas vuelve a tu equipo, para lo que sí necesita criterio.",
        },
        {
          title: "La información deja de copiarse a mano",
          description:
            "Un dato se registra una vez y aparece donde tiene que aparecer. Menos errores de tipeo, menos versiones distintas.",
        },
        {
          title: "Nada se queda sin respuesta",
          description:
            "Los avisos salen solos, a la hora que corresponde, aunque ese día estuviera todo el mundo ocupado.",
        },
        {
          title: "El negocio no depende de que alguien se acuerde",
          description:
            "El proceso queda escrito. Si entra alguien nuevo al equipo, sigue funcionando igual.",
        },
      ],
    },
  },
  {
    slug: "inteligencia-artificial",
    badge: "ETAPA 04",
    title: "Inteligencia artificial empresarial",
    description:
      "Incorpora asistentes inteligentes que consultan la información de tu negocio, ayudan a tus clientes y facilitan el trabajo de tu equipo. Aprovecha la IA para brindar respuestas y agilizar tareas.",
    includes:
      "Incluye: asistentes de atención, búsqueda inteligente de productos y herramientas de apoyo para trabajadores.",
    price: "Desde S/ 1,320 + IGV",
    priceNote: "Desde S/ 620 + IGV si ya implementaste la etapa anterior.",
    image: "/images/construimos-ia.png",
    imageAlt: "Asistente de IA consultando el catálogo del negocio en laptop y móvil",
    detail: {
      deliverables: [
        {
          title: "Asistente de atención",
          description:
            "Responde las preguntas de siempre —horarios, stock, precios, envíos— con la información real de tu negocio.",
        },
        {
          title: "Búsqueda inteligente",
          description:
            "El cliente escribe como habla y encuentra el producto, aunque no sepa el nombre exacto que tú le pusiste.",
        },
        {
          title: "Apoyo para tu equipo",
          description:
            "Consultan el catálogo, el historial o un documento en lenguaje normal y reciben la respuesta al momento.",
        },
        {
          title: "Acotado a tu información",
          description:
            "No es un asistente genérico: responde con tus productos, tus precios y tus políticas, y lo limitamos para que no invente.",
        },
      ],
      outcomes: [
        {
          title: "Dejas de contestar lo mismo todo el día",
          description:
            "Las preguntas repetidas se resuelven solas y tú entras cuando de verdad hay algo que decidir.",
        },
        {
          title: "Atiendes a cualquier hora",
          description:
            "La consulta de las once de la noche recibe respuesta a las once de la noche.",
        },
        {
          title: "Tus clientes encuentran lo que buscan",
          description:
            "Menos «no tengo eso» cuando en realidad sí lo tienes, solo que guardado con otro nombre.",
        },
        {
          title: "Tu equipo arranca más rápido",
          description:
            "Lo que antes era preguntarle al que sabe, ahora se consulta y se responde en el momento.",
        },
      ],
    },
  },
  {
    slug: "analitica-empresarial",
    badge: "ETAPA 05",
    title: "Analítica empresarial",
    description:
      "Transforma los datos de tu negocio en información útil para tomar mejores decisiones. Analiza tus ventas, consultas y comportamiento de tus clientes para identificar oportunidades de crecimiento.",
    includes:
      "Incluye: dashboards ejecutivos, indicadores comerciales, analítica web y reportes personalizados.",
    price: "Desde S/ 900 + IGV",
    priceNote: "Desde S/ 300 + IGV si ya implementaste etapas anteriores.",
    image: "/images/construimos-analitica.png",
    imageAlt: "Dashboard de analítica ejecutiva en una laptop",
    detail: {
      deliverables: [
        {
          title: "Dashboard ejecutivo",
          description:
            "Una sola pantalla con cómo va el negocio hoy, esta semana y este mes. Sin armar el reporte a mano.",
        },
        {
          title: "Indicadores comerciales",
          description:
            "Qué se vende, qué no, qué deja margen y qué cliente vuelve. Los números que mueven las decisiones.",
        },
        {
          title: "Analítica web",
          description:
            "De dónde llega tu gente, qué mira y en qué punto se va sin comprar.",
        },
        {
          title: "Reportes personalizados",
          description:
            "Los cortes que tú pides, en el formato que usas, listos para la reunión.",
        },
      ],
      outcomes: [
        {
          title: "Sabes qué te deja ganancia",
          description:
            "Dejas de asumir cuál es tu mejor producto y lo ves en los números.",
        },
        {
          title: "Decides con datos, no a puro olfato",
          description:
            "El olfato sigue sirviendo; la diferencia es que ahora tiene con qué contrastarse.",
        },
        {
          title: "Detectas problemas a tiempo",
          description:
            "Una caída se nota la semana que pasa, no tres meses después cuando ya salió cara.",
        },
        {
          title: "Inviertes donde sí rinde",
          description:
            "Ves qué canal te trae clientes de verdad y dejas de gastar en el que solo trae visitas.",
        },
      ],
    },
  },
];
