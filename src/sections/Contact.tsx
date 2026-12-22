
import { motion, useReducedMotion } from "motion/react";
import Container from "../components/ui/Container";
import { portfolio } from "../data/portfolio";

export default function Contact() {
  const { contact } = portfolio;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="scroll-mt-24 py-24 sm:py-32"
    >
      <Container>
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 24 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative overflow-hidden rounded-3xl border border-border bg-surface p-8 sm:p-12 lg:p-16"
        >
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

          <div className="relative max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              GET IN TOUCH
            </p>

            <h2 className="display-font mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              {contact.heading}
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-muted">
              {contact.description}
            </p>

            {contact.email && (
              <a
                href={`mailto:${contact.email}`}
                className="mt-9 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Send me an email
                <span aria-hidden="true">↗</span>
              </a>
            )}

            {contact.links.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-5">
                {contact.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-muted underline decoration-border underline-offset-4 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
