"use client";

import type { ReactNode } from "react";
import { useCallback, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { PropertyFilters, PropertyPurpose, PropertyType } from "@/types";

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
  { value: "venda", label: "Comprar" },
  { value: "aluguel", label: "Alugar" },
];

const PRICE_RANGES = [
  { label: "Até R$ 200 mil", max: 200000 },
  { label: "R$ 200k - 400k", min: 200000, max: 400000 },
  { label: "R$ 400k - 700k", min: 400000, max: 700000 },
  { label: "R$ 700k - 1M", min: 700000, max: 1000000 },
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
  const [open, setOpen] = useState(false);

  const updateParam = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === null || value === "") params.delete(key);
      else params.set(key, value);
      params.delete("page");
      router.push(`${pathname}?${params.toString()}`);
    },
    [router, pathname, searchParams]
  );

  const clearAll = () => router.push(pathname);
  const hasFilters =
    filters.type || filters.purpose || filters.city || filters.minPrice || filters.maxPrice;

  const content = (
    <div className="space-y-6 p-5">
      <FilterGroup title="Finalidade">
        {PURPOSES.map((p) => (
          <FilterButton
            key={p.value}
            active={filters.purpose === p.value}
            onClick={() => updateParam("purpose", filters.purpose === p.value ? null : p.value)}
          >
            {p.label}
          </FilterButton>
        ))}
      </FilterGroup>

      <FilterGroup title="Tipo de imóvel">
        {TYPES.map((t) => (
          <FilterButton
            key={t.value}
            active={filters.type === t.value}
            onClick={() => updateParam("type", filters.type === t.value ? null : t.value)}
          >
            {t.label}
          </FilterButton>
        ))}
      </FilterGroup>

      {cities.length > 0 && (
        <FilterGroup title="Cidade">
          {cities.map((city) => (
            <FilterButton
              key={city}
              active={filters.city === city}
              onClick={() => updateParam("city", filters.city === city ? null : city)}
            >
              {city}
            </FilterButton>
          ))}
        </FilterGroup>
      )}

      <FilterGroup title="Faixa de preço">
        {PRICE_RANGES.map((range) => {
          const isActive =
            String(range.min ?? "") === String(filters.minPrice ?? "") &&
            String(range.max ?? "") === String(filters.maxPrice ?? "");
          return (
            <FilterButton
              key={range.label}
              active={isActive}
              onClick={() => {
                const p = new URLSearchParams(searchParams.toString());
                if (isActive) {
                  p.delete("minPrice");
                  p.delete("maxPrice");
                } else {
                  if (range.min) p.set("minPrice", String(range.min));
                  else p.delete("minPrice");
                  if (range.max) p.set("maxPrice", String(range.max));
                  else p.delete("maxPrice");
                }
                p.delete("page");
                router.push(`${pathname}?${p.toString()}`);
              }}
            >
              {range.label}
            </FilterButton>
          );
        })}
      </FilterGroup>
    </div>
  );

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-ink-100 bg-white lg:hidden">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="flex w-full items-center justify-between px-5 py-4 text-left"
          aria-expanded={open}
        >
          <span className="flex items-center gap-2 text-sm font-semibold text-ink-900">
            <SlidersHorizontal size={15} aria-hidden="true" />
            Filtros
          </span>
          <span className="text-xs font-semibold text-ink-500">
            {open ? "Fechar" : hasFilters ? "Editar" : "Abrir"}
          </span>
        </button>

        {open && (
          <div className="border-t border-ink-100">
            <FilterHeader hasFilters={Boolean(hasFilters)} clearAll={clearAll} />
            {content}
          </div>
        )}
      </div>

      <div className="hidden overflow-hidden rounded-xl border border-ink-100 bg-white lg:block">
        <FilterHeader hasFilters={Boolean(hasFilters)} clearAll={clearAll} />
        {content}
      </div>
    </>
  );
}

function FilterHeader({
  hasFilters,
  clearAll,
}: {
  hasFilters: boolean;
  clearAll: () => void;
}) {
  return (
    <div className="flex items-center justify-between border-b border-ink-100 px-5 py-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-ink-900">
        <SlidersHorizontal size={15} aria-hidden="true" />
        Filtros
      </div>
      {hasFilters && (
        <Button
          onClick={clearAll}
          variant="ghost"
          size="sm"
          className="h-auto px-1 py-0 text-xs text-ink-500 hover:bg-transparent hover:text-red-600"
        >
          <X size={12} /> Limpar
        </Button>
      )}
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-3 text-[11px] font-bold uppercase tracking-widest text-ink-600">
        {title}
      </p>
      <div className="flex flex-col gap-1.5">{children}</div>
    </div>
  );
}

function FilterButton({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <Button
      onClick={onClick}
      variant={active ? "default" : "ghost"}
      size="sm"
      className={cn("justify-start", !active && "text-ink-600 hover:bg-sand-100")}
    >
      {children}
    </Button>
  );
}
