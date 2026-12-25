"use client";
import { Experiments } from "@/components/experiments";
import { useRef, useState } from "react";
import { FiArrowUpRight, FiX, FiGithub, FiPlus, FiMinus } from "react-icons/fi";
import { projects, type Project } from "@/data/projects";
import { ProjectGallery, Still } from "@/components/project-gallery";

const github = "https://github.com/Akhils696/";
function Source({ project }: { project: Project }) {
  return project.repo ? (
    <a
      className="source"
      href={github + project.repo}
      aria-label={project.name + " on GitHub"}
    >
      <FiGithub />
      GitHub
    </a>
  ) : null;
}

export function ProjectsSection() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, select] = useState(projects[0]);
  const [filter, setFilter] = useState("All");
  const [expanded, expand] = useState(false);
  const visible = projects
    .filter((p) => filter === "All" || p.group === filter)
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  const list = expanded || filter !== "All" ? visible : visible.slice(0, 6);
  return (
    <section id="projects" className="wrap block">
      <small className="chapter">01 / Portfolio</small>
      <div className="heading">
        <h2>
          Selected projects<span>.</span>
        </h2>
        <div className="filters">
          {["All", "AI / ML", "Systems"].map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f);
                expand(false);
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div id="work-list" className="works" key={filter}>
        {list.map((p) => (
          <article key={p.name} className={p.featured ? "featured" : "row"}>
            {p.images && (
              <div className={"frame " + p.images[0][0]}>
                {p.featured && (
                  <div className="browser-bar" aria-hidden="true">
                    <i />
                    {p.name}
                  </div>
                )}
                <Still image={p.images[0]} />
                {p.featured && p.images[1] && (
                  <div className="second-view" aria-hidden="true">
                    <Still image={p.images[1]} />
                  </div>
                )}
              </div>
            )}
            <div className="title">
              <small>{p.category}</small>
              <h3>
                <button
                  aria-haspopup="dialog"
                  onClick={() => {
                    select(p);
                    dialog.current?.showModal();
                    dialog.current?.scrollTo(0, 0);
                  }}
                >
                  {p.name}
                  <FiArrowUpRight />
                </button>
              </h3>
            </div>
            <p>{p.summary}</p>
            <div className="meta">
              <span>
                {p.stack.slice(0, 3).map((tool) => (
                  <em key={tool}>{tool}</em>
                ))}
              </span>
              {p.featured && (
                <strong aria-hidden="true">
                  View case study <FiArrowUpRight />
                </strong>
              )}
              {p.demo && (
                <a className="source" href={p.demo}>
                  Data demo <FiArrowUpRight />
                </a>
              )}
              <Source project={p} />
            </div>
          </article>
        ))}
      </div>
      {filter === "All" && (
        <button
          aria-expanded={expanded}
          aria-controls="work-list"
          className="pill outline more"
          onClick={() => expand(!expanded)}
        >
          {expanded ? (
            <>
              Show fewer <FiMinus />
            </>
          ) : (
            <>
              All {projects.length} projects <FiPlus />
            </>
          )}
        </button>
      )}
      <Experiments />
      <details className="archive">
        <summary>Earlier work &amp; practice</summary>
        <a href={github + "HACTIVATORS"}>
          Drone camera and GPS simulation · Flask & OpenCV <FiGithub />
        </a>
        <a href="https://akhils696.github.io/HACTIVATORS/">
          Static preview · camera and sensor feeds offline <FiArrowUpRight />
        </a>
        <a href={github + "Time-Table-Management-System"}>
          Timetable management · Python & Tkinter <FiGithub />
        </a>
        <a href={github + "Leet-Code"}>
          Algorithm practice · Python <FiGithub />
        </a>
        <a href={github + "tic-tac-toe-python"}>
          Tic-tac-toe · Python <FiGithub />
        </a>
      </details>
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
          <Source project={current} />
          {current.demo && (
            <a
              className="source open-demo"
              href={current.demo}
              onClick={() => dialog.current?.close()}
            >
              Open data demo <FiArrowUpRight />
            </a>
          )}
          {current.images && (
            <ProjectGallery key={current.name} images={current.images} />
          )}
          {current.credit && (
            <a className="textlink" href={current.credit}>
              Original research implementation <FiArrowUpRight />
            </a>
          )}
          <h3>Problem</h3>
          <p>{current.problem}</p>
          {current.flow && (
            <ol className="workflow" aria-label="Processing steps">
              {current.flow.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          )}
          <h3>Approach</h3>
          <p>{current.approach}</p>
          <h3>Outcome</h3>
          <p>{current.result}</p>
          {current.note && (
            <>
              <h3>Engineering notes</h3>
              <p>{current.note}</p>
            </>
          )}
          <ul className="tags">
            {current.stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {current.sources && (
            <div className="evidence">
              {current.sources.map(([label, path]) => (
                <a
                  key={path}
                  className="source"
                  href={github + current.repo + "/blob/main/" + path}
                >
                  {label}
                  <FiArrowUpRight />
                </a>
              ))}
            </div>
          )}
        </div>
      </dialog>
    </section>
  );
}
