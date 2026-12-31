"use client";

import { useState } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleTheme = () => {
    const root = document.documentElement;
    const isCurrentlyDark = root.classList.contains("dark");
    if (isCurrentlyDark) {
      root.classList.remove("dark");
      try {
        localStorage.setItem("yohan-portfolio-theme", "light");
      } catch {
        // Ignore storage errors in restricted browsing contexts
      }
    } else {
      root.classList.add("dark");
      try {
        localStorage.setItem("yohan-portfolio-theme", "dark");
      } catch {
        // Ignore storage errors in restricted browsing contexts
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Monogram & Name */}
        <a
          href="#top"
          id="navbar-brand"
          className="group flex min-w-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
        >
          <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-md border border-primary/40 bg-primary/10 font-mono text-xs font-bold tracking-wider text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
          >
            {portfolioData.profile.shortName}
          </span>
          <div className="min-w-0">
            <span className="block truncate text-sm font-semibold tracking-tight text-foreground">
              {portfolioData.profile.name}
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-widest text-muted-foreground sm:block">
              MECH ENG // ERP SYSTEMS
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {portfolioData.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              id={`nav-link-${item.href.replace("#", "")}`}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions: Theme Toggle + Download CV + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            id="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle light and dark theme"
            title="Toggle light and dark theme"
            className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            <Sun className="hidden size-4 text-primary dark:block" />
            <Moon className="block size-4 text-foreground dark:hidden" />
          </button>

          <a
            href={portfolioData.contact.cvPath}
            download="Yohan_Madusanka_CV.pdf"
            id="navbar-download-cv"
            className="hidden h-9 items-center gap-2 rounded-md bg-primary px-3.5 text-xs font-semibold tracking-wide text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:inline-flex"
          >
            <Download className="size-3.5" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:border-primary/50 md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="size-4" />
            ) : (
              <Menu className="size-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-border bg-card/98 px-4 py-4 backdrop-blur-md md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {portfolioData.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                id={`mobile-nav-link-${item.href.replace("#", "")}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[10px] text-muted-foreground">
                  {item.href}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-3 border-t border-border pt-3">
            <a
              href={portfolioData.contact.cvPath}
              download="Yohan_Madusanka_CV.pdf"
              id="mobile-download-cv"
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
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
