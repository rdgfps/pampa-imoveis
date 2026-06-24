import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatArea(value: number): string {
  return `${new Intl.NumberFormat("pt-BR").format(value)} m²`;
}

export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Resolve a imagem de um imóvel a partir do valor salvo em
 * property_images.storage_path. Aceita tanto URLs externas completas
 * (usadas pelos dados de exemplo) quanto caminhos relativos do bucket
 * "property-images" do Supabase Storage.
 */
export function getImageUrl(storagePath: string): string {
  if (storagePath.startsWith("http://") || storagePath.startsWith("https://")) {
    return storagePath;
  }
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  return `${base}/storage/v1/object/public/property-images/${storagePath}`;
}

export function whatsappLink(rawNumber: string, message?: string): string {
  const digits = rawNumber.replace(/\D/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}

export function formatPropertySpecs(property: {
  area_m2: number;
  bedrooms: number;
  bathrooms: number;
  parking_spots: number;
}): string {
  const parts = [formatArea(property.area_m2)];
  if (property.bedrooms > 0) parts.push(`${property.bedrooms} quartos`);
  if (property.bathrooms > 0) parts.push(`${property.bathrooms} banheiros`);
  if (property.parking_spots > 0) parts.push(`${property.parking_spots} vagas`);
  return parts.join(" · ");
}
