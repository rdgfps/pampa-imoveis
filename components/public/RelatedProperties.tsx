import { PropertyCard } from "./PropertyCard";
import type { PropertyWithImages } from "@/types";

export function RelatedProperties({
  properties,
  whatsapp,
}: {
  properties: PropertyWithImages[];
  whatsapp: string;
}) {
  return (
    <div>
      <h2 className="font-display text-2xl font-medium text-ink-800 mb-6">
        Imóveis semelhantes
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {properties.map((p) => (
          <PropertyCard key={p.id} property={p} />
        ))}
      </div>
    </div>
  );
}
