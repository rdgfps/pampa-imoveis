import { whatsappLink } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { SiteSettings } from "@/types";

export function CtaSection({ settings }: { settings: SiteSettings | null }) {
  const wpp = whatsappLink(
    settings?.whatsapp_number ?? "555399999999",
    "Olá! Gostaria de conversar sobre imóveis."
  );

  return (
    <section className="section-py bg-ink-900">
      <div className="container mx-auto max-w-2xl text-center">
        <p className="section-label mb-4 text-brass-400">Pronto para começar?</p>
        <h2 className="display-md mb-6 text-white">
          Quer comprar, alugar ou vender com mais clareza?
        </h2>
        <p className="mb-10 text-[15px] leading-relaxed text-ink-300">
          Veja o catálogo ou chame a equipe no WhatsApp para receber opções compatíveis
          com cidade, bairro, orçamento e momento de compra.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full border-ink-600 bg-transparent text-white hover:border-white hover:bg-white/10 sm:w-auto"
          >
            <a href="/imoveis">Ver catálogo</a>
          </Button>
          <Button asChild variant="brass" size="lg" className="w-full sm:w-auto">
            <a href={wpp} target="_blank" rel="noopener noreferrer">
              Falar pelo WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
