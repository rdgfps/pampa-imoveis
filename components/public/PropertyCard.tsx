import Link from "next/link";
import Image from "next/image";
import { MapPin, Maximize2, Bed, Bath, Car } from "lucide-react";
import { cn, formatCurrency, getImageUrl } from "@/lib/utils";
import {
  PROPERTY_TYPE_LABELS,
  PROPERTY_PURPOSE_LABELS,
  PROPERTY_STATUS_LABELS,
  type PropertyWithImages,
} from "@/types";

interface PropertyCardProps {
  property: PropertyWithImages;
  priority?: boolean;
  className?: string;
}

export function PropertyCard({ property, priority, className }: PropertyCardProps) {
  const cover = property.property_images?.find((i) => i.is_cover);
  const imageUrl = cover
    ? getImageUrl(cover.storage_path)
    : "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80";

  const isSold = property.status === "vendido";
  const isRented = property.status === "alugado";
  const unavailable = isSold || isRented;

  return (
    <Link
      href={`/imoveis/${property.slug}`}
      className={cn(
        "group card flex flex-col transition-all duration-200 hover:shadow-lifted",
        unavailable && "opacity-75",
        className
      )}
    >
      {/* Imagem */}
      <div className="relative aspect-[4/3] overflow-hidden bg-sand-100">
        <Image
          src={imageUrl}
          alt={property.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority={priority}
        />

        {/* Badges superiores */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          <span className={`badge-${property.purpose}`}>
            {PROPERTY_PURPOSE_LABELS[property.purpose]}
          </span>
          {property.is_featured && (
            <span className="badge bg-brass-500 text-white">Destaque</span>
          )}
        </div>

        {/* Status overlay */}
        {unavailable && (
          <div className="absolute inset-0 bg-ink-900/40 flex items-center justify-center">
            <span className="bg-white/90 text-ink-900 text-xs font-medium px-3 py-1 rounded">
              {PROPERTY_STATUS_LABELS[property.status]}
            </span>
          </div>
        )}

        {/* Tipo no canto inferior direito */}
        <span className="absolute bottom-3 right-3 badge bg-ink-900/70 text-white backdrop-blur-sm">
          {PROPERTY_TYPE_LABELS[property.type]}
        </span>
      </div>

      {/* Corpo do card */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        {/* Localização */}
        <div className="flex items-center gap-1.5 text-xs text-ink-400">
          <MapPin size={12} className="shrink-0" />
          <span className="truncate">
            {property.neighborhood}, {property.city}
          </span>
        </div>

        {/* Título */}
        <h3 className="font-medium text-ink-800 leading-snug line-clamp-2 text-[15px]">
          {property.title}
        </h3>

        {/* Specs */}
        <div className="flex items-center flex-wrap gap-3 text-xs text-ink-500 mt-auto pt-1">
          <span className="flex items-center gap-1">
            <Maximize2 size={12} />
            {property.area_m2} m²
          </span>
          {property.bedrooms > 0 && (
            <span className="flex items-center gap-1">
              <Bed size={12} />
              {property.bedrooms}
            </span>
          )}
          {property.bathrooms > 0 && (
            <span className="flex items-center gap-1">
              <Bath size={12} />
              {property.bathrooms}
            </span>
          )}
          {property.parking_spots > 0 && (
            <span className="flex items-center gap-1">
              <Car size={12} />
              {property.parking_spots}
            </span>
          )}
        </div>

        {/* Divider + Preço */}
        <div className="border-t border-ink-100 pt-3 flex items-end justify-between">
          <div>
            <p className="font-display text-xl font-medium text-ink-900">
              {formatCurrency(property.price)}
            </p>
            {property.purpose === "aluguel" && (
              <p className="text-[11px] text-ink-400">/mês</p>
            )}
          </div>
          <span className="text-xs text-ink-400 group-hover:text-brass-600 transition-colors font-medium">
            Ver detalhes →
          </span>
        </div>
      </div>
    </Link>
  );
}
