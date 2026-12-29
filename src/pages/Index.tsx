import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { LocalBusinessJsonLd } from "@/components/JsonLd";
import { useBusinessInfo, usePageMeta } from "@/hooks/use-seo-data";
import HomeHero from "@/components/home/HomeHero";
import HomeLeaks from "@/components/home/HomeLeaks";
import HomePricing from "@/components/home/HomePricing";
import HomeIncluded from "@/components/home/HomeIncluded";
import HomeGallery from "@/components/home/HomeGallery";
import HomeBrandLayer from "@/components/home/HomeBrandLayer";
import HomeProof from "@/components/home/HomeProof";
import HomeFaq from "@/components/home/HomeFaq";
import HomeFinalCta from "@/components/home/HomeFinalCta";
import { useHomeGraphicMotion } from "@/hooks/use-home-graphic-motion";

const Index = () => {
  const graphicMotionRef = useHomeGraphicMotion();
  const { data: businessInfo } = useBusinessInfo();
  const pageMeta = usePageMeta("home");

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main ref={graphicMotionRef} className="home-2027 flex-1">
        <SEOHead {...pageMeta} />
        <LocalBusinessJsonLd business={businessInfo} />

        <HomeHero />
        <HomeLeaks />
        <HomePricing />
        <HomeIncluded />
        <HomeGallery />
        <HomeBrandLayer />
        <HomeProof />
        <HomeFaq />
        <HomeFinalCta />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
