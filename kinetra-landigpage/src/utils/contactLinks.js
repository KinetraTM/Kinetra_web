export function buildWhatsAppUrl({ phone, name, message }) {
  const cleanPhone = String(phone || "").replace(/\D/g, "");
  if (!cleanPhone) {
    throw new Error("Falta el número de WhatsApp de destino.");
  }

  const safeName = (name || "").trim();
  const safeMessage = (message || "").trim();
  const greeting = safeName
    ? `Hola Kinetra, soy ${safeName}.`
    : "Hola Kinetra.";
  const body = safeMessage ? `${greeting}\n\n${safeMessage}` : greeting;

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(body)}`;
}

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export async function sendContactEmail({ accessKey, name, email, message }) {
  if (!accessKey) {
    throw new Error("Falta la access key de Web3Forms.");
  }

  const safeName = (name || "").trim();
  const safeEmail = (email || "").trim();
  const safeMessage = (message || "").trim();

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `Consulta web - ${safeName || "Kinetra"}`,
      from_name: "Kinetra Landing",
      name: safeName,
      email: safeEmail,
      replyto: safeEmail,
      message: safeMessage,
      botcheck: "",
    }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok || !data?.success) {
    throw new Error(data?.message || `Web3Forms HTTP ${response.status}`);
  }

  return data;
}
