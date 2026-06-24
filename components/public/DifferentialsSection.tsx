import { ShieldCheck, Map, Clock, Users, FileCheck, HeartHandshake } from "lucide-react";

const items = [
  {
    icon: Map,
    title: "Especialistas na região",
    text: "Conhecemos cada rua, cada bairro, cada microclima de Pelotas, Canguçu e arredores.",
  },
  {
    icon: ShieldCheck,
    title: "Transações seguras",
    text: "Toda a documentação verificada antes de qualquer negociação. Seu investimento protegido.",
  },
  {
    icon: Clock,
    title: "Atendimento ágil",
    text: "Resposta garantida em até 24 horas. Visitas agendadas no horário que funcionar para você.",
  },
  {
    icon: Users,
    title: "Equipe dedicada",
    text: "Corretores com experiência e conhecimento local para orientar cada etapa da compra.",
  },
  {
    icon: FileCheck,
    title: "Assessoria completa",
    text: "Do primeiro contato à assinatura do contrato, cuidamos de cada detalhe burocrático.",
  },
  {
    icon: HeartHandshake,
    title: "Compromisso pós-venda",
    text: "Não desaparecemos depois do negócio fechado. Você sempre terá nosso suporte.",
  },
];

export function DifferentialsSection() {
  return (
    <section className="section-py bg-ink-950 text-white">
      <div className="container">
        <div className="max-w-xl mb-12">
          <p className="section-label text-brass-400 mb-3">Por que escolher a Pampa</p>
          <h2 className="display-md">
            Uma imobiliária que conhece o pampa como a palma da mão.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map(({ icon: Icon, title, text }) => (
            <div key={title} className="group">
              <div className="w-10 h-10 rounded-lg bg-ink-800 flex items-center justify-center mb-4 group-hover:bg-brass-600/20 transition-colors">
                <Icon size={18} className="text-brass-400" />
              </div>
              <h3 className="font-medium text-white mb-2">{title}</h3>
              <p className="text-sm text-ink-400 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
