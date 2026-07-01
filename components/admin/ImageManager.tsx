"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Upload, Loader2, Star, Trash2 } from "lucide-react";
import { uploadImageAction, setCoverImageAction, deleteImageAction } from "@/actions/property.actions";
import { getImageUrl } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { PropertyWithImages } from "@/types";

export function ImageManager({ property }: { property: PropertyWithImages }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const images = [...(property.property_images ?? [])].sort((a, b) => {
    if (a.is_cover) return -1;
    if (b.is_cover) return 1;
    return a.sort_order - b.sort_order;
  });

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    let hasError = false;

    for (const file of Array.from(files)) {
      const fd = new FormData();
      fd.append("file", file);
      const result = await uploadImageAction(property.id, fd);
      if (!result.success) {
        toast.error(result.error ?? "Erro ao enviar imagem.");
        hasError = true;
      }
    }

    if (!hasError) toast.success("Imagem(ns) enviada(s) com sucesso!");
    setUploading(false);
    router.refresh();
  }

  async function handleSetCover(imageId: string) {
    const result = await setCoverImageAction(imageId, property.id);
    if (!result.success) { toast.error(result.error); return; }
    toast.success("Capa definida.");
    router.refresh();
  }

  async function handleDelete(imageId: string, storagePath: string) {
    if (!confirm("Excluir esta imagem?")) return;
    const result = await deleteImageAction(imageId, property.id, storagePath);
    if (!result.success) { toast.error(result.error); return; }
    toast.success("Imagem removida.");
    router.refresh();
  }

  return (
    <div className="space-y-5">
      {/* Drop zone */}
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          dragOver ? "border-brass-400 bg-brass-50" : "border-ink-200 hover:border-ink-400 hover:bg-sand-50"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        {uploading ? (
          <div className="flex flex-col items-center gap-2">
            <Loader2 size={24} className="animate-spin text-ink-400" />
            <p className="text-sm text-ink-400">Enviando imagens…</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <Upload size={24} className="text-ink-300" />
            <p className="text-sm text-ink-500">
              Clique ou arraste imagens aqui
            </p>
            <p className="text-xs text-ink-300">JPG, PNG ou WebP — máximo 5 MB por arquivo</p>
          </div>
        )}
      </div>

      {/* Grid de imagens */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {images.map((img) => (
            <div key={img.id} className="group relative rounded-lg overflow-hidden bg-sand-100 aspect-[4/3]">
              <Image
                src={getImageUrl(img.storage_path)}
                alt="Imagem do imóvel"
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover"
              />

              {/* Overlay de ações */}
              <div className="absolute inset-0 bg-ink-900/0 group-hover:bg-ink-900/50 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                {!img.is_cover && (
                  <Button
                    onClick={() => handleSetCover(img.id)}
                    title="Definir como capa"
                    variant="secondary"
                    size="icon"
                    className="h-8 w-8 rounded-full bg-white/90 hover:bg-white"
                  >
                    <Star size={14} className="text-brass-500" />
                  </Button>
                )}
                <Button
                  onClick={() => handleDelete(img.id, img.storage_path)}
                  title="Excluir imagem"
                  variant="secondary"
                  size="icon"
                  className="h-8 w-8 rounded-full bg-white/90 hover:bg-red-50"
                >
                  <Trash2 size={14} className="text-red-500" />
                </Button>
              </div>

              {/* Badge de capa */}
              {img.is_cover && (
                <div className="absolute top-2 left-2">
                  <span className="badge bg-brass-500 text-white text-[10px] flex items-center gap-1">
                    <Star size={9} /> Capa
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {images.length === 0 && !uploading && (
        <p className="text-sm text-ink-400 text-center py-4">
          Nenhuma imagem adicionada ainda.
        </p>
      )}
    </div>
  );
}
