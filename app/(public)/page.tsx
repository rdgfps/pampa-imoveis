import type { Metadata } from "next";
import { getSiteSettings, getFeaturedProperties, getRecentProperties } from "@/lib/queries";
import { HeroSection } from "@/components/public/HeroSection";
import { FeaturedProperties } from "@/components/public/FeaturedProperties";
import { RecentProperties } from "@/components/public/RecentProperties";
import { DifferentialsSection } from "@/components/public/DifferentialsSection";
import { RegionsSection } from "@/components/public/RegionsSection";
import { ProcessSection } from "@/components/public/ProcessSection";
import { TestimonialsSection } from "@/components/public/TestimonialsSection";
import { CtaSection } from "@/components/public/CtaSection";

export const metadata: Metadata = {
  title: "Pampa Imóveis — Pelotas e região",
};

export const revalidate = 60;

export default async function HomePage() {
  const [settings, featured, recent] = await Promise.all([
    getSiteSettings(),
    getFeaturedProperties(),
    getRecentProperties(8),
  ]);

  const whatsapp = settings?.whatsapp_number ?? "555399999999";

  return (
    <>
      <HeroSection settings={settings} />
      <FeaturedProperties properties={featured} whatsapp={whatsapp} />
      <DifferentialsSection />
      <RecentProperties properties={recent} whatsapp={whatsapp} />
      <RegionsSection />
      <ProcessSection />
      <TestimonialsSection />
      <CtaSection settings={settings} />
    </>
  );
}
