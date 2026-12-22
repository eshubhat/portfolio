
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import { StaggerGroup, StaggerItem } from "../components/ui/Stagger";
import { portfolio } from "../data/portfolio";

export default function About() {
  const { about } = portfolio;

  return (
    <section id="about" className="scroll-mt-24 py-24 sm:py-28">
      <Container>
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow={about.eyebrow}
              title={about.title}
            />
          </Reveal>

          <div>
            <Reveal delay={0.1}>
              <div className="space-y-5 text-base leading-8 text-muted sm:text-lg">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <StaggerGroup
              className="mt-9 grid gap-3 sm:grid-cols-2"
              staggerDelay={0.08}
            >
              {about.highlights.map((highlight) => (
                <StaggerItem key={highlight}>
                  <div className="flex h-full items-start gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent/50">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                    <span className="text-sm font-medium text-foreground">
                      {highlight}
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </Container>
    </section>
  );
}
