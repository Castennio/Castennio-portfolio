export const siteConfig = {
  name: "Castennio",
  tagline: "Plataformas web administrables para tu negocio",
  url: "https://castennio.com",
  whatsappUrl: "https://wa.me/51998162677",
  whatsappText: "Hola, me interesa una plataforma web administrable",
  contactEmail: "f4r3ver@gmail.com",
} as const;

export const navLinks = [
  { label: "Funcionalidades", href: "#funcionalidades" },
  { label: "Beneficios", href: "#beneficios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "FAQ", href: "#faq" },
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
  mockupImage: "/images/hero-complemento.png",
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

export const benefits: Benefit[] = [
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
];

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Conversamos sobre tu negocio",
    description:
      "Entendemos qué vendes, cómo trabajas hoy y qué necesitas gestionar. Sin lenguaje técnico, en una llamada o reunión corta.",
  },
  {
    number: "02",
    title: "Diseñamos tu plataforma",
    description:
      "Creamos la estructura y el diseño adaptados a tu tipo de negocio. Te mostramos cómo se verá antes de construirla.",
  },
  {
    number: "03",
    title: "Desarrollamos y entregamos",
    description:
      "Construimos tu plataforma, la probamos contigo y te enseñamos a usarla. Queda lista para que la administres tú mismo.",
  },
  {
    number: "04",
    title: "Te acompañamos después",
    description:
      "No te dejamos solo. Si tienes dudas o necesitas ajustes, estamos disponibles. Tu plataforma crece contigo.",
  },
];

export type Project = {
  client: string;
  url: string;
  type: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const projects: Project[] = [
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
    client: "Ciruplástica - Dr. Manuel Sinchi",
    url: "https://drmanuelsinchi.com",
    type: "Sitio web + CMS administrable",
    description:
      "Plataforma para cirujano plástico en Miraflores con catálogo de procedimientos, casos reales, agendamiento de citas y panel de administración de contenido.",
    image: "/images/projects/drmanuelsinchi.png",
    imageAlt: "Ciruplástica - Sitio web del Dr. Manuel Sinchi",
  },
  {
    client: "VerifiCARLO",
    url: "https://verificarlo.com",
    type: "Plataforma web + blog administrable",
    description:
      "Plataforma de verificación vehicular con consulta de placas, blog con artículos por categoría, newsletter y panel de administración completo.",
    image: "/images/projects/v-cliente-1.png",
    imageAlt: "VerifiCARLO — Plataforma de verificación vehicular",
  },
  {
    client: "Iglesia Cristiana Internacional Lima",
    url: "https://limaicc.org",
    type: "Sitio web institucional",
    description:
      "Sitio web para comunidad de iglesias en Lima con gestión de sedes, eventos, ministerios, estudios bíblicos y sistema de reservas con login.",
    image: "/images/projects/licc-cliente-1.png",
    imageAlt: "ICI Lima — Sitio web institucional de comunidad de iglesias",
  },
];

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
    question: "¿Cuánto tiempo toma tener mi plataforma lista?",
    answer:
      "Depende de la complejidad, pero la mayoría de plataformas las entregamos en 2 a 4 semanas. Te damos una fecha estimada desde la primera conversación.",
  },
  {
    question: "¿Puedo actualizar los productos yo mismo?",
    answer:
      "Sí, esa es la idea. Te entregamos un panel administrable donde tú mismo agregas, editas o eliminas productos, categorías e imágenes. Sin necesidad de saber programar.",
  },
  {
    question: "¿Qué pasa si necesito cambios después de la entrega?",
    answer:
      "Te acompañamos después del lanzamiento. Si necesitas ajustes menores o tienes dudas, estamos disponibles. Para funcionalidades nuevas, conversamos y te damos un presupuesto.",
  },
  {
    question: "¿Mis clientes necesitan instalar algo para ver el catálogo?",
    answer:
      "No. El catálogo es una página web que se abre desde cualquier navegador. Solo compartes el enlace por WhatsApp, redes sociales o donde prefieras.",
  },
  {
    question: "¿Incluye hosting y dominio?",
    answer:
      "Sí, nos encargamos de que tu plataforma esté en línea. El hosting está incluido en el servicio y te ayudamos con la configuración del dominio.",
  },
  {
    question: "¿Puedo ver un ejemplo antes de decidirme?",
    answer:
      "Sí, puedes ver proyectos como KingBrake, VerifiCARLO o ICI Lima en la sección de proyectos. Escríbenos y te compartimos más detalles.",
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
  description: "Desarrollo de plataformas web administrables para pequeñas y medianas empresas en Perú.",
  links: {
    servicios: [
      { label: "Catálogos digitales", href: "#funcionalidades" },
      { label: "Plataformas administrables", href: "#funcionalidades" },
      { label: "Sitios web a medida", href: "#funcionalidades" },
    ],
    empresa: [
      { label: "Proceso de trabajo", href: "#proceso" },
      { label: "Proyectos", href: "#proyectos" },
      { label: "Preguntas frecuentes", href: "#faq" },
    ],
  },
  social: {
    instagram: "#",
    linkedin: "#",
    whatsapp: "https://wa.me/51998162677",
  },
  copyright: `© ${new Date().getFullYear()} Castennio. Todos los derechos reservados.`,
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
  badge: string;
  title: string;
  description: string;
  includes: string;
  price: string;
  priceNote?: string;
  image: string;
  imageAlt: string;
};

export const buildContent = {
  titleRegular: "Lo que",
  titleStrong: " construimos",
  subtitle:
    "Desarrollamos soluciones tecnológicas por etapas. Puedes comenzar con lo que necesitas hoy, contratar cada etapa por separado o avanzar con Castennio en un proceso de crecimiento tecnológico. No necesitas invertir en todo desde el principio.",
  cta: "Pedir propuesta",
  helperStrong: "¿No sabes cuál elegir?",
  helperText: " Descubre qué solución se adapta mejor a las necesidades de tu negocio. ",
  helperCta: "Responder unas preguntas →",
  // TODO: apuntar al cuestionario público cuando exista
  helperHref: siteConfig.whatsappUrl,
} as const;

export const buildStages: BuildStage[] = [
  {
    badge: "ETAPA 01",
    title: "CMS y plataforma web",
    description:
      "Organiza la información de tu negocio en una plataforma propia. Administra productos, categorías, imágenes y contenido desde un panel diseñado para tu forma de trabajar.",
    includes:
      "Incluye: sitio web, catálogo digital, panel administrativo y gestión de contenido.",
    price: "Desde S/ 2,420 + IGV - varía según complejidad",
    image: "/images/construimos-cms.png",
    imageAlt: "Panel administrativo de productos en una laptop",
  },
  {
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
  },
  {
    badge: "ETAPA 03",
    title: "Automatización empresarial",
    description:
      "Reduce tareas repetitivas y optimiza la gestión de tu negocio. Conectamos tus herramientas y automatizamos procesos para que la información fluya y tu equipo pueda enfocarse en lo importante.",
    includes:
      "Incluye: notificaciones automáticas, seguimiento de prospectos, flujos de trabajo e integraciones con otras plataformas.",
    price: "Desde S/ 420 + IGV - varía según complejidad",
    image: "/images/construimos-automatizacion.png",
    imageAlt: "Panel de automatizaciones y flujos de trabajo en una laptop",
  },
  {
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
  },
  {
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
  },
];
