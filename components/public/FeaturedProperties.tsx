import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PropertyCard } from "./PropertyCard";
import { Button } from "@/components/ui/button";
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
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="section-label mb-2">Selecionados</p>
            <h2 className="display-md text-ink-900">Imóveis em destaque</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-500">
              Opções com boa localização, fotos do imóvel e informações essenciais para comparar sem abrir dezenas de abas.
            </p>
          </div>
          <Link
            href="/imoveis?sort=recentes"
            className="hidden items-center gap-2 text-sm font-medium text-ink-500 transition-colors hover:text-ink-800 sm:flex"
          >
            Ver todos
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property, i) => (
            <PropertyCard
              key={property.id}
              property={property}
              priority={i < 3}
              className="animate-card-in"
              style={{ animationDelay: `${i * 70}ms` }}
            />
          ))}
        </div>

        <div className="mt-8 sm:hidden">
          <Button asChild variant="outline" className="w-full">
            <Link href="/imoveis">
              Ver todos os imóveis
              <ArrowRight size={15} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
