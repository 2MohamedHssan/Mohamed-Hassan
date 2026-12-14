import HeroCinematic from "@/components/sections/HeroCinematic";
import SkillsSection from "@/components/sections/SkillsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import StoryJourneySection from "@/components/sections/StoryJourneySection";
import Certifications from "@/components/sections/Certifications";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="flex-1 w-full bg-[#000000] text-white overflow-x-clip">
      {/* Sticky Hero/About Stage stays fixed while Skills curtain glides cleanly over it */}
      <div className="relative">
        <HeroCinematic />
        <SkillsSection />
      </div>
      <ExperienceSection />
      <ProjectsSection />
      <StoryJourneySection />
      <Certifications />
      <ContactSection />
    </main>
  );
}
