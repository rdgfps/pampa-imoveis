import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-sand-50 flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-6">
        <p className="font-display text-8xl font-medium text-ink-200 mb-4 leading-none">404</p>
        <h1 className="font-display text-2xl text-ink-800 mb-3">Página não encontrada</h1>
        <p className="text-ink-500 text-sm mb-8">
          O imóvel ou a página que você procura não existe ou foi removida.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-primary">Voltar ao início</Link>
          <Link href="/imoveis" className="btn-outline">Ver catálogo</Link>
        </div>
      </div>
    </div>
  );
}
