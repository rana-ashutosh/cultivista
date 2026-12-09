import ProjectsSection from "@/components/ProjectsSection";
import projectsData from "@/data/projects.json";

export const metadata = {
  title: "Projects & Vision | Cultivista Real Estate Developers",
  description:
    "Explore Cultivista's real estate developments and upcoming initiatives across Punjab and Haryana—from residential colonies to healthcare education, hospitality, and IT.",
};

export default function ProjectsPage() {
  return (
    <main className="flex-1">
      <section className="relative overflow-hidden bg-neutral-950 pb-20 pt-32 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            PROJECTS &amp; VISION
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Shaping Communities &amp; Future Landmarks
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            Our development roadmap spans planned residential and commercial
            colonies, healthcare education, senior wellness living, hospitality,
            and IT infrastructure across Punjab and Haryana.
          </p>
        </div>
      </section>

      <ProjectsSection data={projectsData} showCta={false} />
    </main>
  );
}
