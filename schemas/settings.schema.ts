import { z } from "zod";

const emptyToNull = (value: unknown) =>
  typeof value === "string" && value.trim() === "" ? null : value;
const optionalText = (max: number) =>
  z.preprocess(emptyToNull, z.string().trim().max(max).nullable().optional());
const optionalUrl = z.preprocess(
  emptyToNull,
  z.string().trim().url("URL inválida.").nullable().optional()
);

export const siteSettingsSchema = z.object({
  agency_name: z.string().trim().min(2).max(80),
  hero_headline: z.string().trim().min(5).max(120),
  hero_subheadline: z.string().trim().min(5).max(240),
  whatsapp_number: z
    .string()
    .trim()
    .regex(/^\d{10,15}$/, "Use apenas dígitos, com DDD e código do país (ex: 5553999990000)."),
  phone: optionalText(30),
  email: z.preprocess(
    emptyToNull,
    z.string().trim().email("E-mail inválido.").nullable().optional()
  ),
  address: optionalText(200),
  instagram_url: optionalUrl,
  facebook_url: optionalUrl,
  about_text: optionalText(1000),
  creci: optionalText(40),
});

export type SiteSettingsFormValues = z.infer<typeof siteSettingsSchema>;
