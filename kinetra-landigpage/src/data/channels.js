/* Datos de los ocho canales de la televisión Kinetra.
   Cada canal equivale a una ruta del router y a una posición del CH SELECTOR. */

export const CHANNELS = [
  { id: 0, code: "CH 01", name: "INICIO", path: "/", navLabel: "Inicio" },
  {
    id: 1,
    code: "CH 02",
    name: "SERVICIOS",
    path: "/servicios",
    navLabel: "Servicios",
  },
  { id: 2, code: "CH 03", name: "WEBS", path: "/webs", navLabel: "Webs" },
  {
    id: 3,
    code: "CH 04",
    name: "PROCESO",
    path: "/proceso",
    navLabel: "Proceso",
  },
  {
    id: 4,
    code: "CH 05",
    name: "PROYECTOS",
    path: "/proyectos",
    navLabel: "Proyectos",
  },
  {
    id: 5,
    code: "CH 06",
    name: "TESTIMONIOS",
    path: "/testimonios",
    navLabel: "Testimonios",
  },
  { id: 6, code: "CH 07", name: "FAQ", path: "/faq", navLabel: "FAQ" },
  {
    id: 7,
    code: "CH 08",
    name: "SINTONIZAR PROYECTO",
    path: "/contacto",
    navLabel: null,
  },
];

export const NAV_CHANNELS = CHANNELS.filter((channel) => channel.navLabel);

/* El pathname de useLocation ya viene sin basename. */
export function getChannelIndex(pathname = "/") {
  const clean = pathname.replace(/\/+$/, "") || "/";
  const exact = CHANNELS.findIndex((channel) => channel.path === clean);
  if (exact !== -1) return exact;
  if (clean.startsWith("/webs/")) return 2;
  return -1;
}

export const services = [
  {
    index: "01",
    title: "Desarrollo Web a Medida",
    text: "Plataformas robustas, accesibles y pensadas para crecer con tu negocio.",
    tag: "--a-medida",
  },
  {
    index: "02",
    title: "Landing Pages de Alto Impacto",
    text: "Velocidad, claridad y conversión desde la primera pantalla.",
    tag: "--conversion",
  },
  {
    index: "03",
    title: "Aplicaciones React/Web",
    text: "Interfaces interactivas y mantenibles con componentes reutilizables.",
    tag: "--react",
  },
];

// TODO: Reemplazar URLs, previews y datos por proyectos reales de Kinetra.
// Campos: id, code, signal, title, category, description, url, previewImage, status, metric.
export const projects = [
  {
    id: "barberia-kinetra",
    code: "EMISIÓN 01",
    signal: "EMISIÓN 01",
    title: "Barbería Kinetra",
    category: "LANDING PAGE",
    description:
      "Landing de barbería con enfoque en turnos, servicios y presencia local.",
    url: "https://kinetratm.github.io/Barberia/",
    previewImage: "",
    status: "EN VIVO",
    metric: "+38% consultas",
  },
  {
    id: "norte",
    code: "EMISIÓN 02",
    signal: "EMISIÓN 02",
    title: "Estudio Norte",
    category: "WEB EDITORIAL",
    description:
      "Sitio editorial para un estudio creativo con ritmo de lectura pausado.",
    // TODO: reemplazar por URL real del proyecto.
    url: "https://kinetratm.github.io/Barberia/",
    previewImage: "",
    status: "EN VIVO",
    metric: "2.4x tiempo en página",
  },
  {
    id: "ops",
    code: "EMISIÓN 03",
    signal: "EMISIÓN 03",
    title: "Panel de Operaciones",
    category: "APP WEB",
    description:
      "Consola de métricas y procesos para el equipo de operaciones.",
    // TODO: reemplazar por URL real del proyecto.
    url: "",
    previewImage: "",
    status: "OFFLINE",
    metric: "-27% tiempo de reporte",
  },
  {
    id: "tienda-norte",
    code: "EMISIÓN 04",
    signal: "EMISIÓN 04",
    title: "Tienda Norte",
    category: "E-COMMERCE",
    description:
      "Catálogo y checkout simple para una marca de productos de diseño.",
    // TODO: reemplazar por URL real del proyecto.
    url: "https://kinetratm.github.io/Barberia/",
    previewImage: "",
    status: "EN VIVO",
    metric: "+22% pedidos",
  },
];

export const processSteps = [
  {
    num: "01",
    title: "Diagnóstico",
    text: "Entendemos tu negocio, objetivos y requisitos para definir la solución ideal.",
  },
  {
    num: "02",
    title: "Diseño",
    text: "Wireframes y prototipos que validamos contigo antes de escribir una línea de código.",
  },
  {
    num: "03",
    title: "Desarrollo",
    text: "Entregas semanales, componentes reutilizables y seguimiento continuo.",
  },
  {
    num: "04",
    title: "Pruebas y lanzamiento",
    text: "QA interno, validación con usuarios y despliegue optimizado.",
  },
  {
    num: "05",
    title: "Soporte",
    text: "Mantenimiento asistido, mejoras y evolución después del lanzamiento.",
  },
];

export const testimonials = [
  {
    name: "Marta R.",
    role: "CEO · Nebula Cloud",
    text: "Entendieron el producto en una reunión y nos entregaron una web que convierte mejor.",
  },
  {
    name: "Javier L.",
    role: "Fundador · Estudio Norte",
    text: "El proceso fue claro desde el primer día. Sin sorpresas y con entregas reales.",
  },
  {
    name: "Andrea P.",
    role: "Operations Lead",
    text: "El panel interno nos ahorra horas cada semana. La señal, siempre estable.",
  },
  {
    name: "Carlos M.",
    role: "Producto digital",
    text: "Nos acompañaron después del lanzamiento. Eso marca la diferencia.",
  },
];

export const faqs = [
  {
    q: "¿Cuánto tarda un proyecto con Kinetra?",
    a: "De 4 semanas (landing) a 8-12 semanas (aplicaciones completas). Las fechas se estiman desde el diagnóstico.",
  },
  {
    q: "¿Necesito conocimientos técnicos?",
    a: "No. Nosotros nos encargamos de diseño, desarrollo, pruebas y entrega; tú solo validas los resultados.",
  },
  {
    q: "¿Qué incluye el soporte técnico?",
    a: "Actualizaciones, corrección de incidencias y optimizaciones de rendimiento mediante tickets por email.",
  },
  {
    q: "¿Y si aún no tengo clara la idea?",
    a: "El diagnóstico es el primer paso del proceso: definimos juntos el alcance antes de empezar a construir.",
  },
  {
    q: "¿Puedo pagar por etapas?",
    a: "Sí. El contrato se estructura en hitos con pagos aprobados en cada entrega.",
  },
  {
    q: "¿Dónde puedo ver ejemplos de trabajo?",
    a: "En CH 05 · Proyectos y en CH 03 · Webs, con propuestas navegables de sitios completos.",
  },
];
