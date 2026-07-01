import { z } from "zod";

const emptyToNull = (value: unknown) =>
  typeof value === "string" && value.trim() === "" ? null : value;

const nullableText = z.preprocess(
  emptyToNull,
  z.string().trim().nullable().optional()
);

const nullableNumber = z.preprocess(
  emptyToNull,
  z.coerce.number().nonnegative().nullable().optional()
);

const nullableCoordinate = (min: number, max: number) =>
  z.preprocess(emptyToNull, z.coerce.number().min(min).max(max).nullable().optional());

export const propertyTypeEnum = z.enum([
  "casa",
  "apartamento",
  "terreno",
  "sala_comercial",
  "sobrado",
  "chacara",
  "galpao",
]);

export const propertyPurposeEnum = z.enum(["venda", "aluguel"]);

export const propertyStatusEnum = z.enum([
  "disponivel",
  "reservado",
  "alugado",
  "vendido",
]);

export const propertyPublicationStatusEnum = z.enum(["draft", "published"]);

export const propertySchema = z.object({
  property_code: nullableText,
  title: z
    .string()
    .trim()
    .min(5, "Use pelo menos 5 caracteres.")
    .max(120, "Use no máximo 120 caracteres."),
  type: propertyTypeEnum,
  purpose: propertyPurposeEnum,
  status: propertyStatusEnum.default("disponivel"),
  publication_status: propertyPublicationStatusEnum.default("published"),
  price: z.coerce
    .number({ invalid_type_error: "Informe um valor numérico." })
    .positive("O valor deve ser maior que zero."),
  condo_fee: nullableNumber,
  iptu: nullableNumber,
  condominium_name: nullableText,
  city: z.string().trim().min(2, "Informe a cidade.").max(80),
  neighborhood: z.string().trim().min(2, "Informe o bairro.").max(80),
  address: z.string().trim().max(160).optional().nullable(),
  area_m2: z.coerce
    .number({ invalid_type_error: "Informe a metragem." })
    .positive("A metragem deve ser maior que zero."),
  bedrooms: z.coerce.number().int().min(0).max(20).default(0),
  bathrooms: z.coerce.number().int().min(0).max(20).default(0),
  parking_spots: z.coerce.number().int().min(0).max(20).default(0),
  description: z
    .string()
    .trim()
    .min(20, "Descreva o imóvel com pelo menos 20 caracteres.")
    .max(3000),
  features: z.array(z.string().trim().min(1)).max(20).default([]),
  latitude: nullableCoordinate(-90, 90),
  longitude: nullableCoordinate(-180, 180),
  is_featured: z.boolean().default(false),
  is_promotion: z.boolean().default(false),
  is_active: z.boolean().default(true),
});

export type PropertyFormValues = z.infer<typeof propertySchema>;
