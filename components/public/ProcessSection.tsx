const steps = [
  {
    n: "01",
    title: "Nos conte o que procura",
    text: "Entre em contato pelo WhatsApp ou telefone e descreva o imóvel dos seus sonhos — tipo, localização, orçamento.",
  },
  {
    n: "02",
    title: "Selecionamos as melhores opções",
    text: "Nosso time filtra o portfólio e busca no mercado imóveis que realmente atendem ao seu perfil.",
  },
  {
    n: "03",
    title: "Visitas com acompanhamento",
    text: "Agendamos as visitas no seu tempo, com um corretor presente para responder cada dúvida in loco.",
  },
  {
    n: "04",
    title: "Negociação e documentação",
    text: "Conduzimos toda a negociação e cuidamos da parte burocrática para que a compra seja simples e segura.",
  },
];

export function ProcessSection() {
  return (
    <section className="section-py bg-sand-50">
      <div className="container">
        <div className="text-center max-w-xl mx-auto mb-14">
          <p className="section-label mb-3">Como funciona</p>
          <h2 className="display-md text-ink-900">
            Encontrar seu imóvel não precisa ser complicado.
          </h2>
        </div>

        <div className="relative">
          {/* Linha conectora desktop */}
          <div className="hidden lg:block absolute top-6 left-[calc(12.5%+1.5rem)] right-[calc(12.5%+1.5rem)] h-px bg-ink-100" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div key={step.n} className="relative flex flex-col items-start lg:items-center text-left lg:text-center">
                {/* Número */}
                <div className="relative z-10 w-12 h-12 rounded-full bg-white border border-ink-200 flex items-center justify-center mb-5 shrink-0">
                  <span className="font-display text-lg font-medium text-brass-500">{step.n}</span>
                </div>

                <h3 className="font-medium text-ink-800 mb-2">{step.title}</h3>
                <p className="text-sm text-ink-500 leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
