import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { getSiteSettings } from "@/lib/queries";
import { whatsappLink } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/public/WhatsAppIcon";

export const metadata: Metadata = { title: "Contato" };

export default async function ContatoPage() {
  const settings = await getSiteSettings();
  const address = settings?.address ?? "Canguçu, Rio Grande do Sul";
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  const wpp = whatsappLink(
    settings?.whatsapp_number ?? "555399999999",
    "Olá! Gostaria de conversar sobre imóveis."
  );

  return (
    <div className="min-h-screen bg-white">
      <div className="border-b border-ink-100 bg-sand-50">
        <div className="container py-14">
          <p className="section-label mb-2">Fale conosco</p>
          <h1 className="display-md text-ink-900">Contato</h1>
          <p className="mt-2 max-w-lg text-[15px] text-ink-600">
            Nossa equipe está disponível para tirar dúvidas, agendar visitas ou apresentar opções que
            encaixam no seu perfil.
          </p>
        </div>
      </div>

      <div className="container py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <div>
              <p className="mb-6 font-display text-2xl font-bold text-ink-900">
                {settings?.agency_name ?? "Pampa Imóveis"}
              </p>

              <div className="space-y-4">
                {settings?.phone && (
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sand-100">
                      <Phone size={16} className="text-brass-500" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink-800">Telefone</p>
                      <a
                        href={`tel:${settings.phone.replace(/\D/g, "")}`}
                        className="text-sm text-ink-600 transition-colors hover:text-ink-900"
                      >
                        {settings.phone}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sand-100">
                    <WhatsAppIcon className="h-4 w-4 text-brass-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink-800">WhatsApp</p>
                    <a
                      href={wpp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-ink-600 transition-colors hover:text-ink-900"
                    >
                      +{settings?.whatsapp_number ?? "555399999999"}
                    </a>
                  </div>
                </div>

                {settings?.email && (
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sand-100">
                      <Mail size={16} className="text-brass-500" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink-800">E-mail</p>
                      <a
                        href={`mailto:${settings.email}`}
                        className="text-sm text-ink-600 transition-colors hover:text-ink-900"
                      >
                        {settings.email}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sand-100">
                    <MapPin size={16} className="text-brass-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink-800">Endereço</p>
                    <p className="text-sm text-ink-600">{address}</p>
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-xs font-semibold text-brass-700 hover:underline"
                    >
                      Abrir no Google Maps
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sand-100">
                    <Clock size={16} className="text-brass-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink-800">Atendimento</p>
                    <p className="text-sm text-ink-600">Seg-Sex: 8h às 18h · Sáb: 9h às 13h</p>
                  </div>
                </div>
              </div>
            </div>

            <Button asChild variant="brass" size="lg">
              <a href={wpp} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-4 w-4" />
                Iniciar conversa no WhatsApp
              </a>
            </Button>
          </div>

          <div className="overflow-hidden rounded-xl border border-ink-100 bg-sand-100 shadow-card">
            <iframe
              title={`Mapa de ${settings?.agency_name ?? "Pampa Imóveis"}`}
              src={mapSrc}
              className="h-96 w-full lg:h-full lg:min-h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </div>
  );
}
