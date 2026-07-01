"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Eye, Pencil, Star } from "lucide-react";
import { toggleActiveAction, toggleFeaturedAction } from "@/actions/property.actions";
import { formatCurrency, getImageUrl } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  PROPERTY_PUBLICATION_STATUS_LABELS,
  PROPERTY_STATUS_LABELS,
  type PropertyWithImages,
} from "@/types";

export function AdminPropertyRow({ property }: { property: PropertyWithImages }) {
  const router = useRouter();
  const cover = property.property_images?.find((i) => i.is_cover);

  async function onToggleFeatured() {
    const result = await toggleFeaturedAction(property.id, !property.is_featured);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    toast.success(property.is_featured ? "Removido dos destaques." : "Adicionado aos destaques.");
    router.refresh();
  }

  async function onToggleActive() {
    const result = await toggleActiveAction(property.id, !property.is_active);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    toast.success(property.is_active ? "Imóvel desativado." : "Imóvel ativado.");
    router.refresh();
  }

  return (
    <div className="grid grid-cols-1 items-center gap-4 px-5 py-4 transition-colors hover:bg-sand-50 sm:grid-cols-[1fr_auto_auto_auto_auto]">
      <div className="flex min-w-0 items-center gap-3">
        <div className="relative h-10 w-12 shrink-0 overflow-hidden rounded bg-sand-100">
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
          <div className="flex items-center gap-2">
            <p className="truncate text-sm font-medium text-ink-800">{property.title}</p>
            {property.is_promotion && (
              <span className="badge bg-red-50 text-red-700">Promoção</span>
            )}
          </div>
          <p className="truncate text-xs text-ink-500">
            {property.property_code && `${property.property_code} · `}
            {property.neighborhood}, {property.city} · {formatCurrency(property.price)}
          </p>
          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-ink-400">
            <Eye size={11} />
            {property.view_count ?? 0} visualizações
          </p>
        </div>
      </div>

      <div className="hidden flex-col gap-1 sm:flex">
        <span className={`badge-${property.status}`}>
          {PROPERTY_STATUS_LABELS[property.status]}
        </span>
        <span className="badge bg-sand-100 text-ink-600">
          {PROPERTY_PUBLICATION_STATUS_LABELS[property.publication_status]}
        </span>
      </div>

      <div className="hidden items-center sm:flex">
        <Button
          onClick={onToggleFeatured}
          title={property.is_featured ? "Remover destaque" : "Marcar como destaque"}
          variant="ghost"
          size="icon"
          className={`h-7 w-7 ${
            property.is_featured
              ? "bg-brass-100 text-brass-600 hover:bg-brass-200"
              : "text-ink-300 hover:bg-brass-50 hover:text-brass-500"
          }`}
        >
          <Star size={14} fill={property.is_featured ? "currentColor" : "none"} />
        </Button>
      </div>

      <div className="hidden items-center sm:flex">
        <Switch checked={property.is_active} onCheckedChange={onToggleActive} />
      </div>

      <div>
        <Link
          href={`/admin/imoveis/${property.id}`}
          className="flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs text-ink-500 transition-colors hover:bg-sand-100 hover:text-ink-800"
        >
          <Pencil size={12} />
          <span className="hidden sm:inline">Editar</span>
        </Link>
      </div>
    </div>
  );
}
