import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Login — Admin" };

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-ink-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logotipo */}
        <div className="text-center mb-8">
          <p className="font-display text-3xl font-medium text-white">Pampa Imóveis</p>
          <p className="text-sm text-ink-500 mt-1">Área administrativa</p>
        </div>

        <div className="bg-white rounded-xl p-8 shadow-lifted">
          <h1 className="font-medium text-ink-900 mb-6">Entrar na conta</h1>
          <LoginForm />
        </div>

        <p className="text-center text-xs text-ink-600 mt-6">
          <a href="/" className="hover:text-ink-400 transition-colors">
            ← Voltar ao site
          </a>
        </p>
      </div>
    </div>
  );
}
