import type { Metadata } from "next";
import { getFeaturedProperties, getRecentProperties, getSiteSettings } from "@/lib/queries";
import { getImageUrl } from "@/lib/utils";
import { HeroSection } from "@/components/public/HeroSection";
import { FeaturedProperties } from "@/components/public/FeaturedProperties";
import { RecentProperties } from "@/components/public/RecentProperties";
import { DifferentialsSection } from "@/components/public/DifferentialsSection";
import { RegionsSection } from "@/components/public/RegionsSection";
import { ProcessSection } from "@/components/public/ProcessSection";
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
  const heroCover = featured[0]?.property_images?.find((image) => image.is_cover);
  const heroImageUrl = heroCover ? getImageUrl(heroCover.storage_path) : null;

  return (
    <>
      <HeroSection settings={settings} heroImageUrl={heroImageUrl} />
      <FeaturedProperties properties={featured} whatsapp={whatsapp} />
      <DifferentialsSection />
      <RecentProperties properties={recent} whatsapp={whatsapp} />
      <RegionsSection />
      <ProcessSection />
      <CtaSection settings={settings} />
    </>
  );
}
