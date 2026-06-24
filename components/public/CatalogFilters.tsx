"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";
import { X, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PropertyFilters, PropertyType, PropertyPurpose } from "@/types";

const TYPES: { value: PropertyType; label: string }[] = [
  { value: "casa", label: "Casa" },
  { value: "apartamento", label: "Apartamento" },
  { value: "terreno", label: "Terreno" },
  { value: "sala_comercial", label: "Sala comercial" },
  { value: "sobrado", label: "Sobrado" },
  { value: "chacara", label: "Chácara" },
  { value: "galpao", label: "Galpão" },
];

const PURPOSES: { value: PropertyPurpose; label: string }[] = [
  { value: "venda", label: "Venda" },
  { value: "aluguel", label: "Aluguel" },
];

const PRICE_RANGES = [
  { label: "Até R$ 200 mil", max: 200000 },
  { label: "R$ 200k – 400k", min: 200000, max: 400000 },
  { label: "R$ 400k – 700k", min: 400000, max: 700000 },
  { label: "R$ 700k – 1M", min: 700000, max: 1000000 },
  { label: "Acima de R$ 1M", min: 1000000 },
];

interface Props {
  filters: PropertyFilters;
  cities: string[];
}

export function CatalogFilters({ filters, cities }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const updateParam = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === null || value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
      params.delete("page");
      router.push(`${pathname}?${params.toString()}`);
    },
    [router, pathname, searchParams]
  );

  const clearAll = () => router.push(pathname);

  const hasFilters =
    filters.type || filters.purpose || filters.city || filters.minPrice || filters.maxPrice;

  return (
    <div className="bg-white rounded-xl border border-ink-100 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-ink-100">
        <div className="flex items-center gap-2 text-sm font-medium text-ink-800">
          <SlidersHorizontal size={15} />
          Filtros
        </div>
        {hasFilters && (
          <button
            onClick={clearAll}
            className="flex items-center gap-1 text-xs text-ink-400 hover:text-red-500 transition-colors"
          >
            <X size={12} /> Limpar
          </button>
        )}
      </div>

      <div className="p-5 space-y-6">
        {/* Finalidade */}
        <div>
          <p className="text-[11px] font-medium uppercase tracking-widest text-ink-400 mb-3">
            Finalidade
          </p>
          <div className="flex flex-col gap-1.5">
            {PURPOSES.map((p) => (
              <button
                key={p.value}
                onClick={() =>
                  updateParam("purpose", filters.purpose === p.value ? null : p.value)
                }
                className={cn(
                  "text-left text-sm px-3 py-2 rounded transition-colors",
                  filters.purpose === p.value
                    ? "bg-ink-800 text-white"
                    : "text-ink-600 hover:bg-sand-100"
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tipo */}
        <div>
          <p className="text-[11px] font-medium uppercase tracking-widest text-ink-400 mb-3">
            Tipo de imóvel
          </p>
          <div className="flex flex-col gap-1.5">
            {TYPES.map((t) => (
              <button
                key={t.value}
                onClick={() =>
                  updateParam("type", filters.type === t.value ? null : t.value)
                }
                className={cn(
                  "text-left text-sm px-3 py-2 rounded transition-colors",
                  filters.type === t.value
                    ? "bg-ink-800 text-white"
                    : "text-ink-600 hover:bg-sand-100"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cidade */}
        {cities.length > 0 && (
          <div>
            <p className="text-[11px] font-medium uppercase tracking-widest text-ink-400 mb-3">
              Cidade
            </p>
            <div className="flex flex-col gap-1.5">
              {cities.map((city) => (
                <button
                  key={city}
                  onClick={() =>
                    updateParam("city", filters.city === city ? null : city)
                  }
                  className={cn(
                    "text-left text-sm px-3 py-2 rounded transition-colors",
                    filters.city === city
                      ? "bg-ink-800 text-white"
                      : "text-ink-600 hover:bg-sand-100"
                  )}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Faixa de preço */}
        <div>
          <p className="text-[11px] font-medium uppercase tracking-widest text-ink-400 mb-3">
            Faixa de preço
          </p>
          <div className="flex flex-col gap-1.5">
            {PRICE_RANGES.map((range) => {
              const isActive =
                String(range.min ?? "") === String(filters.minPrice ?? "") &&
                String(range.max ?? "") === String(filters.maxPrice ?? "");
              return (
                <button
                  key={range.label}
                  onClick={() => {
                    if (isActive) {
                      const p = new URLSearchParams(searchParams.toString());
                      p.delete("minPrice");
                      p.delete("maxPrice");
                      p.delete("page");
                      router.push(`${pathname}?${p.toString()}`);
                    } else {
                      const p = new URLSearchParams(searchParams.toString());
                      if (range.min) p.set("minPrice", String(range.min));
                      else p.delete("minPrice");
                      if (range.max) p.set("maxPrice", String(range.max));
                      else p.delete("maxPrice");
                      p.delete("page");
                      router.push(`${pathname}?${p.toString()}`);
                    }
                  }}
                  className={cn(
                    "text-left text-sm px-3 py-2 rounded transition-colors",
                    isActive
                      ? "bg-ink-800 text-white"
                      : "text-ink-600 hover:bg-sand-100"
                  )}
                >
                  {range.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
