import { experiments } from "@/data/engineering";
import { MotionBoard } from "./motion-board";
export function Experiments() {
  return (
    <section className="notebook" id="experiments">
      <small className="chapter">02 / Engineering notebook</small>
      <h3>Prototypes &amp; experiments</h3>
      <p>Smaller builds, course work and designs I’m still testing.</p>
      <MotionBoard />
      {experiments.map(({ area, studies }, i) => (
        <details key={area} open={i === 0}>
          <summary>
            <b aria-hidden="true">0{i + 1}</b>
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
