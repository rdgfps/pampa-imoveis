"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { propertySchema } from "@/schemas/property.schema";
import { slugify } from "@/lib/utils";
import type { ActionResult } from "./auth.actions";

type SupabaseServerClient = ReturnType<typeof createClient>;

const ADMIN_ACTION_LIMIT = {
  limit: 120,
  windowMs: 60 * 1000,
};

async function requireAdmin() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Não autenticado.");

  const { data: admin } = await supabase
    .from("admins")
    .select("user_id")
    .eq("user_id", user.id)
    .single();

  if (!admin) throw new Error("Acesso não autorizado.");

  const requestHeaders = headers();
  const clientIp = getClientIp(requestHeaders);
  const limit = checkRateLimit(`admin-action:${user.id}:${clientIp}`, ADMIN_ACTION_LIMIT);

  if (!limit.allowed) {
    throw new Error(`Muitas ações em pouco tempo. Tente novamente em ${limit.retryAfter} segundos.`);
  }

  return { supabase, user };
}

async function logAdminAction(
  supabase: SupabaseServerClient,
  adminUserId: string,
  action: string,
  entityType: string,
  entityId?: string,
  metadata: Record<string, unknown> = {}
) {
  const { error } = await supabase.from("admin_action_logs").insert({
    admin_user_id: adminUserId,
    action,
    entity_type: entityType,
    entity_id: entityId,
    metadata,
  });

  if (error) {
    console.error("Erro ao registrar log administrativo:", error.message);
  }
}

export async function createPropertyAction(
  data: unknown
): Promise<ActionResult & { id?: string; slug?: string }> {
  try {
    const { supabase, user } = await requireAdmin();

    const parsed = propertySchema.safeParse(data);
    if (!parsed.success) {
      return { success: false, error: "Dados inválidos. Verifique o formulário." };
    }

    const values = parsed.data;
    const baseSlug = slugify(
      `${values.type} ${values.bedrooms > 0 ? values.bedrooms + "-dorm" : ""} ${values.neighborhood} ${values.city}`.trim()
    );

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

    await logAdminAction(supabase, user.id, "create", "property", property.id, {
      title: values.title,
      slug: property.slug,
    });

    revalidatePath("/imoveis");
    revalidatePath("/");

    return { success: true, id: property.id, slug: property.slug };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Erro inesperado.";
    return { success: false, error: message };
  }
}

export async function updatePropertyAction(
  id: string,
  data: unknown
): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireAdmin();

    const parsed = propertySchema.safeParse(data);
    if (!parsed.success) {
      return { success: false, error: "Dados inválidos." };
    }

    const { error } = await supabase
      .from("properties")
      .update(parsed.data)
      .eq("id", id);

    if (error) return { success: false, error: "Erro ao atualizar o imóvel." };

    await logAdminAction(supabase, user.id, "update", "property", id, {
      title: parsed.data.title,
      publication_status: parsed.data.publication_status,
      is_active: parsed.data.is_active,
    });

    revalidatePath("/imoveis");
    revalidatePath("/");
    revalidatePath("/admin/imoveis");

    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Erro inesperado.";
    return { success: false, error: message };
  }
}

export async function deletePropertyAction(id: string): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireAdmin();

    const { data: images } = await supabase
      .from("property_images")
      .select("storage_path")
      .eq("property_id", id);

    if (images && images.length > 0) {
      const paths = images
        .map((image) => image.storage_path)
        .filter((path) => !path.startsWith("http"));

      if (paths.length > 0) {
        await supabase.storage.from("property-images").remove(paths);
      }
    }

    const { error } = await supabase.from("properties").delete().eq("id", id);

    if (error) return { success: false, error: "Erro ao excluir o imóvel." };

    await logAdminAction(supabase, user.id, "delete", "property", id, {
      removed_images: images?.length ?? 0,
    });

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

export async function toggleFeaturedAction(
  id: string,
  featured: boolean
): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireAdmin();

    const { error } = await supabase
      .from("properties")
      .update({ is_featured: featured })
      .eq("id", id);

    if (error) return { success: false, error: "Erro ao atualizar destaque." };

    await logAdminAction(supabase, user.id, "toggle_featured", "property", id, {
      is_featured: featured,
    });

    revalidatePath("/admin/imoveis");
    revalidatePath("/");

    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Erro inesperado.";
    return { success: false, error: message };
  }
}

export async function toggleActiveAction(
  id: string,
  active: boolean
): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireAdmin();

    const { error } = await supabase
      .from("properties")
      .update({ is_active: active })
      .eq("id", id);

    if (error) return { success: false, error: "Erro ao atualizar status." };

    await logAdminAction(supabase, user.id, "toggle_active", "property", id, {
      is_active: active,
    });

    revalidatePath("/admin/imoveis");
    revalidatePath("/imoveis");

    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Erro inesperado.";
    return { success: false, error: message };
  }
}

const ALLOWED_MIME = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export async function uploadImageAction(
  propertyId: string,
  formData: FormData
): Promise<ActionResult & { imagePath?: string; imageId?: string }> {
  try {
    const { supabase, user } = await requireAdmin();

    const file = formData.get("file") as File | null;
    if (!file) return { success: false, error: "Nenhum arquivo enviado." };

    if (!ALLOWED_MIME.includes(file.type)) {
      return { success: false, error: "Formato inválido. Use JPG, PNG ou WebP." };
    }

    if (file.size > MAX_SIZE_BYTES) {
      return { success: false, error: "Imagem muito grande. Máximo 5 MB." };
    }

    const ext = file.type.split("/")[1].replace("jpeg", "jpg");
    const safeName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const storagePath = `${propertyId}/${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from("property-images")
      .upload(storagePath, file, { contentType: file.type, upsert: false });

    if (uploadError) {
      return { success: false, error: "Erro ao enviar a imagem." };
    }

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

    await logAdminAction(supabase, user.id, "upload_image", "property", propertyId, {
      image_id: imgRow.id,
      storage_path: storagePath,
      is_cover: isCover,
    });

    revalidatePath(`/admin/imoveis/${propertyId}`);

    return { success: true, imagePath: storagePath, imageId: imgRow.id };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Erro inesperado.";
    return { success: false, error: message };
  }
}

export async function setCoverImageAction(
  imageId: string,
  propertyId: string
): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireAdmin();

    await supabase
      .from("property_images")
      .update({ is_cover: false })
      .eq("property_id", propertyId);

    const { error } = await supabase
      .from("property_images")
      .update({ is_cover: true })
      .eq("id", imageId);

    if (error) return { success: false, error: "Erro ao definir capa." };

    await logAdminAction(supabase, user.id, "set_cover_image", "property", propertyId, {
      image_id: imageId,
    });

    revalidatePath(`/admin/imoveis/${propertyId}`);
    revalidatePath("/imoveis");

    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Erro inesperado.";
    return { success: false, error: message };
  }
}

export async function deleteImageAction(
  imageId: string,
  propertyId: string,
  storagePath: string
): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireAdmin();

    if (!storagePath.startsWith("http")) {
      await supabase.storage.from("property-images").remove([storagePath]);
    }

    const { error } = await supabase
      .from("property_images")
      .delete()
      .eq("id", imageId);

    if (error) return { success: false, error: "Erro ao excluir imagem." };

    await logAdminAction(supabase, user.id, "delete_image", "property", propertyId, {
      image_id: imageId,
      storage_path: storagePath,
    });

    revalidatePath(`/admin/imoveis/${propertyId}`);

    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Erro inesperado.";
    return { success: false, error: message };
  }
}
