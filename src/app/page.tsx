import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DomainsSection from "@/components/DomainsSection";
import MissionSection from "@/components/MissionSection";
import ParticipateSection from "@/components/ParticipateSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContributorsSection from "@/components/ContributorsSection";
import ProgrammesSection from "@/components/ProgrammesSection";
import UpdatesSection from "@/components/UpdatesSection";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function AddAutoInnovationPage() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main id="top" className="flex-1">
        <HeroSection />
        <DomainsSection />
        <MissionSection />
        <ParticipateSection />
        <ProjectsSection />
        <ContributorsSection />
        <ProgrammesSection />
        <UpdatesSection />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
