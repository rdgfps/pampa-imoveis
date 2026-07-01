"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { cn, whatsappLink } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/public/WhatsAppIcon";
import type { SiteSettings } from "@/types";

const navLinks = [
  { label: "Início", href: "/" },
  { label: "Comprar", href: "/imoveis?purpose=venda" },
  { label: "Alugar", href: "/imoveis?purpose=aluguel" },
  { label: "Vender", href: "/vender" },
  { label: "Imóveis", href: "/imoveis" },
  { label: "Contato", href: "/contato" },
];

export function Header({ settings }: { settings: SiteSettings | null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const wpp = whatsappLink(
    settings?.whatsapp_number ?? "555399999999",
    "Olá! Gostaria de informações sobre imóveis."
  );

  return (
    <header className="sticky top-0 z-50 border-b border-ink-100 bg-white/95 backdrop-blur-sm">
      <div className="flex h-16 items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="font-display text-2xl font-bold leading-none text-ink-900">
            {settings?.agency_name ?? "Pampa Imóveis"}
          </span>
          <span className="mb-0.5 ml-0.5 hidden self-end text-[10px] font-bold uppercase tracking-[0.15em] text-brass-600 sm:inline">
            {settings?.creci ?? ""}
          </span>
        </Link>

        <nav className="hidden items-center gap-5 md:flex">
          {navLinks.map((link) => {
            const activePath = link.href.split("?")[0];
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  pathname === activePath
                    ? "text-ink-900"
                    : "text-ink-500 hover:text-ink-800"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {settings?.phone && (
            <a
              href={`tel:${settings.phone.replace(/\D/g, "")}`}
              className="flex items-center gap-1.5 text-sm text-ink-500 transition-colors hover:text-ink-800"
            >
              <Phone size={14} />
              {settings.phone}
            </a>
          )}
          <Button asChild size="sm">
            <a href={wpp} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </Button>
      </div>

      {open && (
        <div className="border-t border-ink-100 bg-white md:hidden">
          <nav className="container flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded px-3 py-2.5 text-sm transition-colors",
                  pathname === link.href.split("?")[0]
                    ? "bg-sand-100 font-medium text-ink-900"
                    : "text-ink-600 hover:bg-sand-50"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 border-t border-ink-100 pt-3">
              <Button asChild className="w-full">
                <a
                  href={wpp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Fale pelo WhatsApp
                </a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
