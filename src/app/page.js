import ImageSlider from "@/components/ImageSlider";
import JourneySection from "@/components/JourneySection";
import LeadershipSection from "@/components/LeadershipSection";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import WhyUsSection from "@/components/WhyUsSection";
import heroContent from "@/data/hero.json";
import journeyData from "@/data/journey.json";
import projectsData from "@/data/projects.json";
import servicesData from "@/data/services.json";
import teamData from "@/data/team.json";
import whyUsData from "@/data/whyUs.json";

const sliderImages = [
  "/SliderImages/360_F_473721132_I9LNMCvx7Du6EdJNH91EywcNHzgtEclz.jpg",
  "/SliderImages/images.jpg",
  "/SliderImages/istockphoto-2155879454-612x612.jpg",
  "/SliderImages/tw-ai-in-real-estate-2025.jpg",
];

export default function Home() {
  return (
    <main className="flex-1">
      <ImageSlider images={sliderImages} content={heroContent} />
      <ServicesSection data={servicesData} />
      <ProjectsSection data={projectsData} />
      <JourneySection data={journeyData} />
      <WhyUsSection data={whyUsData} />
      <LeadershipSection data={teamData} />
    </main>
  );
}
