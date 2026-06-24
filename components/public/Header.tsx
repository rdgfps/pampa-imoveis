"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn, whatsappLink } from "@/lib/utils";
import type { SiteSettings } from "@/types";

const navLinks = [
  { label: "Início", href: "/" },
  { label: "Imóveis", href: "/imoveis" },
  { label: "Contato", href: "/contato" },
];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
      <path d="M12.04 2C6.52 2 2.03 6.49 2.03 12c0 1.76.46 3.48 1.34 4.99L2 22l5.14-1.35A9.94 9.94 0 0 0 12.04 22c5.52 0 10-4.49 10-10S17.56 2 12.04 2Zm0 18.31c-1.52 0-3.01-.41-4.31-1.18l-.31-.18-3.05.8.81-2.98-.2-.31A8.25 8.25 0 0 1 3.72 12c0-4.59 3.73-8.31 8.32-8.31 2.22 0 4.31.86 5.88 2.43A8.25 8.25 0 0 1 20.35 12c0 4.59-3.73 8.31-8.31 8.31Z" />
    </svg>
  );
}

export function Header({ settings }: { settings: SiteSettings | null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const wpp = whatsappLink(
    settings?.whatsapp_number ?? "555399999999",
    "Olá! Gostaria de informações sobre imóveis."
  );

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-ink-100">
      <div className="h-16 flex items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="font-display text-2xl font-medium text-ink-900 leading-none">
            {settings?.agency_name ?? "Pampa Imóveis"}
          </span>
          <span className="hidden sm:inline text-[10px] font-sans tracking-[0.15em] uppercase text-brass-500 self-end mb-0.5 ml-0.5">
            {settings?.creci ?? ""}
          </span>
        </Link>

        {/* Nav desktop */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm transition-colors",
                pathname === link.href
                  ? "text-ink-900 font-medium"
                  : "text-ink-500 hover:text-ink-800"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA desktop */}
        <div className="hidden md:flex items-center gap-3">
          {settings?.phone && (
            <a
              href={`tel:${settings.phone.replace(/\D/g, "")}`}
              className="flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink-800 transition-colors"
            >
              <Phone size={14} />
              {settings.phone}
            </a>
          )}
          <a href={wpp} target="_blank" rel="noopener noreferrer" className="btn-primary btn-sm rounded">
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden btn-ghost rounded p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-ink-100 bg-white">
          <nav className="container py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "px-3 py-2.5 rounded text-sm transition-colors",
                  pathname === link.href
                    ? "bg-sand-100 text-ink-900 font-medium"
                    : "text-ink-600 hover:bg-sand-50"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 pt-3 border-t border-ink-100">
              <a
                href={wpp}
                target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full justify-center rounded"
              onClick={() => setOpen(false)}
            >
              <WhatsAppIcon className="h-4 w-4" />
              Fale pelo WhatsApp
            </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
