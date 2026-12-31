"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import { Maximize2 } from "lucide-react";
import { ImageLightbox } from "@/components/ImageLightbox";
import { portfolioData, type ErpModule } from "@/data/portfolio";

export function ErpCaseStudy() {
  const { erpCaseStudy } = portfolioData;
  const [activeModuleId, setActiveModuleId] = useState<string>(
    erpCaseStudy.modules[0].id
  );
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  const activeModule: ErpModule =
    erpCaseStudy.modules.find((m) => m.id === activeModuleId) ??
    erpCaseStudy.modules[0];

  const slides = activeModule.gallery;
  const safeSlideIndex =
    activeSlideIndex < slides.length ? activeSlideIndex : 0;
  const currentSlide = slides[safeSlideIndex];

  const selectModule = (moduleId: string) => {
    setActiveModuleId(moduleId);
    setActiveSlideIndex(0);
    setLightboxOpen(false);
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const total = erpCaseStudy.modules.length;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      const next = erpCaseStudy.modules[(index + 1) % total];
      selectModule(next.id);
      document.getElementById(`erp-tab-${next.id}`)?.focus();
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      const prev = erpCaseStudy.modules[(index - 1 + total) % total];
      selectModule(prev.id);
      document.getElementById(`erp-tab-${prev.id}`)?.focus();
    }
  };

  return (
    <section
      id="erp-case-study"
      aria-labelledby="erp-case-study-heading"
      className="section-wash-amber scroll-mt-20 border-b border-border/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        {/* Clean Section Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-accent-erp">
            Flagship Case Study
          </p>
          <h2
            id="erp-case-study-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {erpCaseStudy.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {erpCaseStudy.subtitle}
          </p>
        </div>

        {/* Modern Segmented Pill Tabs */}
        <div
          role="tablist"
          aria-label="In-house ERP platform modules"
          className="mt-10 inline-flex w-full flex-wrap gap-1.5 rounded-2xl border border-border/60 bg-secondary/70 p-1.5 sm:w-auto sm:rounded-full"
        >
          {erpCaseStudy.modules.map((mod, index) => {
            const isActive = mod.id === activeModule.id;

            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                id={`erp-tab-${mod.id}`}
                aria-selected={isActive}
                aria-controls={`erp-panel-${mod.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectModule(mod.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`flex-1 rounded-xl px-4 py-2 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex-none sm:rounded-full sm:px-5 sm:text-sm cursor-pointer ${
                  isActive
                    ? "bg-accent-erp/15 text-accent-erp ring-1 ring-accent-erp/40 shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {mod.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Module Content Panel */}
        <div
          role="tabpanel"
          id={`erp-panel-${activeModule.id}`}
          aria-labelledby={`erp-tab-${activeModule.id}`}
          className="mt-8 overflow-hidden rounded-2xl border border-accent-erp/25 bg-card shadow-sm"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left: Narrative & Outcomes */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-medium text-accent-erp">
                    {activeModule.systemName}
                  </span>
                  <span aria-hidden="true" className="text-border">
                    &middot;
                  </span>
                  <span className="rounded-full bg-accent-erp/12 px-2.5 py-0.5 text-xs font-medium text-accent-erp">
                    {activeModule.impactBadge}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  {activeModule.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {activeModule.summary}
                </p>

                <ul className="mt-6 space-y-3">
                  {activeModule.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-foreground/85"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-erp"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quiet Tech Stack Pills */}
              <div className="mt-7 flex flex-wrap gap-2 border-t border-border/60 pt-5">
                {activeModule.stack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Metrics + Clean Screenshot Showcase */}
            <div className="flex flex-col justify-between border-t border-border/60 bg-background/40 p-6 sm:p-8 lg:col-span-6 lg:border-l lg:border-t-0">
              {/* Clean 4-Metric Grid */}
              <div className="grid grid-cols-2 gap-4 sm:gap-5">
                {activeModule.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-border/60 bg-card p-3.5 sm:p-4"
                  >
                    <p className="tabular-nums-mono text-lg font-semibold tracking-tight text-accent-erp sm:text-xl">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Screenshot Preview */}
              {currentSlide && (
                <div className="mt-6">
                  <button
                    type="button"
                    id="erp-expand-screenshot"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={`Inspect ${currentSlide.title} fullscreen`}
                    className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-border/70 bg-background text-left transition-colors hover:border-accent-erp/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                  >
                    <Image
                      src={currentSlide.src}
                      alt={currentSlide.alt}
                      fill
                      sizes="(max-width: 1024px) 90vw, 480px"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                    <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                      <Maximize2 className="size-3 text-amber-400" />
                      Expand
                    </span>
                  </button>

                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    <span className="font-medium text-foreground">
                      {currentSlide.title}
                    </span>{" "}
                    &mdash; {currentSlide.caption}
                  </p>

                  {slides.length > 1 && (
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {slides.map((slide, idx) => {
                        const isCurrent = idx === safeSlideIndex;
                        return (
                          <button
                            key={slide.src}
                            type="button"
                            id={`erp-slide-${activeModule.id}-${idx + 1}`}
                            onClick={() => setActiveSlideIndex(idx)}
                            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                              isCurrent
                                ? "bg-accent-erp text-primary-foreground"
                                : "bg-secondary text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {slide.title}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Clean System Architecture Flow */}
        <div className="mt-8 rounded-2xl border border-border/70 bg-card p-6 sm:p-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-base font-semibold tracking-tight text-foreground">
              Shared Architecture &mdash; One Master Machine Identity
            </h3>
            <p className="text-xs text-muted-foreground">
              Click a module to inspect above
            </p>
          </div>

          {/* Desktop Minimal SVG Diagram */}
          <div className="mt-6 hidden md:block">
            <svg
              viewBox="0 0 920 260"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Unified ERP architecture showing Master Machine Registry connected to WorkshopOne, Fuel System V2, and Hydraulic Hose Billing"
            >
              {/* Hub Node */}
              <rect
                x="260"
                y="8"
                width="400"
                height="66"
                rx="14"
                fill="var(--background)"
                stroke="var(--primary)"
                strokeWidth="1.5"
              />
              <text
                x="460"
                y="35"
                textAnchor="middle"
                fill="var(--foreground)"
                fontSize="15"
                fontFamily="var(--font-sans)"
                fontWeight="600"
              >
                {erpCaseStudy.masterIdentityLabel}
              </text>
              <text
                x="460"
                y="56"
                textAnchor="middle"
                fill="var(--muted-foreground)"
                fontSize="12"
                fontFamily="var(--font-mono)"
              >
                machine_id &middot; 500+ fleet assets &middot; 1,245 records
              </text>

              {/* Smooth Connectors & Module Nodes */}
              {erpCaseStudy.architectureNodes.map((node, index) => {
                const boxX = index === 0 ? 12 : index === 1 ? 320 : 628;
                const centerX = boxX + 140;
                const isActive = activeModule.id === node.moduleId;
                const curve =
                  index === 1
                    ? "M 460 74 L 460 132"
                    : `M 460 74 C 460 108, ${centerX} 98, ${centerX} 132`;

                return (
                  <g key={node.id}>
                    <path
                      d={curve}
                      fill="none"
                      stroke={
                        isActive ? "var(--primary)" : "var(--muted-foreground)"
                      }
                      strokeOpacity={isActive ? 0.95 : 0.35}
                      strokeWidth={isActive ? 2 : 1.25}
                    />
                    <g
                      role="button"
                      tabIndex={0}
                      id={`arch-node-${node.moduleId}`}
                      aria-label={`Inspect ${node.title}`}
                      onClick={() => selectModule(node.moduleId)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          selectModule(node.moduleId);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      <rect
                        x={boxX}
                        y="134"
                        width="280"
                        height="114"
                        rx="14"
                        fill="var(--background)"
                        stroke={isActive ? "var(--primary)" : "var(--border)"}
                        strokeWidth={isActive ? 1.75 : 1}
                      />
                      <text
                        x={boxX + 20}
                        y="164"
                        fill="var(--foreground)"
                        fontSize="15"
                        fontFamily="var(--font-sans)"
                        fontWeight="600"
                      >
                        {node.title}
                      </text>
                      <text
                        x={boxX + 20}
                        y="186"
                        fill="var(--muted-foreground)"
                        fontSize="12"
                        fontFamily="var(--font-mono)"
                      >
                        {node.subtitle}
                      </text>
                      <text
                        x={boxX + 20}
                        y="214"
                        fill={
                          isActive
                            ? "var(--primary)"
                            : "var(--muted-foreground)"
                        }
                        fontSize="12"
                        fontFamily="var(--font-sans)"
                      >
                        {node.outputs[0]}
                      </text>
                      <text
                        x={boxX + 20}
                        y="233"
                        fill="var(--muted-foreground)"
                        fontSize="12"
                        fontFamily="var(--font-sans)"
                      >
                        {node.outputs[1]}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile Vertical Architecture Flow */}
          <div className="mt-5 space-y-2.5 md:hidden">
            <div className="rounded-xl border border-primary/50 bg-background p-4">
              <p className="text-sm font-semibold text-foreground">
                {erpCaseStudy.masterIdentityLabel}
              </p>
              <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                machine_id &middot; Single source of truth
              </p>
            </div>

            <div className="space-y-2">
              {erpCaseStudy.architectureNodes.map((node) => {
                const isActive = activeModule.id === node.moduleId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    id={`arch-mobile-node-${node.moduleId}`}
                    onClick={() => selectModule(node.moduleId)}
                    className={`w-full rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                      isActive
                        ? "border-primary bg-background"
                        : "border-border/70 bg-background/60"
                    }`}
                  >
                    <p className="text-sm font-semibold text-foreground">
                      {node.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {node.subtitle} &middot; {node.outputs[0]}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <ImageLightbox
          slides={slides}
          activeIndex={safeSlideIndex}
          onClose={() => setLightboxOpen(false)}
          onNavigate={setActiveSlideIndex}
          contextLabel={activeModule.systemName}
        />
      )}
    </section>
  );
}
