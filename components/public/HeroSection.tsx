"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import { whatsappLink } from "@/lib/utils";
import type { SiteSettings } from "@/types";

export function HeroSection({ settings }: { settings: SiteSettings | null }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const wpp = whatsappLink(
    settings?.whatsapp_number ?? "555399999999",
    "Olá! Estou buscando um imóvel e gostaria de ajuda."
  );

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = query.trim() ? `?q=${encodeURIComponent(query.trim())}` : "";
    router.push(`/imoveis${params}`);
  }

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-ink-950">
      {/* Imagem de fundo com overlay controlado */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1800&q=80')",
        }}
      />
      {/* Gradiente direcional — não é genérico, tem propósito: escurece o bottom para o texto */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-transparent" />

      <div className="container relative z-10 pt-24 pb-20">
        <div className="max-w-3xl">
          {/* Label */}
          <p className="section-label text-brass-400 mb-6 animate-fade-up opacity-0 [animation-fill-mode:forwards]">
            {settings?.agency_name ?? "Pampa Imóveis"} — Pelotas & Região
          </p>

          {/* Headline principal */}
          <h1 className="display-xl text-white text-balance mb-6 animate-fade-up opacity-0 animate-delay-100 [animation-fill-mode:forwards]">
            {settings?.hero_headline ?? "Cada esquina da nossa região, à sua espera."}
          </h1>

          <p className="text-ink-300 text-lg leading-relaxed mb-10 max-w-xl animate-fade-up opacity-0 animate-delay-200 [animation-fill-mode:forwards]">
            {settings?.hero_subheadline ??
              "Há mais de uma década ajudando famílias a encontrar o imóvel certo no Pampa gaúcho."}
          </p>

          {/* Barra de busca */}
          <form
            onSubmit={handleSearch}
            className="flex h-12 items-stretch gap-0 overflow-hidden rounded border border-white/0 bg-white shadow-lifted transition-colors focus-within:border-brass-400 max-w-xl mb-6 animate-fade-up opacity-0 animate-delay-300 [animation-fill-mode:forwards]"
          >
            <div className="flex flex-1 items-center gap-2.5 px-4">
              <Search size={16} className="text-ink-400 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cidade, bairro, tipo de imóvel…"
                className="h-full w-full bg-transparent text-sm text-ink-800 outline-none placeholder:text-ink-400 focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>
            <button
              type="submit"
              className="shrink-0 bg-ink-900 px-6 text-sm font-medium text-white transition-colors hover:bg-ink-800 active:bg-black"
            >
              Buscar
            </button>
          </form>

          {/* CTAs secundários */}
          <div className="flex flex-wrap items-center gap-4 animate-fade-up opacity-0 animate-delay-400 [animation-fill-mode:forwards]">
            <a
              href="/imoveis"
              className="btn-outline bg-transparent border-ink-600 text-white hover:bg-white/10 hover:border-white"
            >
              Ver catálogo
              <ArrowRight size={15} />
            </a>
            <a
              href={wpp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brass"
            >
              Falar com corretor
            </a>
          </div>
        </div>

        {/* Estatísticas — âncoras de credibilidade */}
        <div className="mt-20 grid grid-cols-3 gap-4 max-w-md animate-fade-up opacity-0 animate-delay-400 [animation-fill-mode:forwards]">
          {[
            { value: "10+", label: "Anos de mercado" },
            { value: "850+", label: "Imóveis negociados" },
            { value: "12", label: "Cidades atendidas" },
          ].map((stat) => (
            <div key={stat.label} className="border-l border-ink-700 pl-4">
              <p className="font-display text-2xl font-medium text-white">{stat.value}</p>
              <p className="text-xs text-ink-500 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40">
        <span className="text-[10px] tracking-widest uppercase text-white">Explorar</span>
        <span className="w-px h-8 bg-white/40 animate-pulse" />
      </div>
    </section>
  );
}
