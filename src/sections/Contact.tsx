
import { motion, useReducedMotion } from "motion/react";
import Container from "../components/ui/Container";
import { portfolio } from "../data/portfolio";

const EMAIL_ICON =
  "https://img.icons8.com/color/48/gmail-new.png";

const GITHUB_ICON =
  "https://img.icons8.com/material-rounded/24/github.png";

export default function Contact() {
  const { contact } = portfolio;
  const shouldReduceMotion = useReducedMotion();

  const github = contact.links.find(
    (link) => link.label.toLowerCase() === "github"
  );

  return (
    <section id="contact" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative overflow-hidden rounded-3xl border border-border bg-surface p-8 sm:p-12 lg:p-16"
        >
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

          <div className="relative">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                GET IN TOUCH
              </p>

              <h2 className="display-font mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                {contact.heading}
              </h2>

              <p className="mt-6 max-w-xl leading-8 text-muted">
                {contact.description}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
              {/* Email card */}
              {contact.email && (
                <div className="flex flex-col justify-between rounded-2xl border border-border bg-background p-6 sm:p-8">
                  <div>
                    <div className="flex items-center gap-3">
                      <img
                        src={EMAIL_ICON}
                        alt="Email"
                        width={40}
                        height={40}
                        className="h-10 w-10 object-contain"
                      />
                      <h3 className="text-lg font-semibold">
                        Email
                      </h3>
                    </div>

                    <p className="mt-6 break-all text-base font-medium sm:text-lg">
                      {contact.email}
                    </p>

                    <p className="mt-2 text-sm text-muted">
                      Have an opportunity or an interesting idea?
                      Let's talk.
                    </p>
                  </div>

                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-8 inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    Send me an email
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              )}

              {/* GitHub card */}
              {github && (
                <div className="flex flex-col justify-between rounded-2xl border border-border bg-background p-6 sm:p-8">
                  <div>
                    <div className="flex items-center gap-3">
                      <img
                        src={GITHUB_ICON}
                        alt="GitHub"
                        width={32}
                        height={32}
                        className="h-8 w-8 object-contain dark:invert"
                      />
                      <h3 className="text-lg font-semibold">
                        GitHub
                      </h3>
                    </div>

                    <p className="mt-6 text-base font-medium sm:text-lg">
                      Explore my work
                    </p>

                    <p className="mt-2 text-sm text-muted">
                      Take a look at my projects, code, and experiments.
                    </p>
                  </div>

                  <a
                    href={github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex w-fit items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
                  >
                    Visit GitHub
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
