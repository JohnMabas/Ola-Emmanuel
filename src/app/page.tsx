import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import WorkSamplesSlider from "@/components/WorkSamplesSlider";
import SocialPagesSection from "@/components/SocialPagesSection";
import ExperienceSection from "@/components/ExperienceSection";
import AchievementsSection from "@/components/AchievementsSection";
import ProcessSection from "@/components/ProcessSection";
import SkillsSection from "@/components/SkillsSection";
import EducationSection from "@/components/EducationSection";
import FaqsSection from "@/components/FaqsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <WorkSamplesSlider />
        <SocialPagesSection />
        <ExperienceSection />
        <AchievementsSection />
        <ProcessSection />
        <SkillsSection />
        <EducationSection />
        <FaqsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
