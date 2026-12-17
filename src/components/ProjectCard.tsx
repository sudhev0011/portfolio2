import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "../data/portfolio";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <Link to={`/work/${project.slug}`} className="project-card__main">
        <div className="project-card__header">
          <h3 className="project-card__title">{project.title}</h3>
          <span className="project-card__service">{project.service}</span>
        </div>
        <div className="project-card__media">
          <img src={project.coverImage} alt={project.coverAlt} loading="lazy" />
        </div>
        <p className="project-card__summary">{project.summary}</p>
      </Link>
      <div className="project-card__footer">
        <Link to={`/work/${project.slug}`} className="project-card__action">
          Case study
          <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
        </Link>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="project-card__action project-card__action--live"
          >
            sudhev.in
            <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
