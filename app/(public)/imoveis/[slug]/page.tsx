import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import {
  getPropertyBySlug,
  getRelatedProperties,
  getSiteSettings,
  incrementPropertyView,
} from "@/lib/queries";
import { formatCurrency, getImageUrl, whatsappLink } from "@/lib/utils";
import { PropertyBreadcrumb } from "@/components/public/PropertyBreadcrumb";
import { PropertyContact } from "@/components/public/PropertyContact";
import { PropertyGallery } from "@/components/public/PropertyGallery";
import { PropertySpecs } from "@/components/public/PropertySpecs";
import { RelatedProperties } from "@/components/public/RelatedProperties";
import { SharePropertyButton } from "@/components/public/SharePropertyButton";
import {
  PROPERTY_PURPOSE_LABELS,
  PROPERTY_STATUS_LABELS,
  PROPERTY_TYPE_LABELS,
} from "@/types";

export const revalidate = 60;

interface Params {
  slug: string;
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const property = await getPropertyBySlug(params.slug);
  if (!property) return { title: "Imóvel não encontrado" };

  const coverImage = property.property_images?.find((i) => i.is_cover);
  const description = property.description.slice(0, 160);

  return {
    title: property.title,
    description,
    openGraph: {
      title: property.title,
      description,
      type: "website",
      images: coverImage ? [getImageUrl(coverImage.storage_path)] : [],
    },
  };
}

export default async function PropertyPage({ params }: { params: Params }) {
  const [property, settings] = await Promise.all([
    getPropertyBySlug(params.slug),
    getSiteSettings(),
  ]);

  if (!property) notFound();

  const requestHeaders = headers();
  await incrementPropertyView(
    property.id,
    requestHeaders.get("user-agent"),
    requestHeaders.get("referer")
  );

  const related = await getRelatedProperties(property, 4);
  const whatsapp = settings?.whatsapp_number ?? "555399999999";

  const images = [...(property.property_images ?? [])].sort((a, b) => {
    if (a.is_cover) return -1;
    if (b.is_cover) return 1;
    return a.sort_order - b.sort_order;
  });

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "";
  const propertyUrl = siteUrl ? `${siteUrl}/imoveis/${property.slug}` : `/imoveis/${property.slug}`;
  const whatsappMsg = `Olá! Tenho interesse no imóvel: *${property.title}* (${formatCurrency(property.price)}) — ${propertyUrl}`;
  const mobileWhatsapp = whatsappLink(whatsapp, whatsappMsg);
  const imageUrls = images.map((image) => getImageUrl(image.storage_path));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    description: property.description,
    image: imageUrls,
    url: propertyUrl,
    datePosted: property.created_at,
    address: {
      "@type": "PostalAddress",
      streetAddress: property.address ?? undefined,
      addressLocality: property.city,
      addressRegion: "RS",
      addressCountry: "BR",
    },
    floorSize: {
      "@type": "QuantitativeValue",
      value: property.area_m2,
      unitCode: "MTK",
    },
    numberOfBedrooms: property.bedrooms || undefined,
    numberOfBathroomsTotal: property.bathrooms || undefined,
    seller: {
      "@type": "RealEstateAgent",
      name: settings?.agency_name ?? "Pampa Imóveis",
      telephone: settings?.phone ?? settings?.whatsapp_number ?? undefined,
      email: settings?.email ?? undefined,
      address: settings?.address ?? undefined,
    },
    offers: {
      "@type": "Offer",
      price: property.price,
      priceCurrency: "BRL",
      availability:
        property.status === "disponivel"
          ? "https://schema.org/InStock"
          : "https://schema.org/SoldOut",
      url: propertyUrl,
    },
  };

  return (
    <div className="min-h-screen bg-white pb-20 lg:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container pb-2 pt-6">
        <PropertyBreadcrumb property={property} />
      </div>

      <div className="container pb-16 lg:pb-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-14">
          <div className="space-y-8 lg:col-span-2">
            <PropertyGallery images={images} title={property.title} />

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`badge-${property.status}`}>
                  {PROPERTY_STATUS_LABELS[property.status]}
                </span>
                <span className={`badge-${property.purpose}`}>
                  {PROPERTY_PURPOSE_LABELS[property.purpose]}
                </span>
                <span className="badge bg-sand-200 text-ink-600">
                  {PROPERTY_TYPE_LABELS[property.type]}
                </span>
                {property.is_promotion && (
                  <span className="badge bg-red-50 text-red-700">Promoção</span>
                )}
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-3">
                  <h1 className="display-md text-balance text-ink-900">{property.title}</h1>

                  <p className="text-sm text-ink-600">
                    {property.neighborhood}, {property.city}
                    {property.address && ` — ${property.address}`}
                  </p>
                  {(property.property_code || property.condominium_name) && (
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">
                      {[property.property_code, property.condominium_name]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  )}
                </div>

                <div className="shrink-0">
                  <SharePropertyButton title={property.title} url={propertyUrl} />
                </div>
              </div>

              <div>
                <p className="font-display text-4xl font-bold text-brass-600">
                  {formatCurrency(property.price)}
                  {property.purpose === "aluguel" && (
                    <span className="ml-1 font-sans text-lg font-normal text-ink-500">
                      por mês
                    </span>
                  )}
                </p>

                {(property.condo_fee || property.iptu) && (
                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-ink-600">
                    {property.condo_fee && (
                      <span>Condomínio: {formatCurrency(property.condo_fee)}/mês</span>
                    )}
                    {property.iptu && <span>IPTU: {formatCurrency(property.iptu)}/ano</span>}
                  </div>
                )}
              </div>
            </div>

            <PropertySpecs property={property} />

            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-ink-800">
                Sobre este imóvel
              </h2>
              <p className="whitespace-pre-line leading-relaxed text-ink-600">
                {property.description}
              </p>
            </div>

            {property.features && property.features.length > 0 && (
              <div className="space-y-3">
                <h2 className="font-display text-2xl font-bold text-ink-800">
                  Características
                </h2>
                <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {property.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-sm text-ink-600">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brass-400" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <PropertyContact
                whatsappNumber={whatsapp}
                whatsappMsg={whatsappMsg}
                settings={settings}
              />
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-16 border-t border-ink-100 pt-12">
            <RelatedProperties properties={related} whatsapp={whatsapp} />
          </div>
        )}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-100 bg-white/95 p-3 shadow-lifted backdrop-blur lg:hidden">
        <a
          href={mobileWhatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center justify-center rounded bg-brass-500 px-4 text-sm font-bold text-white transition hover:bg-brass-600"
        >
          Tenho interesse pelo WhatsApp
        </a>
      </div>
    </div>
  );
}
