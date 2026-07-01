"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, Menu, Building2, LayoutDashboard, Settings } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { logoutAction } from "@/actions/auth.actions";
import { Button } from "@/components/ui/button";
import type { User } from "@supabase/supabase-js";

const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard, exact: true },
  { label: "Imóveis", href: "/admin/imoveis", icon: Building2 },
  { label: "Configurações", href: "/admin/configuracoes", icon: Settings },
];

export function AdminTopBar({ user }: { user: User }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="h-14 bg-white border-b border-ink-100 flex items-center justify-between px-5 shrink-0">
        {/* Mobile logo + menu */}
        <div className="flex items-center gap-3 lg:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <Menu size={18} />
          </Button>
          <p className="font-display text-base font-medium text-ink-900">Pampa Admin</p>
        </div>

        {/* Desktop breadcrumb area */}
        <div className="hidden lg:block" />

        {/* Right side */}
        <div className="flex items-center gap-3">
          <p className="text-xs text-ink-400 hidden sm:block truncate max-w-[180px]">
            {user.email}
          </p>
          <form action={logoutAction}>
            <Button
              type="submit"
              variant="ghost"
              size="sm"
              className="text-ink-500 hover:bg-red-50 hover:text-red-600"
            >
              <LogOut size={13} />
              Sair
            </Button>
          </form>
        </div>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-ink-100">
          <nav className="px-4 py-3 space-y-0.5">
            {navItems.map(({ label, href, icon: Icon, exact }) => {
              const active = exact ? pathname === href : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-2.5 px-3 py-2.5 rounded text-sm transition-colors",
                    active
                      ? "bg-ink-900 text-white"
                      : "text-ink-600 hover:bg-sand-100"
                  )}
                >
                  <Icon size={15} />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
