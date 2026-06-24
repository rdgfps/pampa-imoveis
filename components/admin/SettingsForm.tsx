"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { siteSettingsSchema, type SiteSettingsFormValues } from "@/schemas/settings.schema";
import { updateSettingsAction } from "@/actions/settings.actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { SiteSettings } from "@/types";

export function SettingsForm({ settings }: { settings: SiteSettings | null }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<SiteSettingsFormValues>({
    resolver: zodResolver(siteSettingsSchema),
    defaultValues: settings
      ? {
          agency_name: settings.agency_name,
          hero_headline: settings.hero_headline,
          hero_subheadline: settings.hero_subheadline,
          whatsapp_number: settings.whatsapp_number,
          phone: settings.phone ?? "",
          email: settings.email ?? "",
          address: settings.address ?? "",
          instagram_url: settings.instagram_url ?? "",
          facebook_url: settings.facebook_url ?? "",
          about_text: settings.about_text ?? "",
          creci: settings.creci ?? "",
        }
      : {},
  });

  async function onSubmit(values: SiteSettingsFormValues) {
    const result = await updateSettingsAction(values);
    if (!result.success) {
      toast.error(result.error ?? "Erro ao salvar.");
      return;
    }
    toast.success("Configurações salvas!");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Institucional */}
      <section className="space-y-4">
        <h3 className="text-sm font-medium text-ink-700 border-b border-ink-100 pb-2">
          Informações da imobiliária
        </h3>

        <div>
          <Label className="mb-1.5">Nome da imobiliária *</Label>
          <Input {...register("agency_name")} className={errors.agency_name ? "input-error" : ""} />
          {errors.agency_name && <p className="field-error">{errors.agency_name.message}</p>}
        </div>

        <div>
          <Label className="mb-1.5">CRECI</Label>
          <Input {...register("creci")} placeholder="Ex: CRECI 28.451-J" />
        </div>

        <div>
          <Label className="mb-1.5">Texto "sobre" (rodapé e página de contato)</Label>
          <Textarea {...register("about_text")} rows={3} className="resize-none"
            placeholder="Breve descrição da imobiliária..." />
        </div>
      </section>

      {/* Hero */}
      <section className="space-y-4">
        <h3 className="text-sm font-medium text-ink-700 border-b border-ink-100 pb-2">
          Hero da home
        </h3>

        <div>
          <Label className="mb-1.5">Headline principal *</Label>
          <Input {...register("hero_headline")} className={errors.hero_headline ? "input-error" : ""} />
          {errors.hero_headline && <p className="field-error">{errors.hero_headline.message}</p>}
        </div>

        <div>
          <Label className="mb-1.5">Subtítulo *</Label>
          <Input {...register("hero_subheadline")} className={errors.hero_subheadline ? "input-error" : ""} />
          {errors.hero_subheadline && <p className="field-error">{errors.hero_subheadline.message}</p>}
        </div>
      </section>

      {/* Contato */}
      <section className="space-y-4">
        <h3 className="text-sm font-medium text-ink-700 border-b border-ink-100 pb-2">Contato</h3>

        <div>
          <Label className="mb-1.5">
            Número WhatsApp *{" "}
            <span className="text-ink-400 font-normal">(apenas dígitos, com DDI)</span>
          </Label>
          <Input
            {...register("whatsapp_number")}
            className={errors.whatsapp_number ? "input-error" : ""}
            placeholder="5553999990000"
          />
          {errors.whatsapp_number && (
            <p className="field-error">{errors.whatsapp_number.message}</p>
          )}
        </div>

        <div>
          <Label className="mb-1.5">Telefone (formatado)</Label>
          <Input {...register("phone")} placeholder="(53) 3251-0000" />
        </div>

        <div>
          <Label className="mb-1.5">E-mail</Label>
          <Input {...register("email")} type="email" className={errors.email ? "input-error" : ""} />
          {errors.email && <p className="field-error">{errors.email.message}</p>}
        </div>

        <div>
          <Label className="mb-1.5">Endereço</Label>
          <Input {...register("address")} placeholder="Rua Exemplo, 123 — Centro, Cidade/UF" />
        </div>
      </section>

      {/* Redes */}
      <section className="space-y-4">
        <h3 className="text-sm font-medium text-ink-700 border-b border-ink-100 pb-2">Redes sociais</h3>

        <div>
          <Label className="mb-1.5">Instagram (URL completa)</Label>
          <Input {...register("instagram_url")} className={errors.instagram_url ? "input-error" : ""}
            placeholder="https://instagram.com/..." />
          {errors.instagram_url && <p className="field-error">{errors.instagram_url.message}</p>}
        </div>

        <div>
          <Label className="mb-1.5">Facebook (URL completa)</Label>
          <Input {...register("facebook_url")} className={errors.facebook_url ? "input-error" : ""}
            placeholder="https://facebook.com/..." />
          {errors.facebook_url && <p className="field-error">{errors.facebook_url.message}</p>}
        </div>
      </section>

      <div className="flex gap-3 pt-2">
        <Button
          type="submit"
          disabled={isSubmitting || !isDirty}
        >
          {isSubmitting && <Loader2 size={14} className="animate-spin" />}
          {isSubmitting ? "Salvando..." : "Salvar configurações"}
        </Button>
      </div>
    </form>
  );
}
