import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import { Bath, Bed, Car, MapPin, Maximize2 } from "lucide-react";
import { cn, formatCurrency, getImageUrl } from "@/lib/utils";
import {
  PROPERTY_PURPOSE_LABELS,
  PROPERTY_STATUS_LABELS,
  PROPERTY_TYPE_LABELS,
  type PropertyWithImages,
} from "@/types";

interface PropertyCardProps {
  property: PropertyWithImages;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function PropertyCard({ property, priority, className, style }: PropertyCardProps) {
  const cover = property.property_images?.find((i) => i.is_cover);
  const imageUrl = cover ? getImageUrl(cover.storage_path) : null;

  const isSold = property.status === "vendido";
  const isRented = property.status === "alugado";
  const unavailable = isSold || isRented;
  const monthlyCosts = [
    property.condo_fee ? `Cond. ${formatCurrency(property.condo_fee)}` : null,
    property.iptu ? `IPTU ${formatCurrency(property.iptu)}` : null,
  ].filter(Boolean);

  return (
    <Link
      href={`/imoveis/${property.slug}`}
      className={cn(
        "group card flex flex-col transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lifted",
        unavailable && "opacity-75",
        className
      )}
      style={style}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-sand-100">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={property.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            priority={priority}
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-sand-100 to-ink-100 px-6 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">
              Foto em atualização
            </span>
          </div>
        )}

        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          <span className="badge animate-badge-in bg-white/95 text-ink-900 shadow-sm ring-1 ring-black/5 backdrop-blur-sm">
            {PROPERTY_PURPOSE_LABELS[property.purpose]}
          </span>
          {property.is_promotion && (
            <span className="badge animate-badge-in bg-red-600 text-white shadow-sm ring-1 ring-black/5 [animation-delay:70ms]">
              Promoção
            </span>
          )}
          {property.is_featured && (
            <span className="badge animate-badge-in bg-brass-600 text-white shadow-sm ring-1 ring-black/5 [animation-delay:90ms]">
              Selecionado
            </span>
          )}
        </div>

        {unavailable && (
          <div className="absolute inset-0 flex items-center justify-center bg-ink-900/50">
            <span className="rounded bg-white/95 px-3 py-1 text-xs font-semibold text-ink-900">
              {PROPERTY_STATUS_LABELS[property.status]}
            </span>
          </div>
        )}

        <span className="badge absolute bottom-3 right-3 bg-ink-900/75 text-white backdrop-blur-sm">
          {PROPERTY_TYPE_LABELS[property.type]}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center gap-1.5 text-xs font-medium text-ink-500">
          <MapPin size={12} className="shrink-0" aria-hidden="true" />
          <span className="truncate">
            {property.neighborhood}, {property.city}
          </span>
        </div>

        {(property.property_code || property.condominium_name) && (
          <p className="line-clamp-1 text-[11px] font-semibold uppercase tracking-wide text-ink-400">
            {[property.property_code, property.condominium_name].filter(Boolean).join(" · ")}
          </p>
        )}

        <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-ink-900">
          {property.title}
        </h3>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-1 text-xs text-ink-500">
          <span className="flex items-center gap-1" title="Área">
            <Maximize2 size={12} aria-hidden="true" />
            {property.area_m2} m²
          </span>
          {property.bedrooms > 0 && (
            <span className="flex items-center gap-1" title="Dormitórios">
              <Bed size={12} aria-hidden="true" />
              {property.bedrooms} dorm.
            </span>
          )}
          {property.bathrooms > 0 && (
            <span className="flex items-center gap-1" title="Banheiros">
              <Bath size={12} aria-hidden="true" />
              {property.bathrooms} ban.
            </span>
          )}
          {property.parking_spots > 0 && (
            <span className="flex items-center gap-1" title="Vagas">
              <Car size={12} aria-hidden="true" />
              {property.parking_spots} vaga
            </span>
          )}
        </div>

        {monthlyCosts.length > 0 && (
          <p className="line-clamp-1 text-[11px] font-medium text-ink-400">
            {monthlyCosts.join(" · ")}
          </p>
        )}

        <div className="flex items-end justify-between border-t border-ink-100 pt-3">
          <div>
            <p className="font-display text-xl font-bold text-ink-900">
              {formatCurrency(property.price)}
            </p>
            {property.purpose === "aluguel" && (
              <p className="text-[11px] text-ink-500">por mês</p>
            )}
          </div>
          <span className="text-xs font-semibold text-ink-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-brass-600">
            Ver detalhes →
          </span>
        </div>
      </div>
    </Link>
  );
}
