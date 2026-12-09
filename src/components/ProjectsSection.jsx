import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  GraduationCap,
  HeartPulse,
  Landmark,
  MapPin,
  Palmtree,
  Trees,
} from "lucide-react";

const iconMap = {
  building: Building2,
  graduationCap: GraduationCap,
  heartPulse: HeartPulse,
  palmtree: Palmtree,
  landmark: Landmark,
  trees: Trees,
};

export default function ProjectsSection({ data, showCta = true }) {
  if (!data || !data.items || data.items.length === 0) return null;

  return (
    <section className="bg-stone-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            {data.eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                {data.eyebrow}
              </p>
            )}
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {data.title}
            </h2>
            {data.subtitle && (
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {data.subtitle}
              </p>
            )}
          </div>

          {showCta && data.ctaLabel && data.ctaHref && (
            <Link
              href={data.ctaHref}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:border-primary hover:bg-primary/5 md:self-auto"
            >
              <span>{data.ctaLabel}</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-primary" />
            </Link>
          )}
        </div>

        {/* 6-Card Grid in Exact Order */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item) => {
            const Icon = iconMap[item.icon] || Building2;
            const isActive = item.status?.toLowerCase() === "active";

            return (
              <article
                key={item.number}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_20px_35px_-15px_rgba(15,23,42,0.12)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </div>

                    <div className="flex items-center gap-2">
                      {item.status && (
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            isActive
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-primary/10 text-primary-dark"
                          }`}
                        >
                          {item.status}
                        </span>
                      )}
                      <span className="text-xs font-bold tracking-widest text-slate-300 transition-colors group-hover:text-primary">
                        {item.number}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>

                {item.location && (
                  <div className="mt-6 flex items-center gap-1.5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
                    <MapPin
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-primary"
                    />
                    <span>{item.location}</span>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
