"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { propertySchema } from "@/schemas/property.schema";
import { slugify } from "@/lib/utils";
import type { ActionResult } from "./auth.actions";

/** Garante que a request parte de um admin. Lança se não. */
async function requireAdmin() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Não autenticado.");

  const { data: admin } = await supabase
    .from("admins")
    .select("user_id")
    .eq("user_id", user.id)
    .single();

  if (!admin) throw new Error("Acesso não autorizado.");
  return { supabase, user };
}

// ─── CRIAR IMÓVEL ────────────────────────────────────────────────────────────
export async function createPropertyAction(
  data: unknown
): Promise<ActionResult & { id?: string; slug?: string }> {
  try {
    const { supabase } = await requireAdmin();

    const parsed = propertySchema.safeParse(data);
    if (!parsed.success) {
      return { success: false, error: "Dados inválidos. Verifique o formulário." };
    }

    const values = parsed.data;
    const baseSlug = slugify(
      `${values.type} ${values.bedrooms > 0 ? values.bedrooms + "-dorm" : ""} ${values.neighborhood} ${values.city}`.trim()
    );

    // Garante slug único
    let slug = baseSlug;
    let attempt = 0;
    while (true) {
      const { data: existing } = await supabase
        .from("properties")
        .select("id")
        .eq("slug", slug)
        .maybeSingle();
      if (!existing) break;
      attempt++;
      slug = `${baseSlug}-${attempt}`;
    }

    const { data: property, error } = await supabase
      .from("properties")
      .insert({ ...values, slug })
      .select("id, slug")
      .single();

    if (error || !property) {
      return { success: false, error: "Erro ao salvar o imóvel." };
    }

    revalidatePath("/imoveis");
    revalidatePath("/");
    return { success: true, id: property.id, slug: property.slug };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Erro inesperado.";
    return { success: false, error: message };
  }
}

// ─── ATUALIZAR IMÓVEL ────────────────────────────────────────────────────────
export async function updatePropertyAction(
  id: string,
  data: unknown
): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();

    const parsed = propertySchema.safeParse(data);
    if (!parsed.success) {
      return { success: false, error: "Dados inválidos." };
    }

    const { error } = await supabase
      .from("properties")
      .update(parsed.data)
      .eq("id", id);

    if (error) return { success: false, error: "Erro ao atualizar o imóvel." };

    revalidatePath("/imoveis");
    revalidatePath("/");
    revalidatePath("/admin/imoveis");
    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Erro inesperado.";
    return { success: false, error: message };
  }
}

// ─── EXCLUIR IMÓVEL ──────────────────────────────────────────────────────────
export async function deletePropertyAction(id: string): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();

    // Remove imagens do Storage primeiro
    const { data: images } = await supabase
      .from("property_images")
      .select("storage_path")
      .eq("property_id", id);

    if (images && images.length > 0) {
      const paths = images
        .map((i) => i.storage_path)
        .filter((p) => !p.startsWith("http"));

      if (paths.length > 0) {
        await supabase.storage.from("property-images").remove(paths);
      }
    }

    const { error } = await supabase.from("properties").delete().eq("id", id);

    if (error) return { success: false, error: "Erro ao excluir o imóvel." };

    revalidatePath("/imoveis");
    revalidatePath("/");
    revalidatePath("/admin/imoveis");
    redirect("/admin/imoveis");
  } catch (err: unknown) {
    if ((err as { digest?: string }).digest?.startsWith("NEXT_REDIRECT")) throw err;
    const message = err instanceof Error ? err.message : "Erro inesperado.";
    return { success: false, error: message };
  }
}

// ─── TOGGLE DESTAQUE ─────────────────────────────────────────────────────────
export async function toggleFeaturedAction(
  id: string,
  featured: boolean
): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase
      .from("properties")
      .update({ is_featured: featured })
      .eq("id", id);

    if (error) return { success: false, error: "Erro ao atualizar destaque." };
    revalidatePath("/admin/imoveis");
    revalidatePath("/");
    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Erro inesperado.";
    return { success: false, error: message };
  }
}

// ─── TOGGLE ATIVO ────────────────────────────────────────────────────────────
export async function toggleActiveAction(
  id: string,
  active: boolean
): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();
    const { error } = await supabase
      .from("properties")
      .update({ is_active: active })
      .eq("id", id);

    if (error) return { success: false, error: "Erro ao atualizar status." };
    revalidatePath("/admin/imoveis");
    revalidatePath("/imoveis");
    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Erro inesperado.";
    return { success: false, error: message };
  }
}

// ─── UPLOAD DE IMAGEM ────────────────────────────────────────────────────────
const ALLOWED_MIME = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export async function uploadImageAction(
  propertyId: string,
  formData: FormData
): Promise<ActionResult & { imagePath?: string; imageId?: string }> {
  try {
    const { supabase } = await requireAdmin();

    const file = formData.get("file") as File | null;
    if (!file) return { success: false, error: "Nenhum arquivo enviado." };

    if (!ALLOWED_MIME.includes(file.type)) {
      return { success: false, error: "Formato inválido. Use JPG, PNG ou WebP." };
    }

    if (file.size > MAX_SIZE_BYTES) {
      return { success: false, error: "Imagem muito grande. Máximo 5 MB." };
    }

    // Nome seguro: sem espaços, sem caracteres especiais
    const ext = file.type.split("/")[1].replace("jpeg", "jpg");
    const safeName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const storagePath = `${propertyId}/${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from("property-images")
      .upload(storagePath, file, { contentType: file.type, upsert: false });

    if (uploadError) {
      return { success: false, error: "Erro ao enviar a imagem." };
    }

    // Verifica se já existe capa para decidir is_cover
    const { count } = await supabase
      .from("property_images")
      .select("*", { count: "exact", head: true })
      .eq("property_id", propertyId);

    const isCover = (count ?? 0) === 0;

    const { data: imgRow, error: insertError } = await supabase
      .from("property_images")
      .insert({
        property_id: propertyId,
        storage_path: storagePath,
        is_cover: isCover,
        sort_order: count ?? 0,
      })
      .select("id")
      .single();

    if (insertError) {
      await supabase.storage.from("property-images").remove([storagePath]);
      return { success: false, error: "Erro ao registrar a imagem." };
    }

    revalidatePath(`/admin/imoveis/${propertyId}`);
    return { success: true, imagePath: storagePath, imageId: imgRow.id };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Erro inesperado.";
    return { success: false, error: message };
  }
}

// ─── DEFINIR CAPA ────────────────────────────────────────────────────────────
export async function setCoverImageAction(
  imageId: string,
  propertyId: string
): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();

    await supabase
      .from("property_images")
      .update({ is_cover: false })
      .eq("property_id", propertyId);

    const { error } = await supabase
      .from("property_images")
      .update({ is_cover: true })
      .eq("id", imageId);

    if (error) return { success: false, error: "Erro ao definir capa." };

    revalidatePath(`/admin/imoveis/${propertyId}`);
    revalidatePath(`/imoveis`);
    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Erro inesperado.";
    return { success: false, error: message };
  }
}

// ─── EXCLUIR IMAGEM ──────────────────────────────────────────────────────────
export async function deleteImageAction(
  imageId: string,
  propertyId: string,
  storagePath: string
): Promise<ActionResult> {
  try {
    const { supabase } = await requireAdmin();

    if (!storagePath.startsWith("http")) {
      await supabase.storage.from("property-images").remove([storagePath]);
    }

    const { error } = await supabase
      .from("property_images")
      .delete()
      .eq("id", imageId);

    if (error) return { success: false, error: "Erro ao excluir imagem." };

    revalidatePath(`/admin/imoveis/${propertyId}`);
    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Erro inesperado.";
    return { success: false, error: message };
  }
}
