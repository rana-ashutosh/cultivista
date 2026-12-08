"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  KeyRound,
  MapPin,
  ShieldCheck,
} from "lucide-react";

const iconMap = {
  compass: Compass,
  mapPin: MapPin,
  shieldCheck: ShieldCheck,
  keyRound: KeyRound,
};

export default function JourneySection({ data }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!data || !data.steps || data.steps.length === 0) return null;

  const steps = data.steps;
  const activeStep = steps[activeIndex];
  const ActiveIcon = iconMap[activeStep.icon] || Compass;
  const progressPercent = ((activeIndex + 1) / steps.length) * 100;

  return (
    <section className="relative overflow-hidden bg-neutral-950 py-24 text-white">
      {/* Subtle ambient gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          {data.eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {data.eyebrow}
            </p>
          )}
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {data.title}
          </h2>
          {data.subtitle && (
            <p className="mt-4 text-base leading-relaxed text-neutral-400">
              {data.subtitle}
            </p>
          )}
        </div>

        {/* Interactive Two-Column Journey */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Step Selector */}
          <div className="space-y-3 lg:col-span-5">
            {steps.map((step, index) => {
              const StepIcon = iconMap[step.icon] || Compass;
              const isActive = index === activeIndex;

              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`group flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-300 ${isActive
                      ? "border-primary/60 bg-neutral-900 shadow-[0_12px_30px_-12px_rgba(204,161,72,0.3)]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]"
                    }`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors ${isActive
                        ? "bg-primary text-neutral-950"
                        : "bg-white/10 text-neutral-300 group-hover:bg-white/15"
                      }`}
                  >
                    {step.number}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`text-base font-semibold transition-colors ${isActive ? "text-white" : "text-neutral-200"
                          }`}
                      >
                        {step.title}
                      </h3>
                      <StepIcon
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 transition-colors ${isActive ? "text-primary" : "text-neutral-500"
                          }`}
                      />
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm text-neutral-400">
                      {step.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active Stage Spotlight Card */}
          <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-neutral-900 to-neutral-900/60 p-8 shadow-2xl sm:p-10 lg:col-span-7">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-8 top-6 select-none text-7xl font-bold tracking-tighter text-white/[0.04] sm:text-8xl"
            >
              {activeStep.number}
            </span>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <ActiveIcon aria-hidden="true" className="h-6 w-6" />
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Stage {activeStep.number} of 0{steps.length}
            </p>

            <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              {activeStep.title}
            </h3>

            <p className="mt-4 text-base leading-relaxed text-neutral-300">
              {activeStep.summary}
            </p>

            {activeStep.highlights && activeStep.highlights.length > 0 && (
              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  What You Receive
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {activeStep.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-sm text-neutral-200"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Progress Bar & Step Controls */}
            <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex-1">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + steps.length) % steps.length)
                  }
                  aria-label="Previous stage"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-neutral-200 transition hover:bg-white/10"
                >
                  <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % steps.length)
                  }
                  aria-label="Next stage"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-neutral-950 transition hover:bg-primary-light"
                >
                  Next Stage
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
