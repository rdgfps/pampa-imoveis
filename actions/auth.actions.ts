"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const LOGIN_IP_LIMIT = {
  limit: 20,
  windowMs: 15 * 60 * 1000,
};

const LOGIN_EMAIL_LIMIT = {
  limit: 5,
  windowMs: 15 * 60 * 1000,
};

export interface ActionResult {
  success: boolean;
  error?: string;
}

function getLoginRateLimitError(formData: FormData): string | null {
  const requestHeaders = headers();
  const ip = getClientIp(requestHeaders);
  const email = String(formData.get("email") ?? "invalid").toLowerCase().trim();

  const ipLimit = checkRateLimit(`admin-login-ip:${ip}`, LOGIN_IP_LIMIT);
  if (!ipLimit.allowed) {
    return `Muitas tentativas de login. Tente novamente em ${ipLimit.retryAfter} segundos.`;
  }

  const emailLimit = checkRateLimit(`admin-login-email:${ip}:${email}`, LOGIN_EMAIL_LIMIT);
  if (!emailLimit.allowed) {
    return `Muitas tentativas para este e-mail. Tente novamente em ${emailLimit.retryAfter} segundos.`;
  }

  return null;
}

export async function loginAction(formData: FormData): Promise<ActionResult> {
  const rateLimitError = getLoginRateLimitError(formData);
  if (rateLimitError) {
    return { success: false, error: rateLimitError };
  }

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { success: false, error: "E-mail ou senha inválidos." };
  }

  const supabase = createClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    return {
      success: false,
      error:
        error.message === "Invalid login credentials"
          ? "E-mail ou senha incorretos."
          : "Não foi possível fazer login. Tente novamente.",
    };
  }

  if (!data.user) {
    return { success: false, error: "Não foi possível validar o usuário." };
  }

  const { data: admin } = await supabase
    .from("admins")
    .select("user_id")
    .eq("user_id", data.user.id)
    .single();

  if (!admin) {
    await supabase.auth.signOut();
    return { success: false, error: "Acesso não autorizado." };
  }

  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
