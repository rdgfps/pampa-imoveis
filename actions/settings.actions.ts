"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { siteSettingsSchema } from "@/schemas/settings.schema";
import type { ActionResult } from "./auth.actions";

const ADMIN_SETTINGS_LIMIT = {
  limit: 30,
  windowMs: 60 * 1000,
};

export async function updateSettingsAction(data: unknown): Promise<ActionResult> {
  try {
    const supabase = createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return { success: false, error: "Não autenticado." };

    const { data: admin } = await supabase
      .from("admins")
      .select("user_id")
      .eq("user_id", user.id)
      .single();

    if (!admin) return { success: false, error: "Não autorizado." };

    const requestHeaders = headers();
    const clientIp = getClientIp(requestHeaders);
    const limit = checkRateLimit(`admin-settings:${user.id}:${clientIp}`, ADMIN_SETTINGS_LIMIT);

    if (!limit.allowed) {
      return {
        success: false,
        error: `Muitas alterações em pouco tempo. Tente novamente em ${limit.retryAfter} segundos.`,
      };
    }

    const parsed = siteSettingsSchema.safeParse(data);
    if (!parsed.success) {
      return { success: false, error: "Dados inválidos. Verifique o formulário." };
    }

    const { error } = await supabase
      .from("site_settings")
      .update(parsed.data)
      .eq("id", 1);

    if (error) return { success: false, error: "Erro ao salvar as configurações." };

    revalidatePath("/");
    revalidatePath("/admin/configuracoes");

    return { success: true };
  } catch {
    return { success: false, error: "Erro inesperado." };
  }
}
