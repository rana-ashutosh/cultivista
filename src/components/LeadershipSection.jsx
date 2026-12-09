import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function LeadershipSection({ data, showCta = true }) {
  if (!data || !data.members || data.members.length === 0) return null;

  const [leadMember, ...otherMembers] = data.members;

  return (
    <section className="bg-white py-24">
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

        {/* #1 Featured Lead Card (Top of Hierarchy) */}
        <article className="mt-12 overflow-hidden rounded-3xl border border-slate-200/90 bg-neutral-950 text-white shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-900 sm:aspect-[16/10] lg:col-span-4 lg:aspect-auto lg:min-h-[360px]">
              <Image
                src={leadMember.image}
                alt={`${leadMember.name}, ${leadMember.designation}`}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-top"
              />
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-8 lg:p-12">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center rounded-full bg-primary/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                  {leadMember.designation}
                </span>
                {leadMember.location && (
                  <span className="text-xs font-medium text-neutral-400">
                    {leadMember.location}
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {leadMember.name}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-neutral-300">
                {leadMember.bio}
              </p>
            </div>
          </div>
        </article>

        {/* #2–#5 Leadership Grid in Exact Hierarchy */}
        {otherMembers.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {otherMembers.map((member) => (
              <article
                key={member.name}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-stone-50/70 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-white hover:shadow-[0_20px_35px_-15px_rgba(15,23,42,0.12)] sm:flex-row"
              >
                <div className="relative aspect-[4/4] w-full shrink-0 overflow-hidden bg-slate-200 sm:aspect-auto sm:w-48 lg:w-52">
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.designation}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 208px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-dark">
                        {member.designation}
                      </span>
                      <span className="text-xs font-bold tracking-widest text-slate-300 transition-colors group-hover:text-primary">
                        {member.order}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-slate-900">
                      {member.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {member.bio}
                    </p>
                  </div>

                  {member.location && (
                    <p className="mt-4 border-t border-slate-200/80 pt-3 text-xs font-medium text-slate-400">
                      {member.location}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
