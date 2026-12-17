import { projects } from "../data/portfolio";
import { ProjectCard } from "../components/ProjectCard";

export function WorkPage() {
  return (
    <section className="lento-section lento-section--white subpage-top">
      <div className="lento-container">
        <div className="title-row">
          <h1 className="t-h1">All</h1>
          <span className="t-h1 t-muted">Projects.</span>
        </div>

        <div className="work-grid">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
