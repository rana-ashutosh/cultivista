import Image from "next/image";

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function TeamSection({ data }) {
  if (!data || !data.members || data.members.length === 0) return null;

  return (
    <section className="bg-stone-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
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

        {/* 3-Column Team Grid in Exact Hierarchy */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.members.map((member) => (
            <article
              key={member.name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_20px_35px_-15px_rgba(15,23,42,0.12)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-950">
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.designation}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    style={
                      member.imagePosition
                        ? { objectPosition: member.imagePosition }
                        : undefined
                    }
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-neutral-900 to-neutral-950">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-primary/40 bg-primary/15 text-2xl font-bold tracking-wider text-primary">
                      {getInitials(member.name)}
                    </div>
                  </div>
                )}

                <span className="absolute right-3 top-3 rounded-full bg-black/65 px-2.5 py-1 text-xs font-bold tracking-widest text-white backdrop-blur-sm">
                  {member.order}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <span className="inline-block self-start rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-dark">
                  {member.designation}
                </span>

                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  {member.name}
                </h3>

                {member.bio && (
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {member.bio}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
