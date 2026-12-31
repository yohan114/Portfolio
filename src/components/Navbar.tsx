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
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-6">
        {/* Clean Brand Wordmark */}
        <a
          href="#top"
          id="navbar-brand"
          className="text-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
        >
          {portfolioData.profile.name}
        </a>

        {/* Minimal Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {portfolioData.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              id={`nav-link-${item.href.replace("#", "")}`}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
            >
              {item.label}
            </a>
          ))}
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

      {/* Minimal Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-border/60 bg-background/95 px-5 py-5 backdrop-blur-xl md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {portfolioData.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                id={`mobile-nav-link-${item.href.replace("#", "")}`}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-3 border-t border-border/60">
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
