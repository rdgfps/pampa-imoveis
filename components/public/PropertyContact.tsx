import { Phone, Mail } from "lucide-react";
import { whatsappLink } from "@/lib/utils";
import type { PropertyWithImages, SiteSettings } from "@/types";

interface Props {
  property: PropertyWithImages;
  whatsappNumber: string;
  whatsappMsg: string;
  settings: SiteSettings | null;
}

export function PropertyContact({ whatsappNumber, whatsappMsg, settings }: Props) {
  const wpp = whatsappLink(whatsappNumber, whatsappMsg);

  return (
    <div className="card p-6 space-y-5">
      <div>
        <p className="text-xs text-ink-400 uppercase tracking-widest mb-1">Corretor disponível</p>
        <p className="font-display text-xl text-ink-900">
          {settings?.agency_name ?? "Pampa Imóveis"}
        </p>
        {settings?.creci && (
          <p className="text-xs text-ink-400 mt-0.5">{settings.creci}</p>
        )}
      </div>

      <div className="space-y-3">
        <a
          href={wpp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-brass btn-lg w-full justify-center rounded"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.557 4.124 1.528 5.855L.057 23.5l5.83-1.528A11.944 11.944 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.86 0-3.6-.5-5.105-1.373l-.367-.215-3.77.989.988-3.667-.235-.38A9.945 9.945 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
          </svg>
          Tenho interesse
        </a>

        {settings?.phone && (
          <a
            href={`tel:${settings.phone.replace(/\D/g, "")}`}
            className="btn-outline w-full justify-center rounded"
          >
            <Phone size={15} />
            {settings.phone}
          </a>
        )}
      </div>

      <div className="border-t border-ink-100 pt-4 space-y-2">
        {settings?.email && (
          <a
            href={`mailto:${settings.email}`}
            className="flex items-center gap-2 text-sm text-ink-500 hover:text-ink-800 transition-colors"
          >
            <Mail size={14} />
            {settings.email}
          </a>
        )}
        {settings?.address && (
          <p className="text-xs text-ink-400 leading-relaxed">{settings.address}</p>
        )}
      </div>

      <p className="text-[11px] text-ink-300 leading-relaxed border-t border-ink-100 pt-4">
        Ao entrar em contato, você aceita receber informações sobre este imóvel e outras oportunidades compatíveis com seu perfil.
      </p>
    </div>
  );
}
