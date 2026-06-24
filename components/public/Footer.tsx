import Link from "next/link";
import { Instagram, Facebook, Phone, Mail, MapPin } from "lucide-react";
import type { SiteSettings } from "@/types";
import { whatsappLink } from "@/lib/utils";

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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Sobre */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-4">
            <p className="font-display text-2xl font-medium text-white leading-none">
              {settings?.agency_name ?? "Pampa Imóveis"}
            </p>
            {settings?.creci && (
              <p className="text-[11px] tracking-widest uppercase text-brass-400">
                {settings.creci}
              </p>
            )}
            <p className="text-sm leading-relaxed text-ink-400">
              {settings?.about_text ??
                "Imobiliária regional com atuação em Pelotas, Canguçu e cidades vizinhas."}
            </p>
            <div className="flex items-center gap-3 pt-1">
              {settings?.instagram_url && (
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-400 hover:text-white transition-colors"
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
                  className="text-ink-400 hover:text-white transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>
              )}
            </div>
          </div>

          {/* Links de imóveis */}
          <div className="space-y-4">
            <p className="text-xs font-medium tracking-widest uppercase text-ink-500">
              Imóveis
            </p>
            <ul className="space-y-2.5">
              {propertyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links institucionais */}
          <div className="space-y-4">
            <p className="text-xs font-medium tracking-widest uppercase text-ink-500">
              A imobiliária
            </p>
            <ul className="space-y-2.5">
              <li>
                <Link href="/" className="text-sm text-ink-400 hover:text-white transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/imoveis" className="text-sm text-ink-400 hover:text-white transition-colors">
                  Catálogo
                </Link>
              </li>
              <li>
                <Link href="/contato" className="text-sm text-ink-400 hover:text-white transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div className="space-y-4">
            <p className="text-xs font-medium tracking-widest uppercase text-ink-500">
              Fale conosco
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href={wpp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-sm text-ink-400 hover:text-white transition-colors group"
                >
                  <span className="shrink-0 mt-0.5 text-brass-500">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.557 4.124 1.528 5.855L.057 23.5l5.83-1.528A11.944 11.944 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.86 0-3.6-.5-5.105-1.373l-.367-.215-3.77.989.988-3.667-.235-.38A9.945 9.945 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                    </svg>
                  </span>
                  WhatsApp
                </a>
              </li>
              {settings?.phone && (
                <li>
                  <a
                    href={`tel:${settings.phone.replace(/\D/g, "")}`}
                    className="flex items-center gap-2.5 text-sm text-ink-400 hover:text-white transition-colors"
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
                    className="flex items-center gap-2.5 text-sm text-ink-400 hover:text-white transition-colors"
                  >
                    <Mail size={15} className="text-brass-500" />
                    {settings.email}
                  </a>
                </li>
              )}
              {settings?.address && (
                <li className="flex items-start gap-2.5 text-sm text-ink-400">
                  <MapPin size={15} className="text-brass-500 mt-0.5 shrink-0" />
                  {settings.address}
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-ink-800">
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-ink-600">
            © {year} {settings?.agency_name ?? "Pampa Imóveis"}. Todos os direitos reservados.
          </p>
          <a
            href="https://instagram.com/rodeghierotech"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-ink-500 hover:text-white transition-colors"
          >
            Desenvolvido por Henrique Rodeghiero
          </a>
        </div>
      </div>
    </footer>
  );
}
