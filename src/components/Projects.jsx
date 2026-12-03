import "@/App.css";
import { ArrowUpRight, Check, Code2, X } from "lucide-react";
import Reveal from "./Reveal";
import Heading from "./Heading";
import { profile, projects } from "@/data/profile";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { GithubIcon } from "./icons";

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const shown = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter(
            (p) => p.tags.includes(filter) || p.category === filter,
          ),
    [filter],
  );
  return (
    <>
      <section
        id="projects"
        className="wrap section"
        data-testid="projects-section"
      >
        <Reveal>
          <div className="project-intro">
            <Heading
              eyebrow="03 / Selected work"
              title="Selected project work."
              copy="A collection of applications built across frontend, backend and cloud."
            />
            <a
              className="text-link"
              href={profile.github}
              data-testid="projects-github-link"
              target="_blank"
            >
              View GitHub <ArrowUpRight size={15} />
            </a>
          </div>
        </Reveal>
        <div className="filter-row">
          {["All", "Java", "Spring Boot", "React", "Cloud", "Node.js"].map(
            (f) => (
              <button
                className={filter === f ? "active" : ""}
                key={f}
                onClick={() => setFilter(f)}
                data-testid={`project-filter-${f.toLowerCase().replaceAll(" ", "-")}`}
              >
                {f}
              </button>
            ),
          )}
        </div>
        <div className="projects-grid">
          {shown.map((p, i) => (
            <Reveal delay={i * 0.08} key={p.id}>
              <article
                className={`project-card ${p.accent}`}
                data-testid={`project-card-${p.id}`}
              >
                <div className="project-art">
                  <span>{p.number}</span>
                  <div className="art-lines">
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                  <Code2 size={42} />
                </div>
                <div className="project-body">
                  <div className="project-top">
                    <span className="project-type">Project</span>
                    <button
                      className="round-btn"
                      onClick={() => setSelected(p)}
                      data-testid={`project-details-${p.id}`}
                      aria-label={`View ${p.title} details`}
                    >
                      <ArrowUpRight size={17} />
                    </button>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <div className="tags">
                    {p.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      {selected && (
        <div
          className="modal-backdrop"
          onClick={() => setSelected(null)}
          data-testid="project-modal"
        >
          <motion.div
            className="project-modal"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelected(null)}
              data-testid="project-modal-close"
            >
              <X />
            </button>
            <span className="section-eyebrow">{selected.number} / Project</span>
            <h2>{selected.title}</h2>
            <p>{selected.description}</p>
            <h4>Architecture</h4>
            <p className="architecture">{selected.architecture}</p>
            <h4>Key features</h4>
            <ul>
              {selected.features.map((f) => (
                <li key={f}>
                  <Check size={15} />
                  {f}
                </li>
              ))}
            </ul>
            <div className="modal-actions">
              <a
                className="ghost-btn"
                href={profile.github}
                data-testid="modal-github"
                target="_blank"
              >
                GitHub profile <GithubIcon size={15} />
              </a>
              <a
                className="primary-btn"
                href={`mailto:${profile.email}`}
                data-testid="modal-contact"
              >
                Ask about this project <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
};

export default Projects;
