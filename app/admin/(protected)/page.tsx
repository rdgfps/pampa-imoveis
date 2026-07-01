import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Building2, Star, EyeOff, TrendingUp, Plus, Settings } from "lucide-react";

export const metadata: Metadata = { title: "Dashboard — Admin" };

interface RecentProperty {
  id: string;
  title: string;
  city: string;
  neighborhood: string;
  price: number;
  is_active: boolean;
}

async function getStats() {
  const supabase = createClient();

  const [
    { count: total },
    { count: featured },
    { count: inactive },
    { count: forSale },
    { count: forRent },
  ] = await Promise.all([
    supabase.from("properties").select("*", { count: "exact", head: true }),
    supabase
      .from("properties")
      .select("*", { count: "exact", head: true })
      .eq("is_featured", true),
    supabase
      .from("properties")
      .select("*", { count: "exact", head: true })
      .eq("is_active", false),
    supabase
      .from("properties")
      .select("*", { count: "exact", head: true })
      .eq("purpose", "venda")
      .eq("is_active", true),
    supabase
      .from("properties")
      .select("*", { count: "exact", head: true })
      .eq("purpose", "aluguel")
      .eq("is_active", true),
  ]);

  return { total, featured, inactive, forSale, forRent };
}

async function getRecentProperties() {
  const supabase = createClient();
  const { data } = await supabase
    .from("properties")
    .select("id, title, city, neighborhood, price, is_active")
    .order("created_at", { ascending: false })
    .limit(5);
  return (data as RecentProperty[]) ?? [];
}

export default async function AdminDashboardPage() {
  const [stats, recent] = await Promise.all([getStats(), getRecentProperties()]);

  const statCards = [
    {
      icon: Building2,
      label: "Total de imóveis",
      value: stats.total ?? 0,
      color: "text-ink-600",
      bg: "bg-ink-100",
    },
    {
      icon: Star,
      label: "Em destaque",
      value: stats.featured ?? 0,
      color: "text-brass-600",
      bg: "bg-brass-100",
    },
    {
      icon: TrendingUp,
      label: "Ativos",
      value: (stats.total ?? 0) - (stats.inactive ?? 0),
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      icon: EyeOff,
      label: "Inativos",
      value: stats.inactive ?? 0,
      color: "text-red-500",
      bg: "bg-red-50",
    },
  ];

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-medium text-ink-900">Dashboard</h1>
          <p className="text-sm text-ink-400 mt-0.5">Visão geral da plataforma</p>
        </div>
        <Button asChild>
          <Link href="/admin/imoveis/novo">
            <Plus size={15} />
            Novo imóvel
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ icon: Icon, label, value, color, bg }) => (
          <div key={label} className="bg-white rounded-xl border border-ink-100 p-5">
            <div className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center mb-4`}>
              <Icon size={16} className={color} />
            </div>
            <p className="text-2xl font-semibold text-ink-900">{value}</p>
            <p className="text-xs text-ink-400 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Split */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-ink-100 p-5">
          <p className="text-xs text-ink-400 uppercase tracking-widest mb-3">Finalidade</p>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-ink-600">Para venda</span>
              <span className="font-medium text-ink-900">{stats.forSale ?? 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-ink-600">Para aluguel</span>
              <span className="font-medium text-ink-900">{stats.forRent ?? 0}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-ink-100 p-5 flex flex-col gap-3">
          <p className="text-xs text-ink-400 uppercase tracking-widest">Ações rápidas</p>
          <Button asChild variant="outline" size="sm" className="justify-start">
            <Link href="/admin/imoveis/novo">
              <Plus size={13} /> Cadastrar imóvel
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="justify-start">
            <Link href="/admin/imoveis">
              <Building2 size={13} /> Gerenciar imóveis
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="justify-start">
            <Link href="/admin/configuracoes">
              <Settings size={13} /> Configurações do site
            </Link>
          </Button>
        </div>
      </div>

      {/* Recent */}
      <div className="bg-white rounded-xl border border-ink-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-ink-100 flex items-center justify-between">
          <p className="font-medium text-ink-800 text-sm">Imóveis recentes</p>
          <Link href="/admin/imoveis" className="text-xs text-ink-400 hover:text-ink-700 transition-colors">
            Ver todos →
          </Link>
        </div>
        <div className="divide-y divide-ink-50">
          {recent.length === 0 && (
            <p className="px-6 py-8 text-sm text-ink-400 text-center">
              Nenhum imóvel cadastrado ainda.
            </p>
          )}
          {recent.map((p) => (
            <Link
              key={p.id}
              href={`/admin/imoveis/${p.id}`}
              className="flex items-center justify-between px-6 py-3.5 hover:bg-sand-50 transition-colors"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink-800 truncate">{p.title}</p>
                <p className="text-xs text-ink-400">
                  {p.neighborhood}, {p.city}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0 ml-4">
                <span
                  className={`badge text-[10px] ${
                    p.is_active ? "badge-disponivel" : "badge-vendido"
                  }`}
                >
                  {p.is_active ? "Ativo" : "Inativo"}
                </span>
                <span className="text-xs text-ink-500 hidden sm:block">
                  {formatCurrency(p.price)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
