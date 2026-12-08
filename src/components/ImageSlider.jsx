"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const SLIDE_INTERVAL_MS = 3000;

export default function ImageSlider({ images, content }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!images || images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [currentIndex, images]);

  if (!images || images.length === 0) return null;

  return (
    <section
      aria-label="Featured properties slider"
      className="relative w-full overflow-hidden bg-neutral-900"
    >
      {/* Slides Track */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((src, index) => (
          <div
            key={src}
            className="relative h-[580px] w-full shrink-0 sm:h-[640px] lg:h-[700px]"
          >
            <Image
              src={src}
              alt={`Real estate property slide ${index + 1}`}
              fill
              sizes="100vw"
              priority={index === 0}
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Seamless Gradient Overlay + Hero Content */}
      <div className="pointer-events-none absolute inset-0 flex items-center bg-gradient-to-b from-black/55 via-black/35 to-black/75 pt-16">
        {content && (
          <div className="mx-auto w-full max-w-7xl px-6 sm:px-8">
            <div className="max-w-2xl text-white">
              {content.eyebrow && (
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary sm:text-sm">
                  {content.eyebrow}
                </p>
              )}
              <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                {content.title}
              </h1>
              {content.description && (
                <p className="mt-4 text-base leading-relaxed text-neutral-200 sm:text-lg">
                  {content.description}
                </p>
              )}
              {(content.primaryCta || content.secondaryCta) && (
                <div className="pointer-events-auto mt-8 flex flex-wrap gap-4">
                  {content.primaryCta && (
                    <Link
                      href={content.primaryCta.href}
                      className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-primary-light"
                    >
                      {content.primaryCta.label}
                    </Link>
                  )}
                  {content.secondaryCta && (
                    <Link
                      href={content.secondaryCta.href}
                      className="rounded-md border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                    >
                      {content.secondaryCta.label}
                    </Link>
                  )}
                </div>
              )}
              {content.stats && content.stats.length > 0 && (
                <div className="mt-8 grid max-w-lg grid-cols-3 gap-6 border-t border-white/20 pt-6">
                  {content.stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="text-2xl font-bold text-white sm:text-3xl">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-xs capitalize text-neutral-300 sm:text-sm">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === currentIndex ? "true" : undefined}
            className={`h-2.5 rounded-full transition-all ${
              index === currentIndex
                ? "w-7 bg-primary"
                : "w-2.5 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
