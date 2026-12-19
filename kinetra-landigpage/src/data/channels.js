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
  { id: 2, code: "CH 03", name: "WEBS", path: "/webs", navLabel: "Nosotros" },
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
    text: "Sitios web personalizados que fortalecen tu presencia digital, reflejan la identidad de tu marca y conectan con tus clientes.",
    tag: "--Dale a tu negocio la presencia online que necesita para destacar, generar confianza y convertir visitantes en potenciales clientes",
  },
  {
    index: "02",
    title: "Aplicaciones Móviles de Alto Impacto",
    text: "Llevamos tu negocio al bolsillo de tus clientes con aplicaciones móviles modernas, intuitivas y diseñadas para ofrecer una experiencia única.",
    tag: "--Transformamos tus ideas en aplicaciones móviles funcionales, atractivas y adaptadas a las necesidades de tu negocio",
  },
  {
    index: "03",
    title: "Sistemas de E-commerce",
    text: "Llevamos tu tienda al mundo digital , diseñada para mostrar tus productos y facilitar cada compra. Ampliá las oportunidades de tu negocio con una tienda online personalizada y preparada para acompañar tu crecimiento.",
    tag: "--Tus clientes pueden descubrir productos, realizar pedidos y comprar de forma sencilla",
  },
  {
    index: "04",
    title: "Oficinas Virtuales",
    text: "Centralizá la gestión de tu negocio en un solo lugar. Organizá tareas, información y procesos desde una plataforma adaptada a tu equipo en espacios de trabajo digitales que facilitan la organización, la colaboración y la administración de tu negocio. ",
    tag: "--Simplificá el trabajo diario de tu empresa con una oficina virtual que conecta a tu equipo, organiza la información y optimiza tus procesos",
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
    title: "Reunión inicial",
    text: "Comenzamos con una reunión para conocer tu proyecto, escuchar tus ideas y comprender qué querés lograr. Conversamos sobre tu negocio, tus objetivos y las expectativas que tenés para la solución digital",
    tag: "Tu participación: Nos compartís tu idea, tus necesidades y las referencias que consideres importantes",
  },
  {
    num: "02",
    title: "Análisis de necesidades",
    text: "Analizamos la información recopilada, identificamos las funcionalidades necesarias y evaluamos las posibles soluciones. Definimos las prioridades y el alcance inicial para que el proyecto responda a necesidades concretas",
    tag: "Tu participación: Revisamos juntos los requisitos y aclaramos cualquier duda antes de avanzar",
  },
  {
    num: "03",
    title: "Propuesta y presupuesto",
    text: "Preparamos una propuesta de trabajo que incluye el alcance del proyecto, las funcionalidades previstas, las etapas de desarrollo, los plazos estimados y el presupuesto. También establecemos las condiciones de entrega y los servicios incluidos",
    tag: "Tu participación: Recibís la propuesta, podés plantear modificaciones y decidís si el plan se ajusta a tus expectativas. Comenzamos una vez aprobado",
  },
  {
    num: "04",
    title: "Planificación del proyecto",
    text: "Con la propuesta aprobada, organizamos las tareas, los recursos y las prioridades. Establecemos los hitos de desarrollo y los momentos de revisión para mantener un seguimiento claro del trabajo",
    tag: "Tu participación: Conocés el plan de ejecución y acordamos cómo nos comunicaremos durante el proyecto",
  },
  {
    num: "05",
    title: "Diseño de la solución",
    text: "Definimos la estructura, las pantallas, la navegación y la experiencia de usuario. Preparamos diseños o prototipos, según el tipo de proyecto, buscando una solución funcional y alineada con la identidad de tu negocio",
    tag: "Tu participación: Revisás la propuesta visual, compartís tus comentarios y aprobás el diseño antes de continuar",
  },
  {
    num: "06",
    title: "Desarrollo y seguimiento",
    text: "Transformamos el diseño aprobado en una solución funcional mediante el desarrollo de las características acordadas. Organizamos el trabajo en avances que permiten revisar las funcionalidades y detectar ajustes oportunamente",
    tag: "Tu participación: Recibís actualizaciones del progreso, podés consultar dudas y participar en las revisiones acordadas",
  },
  {
    num: "07",
    title: "Pruebas y validación",
    text: "Realizamos pruebas de funcionamiento, navegación, adaptación a dispositivos y demás aspectos relevantes del proyecto. Corregimos errores identificados y verificamos que las funcionalidades cumplan los requisitos acordados",
    tag: "Tu participación: Probás la solución, compartís tus observaciones y validamos juntos los resultados antes del lanzamiento.",
  },
  {
    num: "08",
    title: "Lanzamiento y entrega",
    text: "Preparamos la puesta en marcha de la solución, realizamos las configuraciones necesarias y hacemos una verificación final. Entregamos los accesos y la documentación o indicaciones de uso que correspondan al proyecto",
    tag: "Tu participación: Revisás la versión final y recibís la orientación necesaria para comenzar a utilizarla",
  },
  {
    num: "09",
    title: "Soporte y evolución",
    text: "Después de la entrega, podemos acompañarte con tareas de mantenimiento, resolución de incidencias, mejoras y nuevas funcionalidades, de acuerdo con el servicio de soporte contratado",
    tag: "Tu participación: Podés solicitar asistencia o plantear nuevas necesidades para seguir evolucionando tu solución",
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
    a: "Los tiempos de desarrollo varían según las características, funcionalidades y complejidad de cada proyecto, ya que cada proyecto es único y requiere una planificación adaptada a sus necesidades. Durante la etapa de planificación, analizamos tus necesidades y acordamos un cronograma de trabajo con plazos estimados y objetivos claros.",
  },
  {
    q: "¿Necesito conocimientos técnicos?",
    a: "No. Nosotros nos encargamos de diseño, desarrollo, pruebas y entrega; tú solo validas los resultados.",
  },
  {
    q: "¿Qué incluye el soporte técnico?",
    a: "Actualizaciones, corrección de incidencias y optimizaciones de rendimiento, mediante comunicación frecuente y reuniones con el cliente.",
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
    a: "En CH 05 · Proyectos y en CH 02 · Webs, con propuestas navegables de sitios completos.",
  },
];
