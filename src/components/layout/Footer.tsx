
import Container from "../ui/Container";
import VisitorCounter from "../ui/VisitorCounter";
import { portfolio } from "../../data/portfolio";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <Container>
        <div className="flex flex-col gap-8 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <a
              href="#home"
              className="display-font text-lg font-extrabold tracking-tight"
            >
              EB<span className="text-accent">.</span>
            </a>

            <p className="mt-2 text-sm text-muted">
              {portfolio.role}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-3"
          >
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-4 border-t border-border py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} {portfolio.name}. All rights reserved.
          </p>

          <VisitorCounter />
        </div>
      </Container>
    </footer>
  );
}
