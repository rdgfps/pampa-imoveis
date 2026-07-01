import type { Metadata } from "next";
import { getCities, getPaginatedProperties, getSiteSettings } from "@/lib/queries";
import { whatsappLink } from "@/lib/utils";
import { CatalogFilters } from "@/components/public/CatalogFilters";
import { PropertyGrid } from "@/components/public/PropertyGrid";
import type { PropertyFilters, PropertyPurpose, PropertyType } from "@/types";

export const metadata: Metadata = {
  title: "Imóveis",
  description: "Catálogo de imóveis à venda e para alugar em Pelotas, Canguçu e região.",
};

export const revalidate = 30;

interface SearchParams {
  q?: string;
  type?: string;
  purpose?: string;
  city?: string;
  minPrice?: string;
  maxPrice?: string;
  sort?: string;
  page?: string;
}

const PROPERTY_TYPES: PropertyType[] = [
  "casa",
  "apartamento",
  "terreno",
  "sala_comercial",
  "sobrado",
  "chacara",
  "galpao",
];
const PROPERTY_PURPOSES: PropertyPurpose[] = ["venda", "aluguel"];
const SORT_OPTIONS: NonNullable<PropertyFilters["sort"]>[] = [
  "recentes",
  "menor_preco",
  "maior_preco",
];

function getNumberParam(value?: string) {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
}

export default async function ImoveisPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const filters: PropertyFilters = {
    q: searchParams.q?.trim() || undefined,
    type: PROPERTY_TYPES.includes(searchParams.type as PropertyType)
      ? (searchParams.type as PropertyType)
      : undefined,
    purpose: PROPERTY_PURPOSES.includes(searchParams.purpose as PropertyPurpose)
      ? (searchParams.purpose as PropertyPurpose)
      : undefined,
    city: searchParams.city,
    minPrice: getNumberParam(searchParams.minPrice),
    maxPrice: getNumberParam(searchParams.maxPrice),
    sort: SORT_OPTIONS.includes(searchParams.sort as NonNullable<PropertyFilters["sort"]>)
      ? (searchParams.sort as PropertyFilters["sort"])
      : undefined,
    page: getNumberParam(searchParams.page) ?? 1,
  };

  const [{ properties, total, page, pageCount }, cities, settings] = await Promise.all([
    getPaginatedProperties(filters),
    getCities(),
    getSiteSettings(),
  ]);
  const wpp = whatsappLink(
    settings?.whatsapp_number ?? "555399999999",
    "Olá! Estou olhando o catálogo e gostaria de ajuda para encontrar um imóvel."
  );

  return (
    <div className="min-h-screen bg-sand-50 pb-20 lg:pb-0">
      <div className="border-b border-ink-100 bg-white">
        <div className="container py-10">
          <p className="section-label mb-2">Catálogo</p>
          <h1 className="display-md text-ink-900">Imóveis para comparar com calma</h1>
          <p className="mt-2 text-sm text-ink-600">
            {total === 0
              ? "Nenhum imóvel encontrado com os filtros atuais."
              : `${total} imóvel${total !== 1 ? "is" : ""} encontrado${total !== 1 ? "s" : ""}. Use os filtros para chegar nas opções certas.`}
          </p>
        </div>
      </div>

      <div className="container py-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          <aside className="shrink-0 lg:w-72">
            <CatalogFilters filters={filters} cities={cities} />
          </aside>
          <div className="min-w-0 flex-1">
            <PropertyGrid
              properties={properties}
              page={page}
              pageCount={pageCount}
              filters={filters}
            />
          </div>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-100 bg-white/95 p-3 shadow-lifted backdrop-blur lg:hidden">
        <a
          href={wpp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center justify-center rounded bg-ink-900 px-4 text-sm font-bold text-white transition hover:bg-ink-800"
        >
          Falar com corretor pelo WhatsApp
        </a>
      </div>
    </div>
  );
}
