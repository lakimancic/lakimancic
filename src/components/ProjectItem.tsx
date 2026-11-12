import { FaExternalLinkAlt } from "react-icons/fa";
import type { Project } from "../data/projects";

interface Props {
  project: Project;
  reverse?: boolean;
  onOpen: (project: Project) => void;
}

export default function ProjectItem({ project, reverse = false, onOpen }: Props) {
  return (
    <section className={`flex flex-col gap-8 items-center ${reverse ? "md:flex-row-reverse" : "md:flex-row"}`}>
      <button type="button" onClick={() => onOpen(project)} aria-label={`Open ${project.title} gallery`} aria-haspopup="dialog" className="w-full md:w-1/2 flex cursor-pointer">
        <img
          src={project.images[0].src}
          alt={project.title}
          loading="lazy"
          className={`rounded-lg shadow-lg h-64 w-full md:w-[90%] object-cover hover:opacity-90 transition-opacity ${reverse ? "md:mr-auto" : "md:ml-auto"}`}
        />
      </button>
      <div className="w-full md:w-1/2 space-y-3">
        <article aria-labelledby={`${project.id}-heading`} className={`min-h-64 w-full md:w-[90%] rounded-xl border border-white/8 bg-white/[0.02] p-5 transition-colors hover:border-electric/30 hover:bg-white/[0.04] sm:p-6 ${reverse ? "md:ml-auto" : ""}`}>
          <div className="flex items-center justify-between gap-3">
            <h2 id={`${project.id}-heading`} className="min-w-0 break-words text-xl font-semibold leading-tight text-white">
              {project.title}
            </h2>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub (opens in a new tab)`}
              className="shrink-0 rounded p-1 text-gray-400 transition-colors hover:text-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              <FaExternalLinkAlt size={16} aria-hidden="true" />
            </a>
          </div>
          <p className="mt-2 text-xs text-gray-500">{project.date}</p>
          <ul aria-label="Technologies" className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((name) => (
              <li key={name} className="rounded-full border border-white/15 px-2 py-1 text-[11px] leading-4 text-gray-400">
                {name}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-5 text-gray-400">{project.description}</p>
        </article>
      </div>
    </section>
  );
}
