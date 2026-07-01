"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { loginAction } from "@/actions/auth.actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const result = await loginAction(formData);
    if (!result?.success) {
      toast.error(result?.error ?? "Erro ao fazer login.");
      setLoading(false);
    }
    // Se success, loginAction faz redirect — loading fica ativo durante a navegação
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="email" className="mb-1.5">
          E-mail
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="seu@email.com"
        />
      </div>

      <div>
        <Label htmlFor="password" className="mb-1.5">
          Senha
        </Label>
        <div className="relative">
          <Input
            id="password"
            name="password"
            type={showPwd ? "text" : "password"}
            required
            autoComplete="current-password"
            className="pr-10"
            placeholder="••••••••"
          />
          <Button
            type="button"
            onClick={() => setShowPwd(!showPwd)}
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2 text-ink-400 hover:text-ink-700"
            tabIndex={-1}
          >
            {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
          </Button>
        </div>
      </div>

      <Button type="submit" disabled={loading} className="mt-2 w-full">
        {loading && <Loader2 size={14} className="animate-spin" />}
        {loading ? "Entrando..." : "Entrar"}
      </Button>
    </form>
  );
}
