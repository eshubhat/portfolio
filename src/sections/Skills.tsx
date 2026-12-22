
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import { StaggerGroup, StaggerItem } from "../components/ui/Stagger";
import { portfolio } from "../data/portfolio";

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 border-y border-border bg-surface-secondary py-24 sm:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="MY TOOLKIT"
            title="Technologies I work with."
            description="A selection of languages, frameworks and tools I use to build and ship software."
          />
        </Reveal>

        <StaggerGroup
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          staggerDelay={0.08}
        >
          {portfolio.skills.map((group) => (
            <StaggerItem key={group.category}>
              <article className="h-full rounded-2xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-accent/50">
                <h3 className="display-font text-lg font-bold">
                  {group.category}
                </h3>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-border bg-surface-secondary px-3 py-2 text-sm text-foreground transition-colors hover:border-accent/40 hover:text-accent"
                    >
                      {skill}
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
