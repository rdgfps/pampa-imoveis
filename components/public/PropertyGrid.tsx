"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { PropertyCard } from "./PropertyCard";
import type { PropertyFilters, PropertyWithImages } from "@/types";
import { cn } from "@/lib/utils";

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
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        {/* Search */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const q = (e.currentTarget.querySelector("input") as HTMLInputElement).value;
            updateParam("q", q);
          }}
          className="flex items-center gap-0 bg-white border border-ink-200 rounded w-full sm:w-72"
        >
          <div className="flex items-center gap-2 flex-1 px-3">
            <Search size={14} className="text-ink-400 shrink-0" />
            <input
              type="text"
              name="q"
              defaultValue={filters.q ?? ""}
              placeholder="Buscar imóvel..."
              className="w-full py-2 text-sm bg-transparent outline-none text-ink-800 placeholder:text-ink-300"
            />
          </div>
          <button type="submit" className="px-3 py-2 text-xs text-ink-500 hover:text-ink-800 border-l border-ink-200 transition-colors">
            Buscar
          </button>
        </form>

        {/* Sort */}
        <select
          value={filters.sort ?? "recentes"}
          onChange={(e) => updateParam("sort", e.target.value)}
          className="input w-full sm:w-48 py-2"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {/* Grid */}
      {properties.length === 0 ? (
        <div className="py-24 text-center border border-dashed border-ink-200 rounded-xl bg-white">
          <p className="text-2xl mb-2">🔍</p>
          <p className="font-medium text-ink-700 mb-1">Nenhum imóvel encontrado</p>
          <p className="text-sm text-ink-400">
            Tente ajustar os filtros ou remover a busca por texto.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {properties.map((p, i) => (
            <PropertyCard key={p.id} property={p} priority={i < 3} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {pageCount > 1 && (
        <div className="flex items-center justify-between pt-4 border-t border-ink-100">
          <p className="text-sm text-ink-400">
            Página {page} de {pageCount}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateParam("page", String(page - 1))}
              disabled={page <= 1}
              className={cn(
                "w-9 h-9 rounded flex items-center justify-center border border-ink-200 transition-colors text-ink-600",
                page <= 1 ? "opacity-40 cursor-not-allowed" : "hover:bg-sand-100"
              )}
            >
              <ChevronLeft size={15} />
            </button>

            {Array.from({ length: Math.min(pageCount, 5) }, (_, i) => {
              const p = i + 1;
              return (
                <button
                  key={p}
                  onClick={() => updateParam("page", String(p))}
                  className={cn(
                    "w-9 h-9 rounded border text-sm transition-colors",
                    p === page
                      ? "bg-ink-800 text-white border-ink-800"
                      : "border-ink-200 text-ink-600 hover:bg-sand-100"
                  )}
                >
                  {p}
                </button>
              );
            })}

            <button
              onClick={() => updateParam("page", String(page + 1))}
              disabled={page >= pageCount}
              className={cn(
                "w-9 h-9 rounded flex items-center justify-center border border-ink-200 transition-colors text-ink-600",
                page >= pageCount ? "opacity-40 cursor-not-allowed" : "hover:bg-sand-100"
              )}
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
