"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Plus, X } from "lucide-react";
import { createPropertyAction, updatePropertyAction } from "@/actions/property.actions";
import { propertySchema, type PropertyFormValues } from "@/schemas/property.schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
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

const PUBLICATION_STATUSES = [
  { value: "published", label: "Publicado" },
  { value: "draft", label: "Rascunho" },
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
          property_code: property.property_code ?? undefined,
          title: property.title,
          type: property.type,
          purpose: property.purpose,
          status: property.status,
          publication_status: property.publication_status,
          price: property.price,
          condo_fee: property.condo_fee ?? undefined,
          iptu: property.iptu ?? undefined,
          condominium_name: property.condominium_name ?? undefined,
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
          is_promotion: property.is_promotion,
          is_active: property.is_active,
        }
      : {
          type: "casa",
          purpose: "venda",
          status: "disponivel",
          publication_status: "published",
          bedrooms: 0,
          bathrooms: 0,
          parking_spots: 0,
          features: [],
          is_featured: false,
          is_promotion: false,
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
      return;
    }

    const result = await updatePropertyAction(property!.id, values);
    if (!result.success) {
      toast.error(result.error);
      return;
    }
    toast.success("Imóvel atualizado!");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <section className="space-y-4">
        <h3 className="border-b border-ink-100 pb-2 text-sm font-medium text-ink-700">
          Identificação
        </h3>

        <div>
          <Label className="mb-1.5">Código do imóvel</Label>
          <Input {...register("property_code")} placeholder="Ex: PAMPA-001" />
          <p className="mt-1 text-xs text-ink-400">
            Usado na busca e para referência interna do anúncio.
          </p>
        </div>

        <div>
          <Label className="mb-1.5">Título do imóvel *</Label>
          <Input
            {...register("title")}
            className={errors.title ? "input-error" : ""}
            placeholder="Ex: Casa térrea com pátio no Medianeira"
          />
          {errors.title && <p className="field-error">{errors.title.message}</p>}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label className="mb-1.5">Tipo *</Label>
            <SelectNative {...register("type")}>
              {TYPES.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </SelectNative>
          </div>
          <div>
            <Label className="mb-1.5">Finalidade *</Label>
            <SelectNative {...register("purpose")}>
              <option value="venda">Venda</option>
              <option value="aluguel">Aluguel</option>
            </SelectNative>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label className="mb-1.5">Status comercial *</Label>
            <SelectNative {...register("status")}>
              {STATUSES.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </SelectNative>
          </div>
          <div>
            <Label className="mb-1.5">Publicação *</Label>
            <SelectNative {...register("publication_status")}>
              {PUBLICATION_STATUSES.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </SelectNative>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="border-b border-ink-100 pb-2 text-sm font-medium text-ink-700">
          Valores
        </h3>

        <div>
          <Label className="mb-1.5">
            {purpose === "aluguel" ? "Valor do aluguel (R$/mês) *" : "Preço de venda (R$) *"}
          </Label>
          <Input
            {...register("price")}
            type="number"
            step="0.01"
            className={errors.price ? "input-error" : ""}
            placeholder="0.00"
          />
          {errors.price && <p className="field-error">{errors.price.message}</p>}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label className="mb-1.5">Condomínio (R$/mês)</Label>
            <Input {...register("condo_fee")} type="number" step="0.01" placeholder="0.00" />
          </div>
          <div>
            <Label className="mb-1.5">IPTU (R$/ano)</Label>
            <Input {...register("iptu")} type="number" step="0.01" placeholder="0.00" />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="border-b border-ink-100 pb-2 text-sm font-medium text-ink-700">
          Localização
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label className="mb-1.5">Cidade *</Label>
            <Input
              {...register("city")}
              className={errors.city ? "input-error" : ""}
              placeholder="Ex: Pelotas"
            />
            {errors.city && <p className="field-error">{errors.city.message}</p>}
          </div>
          <div>
            <Label className="mb-1.5">Bairro *</Label>
            <Input
              {...register("neighborhood")}
              className={errors.neighborhood ? "input-error" : ""}
              placeholder="Ex: Centro"
            />
            {errors.neighborhood && <p className="field-error">{errors.neighborhood.message}</p>}
          </div>
        </div>

        <div>
          <Label className="mb-1.5">Endereço</Label>
          <Input {...register("address")} placeholder="Ex: Rua das Flores, 123" />
        </div>

        <div>
          <Label className="mb-1.5">Condomínio / residencial</Label>
          <Input {...register("condominium_name")} placeholder="Ex: Residencial Parque Una" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label className="mb-1.5">Latitude</Label>
            <Input {...register("latitude")} type="number" step="any" placeholder="-31.7654" />
          </div>
          <div>
            <Label className="mb-1.5">Longitude</Label>
            <Input {...register("longitude")} type="number" step="any" placeholder="-52.3376" />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="border-b border-ink-100 pb-2 text-sm font-medium text-ink-700">
          Especificações
        </h3>

        <div>
          <Label className="mb-1.5">Área total (m²) *</Label>
          <Input
            {...register("area_m2")}
            type="number"
            step="0.01"
            className={errors.area_m2 ? "input-error" : ""}
            placeholder="0"
          />
          {errors.area_m2 && <p className="field-error">{errors.area_m2.message}</p>}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <Label className="mb-1.5">Quartos</Label>
            <Input {...register("bedrooms")} type="number" min={0} />
          </div>
          <div>
            <Label className="mb-1.5">Banheiros</Label>
            <Input {...register("bathrooms")} type="number" min={0} />
          </div>
          <div>
            <Label className="mb-1.5">Vagas</Label>
            <Input {...register("parking_spots")} type="number" min={0} />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="border-b border-ink-100 pb-2 text-sm font-medium text-ink-700">
          Descrição
        </h3>

        <div>
          <Label className="mb-1.5">Descrição do imóvel *</Label>
          <Textarea
            {...register("description")}
            rows={6}
            className={`resize-none ${errors.description ? "input-error" : ""}`}
            placeholder="Descreva os pontos fortes do imóvel, localização, reformas recentes, diferenciais..."
          />
          {errors.description && <p className="field-error">{errors.description.message}</p>}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="border-b border-ink-100 pb-2 text-sm font-medium text-ink-700">
          Características e diferenciais
        </h3>
        <div className="space-y-2">
          {features.map((_, index) => (
            <div key={index} className="flex gap-2">
              <Input
                {...register(`features.${index}` as const)}
                className="flex-1"
                placeholder="Ex: Churrasqueira, Piscina, Ar-condicionado..."
              />
              <Button
                type="button"
                onClick={() => removeFeature(index)}
                variant="ghost"
                size="icon"
                className="text-red-400 hover:bg-red-50 hover:text-red-600"
              >
                <X size={15} />
              </Button>
            </div>
          ))}
          <Button type="button" onClick={addFeature} variant="outline" size="sm">
            <Plus size={13} />
            Adicionar característica
          </Button>
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="border-b border-ink-100 pb-2 text-sm font-medium text-ink-700">
          Visibilidade
        </h3>

        <Label className="flex cursor-pointer items-center gap-3 group">
          <Switch
            checked={watch("is_active")}
            onCheckedChange={(checked) =>
              setValue("is_active", checked, { shouldDirty: true, shouldValidate: true })
            }
          />
          <span className="text-sm text-ink-700 transition-colors group-hover:text-ink-900">
            Imóvel ativo
          </span>
        </Label>

        <Label className="flex cursor-pointer items-center gap-3 group">
          <Switch
            checked={watch("is_featured")}
            onCheckedChange={(checked) =>
              setValue("is_featured", checked, { shouldDirty: true, shouldValidate: true })
            }
          />
          <span className="text-sm text-ink-700 transition-colors group-hover:text-ink-900">
            Marcar como destaque na home
          </span>
        </Label>

        <Label className="flex cursor-pointer items-center gap-3 group">
          <Switch
            checked={watch("is_promotion")}
            onCheckedChange={(checked) =>
              setValue("is_promotion", checked, { shouldDirty: true, shouldValidate: true })
            }
          />
          <span className="text-sm text-ink-700 transition-colors group-hover:text-ink-900">
            Marcar como promoção
          </span>
        </Label>
      </section>

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Loader2 size={14} className="animate-spin" />}
          {isSubmitting
            ? "Salvando..."
            : mode === "create"
            ? "Cadastrar imóvel"
            : "Salvar alterações"}
        </Button>
        <Button type="button" onClick={() => router.back()} variant="outline">
          Cancelar
        </Button>
      </div>
    </form>
  );
}
