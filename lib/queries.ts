import { createClient } from "@/lib/supabase/server";
import type { PropertyFilters, PropertyWithImages, SiteSettings } from "@/types";

const PAGE_SIZE = 12;

function sanitizeSearchTerm(value?: string): string | null {
  const cleaned = value?.replace(/[%_,()]/g, " ").replace(/\s+/g, " ").trim();
  return cleaned || null;
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  const supabase = createClient();
  const { data } = await supabase.from("site_settings").select("*").single();
  return data ?? null;
}

export async function getFeaturedProperties(): Promise<PropertyWithImages[]> {
  const supabase = createClient();
  const { data } = await supabase
    .from("properties")
    .select("*, property_images(*)")
    .eq("is_featured", true)
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(6);
  return (data as PropertyWithImages[]) ?? [];
}

export async function getRecentProperties(limit = 8): Promise<PropertyWithImages[]> {
  const supabase = createClient();
  const { data } = await supabase
    .from("properties")
    .select("*, property_images(*)")
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(limit);
  return (data as PropertyWithImages[]) ?? [];
}

export async function getPropertyBySlug(
  slug: string
): Promise<PropertyWithImages | null> {
  const supabase = createClient();
  const { data } = await supabase
    .from("properties")
    .select("*, property_images(*)")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();
  return (data as PropertyWithImages) ?? null;
}

export async function getPropertyById(
  id: string
): Promise<PropertyWithImages | null> {
  const supabase = createClient();
  const { data } = await supabase
    .from("properties")
    .select("*, property_images(*)")
    .eq("id", id)
    .single();
  return (data as PropertyWithImages) ?? null;
}

export async function getRelatedProperties(
  current: PropertyWithImages,
  limit = 4
): Promise<PropertyWithImages[]> {
  const supabase = createClient();
  const { data } = await supabase
    .from("properties")
    .select("*, property_images(*)")
    .eq("is_active", true)
    .eq("type", current.type)
    .eq("purpose", current.purpose)
    .neq("id", current.id)
    .limit(limit);
  return (data as PropertyWithImages[]) ?? [];
}

export interface PaginatedProperties {
  properties: PropertyWithImages[];
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
}

export async function getPaginatedProperties(
  filters: PropertyFilters
): Promise<PaginatedProperties> {
  const supabase = createClient();
  const page = Math.max(1, filters.page ?? 1);
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  let query = supabase
    .from("properties")
    .select("*, property_images(*)", { count: "exact" })
    .eq("is_active", true);

  if (filters.type) query = query.eq("type", filters.type);
  if (filters.purpose) query = query.eq("purpose", filters.purpose);
  if (filters.city) query = query.ilike("city", `%${filters.city}%`);
  if (filters.minPrice) query = query.gte("price", filters.minPrice);
  if (filters.maxPrice) query = query.lte("price", filters.maxPrice);
  const searchTerm = sanitizeSearchTerm(filters.q);
  if (searchTerm) {
    query = query.or(
      `title.ilike.%${searchTerm}%,neighborhood.ilike.%${searchTerm}%,city.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%`
    );
  }

  switch (filters.sort) {
    case "menor_preco":
      query = query.order("price", { ascending: true });
      break;
    case "maior_preco":
      query = query.order("price", { ascending: false });
      break;
    default:
      query = query.order("created_at", { ascending: false });
  }

  query = query.range(from, to);

  const { data, count } = await query;
  const total = count ?? 0;

  return {
    properties: (data as PropertyWithImages[]) ?? [],
    total,
    page,
    pageSize: PAGE_SIZE,
    pageCount: Math.ceil(total / PAGE_SIZE),
  };
}

// Admin: lê todos os imóveis (ativos e inativos)
export async function getAllPropertiesAdmin(
  q?: string
): Promise<PropertyWithImages[]> {
  const supabase = createClient();
  let query = supabase
    .from("properties")
    .select("*, property_images(*)")
    .order("created_at", { ascending: false });

  const searchTerm = sanitizeSearchTerm(q);
  if (searchTerm) {
    query = query.or(
      `title.ilike.%${searchTerm}%,city.ilike.%${searchTerm}%,neighborhood.ilike.%${searchTerm}%`
    );
  }

  const { data } = await query;
  return (data as PropertyWithImages[]) ?? [];
}

// Retorna cidades únicas para filtro
export async function getCities(): Promise<string[]> {
  const supabase = createClient();
  const { data } = await supabase
    .from("properties")
    .select("city")
    .eq("is_active", true)
    .order("city");

  if (!data) return [];
  const unique = [...new Set(data.map((d) => d.city as string))];
  return unique;
}
