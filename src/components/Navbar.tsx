"use client";

import { useState } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import {
  useActiveSection,
  type SectionId,
} from "@/hooks/useActiveSection";

const SECTION_ACCENTS: Record<
  SectionId,
  {
    colorVar: string;
    activePill: string;
    dotBg: string;
  }
> = {
  top: {
    colorVar: "var(--accent-erp)",
    activePill: "",
    dotBg: "bg-accent-erp",
  },
  methods: {
    colorVar: "var(--accent-experience)",
    activePill:
      "bg-accent-experience/15 text-accent-experience ring-1 ring-accent-experience/35 font-medium",
    dotBg: "bg-accent-experience",
  },
  "erp-case-study": {
    colorVar: "var(--accent-erp)",
    activePill:
      "bg-accent-erp/15 text-accent-erp ring-1 ring-accent-erp/35 font-medium",
    dotBg: "bg-accent-erp",
  },
  projects: {
    colorVar: "var(--accent-projects)",
    activePill:
      "bg-accent-projects/15 text-accent-projects ring-1 ring-accent-projects/35 font-medium",
    dotBg: "bg-accent-projects",
  },
  experience: {
    colorVar: "var(--accent-experience)",
    activePill:
      "bg-accent-experience/15 text-accent-experience ring-1 ring-accent-experience/35 font-medium",
    dotBg: "bg-accent-experience",
  },
  skills: {
    colorVar: "var(--accent-skills)",
    activePill:
      "bg-accent-skills/15 text-accent-skills ring-1 ring-accent-skills/35 font-medium",
    dotBg: "bg-accent-skills",
  },
  contact: {
    colorVar: "var(--accent-contact)",
    activePill:
      "bg-accent-contact/15 text-accent-contact ring-1 ring-accent-contact/35 font-medium",
    dotBg: "bg-accent-contact",
  },
};

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { activeSection, scrollProgress } = useActiveSection();
  const activeMeta = SECTION_ACCENTS[activeSection];

  const toggleTheme = () => {
    const root = document.documentElement;
    const isCurrentlyDark = root.classList.contains("dark");
    if (isCurrentlyDark) {
      root.classList.remove("dark");
      try {
        localStorage.setItem("yohan-portfolio-theme", "light");
      } catch {
        // Ignore storage errors in restricted contexts
      }
    } else {
      root.classList.add("dark");
      try {
        localStorage.setItem("yohan-portfolio-theme", "dark");
      } catch {
        // Ignore storage errors in restricted contexts
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-6">
        {/* Clean Brand Wordmark with dynamic section indicator dot */}
        <a
          href="#top"
          id="navbar-brand"
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
        >
          <span
            aria-hidden="true"
            className="size-2 rounded-full transition-colors duration-300"
            style={{ backgroundColor: activeMeta.colorVar }}
          />
          <span>{portfolioData.profile.name}</span>
        </a>

        {/* Scroll-Spy Highlighted Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {portfolioData.navigation.map((item) => {
            const sectionId = item.href.replace("#", "") as SectionId;
            const isActive = activeSection === sectionId;
            const accent = SECTION_ACCENTS[sectionId];

            return (
              <a
                key={item.href}
                href={item.href}
                id={`nav-link-${sectionId}`}
                aria-current={isActive ? "location" : undefined}
                data-active={isActive ? "true" : "false"}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive
                    ? accent.activePill
                    : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className={`size-1.5 rounded-full ${accent.dotBg}`}
                  />
                )}
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            id="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle light and dark theme"
            title="Toggle theme"
            className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            <Sun className="hidden size-4 dark:block" />
            <Moon className="block size-4 dark:hidden" />
          </button>

          <a
            href={portfolioData.contact.cvPath}
            download="Yohan_Madusanka_CV.pdf"
            id="navbar-download-cv"
            className="hidden h-9 items-center gap-1.5 rounded-full bg-foreground px-4 text-xs font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:inline-flex"
          >
            <Download className="size-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="size-4" />
            ) : (
              <Menu className="size-4" />
            )}
          </button>
        </div>
      </div>

      {/* Color-Shifting Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
      >
        <div
          id="scroll-progress-bar"
          className="h-full transition-[background-color] duration-300"
          style={{
            width: `${scrollProgress}%`,
            backgroundColor: activeMeta.colorVar,
          }}
        />
      </div>

      {/* Scroll-Spy Aware Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-border/60 bg-background/95 px-5 py-5 backdrop-blur-xl md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {portfolioData.navigation.map((item) => {
              const sectionId = item.href.replace("#", "") as SectionId;
              const isActive = activeSection === sectionId;
              const accent = SECTION_ACCENTS[sectionId];

              return (
                <a
                  key={item.href}
                  href={item.href}
                  id={`mobile-nav-link-${sectionId}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                    isActive
                      ? accent.activePill
                      : "font-medium text-foreground hover:bg-secondary"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className={`size-2 rounded-full ${accent.dotBg}`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-border/60 pt-3">
            <a
              href={portfolioData.contact.cvPath}
              download="Yohan_Madusanka_CV.pdf"
              id="mobile-download-cv"
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-full bg-foreground px-4 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              <Download className="size-4" />
              <span>Download CV (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
