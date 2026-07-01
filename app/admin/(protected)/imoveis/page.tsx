import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { getAllPropertiesAdmin } from "@/lib/queries";
import { AdminPropertyRow } from "@/components/admin/AdminPropertyRow";
import { AdminPropertySearch } from "@/components/admin/AdminPropertySearch";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Imóveis — Admin" };

interface SearchParams {
  q?: string;
}

export default async function AdminImoveisPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const properties = await getAllPropertiesAdmin(searchParams.q);

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-medium text-ink-900">Imóveis</h1>
          <p className="text-sm text-ink-400 mt-0.5">
            {properties.length} imóvel{properties.length !== 1 ? "is" : ""} cadastrado
            {properties.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/imoveis/novo">
            <Plus size={15} />
            Novo imóvel
          </Link>
        </Button>
      </div>

      {/* Search */}
      <AdminPropertySearch defaultValue={searchParams.q} />

      {/* Table */}
      <div className="bg-white rounded-xl border border-ink-100 overflow-hidden">
        {/* Header row */}
        <div className="hidden sm:grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 px-5 py-3 bg-sand-50 border-b border-ink-100 text-[11px] uppercase tracking-widest text-ink-400 font-medium">
          <span>Imóvel</span>
          <span>Status</span>
          <span>Destaque</span>
          <span>Ativo</span>
          <span />
        </div>

        <div className="divide-y divide-ink-50">
          {properties.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-ink-400 text-sm mb-4">Nenhum imóvel encontrado.</p>
              <Button asChild size="sm">
                <Link href="/admin/imoveis/novo">
                  <Plus size={13} /> Cadastrar primeiro imóvel
                </Link>
              </Button>
            </div>
          ) : (
            properties.map((property) => (
              <AdminPropertyRow key={property.id} property={property} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
