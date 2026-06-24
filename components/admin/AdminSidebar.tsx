"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Settings,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard, exact: true },
  { label: "Imóveis", href: "/admin/imoveis", icon: Building2 },
  { label: "Configurações", href: "/admin/configuracoes", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-56 shrink-0 bg-white border-r border-ink-100 min-h-screen">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-ink-100">
        <p className="font-display text-lg font-medium text-ink-900 leading-tight">
          Pampa Imóveis
        </p>
        <p className="text-[10px] text-ink-400 tracking-widest uppercase mt-0.5">Admin</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5">
        {navItems.map(({ label, href, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2.5 px-3 py-2.5 rounded text-sm transition-colors",
                active
                  ? "bg-ink-900 text-white"
                  : "text-ink-500 hover:bg-sand-100 hover:text-ink-800"
              )}
            >
              <Icon size={15} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-ink-100">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-3 py-2 text-xs text-ink-400 hover:text-ink-700 transition-colors rounded hover:bg-sand-100"
        >
          <ExternalLink size={12} />
          Ver site público
        </a>
      </div>
    </aside>
  );
}
