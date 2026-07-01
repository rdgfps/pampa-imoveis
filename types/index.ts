export type PropertyType =
  | "casa"
  | "apartamento"
  | "terreno"
  | "sala_comercial"
  | "sobrado"
  | "chacara"
  | "galpao";

export type PropertyPurpose = "venda" | "aluguel";

export type PropertyStatus = "disponivel" | "reservado" | "alugado" | "vendido";

export type PropertyPublicationStatus = "draft" | "published";

export interface PropertyImage {
  id: string;
  property_id: string;
  storage_path: string;
  is_cover: boolean;
  sort_order: number;
  created_at: string;
}

export interface Property {
  id: string;
  slug: string;
  property_code: string | null;
  title: string;
  type: PropertyType;
  purpose: PropertyPurpose;
  status: PropertyStatus;
  publication_status: PropertyPublicationStatus;
  price: number;
  condo_fee: number | null;
  iptu: number | null;
  condominium_name: string | null;
  city: string;
  neighborhood: string;
  address: string | null;
  area_m2: number;
  bedrooms: number;
  bathrooms: number;
  parking_spots: number;
  description: string;
  features: string[];
  latitude: number | null;
  longitude: number | null;
  is_featured: boolean;
  is_promotion: boolean;
  is_active: boolean;
  view_count: number;
  created_at: string;
  updated_at: string;
}

export interface PropertyWithImages extends Property {
  property_images: PropertyImage[];
}

export interface SiteSettings {
  id: number;
  agency_name: string;
  hero_headline: string;
  hero_subheadline: string;
  whatsapp_number: string;
  phone: string | null;
  email: string | null;
  address: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  about_text: string | null;
  creci: string | null;
  updated_at: string;
}

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  casa: "Casa",
  apartamento: "Apartamento",
  terreno: "Terreno",
  sala_comercial: "Sala comercial",
  sobrado: "Sobrado",
  chacara: "Chácara",
  galpao: "Galpão",
};

export const PROPERTY_PURPOSE_LABELS: Record<PropertyPurpose, string> = {
  venda: "Venda",
  aluguel: "Aluguel",
};

export const PROPERTY_STATUS_LABELS: Record<PropertyStatus, string> = {
  disponivel: "Disponível",
  reservado: "Reservado",
  alugado: "Alugado",
  vendido: "Vendido",
};

export const PROPERTY_PUBLICATION_STATUS_LABELS: Record<PropertyPublicationStatus, string> = {
  draft: "Rascunho",
  published: "Publicado",
};

export interface PropertyFilters {
  q?: string;
  type?: PropertyType;
  purpose?: PropertyPurpose;
  city?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: "recentes" | "menor_preco" | "maior_preco";
  page?: number;
}
