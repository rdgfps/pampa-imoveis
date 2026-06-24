import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PropertyCard } from "./PropertyCard";
import type { PropertyWithImages } from "@/types";

interface Props {
  properties: PropertyWithImages[];
  whatsapp: string;
}

export function RecentProperties({ properties }: Props) {
  if (properties.length === 0) return null;

  return (
    <section className="section-py bg-sand-50">
      <div className="container">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="section-label mb-2">Novidades</p>
            <h2 className="display-md text-ink-900">Recém adicionados</h2>
          </div>
          <Link
            href="/imoveis?sort=recentes"
            className="hidden sm:flex items-center gap-2 text-sm text-ink-500 hover:text-ink-800 transition-colors"
          >
            Catálogo completo
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Grid 4 cols no desktop, scroll horizontal no mobile */}
        <div className="-mx-6 px-6 sm:mx-0 sm:px-0 overflow-x-auto scrollbar-hide sm:overflow-visible">
          <div className="flex gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-4 w-max sm:w-auto">
            {properties.map((property) => (
              <div key={property.id} className="w-72 sm:w-auto shrink-0">
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 sm:hidden">
          <Link href="/imoveis" className="btn-outline w-full justify-center">
            Ver catálogo completo
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
