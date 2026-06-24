"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Plus, X } from "lucide-react";
import { propertySchema, type PropertyFormValues } from "@/schemas/property.schema";
import { createPropertyAction, updatePropertyAction } from "@/actions/property.actions";
import type { PropertyWithImages } from "@/types";

interface Props {
  mode: "create" | "edit";
  property?: PropertyWithImages;
}

const TYPES = [
  { value: "casa", label: "Casa" },
  { value: "apartamento", label: "Apartamento" },
  { value: "terreno", label: "Terreno" },
  { value: "sala_comercial", label: "Sala comercial" },
  { value: "sobrado", label: "Sobrado" },
  { value: "chacara", label: "Chácara" },
  { value: "galpao", label: "Galpão" },
];

const STATUSES = [
  { value: "disponivel", label: "Disponível" },
  { value: "reservado", label: "Reservado" },
  { value: "alugado", label: "Alugado" },
  { value: "vendido", label: "Vendido" },
];

export function PropertyForm({ mode, property }: Props) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    setValue,
  } = useForm<PropertyFormValues>({
    resolver: zodResolver(propertySchema),
    defaultValues: property
      ? {
          title: property.title,
          type: property.type,
          purpose: property.purpose,
          status: property.status,
          price: property.price,
          condo_fee: property.condo_fee ?? undefined,
          iptu: property.iptu ?? undefined,
          city: property.city,
          neighborhood: property.neighborhood,
          address: property.address ?? undefined,
          area_m2: property.area_m2,
          bedrooms: property.bedrooms,
          bathrooms: property.bathrooms,
          parking_spots: property.parking_spots,
          description: property.description,
          features: property.features ?? [],
          latitude: property.latitude ?? undefined,
          longitude: property.longitude ?? undefined,
          is_featured: property.is_featured,
          is_active: property.is_active,
        }
      : {
          type: "casa",
          purpose: "venda",
          status: "disponivel",
          bedrooms: 0,
          bathrooms: 0,
          parking_spots: 0,
          features: [],
          is_featured: false,
          is_active: true,
        },
  });

  const purpose = watch("purpose");
  const features = watch("features") ?? [];

  function addFeature() {
    setValue("features", [...features, ""], { shouldDirty: true, shouldValidate: true });
  }

  function removeFeature(index: number) {
    setValue(
      "features",
      features.filter((_, currentIndex) => currentIndex !== index),
      { shouldDirty: true, shouldValidate: true }
    );
  }

  async function onSubmit(values: PropertyFormValues) {
    if (mode === "create") {
      const result = await createPropertyAction(values);
      if (!result.success) {
        toast.error(result.error);
        return;
      }
      toast.success("Imóvel cadastrado com sucesso!");
      router.push(result.id ? `/admin/imoveis/${result.id}` : "/admin/imoveis");
      router.refresh();
    } else {
      const result = await updatePropertyAction(property!.id, values);
      if (!result.success) {
        toast.error(result.error);
        return;
      }
      toast.success("Imóvel atualizado!");
      router.refresh();
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Identificação */}
      <section className="space-y-4">
        <h3 className="text-sm font-medium text-ink-700 border-b border-ink-100 pb-2">Identificação</h3>

        <div>
          <label className="label">Título do imóvel *</label>
          <input {...register("title")} className={`input ${errors.title ? "input-error" : ""}`}
            placeholder="Ex: Casa térrea com pátio no Medianeira" />
          {errors.title && <p className="field-error">{errors.title.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Tipo *</label>
            <select {...register("type")} className="input">
              {TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Finalidade *</label>
            <select {...register("purpose")} className="input">
              <option value="venda">Venda</option>
              <option value="aluguel">Aluguel</option>
            </select>
          </div>
        </div>

        <div>
          <label className="label">Status *</label>
          <select {...register("status")} className="input">
            {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
      </section>

      {/* Preço */}
      <section className="space-y-4">
        <h3 className="text-sm font-medium text-ink-700 border-b border-ink-100 pb-2">Valores</h3>

        <div>
          <label className="label">
            {purpose === "aluguel" ? "Valor do aluguel (R$/mês) *" : "Preço de venda (R$) *"}
          </label>
          <input {...register("price")} type="number" step="0.01" className={`input ${errors.price ? "input-error" : ""}`}
            placeholder="0.00" />
          {errors.price && <p className="field-error">{errors.price.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Condomínio (R$/mês)</label>
            <input {...register("condo_fee")} type="number" step="0.01" className="input" placeholder="0.00" />
          </div>
          <div>
            <label className="label">IPTU (R$/ano)</label>
            <input {...register("iptu")} type="number" step="0.01" className="input" placeholder="0.00" />
          </div>
        </div>
      </section>

      {/* Localização */}
      <section className="space-y-4">
        <h3 className="text-sm font-medium text-ink-700 border-b border-ink-100 pb-2">Localização</h3>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Cidade *</label>
            <input {...register("city")} className={`input ${errors.city ? "input-error" : ""}`}
              placeholder="Ex: Pelotas" />
            {errors.city && <p className="field-error">{errors.city.message}</p>}
          </div>
          <div>
            <label className="label">Bairro *</label>
            <input {...register("neighborhood")} className={`input ${errors.neighborhood ? "input-error" : ""}`}
              placeholder="Ex: Centro" />
            {errors.neighborhood && <p className="field-error">{errors.neighborhood.message}</p>}
          </div>
        </div>

        <div>
          <label className="label">Endereço (opcional)</label>
          <input {...register("address")} className="input" placeholder="Ex: Rua das Flores, 123" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Latitude (opcional)</label>
            <input {...register("latitude")} type="number" step="any" className="input" placeholder="-31.7654" />
          </div>
          <div>
            <label className="label">Longitude (opcional)</label>
            <input {...register("longitude")} type="number" step="any" className="input" placeholder="-52.3376" />
          </div>
        </div>
      </section>

      {/* Características */}
      <section className="space-y-4">
        <h3 className="text-sm font-medium text-ink-700 border-b border-ink-100 pb-2">Especificações</h3>

        <div>
          <label className="label">Área total (m²) *</label>
          <input {...register("area_m2")} type="number" step="0.01" className={`input ${errors.area_m2 ? "input-error" : ""}`}
            placeholder="0" />
          {errors.area_m2 && <p className="field-error">{errors.area_m2.message}</p>}
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="label">Quartos</label>
            <input {...register("bedrooms")} type="number" min={0} className="input" />
          </div>
          <div>
            <label className="label">Banheiros</label>
            <input {...register("bathrooms")} type="number" min={0} className="input" />
          </div>
          <div>
            <label className="label">Vagas</label>
            <input {...register("parking_spots")} type="number" min={0} className="input" />
          </div>
        </div>
      </section>

      {/* Descrição */}
      <section className="space-y-4">
        <h3 className="text-sm font-medium text-ink-700 border-b border-ink-100 pb-2">Descrição</h3>

        <div>
          <label className="label">Descrição do imóvel *</label>
          <textarea
            {...register("description")}
            rows={6}
            className={`input resize-none ${errors.description ? "input-error" : ""}`}
            placeholder="Descreva os pontos fortes do imóvel, localização, reformas recentes, diferenciais..."
          />
          {errors.description && <p className="field-error">{errors.description.message}</p>}
        </div>
      </section>

      {/* Features */}
      <section className="space-y-4">
        <h3 className="text-sm font-medium text-ink-700 border-b border-ink-100 pb-2">
          Características e diferenciais
        </h3>
        <div className="space-y-2">
          {features.map((_, index) => (
            <div key={index} className="flex gap-2">
              <input
                {...register(`features.${index}` as const)}
                className="input flex-1"
                placeholder="Ex: Churrasqueira, Piscina, Ar-condicionado..."
              />
              <button
                type="button"
                onClick={() => removeFeature(index)}
                className="btn-ghost p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded"
              >
                <X size={15} />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={addFeature}
            className="btn-outline btn-sm"
          >
            <Plus size={13} />
            Adicionar característica
          </button>
        </div>
      </section>

      {/* Flags */}
      <section className="space-y-3">
        <h3 className="text-sm font-medium text-ink-700 border-b border-ink-100 pb-2">Visibilidade</h3>

        <label className="flex items-center gap-3 cursor-pointer group">
          <input {...register("is_active")} type="checkbox" className="w-4 h-4 accent-ink-800" />
          <span className="text-sm text-ink-700 group-hover:text-ink-900 transition-colors">
            Imóvel ativo (visível no site)
          </span>
        </label>

        <label className="flex items-center gap-3 cursor-pointer group">
          <input {...register("is_featured")} type="checkbox" className="w-4 h-4 accent-ink-800" />
          <span className="text-sm text-ink-700 group-hover:text-ink-900 transition-colors">
            Marcar como destaque na home
          </span>
        </label>
      </section>

      {/* Submit */}
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={isSubmitting} className="btn-primary rounded">
          {isSubmitting && <Loader2 size={14} className="animate-spin" />}
          {isSubmitting
            ? "Salvando..."
            : mode === "create"
            ? "Cadastrar imóvel"
            : "Salvar alterações"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="btn-outline rounded"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
