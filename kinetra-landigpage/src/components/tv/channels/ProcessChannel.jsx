import { processSteps } from "../../../data/channels";
import LogoKinetra from "../../../assets/emblema_K_transparente.png";

/* CH 04 — PROCESO: secuencia de emisión, paso a paso. */

export default function ProcessChannel() {
  return (
    <section className="tv-channel tv-channel--process">
      <p className="tv-eyebrow">[ CH 04 · PROCESO ]</p>
      <h2 className="tv-headline tv-headline --sm">
        Nuestro proceso de desarrollo 🧑🏻‍💻
      </h2>
      <p className="tv-lead">
        Seguimos un proceso de trabajo organizado y transparente, acompañándote
        desde la primera idea hasta la entrega final de tu proyecto.
      </p>
      <p>
        Cada proyecto comienza escuchando tus necesidades. Trabajamos junto a
        vos mediante un proceso organizado y transparente, donde participás en
        las decisiones importantes y conocés el avance de tu proyecto en cada
        etapa.
      </p>

      <h3 className="tv-subheadline">Nuestro Plan de trabajo</h3>

      <ol className="tv-process">
        {processSteps.map((step) => (
          <li key={step.num} className="tv-process-step">
            <span className="tv-process-step__num">{step.num}</span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
            <code className="tv-service__tag">{step.tag}</code>
          </li>
        ))}
      </ol>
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
