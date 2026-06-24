import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/queries";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { whatsappLink } from "@/lib/utils";

export const metadata: Metadata = { title: "Contato" };

export default async function ContatoPage() {
  const settings = await getSiteSettings();
  const wpp = whatsappLink(
    settings?.whatsapp_number ?? "555399999999",
    "Olá! Gostaria de conversar sobre imóveis."
  );

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-sand-50 border-b border-ink-100">
        <div className="container py-14">
          <p className="section-label mb-2">Fale conosco</p>
          <h1 className="display-md text-ink-900">Contato</h1>
          <p className="text-ink-500 mt-2 max-w-lg text-[15px]">
            Nossa equipe está disponível para tirar dúvidas, agendar visitas ou apresentar opções que
            encaixam no seu perfil.
          </p>
        </div>
      </div>

      <div className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info */}
          <div className="space-y-8">
            <div>
              <p className="font-display text-2xl font-medium text-ink-900 mb-6">
                {settings?.agency_name ?? "Pampa Imóveis"}
              </p>

              <div className="space-y-4">
                {settings?.phone && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-sand-100 flex items-center justify-center shrink-0">
                      <Phone size={16} className="text-brass-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-ink-700">Telefone</p>
                      <a
                        href={`tel:${settings.phone.replace(/\D/g, "")}`}
                        className="text-sm text-ink-500 hover:text-ink-800 transition-colors"
                      >
                        {settings.phone}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-sand-100 flex items-center justify-center shrink-0">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#b08d57" className="text-brass-500">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.557 4.124 1.528 5.855L.057 23.5l5.83-1.528A11.944 11.944 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.86 0-3.6-.5-5.105-1.373l-.367-.215-3.77.989.988-3.667-.235-.38A9.945 9.945 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-ink-700">WhatsApp</p>
                    <a
                      href={wpp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-ink-500 hover:text-ink-800 transition-colors"
                    >
                      +{settings?.whatsapp_number ?? "555399999999"}
                    </a>
                  </div>
                </div>

                {settings?.email && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-sand-100 flex items-center justify-center shrink-0">
                      <Mail size={16} className="text-brass-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-ink-700">E-mail</p>
                      <a
                        href={`mailto:${settings.email}`}
                        className="text-sm text-ink-500 hover:text-ink-800 transition-colors"
                      >
                        {settings.email}
                      </a>
                    </div>
                  </div>
                )}

                {settings?.address && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-sand-100 flex items-center justify-center shrink-0">
                      <MapPin size={16} className="text-brass-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-ink-700">Endereço</p>
                      <p className="text-sm text-ink-500">{settings.address}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-sand-100 flex items-center justify-center shrink-0">
                    <Clock size={16} className="text-brass-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-ink-700">Atendimento</p>
                    <p className="text-sm text-ink-500">Seg–Sex: 8h às 18h · Sáb: 9h às 13h</p>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={wpp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brass btn-lg inline-flex"
            >
              Iniciar conversa no WhatsApp
            </a>
          </div>

          {/* Map placeholder */}
          <div className="bg-sand-100 rounded-xl h-96 lg:h-auto min-h-[320px] flex items-center justify-center">
            <div className="text-center">
              <MapPin size={32} className="text-ink-300 mx-auto mb-3" />
              <p className="text-sm text-ink-400">
                {settings?.address ?? "Canguçu, Rio Grande do Sul"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
