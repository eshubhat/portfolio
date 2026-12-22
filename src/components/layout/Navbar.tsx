
import { useState } from "react";

import Container from "../ui/Container";
import ThemeToggle from "../ui/ThemeToggle";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <Container>
        <nav
          className="flex h-20 items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={closeMenu}
            className="display-font text-2xl font-extrabold tracking-tight"
            aria-label="Eshan Bhat - Home"
          >
            EB<span className="text-accent">.</span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="
                  text-sm
                  font-medium
                  text-muted
                  transition-colors
                  duration-200
                  hover:text-foreground
                "
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop actions */}
          <div className="hidden items-center md:flex">
            <ThemeToggle />
          </div>

          {/* Mobile actions */}
          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-lg
                border
                border-border
                text-foreground
                transition-colors
                hover:bg-surface-secondary
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-accent
              "
            >
              {menuOpen ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="m18 6-12 12M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        {/* Mobile navigation */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className="
              border-t
              border-border
              py-5
              md:hidden
            "
          >
            <div className="flex flex-col gap-1">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="
                    rounded-lg
                    px-3
                    py-3
                    text-sm
                    font-medium
                    text-muted
                    transition-colors
                    hover:bg-surface-secondary
                    hover:text-foreground
                  "
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}
