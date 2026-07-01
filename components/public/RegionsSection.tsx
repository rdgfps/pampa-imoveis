import Link from "next/link";

const regions = [
  { city: "Pelotas", note: "Centro, Fragata, Areal e região", slug: "Pelotas" },
  { city: "Canguçu", note: "Casas, chácaras e áreas rurais", slug: "Canguçu" },
  { city: "Arroio do Padre", note: "Imóveis tranquilos perto da cidade", slug: "Arroio do Padre" },
  { city: "Camaquã", note: "Oportunidades urbanas e comerciais", slug: "Camaquã" },
  { city: "São Lourenço do Sul", note: "Litoral, moradia e temporada", slug: "São Lourenço do Sul" },
  { city: "Morro Redondo", note: "Sítios, casas e terrenos", slug: "Morro Redondo" },
];

export function RegionsSection() {
  return (
    <section className="section-py bg-white">
      <div className="container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="section-label mb-3">Onde atuamos</p>
            <h2 className="display-md mb-5 text-ink-900">
              Busca por cidade, bairro e estilo de vida.
            </h2>
            <p className="max-w-md text-[15px] leading-relaxed text-ink-500">
              A escolha do imóvel passa pela rotina: deslocamento, comércio perto,
              perfil do bairro e documentação. Por isso a busca começa pela região certa.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {regions.map((region) => (
              <Link
                key={region.city}
                href={`/imoveis?city=${encodeURIComponent(region.slug)}`}
                className="group rounded-lg border border-ink-100 p-4 transition-all duration-200 hover:border-brass-300 hover:bg-brass-50/50"
              >
                <p className="text-sm font-semibold text-ink-800 group-hover:text-ink-900">
                  {region.city}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-500">{region.note}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
