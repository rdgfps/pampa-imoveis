import type { Metadata } from "next";
import { ArrowRight, Camera, FileCheck, Home, MessageCircle } from "lucide-react";
import { getSiteSettings } from "@/lib/queries";
import { whatsappLink } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Vender meu imóvel",
  description: "Fale com a Pampa Imóveis para anunciar, avaliar e vender seu imóvel com mais clareza.",
};

const steps = [
  {
    icon: Home,
    title: "Entendemos o imóvel",
    text: "Cidade, bairro, tipo, metragem, estado de conservação e o motivo da venda entram na análise inicial.",
  },
  {
    icon: Camera,
    title: "Organizamos a apresentação",
    text: "Fotos, descrição, pontos fortes e informações de documentação ajudam a gerar contatos melhores.",
  },
  {
    icon: MessageCircle,
    title: "Filtramos interessados",
    text: "A equipe conversa com compradores em potencial antes de encaminhar visitas e propostas.",
  },
  {
    icon: FileCheck,
    title: "Acompanhamos a negociação",
    text: "Do primeiro contato à documentação, você acompanha os próximos passos com orientação.",
  },
];

export default async function VenderPage() {
  const settings = await getSiteSettings();
  const wpp = whatsappLink(
    settings?.whatsapp_number ?? "555399999999",
    "Olá! Quero vender meu imóvel. Posso enviar as informações para uma avaliação?"
  );

  return (
    <div className="min-h-screen bg-white">
      <section className="border-b border-ink-100 bg-sand-50">
        <div className="container grid grid-cols-1 gap-10 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-20">
          <div>
            <p className="section-label mb-4">Venda seu imóvel</p>
            <h1 className="display-lg mb-6 max-w-3xl text-balance text-ink-900">
              Anuncie com uma imobiliária que organiza a venda desde o primeiro contato.
            </h1>
            <p className="max-w-2xl text-[16px] leading-relaxed text-ink-600">
              Envie as informações do imóvel pelo WhatsApp. A equipe avalia localização,
              perfil do imóvel, documentação e melhor forma de apresentação para atrair
              interessados mais alinhados.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="brass" size="lg">
                <a href={wpp} target="_blank" rel="noopener noreferrer">
                  Começar pelo WhatsApp
                  <ArrowRight size={16} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="/imoveis">Ver imóveis anunciados</a>
              </Button>
            </div>
          </div>

          <div className="rounded-xl border border-ink-100 bg-white p-6 shadow-card">
            <p className="mb-4 font-display text-xl font-bold text-ink-900">
              O que enviar para adiantar
            </p>
            <ul className="space-y-3 text-sm text-ink-600">
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass-500" />
                Tipo do imóvel, cidade, bairro e endereço aproximado.
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass-500" />
                Área, dormitórios, banheiros, vagas e principais diferenciais.
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass-500" />
                Fotos atuais e valor pretendido, se já tiver uma referência.
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass-500" />
                Situação de escritura, financiamento, condomínio ou pendências.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-py">
        <div className="container">
          <div className="mb-12 max-w-xl">
            <p className="section-label mb-3">Como funciona</p>
            <h2 className="display-md text-ink-900">
              Um processo mais claro para anunciar e negociar.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl border border-ink-100 bg-white p-5 shadow-card">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-sand-100">
                  <Icon size={18} className="text-brass-600" />
                </div>
                <h3 className="mb-2 font-semibold text-ink-900">{title}</h3>
                <p className="text-sm leading-relaxed text-ink-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
