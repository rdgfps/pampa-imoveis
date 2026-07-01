import { Clock, FileCheck, HeartHandshake, Map, ShieldCheck, Users } from "lucide-react";

const items = [
  {
    icon: Map,
    title: "Leitura local",
    text: "Ajudamos a comparar bairros, deslocamento, perfil da rua e potencial de valorização antes da visita.",
  },
  {
    icon: ShieldCheck,
    title: "Documentação no radar",
    text: "Orientamos a checagem de matrícula, contrato, financiamento e pendências antes de avançar na negociação.",
  },
  {
    icon: Clock,
    title: "Atendimento direto",
    text: "Você fala com a equipe pelo WhatsApp, recebe opções compatíveis e agenda visitas sem formulários longos.",
  },
  {
    icon: Users,
    title: "Equipe dedicada",
    text: "Corretores com experiência local para orientar compra, aluguel e venda sem empurrar imóvel fora do perfil.",
  },
  {
    icon: FileCheck,
    title: "Assessoria completa",
    text: "Do primeiro contato à assinatura, a equipe acompanha proposta, documentos e próximos passos.",
  },
  {
    icon: HeartHandshake,
    title: "Venda com contexto",
    text: "Para proprietários, organizamos informações do imóvel para anunciar com clareza e atrair contatos melhores.",
  },
];

export function DifferentialsSection() {
  return (
    <section className="section-py bg-ink-950 text-white">
      <div className="container">
        <div className="mb-12 max-w-xl">
          <p className="section-label mb-3 text-brass-400">Por que escolher a Pampa</p>
          <h2 className="display-md">
            Menos vitrine genérica, mais orientação para decidir.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, text }) => (
            <div key={title} className="group">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-ink-800 transition-colors group-hover:bg-brass-600/20">
                <Icon size={18} className="text-brass-400" />
              </div>
              <h3 className="mb-2 font-semibold text-white">{title}</h3>
              <p className="text-sm leading-relaxed text-ink-300">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
