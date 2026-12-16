import LegalDocument from "../components/tv/channels/LegalDocument";

/* Términos y condiciones — contenido informativo.
   Revisar con asesoría legal antes de publicar. */

const sections = [
  {
    id: "uso-del-sitio",
    title: "Uso del sitio",
    paragraphs: [
      "Este sitio es la carta de presentación de Kinetra y funciona como una televisión: cada sección es un canal. Al navegar aceptás estas condiciones y el tratamiento de la información descrito en la Política de privacidad.",
    ],
    bullets: [
      "No está permitido usar el sitio para actividades ilícitas o que afecten su funcionamiento.",
      "El contenido se ofrece con fines informativos y comerciales.",
    ],
  },
  {
    id: "servicios-alcance",
    title: "Servicios y alcance",
    paragraphs: [
      "Kinetra diseña y desarrolla software a medida, landing pages y consultoría tecnológica. Los alcances, entregables y plazos de cada proyecto se acuerdan por escrito en una propuesta o contrato.",
      "La información de este sitio no constituye una oferta vinculante ni garantiza disponibilidad, precios o resultados específicos.",
    ],
  },
  {
    id: "propiedad-intelectual",
    title: "Propiedad intelectual",
    paragraphs: [
      "La marca, el diseño, los textos, el código y los recursos visuales del sitio pertenecen a Kinetra o se usan con licencia. No pueden reproducirse ni distribuirse sin autorización previa.",
      "Los trabajos entregados a clientes se rigen por lo pactado en cada contrato.",
    ],
  },
  {
    id: "cotizaciones-pagos",
    title: "Cotizaciones y pagos",
    paragraphs: [
      "Las cotizaciones tienen vigencia limitada y pueden variar si cambia el alcance del proyecto.",
    ],
    bullets: [
      "Los anticipos reservan el turno de trabajo.",
      "Los pagos se realizan según el calendario acordado en la propuesta.",
      "Los impuestos aplicables corren por cuenta del cliente salvo indicación contraria.",
    ],
  },
  {
    id: "responsabilidad",
    title: "Responsabilidad",
    paragraphs: [
      "Trabajamos para mantener el sitio disponible y actualizado, pero no garantizamos que funcione sin interrupciones o errores.",
      "Kinetra no será responsable por daños indirectos derivados del uso del sitio o de la imposibilidad de acceder a él.",
    ],
  },
  {
    id: "cambios",
    title: "Cambios en los términos",
    paragraphs: [
      "Podemos actualizar estos términos cuando cambien nuestros servicios o la normativa aplicable. La versión vigente será siempre la publicada en esta página.",
      "Si tenés dudas, escribinos desde el canal de contacto.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalDocument
      eyebrow="[ DOC · TÉRMINOS ]"
      title="Términos y condiciones"
      lead="Las reglas de uso del sitio, los servicios y los contenidos de Kinetra."
      updated="diciembre 2026"
      sections={sections}
      sibling={{ label: "/privacidad", to: "/privacidad" }}
    />
  );
}
