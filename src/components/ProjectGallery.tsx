import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Project } from "../data/projects";

interface Props {
  project: Project;
  onClose: () => void;
}

export default function ProjectGallery({ project, onClose }: Props) {
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        setImageIndex((index) => (index + direction + project.images.length) % project.images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, project.images.length]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} gallery`}
      onClick={onClose}
      className="fixed inset-0 bg-black/20 backdrop-blur-sm z-100 flex flex-col"
    >
      <div className="flex justify-between items-center p-4 bg-black shrink-0" onClick={(event) => event.stopPropagation()}>
        <h3 className="text-xl font-bold text-gray-300">{project.title}</h3>
        <button type="button" aria-label="Close gallery" onClick={onClose} className="text-gray-400 hover:text-white text-2xl w-8 h-8 flex items-center justify-center cursor-pointer">
          ×
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center relative p-4 min-h-0" style={{ maxHeight: "calc(100vh - 160px)" }}>
        {project.images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={(event) => {
                event.stopPropagation();
                setImageIndex((index) => (index - 1 + project.images.length) % project.images.length);
              }}
              className="absolute cursor-pointer left-4 top-1/2 transform -translate-y-1/2 bg-gray-900/50 hover:bg-gray-800/50 text-white w-12 h-12 rounded-full flex items-center justify-center transition-all z-10"
            >‹</button>
            <button
              type="button"
              aria-label="Next image"
              onClick={(event) => {
                event.stopPropagation();
                setImageIndex((index) => (index + 1) % project.images.length);
              }}
              className="absolute cursor-pointer right-4 top-1/2 transform -translate-y-1/2 bg-gray-900/50 hover:bg-gray-800/50 text-white w-12 h-12 rounded-full flex items-center justify-center transition-all z-10"
            >›</button>
          </>
        )}
        <img
          src={project.images[imageIndex].src}
          alt={`${project.title} ${imageIndex + 1}`}
          className="max-w-full max-h-full object-contain rounded-lg"
          style={{ maxHeight: "calc(100vh - 200px)" }}
          onClick={(event) => event.stopPropagation()}
        />
      </div>

      <div className="p-4 bg-black shrink-0 h-24" onClick={(event) => event.stopPropagation()}>
        <div className="flex gap-2 justify-center overflow-x-auto h-full">
          {project.images.map((image, index) => (
            <img
              key={image.src}
              src={image.src}
              alt={`${project.title} thumbnail ${index + 1}`}
              role="button"
              tabIndex={0}
              aria-pressed={index === imageIndex}
              onClick={() => setImageIndex(index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setImageIndex(index);
                }
              }}
              className={`h-full w-auto object-cover rounded cursor-pointer border-2 ${index === imageIndex ? "border-white" : "border-transparent"} hover:border-gray-400 transition-all flex-shrink-0`}
            />
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}
