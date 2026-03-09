import { HomeHeader } from "./ui/HomeHeader";
import { HeroSection } from "./ui/HeroSection";
import { TrustedCompanies } from "./ui/TrustedCompanies";
import { FeaturesGrid } from "./ui/FeaturesGrid";
import { DeepDiveSection } from "./ui/DeepDiveSection";
import { FaqSection } from "./ui/FaqSection";
import { HomeFooter } from "./ui/HomeFooter";

export const HomePage = () => {
  return (
    <>
      <HomeHeader />
      <main>
        <HeroSection />
        <TrustedCompanies />
        <FeaturesGrid />
        <DeepDiveSection />
        <FaqSection />
      </main>
      <HomeFooter />
    </>
  );
};
