import { Building2, Compass, FileCheck2, Home, KeyRound, Layers, Tag } from "lucide-react";

const iconMap = {
  building: Building2,
  compass: Compass,
  layers: Layers,
  home: Home,
  tag: Tag,
  key: KeyRound,
  fileCheck: FileCheck2,
};

export default function ServicesSection({ data }) {
  if (!data) return null;

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          {data.eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {data.eyebrow}
            </p>
          )}
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {data.title}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.items.map((item) => {
            const Icon = iconMap[item.icon] || Home;

            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:-rotate-2 hover:scale-[1.02] hover:border-primary/50 hover:shadow-[0_20px_40px_-15px_rgba(15,23,42,0.18)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-base font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
