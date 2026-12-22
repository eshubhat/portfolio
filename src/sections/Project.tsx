
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import { StaggerGroup, StaggerItem } from "../components/ui/Stagger";
import { portfolio } from "../data/portfolio";

export default function Projects() {
  const projects = portfolio.projects.filter(
    (project) => project.featured,
  );

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-y border-border bg-surface-secondary py-24 sm:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="Things I've helped build."
            description="A few products and engineering projects that reflect the kind of problems I enjoy working on."
          />
        </Reveal>

        <StaggerGroup
          className="mt-12 grid gap-6 lg:grid-cols-2"
          staggerDelay={0.12}
        >
          {projects.map((project, index) => (
            <StaggerItem key={project.name}>
              <article className="group flex min-h-72 h-full flex-col rounded-2xl border border-border bg-surface p-7 transition-colors duration-200 hover:border-accent/50 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                    {project.category}
                  </p>
                  <span className="text-sm tabular-nums text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="display-font mt-8 text-2xl font-bold transition-colors group-hover:text-accent">
                  {project.name}
                </h3>

                <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
                  {project.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-2 pt-8">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md bg-surface-secondary px-2.5 py-1.5 text-xs font-medium text-foreground"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
