import Link from "next/link";
import { ArrowUpRight, Globe, MapPin, ShieldCheck, Users } from "lucide-react";

const iconMap = {
  users: Users,
  shieldCheck: ShieldCheck,
  mapPin: MapPin,
  globe: Globe,
};

export default function WhyUsSection({ data }) {
  if (!data) return null;

  return (
    <section className="bg-stone-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Intro + Highlight Card */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            {data.eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                {data.eyebrow}
              </p>
            )}
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {data.title}
            </h2>
            {data.description && (
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {data.description}
              </p>
            )}

            {data.highlight && (
              <div className="mt-8 rounded-2xl bg-neutral-950 p-7 text-white shadow-lg">
                {data.highlight.badge && (
                  <span className="inline-block rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                    {data.highlight.badge}
                  </span>
                )}
                <h3 className="mt-4 text-xl font-bold text-white">
                  {data.highlight.heading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  {data.highlight.text}
                </p>
                {data.highlight.ctaLabel && data.highlight.ctaHref && (
                  <Link
                    href={data.highlight.ctaHref}
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-neutral-950 transition hover:bg-primary-light"
                  >
                    <span>{data.highlight.ctaLabel}</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Right Column: 4 Reason Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {data.reasons.map((item) => {
              const Icon = iconMap[item.icon] || ShieldCheck;

              return (
                <div
                  key={item.number}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_20px_35px_-15px_rgba(15,23,42,0.12)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-bold tracking-widest text-slate-300 transition-colors group-hover:text-primary">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="mt-6 text-lg font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
