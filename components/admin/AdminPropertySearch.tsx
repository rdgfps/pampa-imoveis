"use client";

import { useRouter, usePathname } from "next/navigation";
import { Search } from "lucide-react";

export function AdminPropertySearch({ defaultValue }: { defaultValue?: string }) {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const q = (e.currentTarget.querySelector("input") as HTMLInputElement).value.trim();
        router.push(q ? `${pathname}?q=${encodeURIComponent(q)}` : pathname);
      }}
      className="flex items-center gap-0 bg-white border border-ink-200 rounded-lg w-full max-w-sm"
    >
      <div className="flex items-center gap-2 flex-1 px-3.5">
        <Search size={14} className="text-ink-400 shrink-0" />
        <input
          type="text"
          name="q"
          defaultValue={defaultValue ?? ""}
          placeholder="Buscar por título, cidade, bairro…"
          className="w-full py-2.5 text-sm bg-transparent outline-none text-ink-800 placeholder:text-ink-300"
        />
      </div>
      <button
        type="submit"
        className="px-3.5 py-2.5 text-xs text-ink-500 hover:text-ink-800 border-l border-ink-200 transition-colors rounded-r-lg"
      >
        Buscar
      </button>
    </form>
  );
}
