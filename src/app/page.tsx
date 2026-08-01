import { HeroSection } from "@/components/hero/hero-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { MissionProfileSection } from "@/components/mission-profile/mission-profile-section";
import { AchievementsSection } from "@/components/sections/achievements-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ResearchSection } from "@/components/sections/research-section";
import { SkillsSection } from "@/components/sections/skills-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MissionProfileSection />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <ResearchSection />
      <AchievementsSection />
      <ContactSection />
      <SiteFooter />
    </>
  );
}