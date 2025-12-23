import { PublicLayout } from "@/components/layout/PublicLayout";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { FeaturedAlumni } from "@/components/home/FeaturedAlumni";
import { UpcomingEvents } from "@/components/home/UpcomingEvents";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <PublicLayout>
      <HeroSection />
      <FeaturesSection />
      <FeaturedAlumni />
      <UpcomingEvents />
      <CTASection />
    </PublicLayout>
  );
};

export default Index;
