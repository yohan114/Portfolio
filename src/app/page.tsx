import { ContactFooter } from "@/components/ContactFooter";
import { EngineeringMethods } from "@/components/EngineeringMethods";
import { ErpCaseStudy } from "@/components/ErpCaseStudy";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { SkillsMatrix } from "@/components/SkillsMatrix";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <EngineeringMethods />
        <ProjectsGrid />
        <ErpCaseStudy />
        <ExperienceTimeline />
        <SkillsMatrix />
      </main>
      <ContactFooter />
    </div>
  );
}
