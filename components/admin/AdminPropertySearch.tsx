"use client";

import { useRouter, usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
        <Input
          type="text"
          name="q"
          defaultValue={defaultValue ?? ""}
          placeholder="Buscar por título, cidade, bairro…"
          className="h-auto border-0 bg-transparent px-0 py-2.5 focus:ring-0"
        />
      </div>
      <Button
        type="submit"
        variant="ghost"
        size="sm"
        className="h-full rounded-l-none border-l border-ink-200 text-ink-500 hover:text-ink-800"
      >
        Buscar
      </Button>
    </form>
  );
}
