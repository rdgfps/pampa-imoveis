import { whatsappLink } from "@/lib/utils";
import type { SiteSettings } from "@/types";

export function CtaSection({ settings }: { settings: SiteSettings | null }) {
  const wpp = whatsappLink(
    settings?.whatsapp_number ?? "555399999999",
    "Olá! Gostaria de conversar sobre imóveis."
  );

  return (
    <section className="section-py bg-ink-900">
      <div className="container text-center max-w-2xl mx-auto">
        <p className="section-label text-brass-400 mb-4">Pronto para começar?</p>
        <h2 className="display-md text-white mb-6">
          Encontre seu imóvel ideal hoje mesmo.
        </h2>
        <p className="text-ink-400 text-[15px] leading-relaxed mb-10">
          Nossa equipe está disponível para te ajudar a encontrar o imóvel certo,
          na cidade certa, pelo preço justo. Sem pressão, sem enrolação.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="/imoveis" className="btn-outline bg-transparent border-ink-600 text-white hover:bg-white/10 hover:border-white btn-lg w-full sm:w-auto justify-center">
            Ver catálogo
          </a>
          <a
            href={wpp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brass btn-lg w-full sm:w-auto justify-center"
          >
            Falar pelo WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
