import { Maximize2, Bed, Bath, Car, Home } from "lucide-react";
import { PROPERTY_TYPE_LABELS, type PropertyWithImages } from "@/types";
import { formatArea } from "@/lib/utils";

export function PropertySpecs({ property }: { property: PropertyWithImages }) {
  const specs = [
    { icon: Maximize2, label: "Área total", value: formatArea(property.area_m2) },
    ...(property.bedrooms > 0
      ? [{ icon: Bed, label: "Quartos", value: String(property.bedrooms) }]
      : []),
    ...(property.bathrooms > 0
      ? [{ icon: Bath, label: "Banheiros", value: String(property.bathrooms) }]
      : []),
    ...(property.parking_spots > 0
      ? [{ icon: Car, label: "Vagas", value: String(property.parking_spots) }]
      : []),
    { icon: Home, label: "Tipo", value: PROPERTY_TYPE_LABELS[property.type] },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px bg-ink-100 rounded-lg overflow-hidden border border-ink-100">
      {specs.map(({ icon: Icon, label, value }) => (
        <div key={label} className="bg-white px-4 py-4 flex flex-col gap-1.5">
          <Icon size={16} className="text-brass-500" />
          <p className="text-[11px] text-ink-400 uppercase tracking-wider">{label}</p>
          <p className="font-medium text-ink-800 text-sm">{value}</p>
        </div>
      ))}
    </div>
  );
}
