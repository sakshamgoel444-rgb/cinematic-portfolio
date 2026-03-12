import { Hero } from "@/components/sections/Hero";
import { SkillsMatrix } from "@/components/sections/SkillsMatrix";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { ContactTerminal } from "@/components/sections/ContactTerminal";
import { Footer } from "@/components/Footer";
import { getSkills } from "@/utils/parseSkills";

export default function Home() {
  const parsedSkills = getSkills();

  return (
    <main className="relative flex flex-col min-h-screen">
      <Hero />
      <SkillsMatrix skillsData={parsedSkills} />
      <CaseStudies />
      <ContactTerminal />
      <Footer />
    </main>
  );
}
