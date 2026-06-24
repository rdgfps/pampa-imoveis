import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PROPERTY_TYPE_LABELS, type PropertyWithImages } from "@/types";

export function PropertyBreadcrumb({ property }: { property: PropertyWithImages }) {
  return (
    <nav className="flex items-center gap-1.5 text-xs text-ink-400 mb-6">
      <Link href="/" className="hover:text-ink-700 transition-colors">Início</Link>
      <ChevronRight size={12} />
      <Link href="/imoveis" className="hover:text-ink-700 transition-colors">Imóveis</Link>
      <ChevronRight size={12} />
      <Link
        href={`/imoveis?type=${property.type}`}
        className="hover:text-ink-700 transition-colors"
      >
        {PROPERTY_TYPE_LABELS[property.type]}
      </Link>
      <ChevronRight size={12} />
      <span className="text-ink-600 truncate max-w-[200px]">{property.title}</span>
    </nav>
  );
}
