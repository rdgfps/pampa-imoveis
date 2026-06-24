import type { Metadata } from "next";
import { getPaginatedProperties, getCities } from "@/lib/queries";
import { PropertyGrid } from "@/components/public/PropertyGrid";
import { CatalogFilters } from "@/components/public/CatalogFilters";
import type { PropertyFilters, PropertyType, PropertyPurpose } from "@/types";

export const metadata: Metadata = {
  title: "Imóveis",
  description: "Catálogo completo de imóveis à venda e para alugar em Pelotas, Canguçu e região.",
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

  const [{ properties, total, page, pageCount }, cities] = await Promise.all([
    getPaginatedProperties(filters),
    getCities(),
  ]);

  return (
    <div className="min-h-screen bg-sand-50">
      <div className="bg-white border-b border-ink-100">
        <div className="container py-10">
          <p className="section-label mb-2">Catálogo</p>
          <h1 className="display-md text-ink-900">Imóveis disponíveis</h1>
          <p className="mt-2 text-ink-500 text-sm">
            {total === 0
              ? "Nenhum imóvel encontrado."
              : `${total} imóvel${total !== 1 ? "is" : ""} encontrado${total !== 1 ? "s" : ""}.`}
          </p>
        </div>
      </div>

      <div className="container py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-72 shrink-0">
            <CatalogFilters filters={filters} cities={cities} />
          </aside>
          <div className="flex-1 min-w-0">
            <PropertyGrid
              properties={properties}
              page={page}
              pageCount={pageCount}
              filters={filters}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
