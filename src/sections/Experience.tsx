
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import { StaggerGroup, StaggerItem } from "../components/ui/Stagger";
import { portfolio } from "../data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 py-24 sm:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="WHERE I'VE WORKED"
            title="Experience."
            description="My professional journey so far."
          />
        </Reveal>

        <StaggerGroup className="mt-14" staggerDelay={0.12}>
          {portfolio.experience.map((job, index) => (
            <StaggerItem key={`${job.company}-${job.role}`}>
              <article className="relative grid gap-5 border-t border-border py-9 md:grid-cols-[200px_1fr] md:gap-12">
                <div>
                  <p className="text-sm font-medium text-muted">
                    {job.period}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div>
                      <h3 className="display-font text-xl font-bold">
                        {job.role}
                      </h3>
                      <p className="mt-1 font-medium text-accent">
                        {job.company}
                      </p>
                    </div>

                    <span className="text-xs text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="mt-5 max-w-2xl leading-7 text-muted">
                    {job.description}
                  </p>

                  {job.highlights.length > 0 && (
                    <ul className="mt-5 space-y-3">
                      {job.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex gap-3 text-sm leading-6 text-foreground"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="border-t border-border" />
      </Container>
    </section>
  );
}
