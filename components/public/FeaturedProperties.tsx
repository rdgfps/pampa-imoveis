import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PropertyCard } from "./PropertyCard";
import type { PropertyWithImages } from "@/types";

interface Props {
  properties: PropertyWithImages[];
  whatsapp: string;
}

export function FeaturedProperties({ properties }: Props) {
  if (properties.length === 0) return null;

  return (
    <section className="section-py bg-white">
      <div className="container">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="section-label mb-2">Selecionados</p>
            <h2 className="display-md text-ink-900">Imóveis em destaque</h2>
          </div>
          <Link
            href="/imoveis?sort=recentes"
            className="hidden sm:flex items-center gap-2 text-sm text-ink-500 hover:text-ink-800 transition-colors"
          >
            Ver todos
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {properties.map((property, i) => (
            <PropertyCard key={property.id} property={property} priority={i < 3} />
          ))}
        </div>

        <div className="mt-8 sm:hidden">
          <Link href="/imoveis" className="btn-outline w-full justify-center">
            Ver todos os imóveis
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
