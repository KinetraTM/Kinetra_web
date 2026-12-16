import LegalDocument from "../Components/tv/channels/LegalDocument";

/* Política de privacidad — contenido informativo.
   Revisar con asesoría legal antes de publicar. */

const sections = [
  {
    id: "responsable",
    title: "Responsable del tratamiento",
    paragraphs: [
      "Kinetra es responsable de los datos personales que recibimos a través de este sitio. Podés contactarnos por cualquier consulta relacionada con tu información.",
    ],
  },
  {
    id: "datos",
    title: "Datos que recopilamos",
    paragraphs: [
      "Recopilamos únicamente los datos que nos compartís de forma voluntaria:",
    ],
    bullets: [
      "Nombre y dirección de email.",
      "El contenido del mensaje que enviás desde el formulario.",
      "Datos técnicos mínimos de navegación necesarios para el funcionamiento del sitio.",
    ],
  },
  {
    id: "finalidad",
    title: "Finalidad y base legal",
    paragraphs: [
      "Usamos tus datos para responder tu consulta, preparar cotizaciones y mantener la comunicación vinculada al proyecto.",
      "El tratamiento se basa en tu consentimiento al enviar el formulario y en el interés legítimo de responder consultas comerciales.",
    ],
  },
  {
    id: "conservacion",
    title: "Conservación",
    paragraphs: [
      "Conservamos los datos el tiempo necesario para atender la consulta y, si avanza un proyecto, durante la relación comercial y los plazos legales aplicables. Luego se eliminan o anonimizan.",
    ],
  },
  {
    id: "terceros",
    title: "Terceros y transferencias",
    paragraphs: [
      "No vendemos datos personales. Podemos compartirlos con proveedores tecnológicos que prestan servicios de hosting, email o analítica, únicamente para operar el sitio y bajo obligaciones de confidencialidad.",
      "Si el proveedor opera fuera de tu jurisdicción, aplicamos las garantías que exija la normativa correspondiente.",
    ],
  },
  {
    id: "derechos",
    title: "Tus derechos",
    paragraphs: [
      "Podés solicitar acceso, rectificación, actualización o eliminación de tus datos, así como retirar tu consentimiento.",
    ],
    bullets: [
      "Escribinos desde el formulario de contacto indicando tu solicitud.",
      "Responderemos en los plazos que establezca la ley aplicable.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies y almacenamiento local",
    paragraphs: [
      "El sitio puede usar almacenamiento local para recordar preferencias, como el consentimiento de cookies o el estado de la televisión. No usamos cookies publicitarias de terceros.",
      "Podés limpiar estos datos desde la configuración de tu navegador en cualquier momento.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalDocument
      eyebrow="[ DOC · PRIVACIDAD ]"
      title="Política de privacidad"
      lead="Qué datos tratamos, para qué los usamos y cómo podés ejercer tus derechos."
      updated="diciembre 2026"
      sections={sections}
      sibling={{ label: "/terminos", to: "/terminos" }}
    />
  );
}
