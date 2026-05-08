import { ContactSection } from "@/components/Home/ContactSection";
import { HeroSection } from "@/components/Home/HeroSection";
import { ProjectsSection } from "@/components/Home/ProjectsSection";
import { StackSection } from "@/components/Home/StackSection";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 font-sans pt-10 md:pt-20 w-full gap-20">
      <HeroSection />
      <StackSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
}
