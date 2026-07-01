"use client";

import { useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { PropertyCard } from "./PropertyCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectNative } from "@/components/ui/select-native";
import { cn } from "@/lib/utils";
import type { PropertyFilters, PropertyWithImages } from "@/types";

interface Props {
  properties: PropertyWithImages[];
  page: number;
  pageCount: number;
  filters: PropertyFilters;
}

const SORT_OPTIONS = [
  { value: "recentes", label: "Mais recentes" },
  { value: "menor_preco", label: "Menor preço" },
  { value: "maior_preco", label: "Maior preço" },
];

export function PropertyGrid({ properties, page, pageCount, filters }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const updateParam = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (!value) params.delete(key);
      else params.set(key, value);
      if (key !== "page") params.delete("page");
      router.push(`${pathname}?${params.toString()}`);
    },
    [router, pathname, searchParams]
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const q = (e.currentTarget.querySelector("input") as HTMLInputElement).value;
            updateParam("q", q);
          }}
          className="w-full sm:w-80"
        >
          <label htmlFor="catalog-search" className="mb-1.5 block text-xs font-semibold text-ink-700">
            Buscar no catálogo
          </label>
          <div className="flex items-center gap-0 rounded border border-ink-200 bg-white">
            <div className="flex flex-1 items-center gap-2 px-3">
              <Search size={14} className="shrink-0 text-ink-400" aria-hidden="true" />
              <Input
                id="catalog-search"
                type="text"
                name="q"
                defaultValue={filters.q ?? ""}
                placeholder="Código, rua, bairro ou cidade"
                className="h-auto border-0 bg-transparent px-0 py-2 focus:ring-0"
              />
            </div>
            <Button
              type="submit"
              variant="ghost"
              size="sm"
              className="h-full rounded-l-none border-l border-ink-200 text-ink-600 hover:text-ink-900"
            >
              Buscar
            </Button>
          </div>
        </form>

        <div className="w-full sm:w-48">
          <label htmlFor="catalog-sort" className="mb-1.5 block text-xs font-semibold text-ink-700">
            Ordenar por
          </label>
          <SelectNative
            id="catalog-sort"
            value={filters.sort ?? "recentes"}
            onChange={(e) => updateParam("sort", e.target.value)}
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </SelectNative>
        </div>
      </div>

      {properties.length === 0 ? (
        <div className="rounded-xl border border-dashed border-ink-200 bg-white px-6 py-24 text-center">
          <p className="mb-1 font-semibold text-ink-800">Nenhum imóvel encontrado</p>
          <p className="text-sm text-ink-500">
            Tente ajustar os filtros ou remover a busca por texto.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {properties.map((p, i) => (
            <PropertyCard
              key={p.id}
              property={p}
              priority={i < 3}
              className="animate-card-in"
              style={{ animationDelay: `${Math.min(i, 8) * 45}ms` }}
            />
          ))}
        </div>
      )}

      {pageCount > 1 && (
        <div className="flex items-center justify-between border-t border-ink-100 pt-4">
          <p className="text-sm text-ink-500">
            Página {page} de {pageCount}
          </p>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => updateParam("page", String(page - 1))}
              disabled={page <= 1}
              variant="outline"
              size="icon"
              aria-label="Página anterior"
              className={cn(
                "h-9 w-9 text-ink-600",
                page <= 1 ? "cursor-not-allowed opacity-40" : "hover:bg-sand-100"
              )}
            >
              <ChevronLeft size={15} />
            </Button>

            {Array.from({ length: Math.min(pageCount, 5) }, (_, i) => {
              const p = i + 1;
              return (
                <Button
                  key={p}
                  onClick={() => updateParam("page", String(p))}
                  variant={p === page ? "default" : "outline"}
                  size="icon"
                  aria-label={`Página ${p}`}
                  className={cn(
                    "h-9 w-9 text-sm",
                    p === page
                      ? "border-ink-800"
                      : "border-ink-200 text-ink-600 hover:bg-sand-100"
                  )}
                >
                  {p}
                </Button>
              );
            })}

            <Button
              onClick={() => updateParam("page", String(page + 1))}
              disabled={page >= pageCount}
              variant="outline"
              size="icon"
              aria-label="Próxima página"
              className={cn(
                "h-9 w-9 text-ink-600",
                page >= pageCount ? "cursor-not-allowed opacity-40" : "hover:bg-sand-100"
              )}
            >
              <ChevronRight size={15} />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
