import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { PropertyForm } from "@/components/admin/PropertyForm";

export const metadata: Metadata = { title: "Novo imóvel — Admin" };

export default function NovoImovelPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <Link
          href="/admin/imoveis"
          className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-ink-700 transition-colors mb-4"
        >
          <ChevronLeft size={14} />
          Voltar para imóveis
        </Link>
        <h1 className="text-xl font-medium text-ink-900">Novo imóvel</h1>
        <p className="text-sm text-ink-400 mt-0.5">
          Preencha os dados do imóvel. As imagens podem ser adicionadas após o cadastro.
        </p>
      </div>

      <PropertyForm mode="create" />
    </div>
  );
}
