const testimonials = [
  {
    name: "Fernanda Oliveira",
    city: "Pelotas",
    text: "A equipe da Pampa foi incrivelmente atenciosa. Encontraram exatamente o que eu precisava em menos de um mês, e cuidaram de toda a papelada sem estresse.",
    role: "Compradora · Apartamento no Centro",
  },
  {
    name: "Ricardo Souza",
    city: "Canguçu",
    text: "Vendi meu sítio com muito mais segurança do que esperava. A transparência no processo e o conhecimento da região foram decisivos para fechar um bom negócio.",
    role: "Vendedor · Propriedade rural",
  },
  {
    name: "Lúcia e Marcos Farias",
    city: "Pelotas",
    text: "Primeira compra da nossa vida e não poderíamos ter tido melhor experiência. Foram pacientes, honestos e estiveram do nosso lado do início ao fim.",
    role: "Compradores · Casa no Fragata",
  },
];

function StarRow() {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="#b08d57"
          className="shrink-0"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section className="section-py bg-white">
      <div className="container">
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="section-label mb-3">Clientes</p>
          <h2 className="display-md text-ink-900">
            O que dizem quem negociou com a gente.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-sand-50 rounded-xl p-6 border border-ink-100 flex flex-col"
            >
              <StarRow />
              <blockquote className="text-[15px] text-ink-700 leading-relaxed flex-1 mb-6">
                &ldquo;{t.text}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3 pt-4 border-t border-ink-100">
                <div className="w-9 h-9 rounded-full bg-ink-200 flex items-center justify-center shrink-0">
                  <span className="text-xs font-medium text-ink-600">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-ink-800">{t.name}</p>
                  <p className="text-[11px] text-ink-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
