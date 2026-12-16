import { services } from "../../../data/channels";
import LogoKinetra from "../../../assets/emblema_K_transparente.png";

/* CH 02 — SERVICIOS */

export default function ServicesChannel() {
  return (
    <section className="tv-channel tv-channel--services">
      <p className="tv-eyebrow">[ CH 02 · SERVICIOS ]</p>
      <h2 className="tv-headline tv-headline--sm">
        Lo que podemos construir juntos
      </h2>
      <p className="tv-lead">
        Tres áreas de especialización, un mismo objetivo: crear tecnología útil,
        escalable y enfocada en resolver problemas.
      </p>

      <ul className="tv-services">
        {services.map((service) => (
          <li key={service.index} className="tv-service">
            <span className="tv-service__index">{service.index}</span>
            <div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </div>
            <code className="tv-service__tag">{service.tag}</code>
          </li>
        ))}
      </ul>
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
