import { useState } from "react";
import type { Project } from "../data/projects";
import ProjectItem from "./ProjectItem";
import ProjectGallery from "./ProjectGallery";

interface Props {
  projects: Project[];
}

export default function ProjectList({ projects }: Props) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <div className="relative max-w-5xl w-full mx-auto space-y-8 text-white mt-10">
        {projects.map((project, index) => (
          <ProjectItem
            key={project.id}
            project={project}
            reverse={index % 2 === 1}
            onOpen={setSelectedProject}
          />
        ))}
      </div>
      {selectedProject && <ProjectGallery key={selectedProject.id} project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </>
  );
}
