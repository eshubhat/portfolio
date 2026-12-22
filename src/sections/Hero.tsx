
import { motion, useReducedMotion } from "motion/react";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import { portfolio } from "../data/portfolio";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const scrollToSection = (id: string) => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const reveal = (delay: number) => ({
    initial: shouldReduceMotion
      ? false
      : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.65,
      delay: shouldReduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section
      id="home"
      className="flex min-h-[calc(100svh-76px)] scroll-mt-24 items-center py-24 sm:py-28"
    >
      <Container>
        <div className="max-w-4xl">
          <motion.p
            {...reveal(0.05)}
            className="mb-7 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-accent sm:text-sm"
          >
            <span className="h-px w-8 bg-accent" />
            {portfolio.hero.eyebrow}
          </motion.p>

          <motion.h1
            {...reveal(0.16)}
            className="display-font max-w-4xl text-5xl font-extrabold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-7xl"
          >
            {portfolio.hero.headline}
          </motion.h1>

          <motion.p
            {...reveal(0.28)}
            className="mt-8 max-w-2xl text-base leading-8 text-muted sm:text-lg"
          >
            {portfolio.hero.description}
          </motion.p>

          <motion.div
            {...reveal(0.4)}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button
              onClick={() => scrollToSection("projects")}
              size="lg"
            >
              Explore my work
              <span aria-hidden="true" className="ml-2">↗</span>
            </Button>

            <Button
              variant="secondary"
              size="lg"
              onClick={() => scrollToSection("contact")}
            >
              Get in touch
            </Button>
          </motion.div>

          <motion.button
            {...reveal(0.55)}
            type="button"
            onClick={() => scrollToSection("about")}
            className="mt-20 inline-flex items-center gap-3 text-sm text-muted transition-colors hover:text-accent"
          >
            <span className="flex h-8 w-5 items-start justify-center rounded-full border border-border p-1">
              <motion.span
                className="h-1.5 w-1.5 rounded-full bg-accent"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, 8, 0] }
                }
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </span>
            Scroll to explore
          </motion.button>
        </div>
      </Container>
    </section>
  );
}
