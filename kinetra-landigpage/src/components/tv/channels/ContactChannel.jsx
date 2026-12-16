import { useState } from "react";
import { Link } from "react-router-dom";
import LogoKinetra from "../../../assets/emblema_K_transparente.png";
import {
  buildWhatsAppUrl,
  sendContactEmail,
} from "../../../utils/contactLinks";

/* CH 08 — CONTACTO (Email vía Web3Forms / WhatsApp) */

const CHANNEL_COPY = {
  email: "Respondemos en 24-48h. Sin compromiso y sin spam.",
  whatsapp: "Conexión directa en horario laboral.",
};

const WHATSAPP_NUMBER = import.meta.env.VITE_KINETRA_WHATSAPP?.trim();
const CONTACT_EMAIL = import.meta.env.VITE_KINETRA_EMAIL?.trim();
const WEB3FORMS_KEY = import.meta.env.VITE_KINETRA_WEB3FORMS_KEY?.trim();

const warnMissingChannelConfig = (name) => {
  window.console.warn(
    `[CH 08] Falta la variable de entorno ${name}. Revisá tu archivo .env.`,
  );
};

export default function ContactChannel() {
  const [channel, setChannel] = useState("email");
  const [fields, setFields] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const update = (key) => (event) =>
    setFields((prev) => ({ ...prev, [key]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setError("");

    if (channel === "whatsapp") {
      if (!WHATSAPP_NUMBER) {
        warnMissingChannelConfig("VITE_KINETRA_WHATSAPP");
        setError("El canal de WhatsApp no está configurado.");
        return;
      }

      const url = buildWhatsAppUrl({
        phone: WHATSAPP_NUMBER,
        name: fields.name,
        message: fields.message,
      });
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    if (!WEB3FORMS_KEY) {
      warnMissingChannelConfig("VITE_KINETRA_WEB3FORMS_KEY");
      setError("El canal de email no está configurado.");
      return;
    }

    setSending(true);

    try {
      await sendContactEmail({
        accessKey: WEB3FORMS_KEY,
        name: fields.name,
        email: fields.email,
        message: fields.message,
      });

      setFields((prev) => ({ ...prev, message: "" }));
      setSent(true);
    } catch (err) {
      window.console.error("[CH 08] Web3Forms:", err);
      setError(
        "No pudimos enviar el mensaje. Revisá tu conexión e intentá de nuevo.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="tv-channel tv-channel--contact">
      <p className="tv-eyebrow">[ CH 08 · SINTONIZAR PROYECTO ]</p>
      <h2 className="tv-headline tv-headline--sm">Cuéntanos qué necesitas</h2>
      <p className="tv-lead">{CHANNEL_COPY[channel]}</p>

      {sent ? (
        <div className="tv-sent" role="status">
          <span className="tv-sent__icon" aria-hidden="true">
            ✓
          </span>
          <h3>¡Señal recibida!</h3>
          <p>
            Hemos registrado tu mensaje. Te responderemos en las próximas
            24-48h.
          </p>
          <button
            type="button"
            className="tv-btn tv-btn--ghost"
            onClick={() => setSent(false)}
          >
            Enviar otro mensaje
          </button>
        </div>
      ) : (
        <>
          <div
            className="tv-channel-switch"
            role="tablist"
            aria-label="Canal de contacto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={channel === "email"}
              aria-controls="tv-contact-form"
              className="tv-channel-switch__btn"
              onClick={() => {
                setChannel("email");
                setError("");
              }}
            >
              [ VÍA EMAIL ]
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={channel === "whatsapp"}
              aria-controls="tv-contact-form"
              className="tv-channel-switch__btn"
              onClick={() => {
                setChannel("whatsapp");
                setError("");
              }}
            >
              [ VÍA WHATSAPP ]
            </button>
          </div>

          <form id="tv-contact-form" className="tv-form" onSubmit={submit}>
            <label
              className={`tv-field${channel === "whatsapp" ? " tv-field--wide" : ""}`}
            >
              <span>Tu nombre</span>
              <input
                type="text"
                required
                placeholder="Ana García"
                value={fields.name}
                onChange={update("name")}
              />
            </label>
            {channel === "email" && (
              <label className="tv-field">
                <span>Email</span>
                <input
                  type="email"
                  required
                  placeholder="tuemail@ejemplo.com"
                  value={fields.email}
                  onChange={update("email")}
                />
              </label>
            )}
            <label className="tv-field tv-field--wide">
              <span>Mensaje</span>
              <textarea
                required
                rows="3"
                placeholder="Cuéntanos sobre tu proyecto, plazos y objetivos..."
                value={fields.message}
                onChange={update("message")}
              />
            </label>
            {error && (
              <p className="tv-form__error" role="alert">
                {error}{" "}
                {channel === "email" && CONTACT_EMAIL && (
                  <a
                    className="tv-form__error-link"
                    href={buildMailtoUrl({
                      to: CONTACT_EMAIL,
                      name: fields.name,
                      email: fields.email,
                      message: fields.message,
                    })}
                  >
                    Abrir borrador en tu correo
                  </a>
                )}
              </p>
            )}
            <button
              type="submit"
              className="tv-btn tv-btn--primary tv-form__submit"
              disabled={sending}
            >
              {sending
                ? "Transmitiendo..."
                : channel === "email"
                  ? "Enviar transmisión"
                  : "Iniciar chat en WhatsApp"}
            </button>
          </form>
        </>
      )}

      <nav className="tv-footer-links" aria-label="Documentos legales">
        <Link to="/terminos" className="tv-legal-link">
          /terminos
        </Link>
        <Link to="/privacidad" className="tv-legal-link">
          /privacidad
        </Link>
      </nav>

      <div
        className="tv-signal"
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "10px",
          right: "10px",
        }}
      >
        <img
          src={LogoKinetra}
          alt="kinetra-logo"
          style={{
            width: "130px",
            height: "auto",
          }}
        />
      </div>
    </section>
  );
}
