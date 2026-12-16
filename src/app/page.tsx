import { getSiteAssetManifest } from "@/lib/asset-manifest";
import { HeroSection } from "@/components/sections/HeroSection";
import { StrategicFoundationSection } from "@/components/sections/StrategicFoundationSection";
import { AboutApproachSection } from "@/components/sections/AboutApproachSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ConversionArchitectureSection } from "@/components/sections/ConversionArchitectureSection";
import { ScalableLocalSeoSection } from "@/components/sections/ScalableLocalSeoSection";
import { EstimateWorkflowSection } from "@/components/sections/EstimateWorkflowSection";
import { TechnicalFoundationSection } from "@/components/sections/TechnicalFoundationSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { OngoingGrowthSection } from "@/components/sections/OngoingGrowthSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { AiIntegrationsSection } from "@/components/sections/AiIntegrationsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ContactInquirySection } from "@/components/sections/ContactInquirySection";

export default function HomePage() {
  const manifest = getSiteAssetManifest();

  return (
    <main>
      <HeroSection heroAssets={manifest.hero} />
      <StrategicFoundationSection />
      <AboutApproachSection aboutAsset={manifest.about} />
      <ServicesSection serviceAssets={manifest.services} />
      <ConversionArchitectureSection
        conversionAsset={manifest.services.homepageConversionArchitecture}
      />
      <ScalableLocalSeoSection />
      <EstimateWorkflowSection />
      <TechnicalFoundationSection />
      <SelectedWorkSection projectAssets={manifest.projects} />
      <OngoingGrowthSection />
      <ProcessSection />
      <AiIntegrationsSection aiAssets={manifest.ai} />
      <FaqSection />
      <FinalCtaSection ctaModelAsset={manifest.process.ctaModel} />
      <ContactInquirySection />
    </main>
  );
}
