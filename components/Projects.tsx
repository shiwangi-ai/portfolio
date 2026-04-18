import { Code2, ExternalLink } from "lucide-react";
import { PROJECTS } from "@/constants/data";
import { GithubIcon } from "./BrandIcons";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="mx-auto max-w-5xl">
        <h2 className="section-heading">
          <Code2 size={24} />
          Projects
        </h2>

        <ul className="flex flex-col gap-6">
          {PROJECTS.map((project, idx) => (
            <li
              key={project.name}
              className="card flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between"
            >
              {/* Numbered badge */}
              <span
                className="index-badge flex-shrink-0 md:w-20 md:text-left"
                aria-hidden="true"
              >
                {String(idx + 1).padStart(2, "0")}
              </span>

              {/* Left: text content */}
              <div className="flex-1">
                <h3
                  className="text-lg font-bold"
                  style={{ color: "var(--heading)" }}
                >
                  {project.name}
                </h3>
                <p className="mt-2 text-sm" style={{ color: "var(--body)" }}>
                  {project.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: action buttons */}
              <div className="flex flex-shrink-0 flex-wrap gap-3 md:flex-col md:items-stretch">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <GithubIcon size={18} />
                  GitHub
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <ExternalLink size={18} />
                  Live Demo
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
