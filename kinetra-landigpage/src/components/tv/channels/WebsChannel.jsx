import { kinetraBenefits, businessBenefits } from "../../../data/portfolio";
import LogoKinetra from "../../../assets/emblema_K_transparente.png";

export default function WebsChannel() {
  return (
    <section className="tv-channel tv-channel--webs">
      <p className="tv-eyebrow">[ CH 03 · NOSOTROS ]</p>

      <h2 className="tv-headline tv-headline--sm">
        ¿Por qué elegir a Kinetra?
      </h2>

      <p className="tv-lead">
        Más que desarrollar software, buscamos entender tus ideas y convertirlas
        en soluciones digitales. Cada proyecto recibe una atención
        personalizada, con comunicación clara y un enfoque adaptado a tus
        objetivos.
      </p>

      <ul className="tv-web-list">
        {kinetraBenefits.map((benefit) => (
          <li key={benefit.id} className="tv-web">
            <span className="tv-web__index">{benefit.id}</span>

            <div className="tv-web__body">
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>

            <code className="tv-web__tag">{benefit.tag}</code>
          </li>
        ))}
      </ul>

      <h2
        className="tv-headline tv-headline--sm"
        style={{ marginTop: "2.5rem" }}
      >
        Impulsá tu negocio con soluciones digitales
      </h2>

      <p className="tv-lead">
        La tecnología puede ayudarte a simplificar procesos, optimizar recursos
        y mejorar la experiencia de tus clientes. Descubrí cómo una solución a
        medida puede aportar valor a tu negocio.
      </p>

      <ul className="tv-web-list">
        {businessBenefits.map((benefit) => (
          <li key={benefit.id} className="tv-web">
            <span className="tv-web__index">{benefit.id}</span>

            <div className="tv-web__body">
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>

            <code className="tv-web__tag">{benefit.tag}</code>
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
          alt=""
          style={{
            width: "130px",
            height: "auto",
          }}
        />
      </div>
    </section>
  );
}
