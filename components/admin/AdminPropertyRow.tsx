"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Pencil, Star } from "lucide-react";
import { toggleFeaturedAction, toggleActiveAction } from "@/actions/property.actions";
import { formatCurrency, getImageUrl } from "@/lib/utils";
import { PROPERTY_STATUS_LABELS, type PropertyWithImages } from "@/types";

export function AdminPropertyRow({ property }: { property: PropertyWithImages }) {
  const router = useRouter();
  const cover = property.property_images?.find((i) => i.is_cover);

  async function onToggleFeatured() {
    const result = await toggleFeaturedAction(property.id, !property.is_featured);
    if (!result.success) { toast.error(result.error); return; }
    toast.success(property.is_featured ? "Removido dos destaques." : "Adicionado aos destaques.");
    router.refresh();
  }

  async function onToggleActive() {
    const result = await toggleActiveAction(property.id, !property.is_active);
    if (!result.success) { toast.error(result.error); return; }
    toast.success(property.is_active ? "Imóvel desativado." : "Imóvel ativado.");
    router.refresh();
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_auto_auto_auto] gap-4 px-5 py-4 items-center hover:bg-sand-50 transition-colors">
      {/* Info */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="relative w-12 h-10 rounded bg-sand-100 overflow-hidden shrink-0">
          {cover && (
            <Image
              src={getImageUrl(cover.storage_path)}
              alt={property.title}
              fill
              sizes="48px"
              className="object-cover"
            />
          )}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-ink-800 truncate">{property.title}</p>
          <p className="text-xs text-ink-400">
            {property.neighborhood}, {property.city} · {formatCurrency(property.price)}
          </p>
        </div>
      </div>

      {/* Status */}
      <div className="hidden sm:flex">
        <span className={`badge-${property.status}`}>
          {PROPERTY_STATUS_LABELS[property.status]}
        </span>
      </div>

      {/* Destaque toggle */}
      <div className="hidden sm:flex items-center">
        <button
          onClick={onToggleFeatured}
          title={property.is_featured ? "Remover destaque" : "Marcar como destaque"}
          className={`w-7 h-7 rounded flex items-center justify-center transition-colors ${
            property.is_featured
              ? "bg-brass-100 text-brass-600 hover:bg-brass-200"
              : "text-ink-300 hover:text-brass-500 hover:bg-brass-50"
          }`}
        >
          <Star size={14} fill={property.is_featured ? "currentColor" : "none"} />
        </button>
      </div>

      {/* Ativo toggle */}
      <div className="hidden sm:flex items-center">
        <button
          onClick={onToggleActive}
          role="switch"
          aria-checked={property.is_active}
          className="relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-brass-500"
          style={{ backgroundColor: property.is_active ? "#1c2b3a" : "#dfe4e8" }}
        >
          <span
            className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
              property.is_active ? "translate-x-4" : "translate-x-1"
            }`}
          />
        </button>
      </div>

      {/* Edit link */}
      <div>
        <Link
          href={`/admin/imoveis/${property.id}`}
          className="flex items-center gap-1.5 text-xs text-ink-500 hover:text-ink-800 transition-colors px-2.5 py-1.5 rounded hover:bg-sand-100"
        >
          <Pencil size={12} />
          <span className="hidden sm:inline">Editar</span>
        </Link>
      </div>
    </div>
  );
}
