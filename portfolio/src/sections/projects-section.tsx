"use client";
import { useRef, useState } from "react";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import { projects } from "@/data/projects";
import { ProjectArt } from "@/components/project-art";

export function ProjectsSection() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, select] = useState(projects[0]);
  const [filter, setFilter] = useState("All");
  const visible = projects.filter(
    (_, i) => filter === "All" || (filter === "AI / ML" ? i < 3 : i >= 3),
  );
  return (
    <section id="projects" className="wrap block">
      <div className="heading">
        <h2>
          Selected projects<span>.</span>
        </h2>
        <div className="filters">
          {["All", "AI / ML", "Systems"].map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="works">
        {visible.map((p) => (
          <article key={p.name} className={p.repo ? "featured" : "row"}>
            {p.repo && <ProjectArt art={p.art} />}
            <div>
              <small>{p.category}</small>
              <h3>
                <button
                  aria-haspopup="dialog"
                  onClick={() => {
                    select(p);
                    dialog.current?.showModal();
                  }}
                >
                  {p.name}
                  <FiArrowUpRight />
                </button>
              </h3>
            </div>
            <p>{p.summary}</p>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="project-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="detail">
          <button
            className="close"
            aria-label="Close project"
            onClick={() => dialog.current?.close()}
          >
            <FiX />
          </button>
          <small>{current.category}</small>
          <h2 id="project-title">{current.name}</h2>
          <p>{current.problem}</p>
          <h3>Approach</h3>
          <p>{current.approach}</p>
          <h3>Outcome</h3>
          <p>{current.result}</p>
          <ul className="tags">
            {current.stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {current.repo && (
            <a
              className="pill"
              href={"https://github.com/Akhils696/" + current.repo}
            >
              View on GitHub <FiArrowUpRight />
            </a>
          )}
        </div>
      </dialog>
    </section>
  );
}
