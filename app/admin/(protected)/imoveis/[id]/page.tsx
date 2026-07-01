import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ExternalLink } from "lucide-react";
import { getPropertyById } from "@/lib/queries";
import { PropertyForm } from "@/components/admin/PropertyForm";
import { ImageManager } from "@/components/admin/ImageManager";
import { DeletePropertyButton } from "@/components/admin/DeletePropertyButton";
import { Button } from "@/components/ui/button";

interface Params {
  id: string;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const property = await getPropertyById(params.id);
  return { title: property ? `${property.title} — Admin` : "Imóvel — Admin" };
}

export default async function EditPropertyPage({ params }: { params: Params }) {
  const property = await getPropertyById(params.id);
  if (!property) notFound();

  return (
    <div className="max-w-3xl space-y-8">
      {/* Header */}
      <div>
        <Link
          href="/admin/imoveis"
          className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-ink-700 transition-colors mb-4"
        >
          <ChevronLeft size={14} />
          Voltar para imóveis
        </Link>

        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-xl font-medium text-ink-900 truncate">{property.title}</h1>
            <p className="text-sm text-ink-400 mt-0.5">
              {property.neighborhood}, {property.city}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button asChild variant="outline" size="sm">
              <Link href={`/imoveis/${property.slug}`} target="_blank">
                <ExternalLink size={13} />
                Ver no site
              </Link>
            </Button>
            <DeletePropertyButton id={property.id} />
          </div>
        </div>
      </div>

      {/* Images */}
      <div className="bg-white rounded-xl border border-ink-100 p-6">
        <h2 className="font-medium text-ink-800 mb-1">Imagens</h2>
        <p className="text-sm text-ink-400 mb-5">
          A primeira imagem marcada como capa aparece nos cards e no topo da página.
        </p>
        <ImageManager property={property} />
      </div>

      {/* Form */}
      <div className="bg-white rounded-xl border border-ink-100 p-6">
        <h2 className="font-medium text-ink-800 mb-5">Dados do imóvel</h2>
        <PropertyForm mode="edit" property={property} />
      </div>
    </div>
  );
}
