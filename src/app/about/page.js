import LeadershipSection from "@/components/LeadershipSection";
import TeamSection from "@/components/TeamSection";
import teamData from "@/data/team.json";

export const metadata = {
  title: "About Us | Cultivista Real Estate Developers",
  description:
    "Meet the founders and leadership team guiding Cultivista's real estate developments across Chandigarh, Punjab, and Haryana.",
};

export default function AboutPage() {
  return (
    <main className="flex-1">
      <section className="relative overflow-hidden bg-neutral-950 pb-20 pt-32 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            ABOUT CULTIVISTA
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Building Enduring Developments Across Punjab &amp; Haryana
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            Cultivista is a real estate development enterprise backed by
            international business experience, disciplined execution, and a
            long-term commitment to quality urban growth across Chandigarh,
            Punjab, and Haryana.
          </p>
        </div>
      </section>

      <LeadershipSection data={teamData} showCta={false} />
      <TeamSection data={teamData.team} />
    </main>
  );
}
