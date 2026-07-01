import { Mail, Phone } from "lucide-react";
import { whatsappLink } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/public/WhatsAppIcon";
import type { SiteSettings } from "@/types";

interface Props {
  whatsappNumber: string;
  whatsappMsg: string;
  settings: SiteSettings | null;
}

export function PropertyContact({ whatsappNumber, whatsappMsg, settings }: Props) {
  const wpp = whatsappLink(whatsappNumber, whatsappMsg);

  return (
    <div className="card space-y-5 p-6">
      <div>
        <p className="mb-1 text-xs font-bold uppercase tracking-widest text-ink-500">
          Corretor disponível
        </p>
        <p className="font-display text-xl font-bold text-ink-900">
          {settings?.agency_name ?? "Pampa Imóveis"}
        </p>
        {settings?.creci && <p className="mt-0.5 text-xs text-ink-500">{settings.creci}</p>}
      </div>

      <div className="space-y-3">
        <Button asChild variant="brass" size="lg" className="w-full">
          <a href={wpp} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="h-4 w-4" />
            Tenho interesse
          </a>
        </Button>

        {settings?.phone && (
          <Button asChild variant="outline" className="w-full">
            <a href={`tel:${settings.phone.replace(/\D/g, "")}`}>
              <Phone size={15} />
              {settings.phone}
            </a>
          </Button>
        )}
      </div>

      <div className="space-y-2 border-t border-ink-100 pt-4">
        {settings?.email && (
          <a
            href={`mailto:${settings.email}`}
            className="flex items-center gap-2 text-sm text-ink-600 transition-colors hover:text-ink-900"
          >
            <Mail size={14} />
            {settings.email}
          </a>
        )}
        {settings?.address && (
          <p className="text-xs leading-relaxed text-ink-500">{settings.address}</p>
        )}
      </div>

      <p className="border-t border-ink-100 pt-4 text-[11px] leading-relaxed text-ink-500">
        Ao entrar em contato, você aceita receber informações sobre este imóvel e oportunidades compatíveis com seu perfil.
      </p>
    </div>
  );
}
