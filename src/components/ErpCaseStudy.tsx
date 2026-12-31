"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import {
  Database,
  Fuel,
  Gauge,
  Layers,
  Maximize2,
  Wrench,
} from "lucide-react";
import { ImageLightbox } from "@/components/ImageLightbox";
import { portfolioData, type ErpModule } from "@/data/portfolio";

const moduleIcons: Record<string, typeof Wrench> = {
  "workshop-one": Wrench,
  "fuel-system-v2": Fuel,
  "hydraulic-hose": Gauge,
};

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
      className="scroll-mt-20 border-b border-border/80 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
            {erpCaseStudy.sectionCode}
          </p>
          <h2
            id="erp-case-study-heading"
            className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
          >
            {erpCaseStudy.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {erpCaseStudy.subtitle}
          </p>
        </div>

        {/* 3-Module Interactive Tab Bar */}
        <div
          role="tablist"
          aria-label="In-house ERP platform modules"
          className="mt-10 grid grid-cols-1 gap-2.5 sm:grid-cols-3"
        >
          {erpCaseStudy.modules.map((mod, index) => {
            const isActive = mod.id === activeModule.id;
            const Icon = moduleIcons[mod.id] ?? Layers;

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
                className={`group relative flex flex-col items-start rounded-lg border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
                  isActive
                    ? "border-primary bg-card text-foreground shadow-sm"
                    : "border-border bg-card/50 text-muted-foreground hover:border-border/90 hover:bg-card hover:text-foreground"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                      isActive ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {mod.code}
                  </span>
                  <Icon
                    className={`size-4 ${
                      isActive
                        ? "text-primary"
                        : "text-muted-foreground transition-colors group-hover:text-foreground"
                    }`}
                  />
                </div>

                <span className="mt-2 text-sm font-semibold text-foreground sm:text-[15px]">
                  {mod.tabLabel}
                </span>
                <span className="mt-0.5 font-mono text-xs text-muted-foreground">
                  {mod.systemName}
                </span>

                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-primary"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Module Content Panel */}
        <div
          role="tabpanel"
          id={`erp-panel-${activeModule.id}`}
          aria-labelledby={`erp-tab-${activeModule.id}`}
          className="mt-4 overflow-hidden rounded-xl border border-border bg-card/95 shadow-sm"
        >
          <div className="grid divide-y divide-border lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left Column: Narrative, Controls & Stack */}
            <div className="p-6 sm:p-8 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <span className="font-semibold text-primary">
                    {activeModule.code}
                  </span>
                  <span>/</span>
                  <span>{activeModule.systemName}</span>
                </div>

                <span className="inline-flex items-center rounded border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-primary">
                  {activeModule.impactBadge}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {activeModule.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                {activeModule.summary}
              </p>

              {/* Engineering Controls List */}
              <div className="mt-6">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Operational Controls &amp; Engineering Outcomes
                </h4>
                <ol className="mt-3 space-y-3">
                  {activeModule.highlights.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90"
                    >
                      <span className="tabular-nums-mono mt-0.5 shrink-0 text-xs font-semibold text-primary">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Stack & Control Tags */}
              <div className="mt-7 flex flex-wrap gap-2 border-t border-border pt-5">
                {activeModule.stack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-border bg-secondary/70 px-2.5 py-1 font-mono text-[11px] text-foreground/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: 2x2 Metric Grid + Live Sanitized ERP Screenshot Gallery */}
            <div className="flex flex-col divide-y divide-border bg-background/40 lg:col-span-6">
              {/* 2x2 Precision Metric Readout */}
              <div className="grid grid-cols-2 gap-px bg-border">
                {activeModule.metrics.map((metric) => (
                  <div key={metric.label} className="bg-card p-4 sm:p-5">
                    <p className="tabular-nums-mono text-lg font-semibold tracking-tight text-primary sm:text-2xl">
                      {metric.value}
                    </p>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Interactive Sanitized Screenshot Showcase */}
              {currentSlide && (
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground">
                        {currentSlide.title}
                      </span>
                      <button
                        type="button"
                        id="erp-expand-screenshot"
                        onClick={() => setLightboxOpen(true)}
                        className="inline-flex items-center gap-1.5 rounded border border-border bg-card px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary cursor-pointer"
                      >
                        <Maximize2 className="size-3" />
                        <span>Expand</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label={`Inspect ${currentSlide.title} fullscreen`}
                      className="group relative block aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-background text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                    >
                      <Image
                        src={currentSlide.src}
                        alt={currentSlide.alt}
                        fill
                        sizes="(max-width: 1024px) 92vw, 540px"
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                      />
                      <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded bg-black/75 px-2 py-1 font-mono text-[10px] text-white opacity-90 transition-opacity group-hover:opacity-100">
                        <Maximize2 className="size-3 text-amber-400" />
                        Click to inspect
                      </span>
                    </button>

                    <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                      {currentSlide.caption}
                    </p>
                  </div>

                  {/* Multi-View Screen Selector */}
                  {slides.length > 1 && (
                    <div className="mt-4 border-t border-border/70 pt-3.5">
                      <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        Screens ({String(slides.length).padStart(2, "0")}) &middot;
                        Select view
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {slides.map((slide, idx) => {
                          const isCurrent = idx === safeSlideIndex;
                          return (
                            <button
                              key={slide.src}
                              type="button"
                              id={`erp-slide-${activeModule.id}-${idx + 1}`}
                              onClick={() => setActiveSlideIndex(idx)}
                              className={`rounded border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                                isCurrent
                                  ? "border-primary bg-primary/15 font-semibold text-primary"
                                  : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                              }`}
                            >
                              {String(idx + 1).padStart(2, "0")} &middot;{" "}
                              {slide.title}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Unified System Architecture Diagram */}
        <div className="mt-8 overflow-hidden rounded-xl border border-border bg-card/95 p-5 shadow-sm sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                ARCHITECTURE // SHARED ASSET IDENTITY
              </p>
              <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                One Master Machine Registry Powering All Three ERP Modules
              </h3>
            </div>
            <p className="font-mono text-[11px] text-muted-foreground">
              Select any module node to inspect details above
            </p>
          </div>

          {/* Desktop Scalable SVG Diagram */}
          <div className="mt-6 hidden md:block">
            <svg
              viewBox="0 0 960 364"
              className="h-auto w-full select-none"
              role="img"
              aria-label="System architecture diagram showing Master Machine Registry feeding WorkshopOne, Fuel System V2, and Hydraulic Hose Billing"
            >
              <defs>
                <marker
                  id="arrow-muted"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path
                    d="M 1 2 L 9 5 L 1 8 z"
                    fill="var(--muted-foreground)"
                    fillOpacity="0.65"
                  />
                </marker>
                <marker
                  id="arrow-active"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 1 2 L 9 5 L 1 8 z" fill="var(--primary)" />
                </marker>
              </defs>

              {/* Tier 1: Master Machine Registry Hub */}
              <g>
                <rect
                  x="245"
                  y="12"
                  width="470"
                  height="88"
                  rx="10"
                  fill="var(--background)"
                  stroke="var(--primary)"
                  strokeWidth="1.75"
                />
                <rect
                  x="245"
                  y="12"
                  width="470"
                  height="4"
                  rx="2"
                  fill="var(--primary)"
                />
                <text
                  x="480"
                  y="37"
                  textAnchor="middle"
                  fill="var(--primary)"
                  fontSize="11"
                  fontFamily="var(--font-mono)"
                  fontWeight="600"
                  letterSpacing="1.6"
                >
                  {erpCaseStudy.masterIdentityCode}
                </text>
                <text
                  x="480"
                  y="62"
                  textAnchor="middle"
                  fill="var(--foreground)"
                  fontSize="17"
                  fontFamily="var(--font-sans)"
                  fontWeight="600"
                >
                  {erpCaseStudy.masterIdentityLabel}
                </text>
                <text
                  x="480"
                  y="83"
                  textAnchor="middle"
                  fill="var(--muted-foreground)"
                  fontSize="12"
                  fontFamily="var(--font-sans)"
                >
                  Single source of truth across 500+ fleet assets &amp; 1,245 machine records
                </text>
              </g>

              {/* Routing Bus from Master Registry to 3 Modules */}
              {erpCaseStudy.architectureNodes.map((node, index) => {
                const centerX = index === 0 ? 155 : index === 1 ? 480 : 805;
                const isActive = activeModule.id === node.moduleId;

                return (
                  <g key={`route-${node.id}`}>
                    <path
                      d={
                        index === 1
                          ? "M 480 100 L 480 162"
                          : `M 480 100 L 480 132 L ${centerX} 132 L ${centerX} 162`
                      }
                      fill="none"
                      stroke={
                        isActive ? "var(--primary)" : "var(--muted-foreground)"
                      }
                      strokeOpacity={isActive ? 1 : 0.4}
                      strokeWidth={isActive ? 2.25 : 1.5}
                      markerEnd={
                        isActive ? "url(#arrow-active)" : "url(#arrow-muted)"
                      }
                    />
                  </g>
                );
              })}

              {/* Junction Dot on Shared Bus */}
              <circle cx="480" cy="132" r="4" fill="var(--primary)" />

              {/* Tier 2: 3 Interactive ERP Module Nodes */}
              {erpCaseStudy.architectureNodes.map((node, index) => {
                const boxX = index === 0 ? 15 : index === 1 ? 340 : 665;
                const centerX = boxX + 140;
                const isActive = activeModule.id === node.moduleId;

                return (
                  <g key={node.id}>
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
                        y="168"
                        width="280"
                        height="90"
                        rx="9"
                        fill="var(--background)"
                        stroke={isActive ? "var(--primary)" : "var(--border)"}
                        strokeWidth={isActive ? 2 : 1.25}
                      />
                      {isActive && (
                        <rect
                          x={boxX}
                          y="168"
                          width="280"
                          height="3.5"
                          rx="2"
                          fill="var(--primary)"
                        />
                      )}
                      <text
                        x={boxX + 16}
                        y="193"
                        fill={
                          isActive
                            ? "var(--primary)"
                            : "var(--muted-foreground)"
                        }
                        fontSize="11"
                        fontFamily="var(--font-mono)"
                        fontWeight="600"
                        letterSpacing="1.2"
                      >
                        {node.code}
                      </text>
                      <text
                        x={boxX + 264}
                        y="193"
                        textAnchor="end"
                        fill={
                          isActive
                            ? "var(--primary)"
                            : "var(--muted-foreground)"
                        }
                        fontSize="10"
                        fontFamily="var(--font-mono)"
                      >
                        {isActive ? "ACTIVE" : "INSPECT"}
                      </text>
                      <text
                        x={boxX + 16}
                        y="220"
                        fill="var(--foreground)"
                        fontSize="15"
                        fontFamily="var(--font-sans)"
                        fontWeight="600"
                      >
                        {node.title}
                      </text>
                      <text
                        x={boxX + 16}
                        y="241"
                        fill="var(--muted-foreground)"
                        fontSize="11.5"
                        fontFamily="var(--font-mono)"
                      >
                        {node.subtitle}
                      </text>
                    </g>

                    {/* Connector to Tier 3 Output */}
                    <path
                      d={`M ${centerX} 258 L ${centerX} 292`}
                      fill="none"
                      stroke={
                        isActive ? "var(--primary)" : "var(--muted-foreground)"
                      }
                      strokeOpacity={isActive ? 0.95 : 0.4}
                      strokeWidth={isActive ? 2 : 1.25}
                      markerEnd={
                        isActive ? "url(#arrow-active)" : "url(#arrow-muted)"
                      }
                    />

                    {/* Tier 3: Automated Control Output Block */}
                    <rect
                      x={boxX}
                      y="298"
                      width="280"
                      height="54"
                      rx="8"
                      fill="var(--secondary)"
                      stroke={isActive ? "var(--primary)" : "var(--border)"}
                      strokeOpacity={isActive ? 0.65 : 1}
                      strokeWidth="1"
                    />
                    <text
                      x={centerX}
                      y="321"
                      textAnchor="middle"
                      fill="var(--foreground)"
                      fontSize="12"
                      fontFamily="var(--font-mono)"
                      fontWeight="500"
                    >
                      {node.outputs[0]}
                    </text>
                    <text
                      x={centerX}
                      y="340"
                      textAnchor="middle"
                      fill="var(--muted-foreground)"
                      fontSize="11.5"
                      fontFamily="var(--font-mono)"
                    >
                      {node.outputs[1]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile Responsive Vertical Flow Diagram */}
          <div className="mt-6 space-y-3 md:hidden">
            <div className="rounded-lg border border-primary/70 bg-background p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                <Database className="size-3.5" />
                <span>{erpCaseStudy.masterIdentityCode}</span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-foreground">
                {erpCaseStudy.masterIdentityLabel}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {erpCaseStudy.masterIdentityDescription}
              </p>
            </div>

            <div className="flex justify-center" aria-hidden="true">
              <div className="h-5 w-px bg-primary/70" />
            </div>

            <div className="space-y-2.5">
              {erpCaseStudy.architectureNodes.map((node) => {
                const isActive = activeModule.id === node.moduleId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    id={`arch-mobile-node-${node.moduleId}`}
                    onClick={() => selectModule(node.moduleId)}
                    className={`w-full rounded-lg border p-4 text-left transition-colors cursor-pointer ${
                      isActive
                        ? "border-primary bg-background"
                        : "border-border bg-background/60 hover:border-border/90"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span
                        className={
                          isActive
                            ? "font-semibold text-primary"
                            : "text-muted-foreground"
                        }
                      >
                        {node.code}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {isActive ? "ACTIVE" : "TAP TO INSPECT"}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-foreground">
                      {node.title}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                      {node.subtitle}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {node.outputs.map((output) => (
                        <span
                          key={output}
                          className="rounded border border-border bg-secondary px-2 py-0.5 font-mono text-[10px] text-foreground/90"
                        >
                          {output}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Screenshot Lightbox */}
      {lightboxOpen && (
        <ImageLightbox
          slides={slides}
          activeIndex={safeSlideIndex}
          onClose={() => setLightboxOpen(false)}
          onNavigate={setActiveSlideIndex}
          contextLabel={`${activeModule.code} // ${activeModule.systemName}`}
        />
      )}
    </section>
  );
}
