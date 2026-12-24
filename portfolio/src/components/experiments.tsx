import { experiments } from "@/data/engineering";
export function Experiments() {
  return (
    <section className="notebook" id="experiments">
      <small>Engineering notebook</small>
      <h3>Prototypes &amp; experiments</h3>
      <p>Smaller builds, course work and designs I’m still testing.</p>
      {experiments.map(({ area, studies }, i) => (
        <details key={area} open={i === 0}>
          <summary>
            {area}
            <span>{String(studies.length).padStart(2, "0")}</span>
          </summary>
          <ul>
            {studies.map(([title, stage, body]) => (
              <li key={title}>
                <small>{stage}</small>
                <h4>{title}</h4>
                <p>{body}</p>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </section>
  );
}
