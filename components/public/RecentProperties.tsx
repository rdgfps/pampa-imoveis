import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PropertyCard } from "./PropertyCard";
import { Button } from "@/components/ui/button";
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
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="section-label mb-2">Novidades</p>
            <h2 className="display-md text-ink-900">Recém adicionados</h2>
          </div>
          <Link
            href="/imoveis?sort=recentes"
            className="hidden items-center gap-2 text-sm font-medium text-ink-500 transition-colors hover:text-ink-800 sm:flex"
          >
            Catálogo completo
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="-mx-6 overflow-x-auto px-6 scrollbar-hide sm:mx-0 sm:overflow-visible sm:px-0">
          <div className="flex w-max gap-4 sm:grid sm:w-auto sm:grid-cols-2 lg:grid-cols-4">
            {properties.map((property, i) => (
              <div
                key={property.id}
                className="w-72 shrink-0 animate-card-in sm:w-auto"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 sm:hidden">
          <Button asChild variant="outline" className="w-full">
            <Link href="/imoveis">
              Ver catálogo completo
              <ArrowRight size={15} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
