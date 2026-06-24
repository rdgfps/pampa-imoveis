import Link from "next/link";

const regions = [
  { city: "Pelotas", count: "200+ imóveis", slug: "Pelotas" },
  { city: "Canguçu", count: "80+ imóveis", slug: "Canguçu" },
  { city: "Arroio do Padre", count: "20+ imóveis", slug: "Arroio do Padre" },
  { city: "Camaquã", count: "30+ imóveis", slug: "Camaquã" },
  { city: "São Lourenço do Sul", count: "15+ imóveis", slug: "São Lourenço do Sul" },
  { city: "Morro Redondo", count: "10+ imóveis", slug: "Morro Redondo" },
];

export function RegionsSection() {
  return (
    <section className="section-py bg-white">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="section-label mb-3">Onde atuamos</p>
            <h2 className="display-md text-ink-900 mb-5">
              Da Zona Sul ao sul do sul.
            </h2>
            <p className="text-ink-500 text-[15px] leading-relaxed max-w-md">
              Nosso time conhece o território. Atendemos Pelotas e toda a região da Serra dos Tapes,
              chegando até Camaquã e o litoral gaúcho.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {regions.map((region) => (
              <Link
                key={region.city}
                href={`/imoveis?city=${encodeURIComponent(region.slug)}`}
                className="group border border-ink-100 rounded-lg p-4 hover:border-brass-300 hover:bg-brass-50/50 transition-all duration-200"
              >
                <p className="font-medium text-ink-800 text-sm group-hover:text-ink-900">
                  {region.city}
                </p>
                <p className="text-xs text-ink-400 mt-1">{region.count}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
