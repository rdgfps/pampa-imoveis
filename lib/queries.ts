import { createClient } from "@/lib/supabase/server";
import type { PropertyFilters, PropertyWithImages, SiteSettings } from "@/types";

const PAGE_SIZE = 12;

function sanitizeSearchTerm(value?: string): string | null {
  const cleaned = value?.replace(/[%_,()]/g, " ").replace(/\s+/g, " ").trim();
  return cleaned || null;
}

function getSupabase() {
  try {
    return createClient();
  } catch (error) {
    console.error("Supabase client initialization failed", error);
    return null;
  }
}

function logQueryError(scope: string, error: unknown) {
  console.error(`Supabase query failed: ${scope}`, error);
}

function buildPropertySearchQuery(searchTerm: string) {
  const clauses = [
    `property_code.ilike.%${searchTerm}%`,
    `slug.ilike.%${searchTerm}%`,
    `title.ilike.%${searchTerm}%`,
    `condominium_name.ilike.%${searchTerm}%`,
    `address.ilike.%${searchTerm}%`,
    `neighborhood.ilike.%${searchTerm}%`,
    `city.ilike.%${searchTerm}%`,
    `description.ilike.%${searchTerm}%`,
  ];

  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(searchTerm)) {
    clauses.unshift(`id.eq.${searchTerm}`);
  }

  return clauses.join(",");
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  const supabase = getSupabase();
  if (!supabase) return null;

  try {
    const { data, error } = await supabase.from("site_settings").select("*").single();
    if (error) logQueryError("site_settings", error);
    return data ?? null;
  } catch (error) {
    logQueryError("site_settings", error);
    return null;
  }
}

export async function getFeaturedProperties(): Promise<PropertyWithImages[]> {
  const supabase = getSupabase();
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from("properties")
      .select("*, property_images(*)")
      .eq("is_featured", true)
      .eq("is_active", true)
      .eq("publication_status", "published")
      .order("created_at", { ascending: false })
      .limit(6);
    if (error) logQueryError("featured_properties", error);
    return (data as PropertyWithImages[]) ?? [];
  } catch (error) {
    logQueryError("featured_properties", error);
    return [];
  }
}

export async function getRecentProperties(limit = 8): Promise<PropertyWithImages[]> {
  const supabase = getSupabase();
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from("properties")
      .select("*, property_images(*)")
      .eq("is_active", true)
      .eq("publication_status", "published")
      .order("created_at", { ascending: false })
      .limit(limit);
    if (error) logQueryError("recent_properties", error);
    return (data as PropertyWithImages[]) ?? [];
  } catch (error) {
    logQueryError("recent_properties", error);
    return [];
  }
}

export async function getPropertyBySlug(
  slug: string
): Promise<PropertyWithImages | null> {
  const supabase = getSupabase();
  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from("properties")
      .select("*, property_images(*)")
      .eq("slug", slug)
      .eq("is_active", true)
      .eq("publication_status", "published")
      .single();
    if (error) logQueryError("property_by_slug", error);
    return (data as PropertyWithImages) ?? null;
  } catch (error) {
    logQueryError("property_by_slug", error);
    return null;
  }
}

export async function getPropertyById(
  id: string
): Promise<PropertyWithImages | null> {
  const supabase = getSupabase();
  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from("properties")
      .select("*, property_images(*)")
      .eq("id", id)
      .single();
    if (error) logQueryError("property_by_id", error);
    return (data as PropertyWithImages) ?? null;
  } catch (error) {
    logQueryError("property_by_id", error);
    return null;
  }
}

export async function getRelatedProperties(
  current: PropertyWithImages,
  limit = 4
): Promise<PropertyWithImages[]> {
  const supabase = getSupabase();
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from("properties")
      .select("*, property_images(*)")
      .eq("is_active", true)
      .eq("publication_status", "published")
      .eq("type", current.type)
      .eq("purpose", current.purpose)
      .neq("id", current.id)
      .limit(limit);
    if (error) logQueryError("related_properties", error);
    return (data as PropertyWithImages[]) ?? [];
  } catch (error) {
    logQueryError("related_properties", error);
    return [];
  }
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
  const page = Math.max(1, filters.page ?? 1);
  const fallback = {
    properties: [],
    total: 0,
    page,
    pageSize: PAGE_SIZE,
    pageCount: 0,
  };

  const supabase = getSupabase();
  if (!supabase) return fallback;

  try {
    const from = (page - 1) * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;

    let query = supabase
      .from("properties")
      .select("*, property_images(*)", { count: "exact" })
      .eq("is_active", true)
      .eq("publication_status", "published");

    if (filters.type) query = query.eq("type", filters.type);
    if (filters.purpose) query = query.eq("purpose", filters.purpose);
    if (filters.city) query = query.ilike("city", `%${filters.city}%`);
    if (filters.minPrice) query = query.gte("price", filters.minPrice);
    if (filters.maxPrice) query = query.lte("price", filters.maxPrice);

    const searchTerm = sanitizeSearchTerm(filters.q);
    if (searchTerm) {
      query = query.or(buildPropertySearchQuery(searchTerm));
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

    const { data, count, error } = await query.range(from, to);
    if (error) logQueryError("paginated_properties", error);

    const total = count ?? 0;
    return {
      properties: (data as PropertyWithImages[]) ?? [],
      total,
      page,
      pageSize: PAGE_SIZE,
      pageCount: Math.ceil(total / PAGE_SIZE),
    };
  } catch (error) {
    logQueryError("paginated_properties", error);
    return fallback;
  }
}

export async function getAllPropertiesAdmin(
  q?: string
): Promise<PropertyWithImages[]> {
  const supabase = getSupabase();
  if (!supabase) return [];

  try {
    let query = supabase
      .from("properties")
      .select("*, property_images(*)")
      .order("created_at", { ascending: false });

    const searchTerm = sanitizeSearchTerm(q);
    if (searchTerm) {
      query = query.or(buildPropertySearchQuery(searchTerm));
    }

    const { data, error } = await query;
    if (error) logQueryError("all_properties_admin", error);
    return (data as PropertyWithImages[]) ?? [];
  } catch (error) {
    logQueryError("all_properties_admin", error);
    return [];
  }
}

export async function getCities(): Promise<string[]> {
  const supabase = getSupabase();
  if (!supabase) return [];

  try {
    const { data, error } = await supabase
      .from("properties")
      .select("city")
      .eq("is_active", true)
      .eq("publication_status", "published")
      .order("city");
    if (error) logQueryError("cities", error);
    if (!data) return [];
    return [...new Set(data.map((d) => d.city as string))];
  } catch (error) {
    logQueryError("cities", error);
    return [];
  }
}

export async function incrementPropertyView(
  propertyId: string,
  userAgent?: string | null,
  referrer?: string | null
): Promise<void> {
  const supabase = getSupabase();
  if (!supabase) return;

  try {
    const { error } = await supabase.rpc("increment_property_view", {
      target_property_id: propertyId,
      viewer_user_agent: userAgent ?? null,
      viewer_referrer: referrer ?? null,
    });
    if (error) logQueryError("increment_property_view", error);
  } catch (error) {
    logQueryError("increment_property_view", error);
  }
}
