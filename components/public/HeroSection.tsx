"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { whatsappLink } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { SiteSettings } from "@/types";

export function HeroSection({
  settings,
  heroImageUrl,
}: {
  settings: SiteSettings | null;
  heroImageUrl: string | null;
}) {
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

  const quickLinks = [
    { label: "Comprar", href: "/imoveis?purpose=venda" },
    { label: "Alugar", href: "/imoveis?purpose=aluguel" },
    { label: "Casas", href: "/imoveis?type=casa" },
    { label: "Apartamentos", href: "/imoveis?type=apartamento" },
  ];

  return (
    <section className="relative flex min-h-[86vh] items-center overflow-hidden bg-ink-950">
      {heroImageUrl && (
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35"
          style={{ backgroundImage: `url('${heroImageUrl}')` }}
        />
      )}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,rgba(176,141,87,0.24),transparent_32%),linear-gradient(90deg,rgba(9,13,18,0.96),rgba(9,13,18,0.78)_48%,rgba(9,13,18,0.44))]" />

      <div className="container relative z-10 pb-20 pt-24">
        <div className="max-w-3xl">
          <p className="section-label mb-6 text-brass-400 animate-fade-up opacity-0 [animation-fill-mode:forwards]">
            {settings?.agency_name ?? "Pampa Imóveis"} — Pelotas e região
          </p>

          <h1 className="display-xl mb-6 text-balance text-white animate-fade-up opacity-0 animate-delay-100 [animation-fill-mode:forwards]">
            {settings?.hero_headline ?? "Imóveis para comprar e alugar em Pelotas e região."}
          </h1>

          <p className="mb-8 max-w-xl text-lg leading-relaxed text-ink-200 animate-fade-up opacity-0 animate-delay-200 [animation-fill-mode:forwards]">
            {settings?.hero_subheadline ??
              "Busca objetiva, atendimento direto pelo WhatsApp e imóveis selecionados com cuidado para quem quer decidir sem perder tempo."}
          </p>

          <div className="mb-5 flex flex-wrap gap-2 animate-fade-up opacity-0 animate-delay-300 [animation-fill-mode:forwards]">
            {quickLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:border-brass-300 hover:bg-brass-500/20"
              >
                {item.label}
              </a>
            ))}
          </div>

          <form
            onSubmit={handleSearch}
            className="mb-6 flex h-12 max-w-xl items-stretch gap-0 overflow-hidden rounded border border-white/0 bg-white shadow-lifted transition-colors focus-within:border-brass-400 animate-fade-up opacity-0 animate-delay-300 [animation-fill-mode:forwards]"
          >
            <div className="flex flex-1 items-center gap-2.5 px-4">
              <Search size={16} className="shrink-0 text-ink-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Buscar por cidade, bairro ou tipo de imóvel"
                placeholder="Cidade, bairro, tipo de imóvel..."
                className="h-full w-full bg-transparent text-sm text-ink-800 outline-none placeholder:text-ink-400 focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>
            <Button type="submit" className="h-full shrink-0 rounded-none px-6">
              Buscar
            </Button>
          </form>

          <div className="flex flex-wrap items-center gap-4 animate-fade-up opacity-0 animate-delay-400 [animation-fill-mode:forwards]">
            <Button
              asChild
              variant="outline"
              className="border-ink-600 bg-transparent text-white hover:border-white hover:bg-white/10"
            >
              <a href="/imoveis">
                Ver catálogo
                <ArrowRight size={15} />
              </a>
            </Button>
            <Button asChild variant="brass">
              <a href={wpp} target="_blank" rel="noopener noreferrer">
                Falar com corretor
              </a>
            </Button>
          </div>
        </div>

        <div className="mt-16 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 animate-fade-up opacity-0 animate-delay-400 [animation-fill-mode:forwards]">
          {[
            { value: settings?.creci ?? "CRECI ativo", label: "Atendimento profissional" },
            { value: "Pelotas", label: "Base local" },
            { value: "WhatsApp", label: "Resposta direta" },
          ].map((stat) => (
            <div key={stat.label} className="border-l border-ink-700 pl-4">
              <p className="font-display text-lg font-bold text-white">{stat.value}</p>
              <p className="mt-0.5 text-xs text-ink-300">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
