import { PageContainer } from "@/components/layout/PageContainer";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { AboutSection } from "@/components/portfolio/AboutSection";
import { SkillsSection } from "@/components/portfolio/SkillsSection";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { ContactSection } from "@/components/portfolio/ContactSection";

export default function Home() {
  return (
    <PageContainer size="default" className="flex flex-col gap-12 sm:gap-20 py-4 sm:py-8">
      {/* Hero Section */}
      <HeroSection />

      {/* About Me Section */}
      <AboutSection showCta={true} />

      {/* Technical Skills Section */}
      <SkillsSection />

      {/* Featured Projects Section */}
      <ProjectsSection limit={4} showAllCta={true} />

      {/* Professional Experience Section */}
      <ExperienceSection />

      {/* Contact Section */}
      <ContactSection />
    </PageContainer>
  );
}
