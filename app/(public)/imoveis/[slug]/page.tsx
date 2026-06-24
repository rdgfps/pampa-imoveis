import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getPropertyBySlug,
  getRelatedProperties,
  getSiteSettings,
} from "@/lib/queries";
import { PropertyGallery } from "@/components/public/PropertyGallery";
import { PropertySpecs } from "@/components/public/PropertySpecs";
import { PropertyContact } from "@/components/public/PropertyContact";
import { RelatedProperties } from "@/components/public/RelatedProperties";
import { PropertyBreadcrumb } from "@/components/public/PropertyBreadcrumb";
import { formatCurrency, getImageUrl } from "@/lib/utils";
import {
  PROPERTY_TYPE_LABELS,
  PROPERTY_PURPOSE_LABELS,
  PROPERTY_STATUS_LABELS,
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

  return {
    title: property.title,
    description: property.description.slice(0, 160),
    openGraph: {
      title: property.title,
      description: property.description.slice(0, 160),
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

  return (
    <div className="min-h-screen bg-white">
      <div className="container pt-6 pb-2">
        <PropertyBreadcrumb property={property} />
      </div>

      <div className="container pb-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">
          {/* Coluna principal */}
          <div className="lg:col-span-2 space-y-8">
            <PropertyGallery images={images} title={property.title} />

            {/* Cabeçalho do imóvel */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`badge-${property.status}`}
                >
                  {PROPERTY_STATUS_LABELS[property.status]}
                </span>
                <span className={`badge-${property.purpose}`}>
                  {PROPERTY_PURPOSE_LABELS[property.purpose]}
                </span>
                <span className="badge bg-sand-200 text-ink-600">
                  {PROPERTY_TYPE_LABELS[property.type]}
                </span>
              </div>

              <h1 className="display-md text-ink-900 text-balance">
                {property.title}
              </h1>

              <p className="text-ink-500 text-sm">
                {property.neighborhood}, {property.city}
                {property.address && ` — ${property.address}`}
              </p>

              <p className="font-display text-4xl font-medium text-brass-600">
                {formatCurrency(property.price)}
                {property.purpose === "aluguel" && (
                  <span className="text-lg text-ink-400 font-sans font-normal ml-1">/mês</span>
                )}
              </p>

              {(property.condo_fee || property.iptu) && (
                <div className="flex flex-wrap gap-4 text-sm text-ink-500">
                  {property.condo_fee && (
                    <span>Condomínio: {formatCurrency(property.condo_fee)}/mês</span>
                  )}
                  {property.iptu && (
                    <span>IPTU: {formatCurrency(property.iptu)}/ano</span>
                  )}
                </div>
              )}
            </div>

            <PropertySpecs property={property} />

            {/* Descrição */}
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-medium text-ink-800">
                Sobre este imóvel
              </h2>
              <p className="text-ink-600 leading-relaxed whitespace-pre-line">
                {property.description}
              </p>
            </div>

            {/* Características */}
            {property.features && property.features.length > 0 && (
              <div className="space-y-3">
                <h2 className="font-display text-2xl font-medium text-ink-800">
                  Características
                </h2>
                <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {property.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2 text-sm text-ink-600"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-brass-400 shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar de contato */}
          <div className="lg:col-span-1">
            <div className="sticky top-6">
              <PropertyContact
                property={property}
                whatsappNumber={whatsapp}
                whatsappMsg={whatsappMsg}
                settings={settings}
              />
            </div>
          </div>
        </div>

        {/* Imóveis relacionados */}
        {related.length > 0 && (
          <div className="mt-16 pt-12 border-t border-ink-100">
            <RelatedProperties properties={related} whatsapp={whatsapp} />
          </div>
        )}
      </div>
    </div>
  );
}
