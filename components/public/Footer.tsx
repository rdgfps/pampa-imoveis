import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { whatsappLink } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/public/WhatsAppIcon";
import type { SiteSettings } from "@/types";

const propertyLinks = [
  { label: "Casas à venda", href: "/imoveis?type=casa&purpose=venda" },
  { label: "Apartamentos", href: "/imoveis?type=apartamento" },
  { label: "Terrenos", href: "/imoveis?type=terreno" },
  { label: "Salas comerciais", href: "/imoveis?type=sala_comercial" },
  { label: "Para alugar", href: "/imoveis?purpose=aluguel" },
];

export function Footer({ settings }: { settings: SiteSettings | null }) {
  const wpp = whatsappLink(
    settings?.whatsapp_number ?? "555399999999",
    "Olá! Gostaria de informações sobre imóveis."
  );
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-900 text-ink-300">
      <div className="container py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <p className="font-display text-2xl font-bold leading-none text-white">
              {settings?.agency_name ?? "Pampa Imóveis"}
            </p>
            {settings?.creci && (
              <p className="text-[11px] uppercase tracking-widest text-brass-400">
                {settings.creci}
              </p>
            )}
            <p className="text-sm leading-relaxed text-ink-300">
              {settings?.about_text ??
                "Imobiliária regional com atuação em Pelotas, Canguçu e cidades vizinhas."}
            </p>
            <div className="flex items-center gap-3 pt-1">
              {settings?.instagram_url && (
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-300 transition-colors hover:text-white"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>
              )}
              {settings?.facebook_url && (
                <a
                  href={settings.facebook_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-300 transition-colors hover:text-white"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-400">
              Imóveis
            </p>
            <ul className="space-y-2.5">
              {propertyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-400">
              A imobiliária
            </p>
            <ul className="space-y-2.5">
              <li>
                <Link href="/" className="text-sm text-ink-300 transition-colors hover:text-white">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/imoveis" className="text-sm text-ink-300 transition-colors hover:text-white">
                  Catálogo
                </Link>
              </li>
              <li>
                <Link href="/vender" className="text-sm text-ink-300 transition-colors hover:text-white">
                  Vender meu imóvel
                </Link>
              </li>
              <li>
                <Link href="/contato" className="text-sm text-ink-300 transition-colors hover:text-white">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-400">
              Fale conosco
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href={wpp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-2.5 text-sm text-ink-300 transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-brass-500" />
                  WhatsApp
                </a>
              </li>
              {settings?.phone && (
                <li>
                  <a
                    href={`tel:${settings.phone.replace(/\D/g, "")}`}
                    className="flex items-center gap-2.5 text-sm text-ink-300 transition-colors hover:text-white"
                  >
                    <Phone size={15} className="text-brass-500" />
                    {settings.phone}
                  </a>
                </li>
              )}
              {settings?.email && (
                <li>
                  <a
                    href={`mailto:${settings.email}`}
                    className="flex items-center gap-2.5 text-sm text-ink-300 transition-colors hover:text-white"
                  >
                    <Mail size={15} className="text-brass-500" />
                    {settings.email}
                  </a>
                </li>
              )}
              {settings?.address && (
                <li className="flex items-start gap-2.5 text-sm text-ink-300">
                  <MapPin size={15} className="mt-0.5 shrink-0 text-brass-500" />
                  {settings.address}
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-ink-800">
        <div className="container flex flex-col items-center justify-between gap-3 py-5 sm:flex-row">
          <p className="text-xs text-ink-400">
            © {year} {settings?.agency_name ?? "Pampa Imóveis"}. Todos os direitos reservados.
          </p>
          <a
            href="https://instagram.com/rodeghierotech"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-ink-400 transition-colors hover:text-white"
          >
            Desenvolvido por Henrique Rodeghiero
          </a>
        </div>
      </div>
    </footer>
  );
}
