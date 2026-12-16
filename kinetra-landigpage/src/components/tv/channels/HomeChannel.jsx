import { Link } from "react-router-dom";
import LogoKinetra from "../../../Assets/emblema_K_transparente.png";

/* CH 01 — INICIO */

export default function HomeChannel() {
  return (
    <section className="tv-channel tv-channel--home">
      <p className="tv-eyebrow">[ KINETRA · EMISIÓN PRINCIPAL ]</p>
      <h1 className="tv-headline">
        Software a medida que <span>digitaliza</span> y crece tu negocio
      </h1>
      <p className="tv-lead">
        Ayudamos a startups, emprendedores y empresas a transformar sus ideas en
        soluciones tecnológicas. Desarrollamos plataformas digitales,
        aplicaciones móviles, sistemas de gestión y automatizaciones
        personalizadas.
      </p>

      <div className="tv-actions">
        <Link to="/contacto" className="tv-btn tv-btn--primary">
          Sintonizar Proyecto
        </Link>
        <Link to="/servicios" className="tv-btn tv-btn--ghost">
          Ver servicios
        </Link>
      </div>

      <div className="tv-proof">
        <span className="tv-proof__dot" aria-hidden="true" />
        <strong>Tecnología que genera resultados</strong> · desde la idea hasta
        la implementación
      </div>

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
