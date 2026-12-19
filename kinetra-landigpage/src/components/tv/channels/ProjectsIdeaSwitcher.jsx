/* TEMPORAL: selector de prueba para comparar ideas de CH 05.
   Remover este componente cuando se elija la versión definitiva. */

const IDEAS = [
  { id: 1, label: "[ IDEA 01 · IFRAME ]" },
  { id: 2, label: "[ IDEA 02 · PREVIEW + TOGGLE ]" },
  { id: 3, label: "[ IDEA 03 · SINTONIZACIÓN CRT ]" },
  { id: 4, label: "[ IDEA 04 · PC / MOV ]" },
  { id: 5, label: "[ IDEA 05 · CARDS COMPACTAS ]" },
];

export default function ProjectsIdeaSwitcher({ value, onChange }) {
  return (
    <div
      className="tv-project-ideas"
      role="group"
      aria-label="Selector temporal de ideas de proyectos"
    >
      <span className="tv-project-ideas__label">MODO DE PRUEBA</span>
      <div className="tv-project-ideas__options">
        {IDEAS.map((idea) => (
          <button
            key={idea.id}
            type="button"
            className={`tv-project-ideas__btn ${value === idea.id ? "is-active" : ""}`}
            aria-pressed={value === idea.id}
            onClick={() => onChange(idea.id)}
          >
            {idea.label}
          </button>
        ))}
      </div>
    </div>
  );
}
