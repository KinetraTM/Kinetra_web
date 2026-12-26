/* Configuración centralizada del recorrido interactivo (guía de Kinetra TV).
   Cada paso apunta a un elemento real mediante `data-tour` o un selector CSS,
   indica su ruta (si vive en otro canal) y la posición preferida del pop-up. */

export const ONBOARDING_STORAGE_KEY = 'kinetra.onboarding.v1';

export const TOUR_STEPS = [
  {
    id: 'pantalla',
    title: 'La pantalla de Kinetra',
    description:
      'Cada sección de la web se emite aquí como un canal de televisión. El contenido cambia según el canal sintonizado.',
    target: '.tv-screen__content .tv-headline',
    path: null,
    placement: 'bottom',
  },
  {
    id: 'canales',
    title: 'Botonera de canales',
    description:
      'Desde esta botonera cambias de sección: Servicios, Nosotros, Proceso, Proyectos, Testimonios, FAQ y Contacto.',
    mobileDescription:
      'Toca CANALES para abrir la botonera y cambiar de sección: Servicios, Nosotros, Proceso, Proyectos, Testimonios, FAQ y Contacto.',
    target: {
      desktop: '[data-tour="nav"]',
      mobile: '[data-tour="remote-toggle"]',
    },
    path: null,
    placement: { desktop: 'left', mobile: 'top' },
  },
  {
    id: 'canal',
    title: 'Cambiar de canal',
    description:
      'Usa CH↑ y CH↓ para recorrer los canales en orden. La perilla superior indica el canal actual y las teclas ↑ ↓ o 1–8 también funcionan.',
    mobileDescription:
      'Usa CH− y CH+ para recorrer los canales en orden, o las teclas ↑ ↓ y 1–8 en el teclado.',
    target: {
      desktop: '[data-tour="channel-controls"]',
      mobile: '[data-tour="bar-channel"]',
    },
    path: null,
    placement: { desktop: 'left', mobile: 'top' },
  },
  {
    id: 'volumen',
    title: 'Volumen del televisor',
    description:
      'Ajusta el volumen con VOL↑ y VOL↓. El nivel aparece en pantalla y regula los sonidos de la interfaz.',
    mobileDescription:
      'Ajusta el volumen con VOL− y VOL+. El nivel aparece en pantalla y regula los sonidos de la interfaz.',
    target: {
      desktop: '[data-tour="volume-controls"]',
      mobile: '[data-tour="bar-volume"]',
    },
    path: null,
    placement: { desktop: 'left', mobile: 'top' },
  },
  {
    id: 'power',
    title: 'Encendido',
    description:
      'POWER enciende o apaga el televisor. Al volver a encenderlo, la TV sintoniza el CH 01 · Inicio.',
    target: {
      desktop: '[data-tour="power"]',
      mobile: '[data-tour="bar-power"]',
    },
    path: null,
    placement: { desktop: 'left', mobile: 'top' },
  },
  {
    id: 'guia',
    title: 'Guía de ayuda',
    description:
      'Pulsa GUÍA cuando quieras para volver a ver este recorrido.',
    mobileDescription:
      'Abre CANALES y pulsa GUÍA para repetir este recorrido cuando quieras.',
    target: {
      desktop: '[data-tour="help"]',
      mobile: '[data-tour="remote-toggle"]',
    },
    path: null,
    placement: { desktop: 'left', mobile: 'top' },
  },
  {
    id: 'proyecto',
    title: 'Sintonizar proyecto',
    description:
      'El botón principal te lleva al canal de contacto para contarnos tu proyecto.',
    target: '[data-tour="cta-contact"]',
    path: '/',
    placement: 'bottom',
  },
  {
    id: 'formulario',
    title: 'Canal de contacto',
    description:
      'Completa el formulario o cambia a WhatsApp para enviarnos tu mensaje. Respondemos en 24–48 h.',
    target: '[data-tour="contact-form"]',
    path: '/contacto',
    placement: 'auto',
  },
];
