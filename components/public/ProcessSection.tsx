const steps = [
  {
    n: "01",
    title: "Nos conte o que procura",
    text: "Envie pelo WhatsApp o tipo de imóvel, cidade, bairro, orçamento e pontos que não podem faltar.",
  },
  {
    n: "02",
    title: "Filtramos opções compatíveis",
    text: "A equipe cruza seu perfil com imóveis disponíveis e evita indicar opções que não fazem sentido.",
  },
  {
    n: "03",
    title: "Visitas com acompanhamento",
    text: "Agendamos no melhor horário possível e acompanhamos a visita para tirar dúvidas no local.",
  },
  {
    n: "04",
    title: "Proposta e documentação",
    text: "Acompanhamos proposta, documentos e próximos passos para reduzir ruído até a assinatura.",
  },
];

export function ProcessSection() {
  return (
    <section className="section-py bg-sand-50">
      <div className="container">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="section-label mb-3">Como funciona</p>
          <h2 className="display-md text-ink-900">
            Uma jornada simples, do primeiro contato à visita.
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-[calc(12.5%+1.5rem)] right-[calc(12.5%+1.5rem)] top-6 hidden h-px bg-ink-100 lg:block" />

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.n} className="relative flex flex-col items-start text-left lg:items-center lg:text-center">
                <div className="relative z-10 mb-5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ink-200 bg-white">
                  <span className="font-display text-lg font-bold text-brass-600">{step.n}</span>
                </div>

                <h3 className="mb-2 font-semibold text-ink-800">{step.title}</h3>
                <p className="text-sm leading-relaxed text-ink-500">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
