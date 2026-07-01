"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { cn, getImageUrl } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { PropertyImage } from "@/types";

interface Props {
  images: PropertyImage[];
  title: string;
}

export function PropertyGallery({ images, title }: Props) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  if (images.length === 0) {
    return (
      <div className="aspect-video bg-sand-100 rounded-lg flex items-center justify-center">
        <span className="text-ink-400 text-sm">Sem imagens disponíveis</span>
      </div>
    );
  }

  const prev = () => setActive((i) => (i - 1 + images.length) % images.length);
  const next = () => setActive((i) => (i + 1) % images.length);

  return (
    <>
      <div className="space-y-3">
        {/* Imagem principal */}
        <div
          className="relative aspect-video rounded-lg overflow-hidden bg-sand-100 group cursor-pointer"
          onClick={() => setLightbox(true)}
        >
          <Image
            key={images[active].id}
            src={getImageUrl(images[active].storage_path)}
            alt={`${title} — foto ${active + 1}`}
            fill
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="animate-gallery-fade object-cover"
            priority
          />

          {/* Navegação */}
          {images.length > 1 && (
            <>
              <Button
                onClick={(e) => { e.stopPropagation(); prev(); }}
                variant="secondary"
                size="icon"
                className="absolute left-3 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full bg-white/90 opacity-0 shadow transition-all hover:bg-white group-hover:opacity-100"
                aria-label="Anterior"
              >
                <ChevronLeft size={18} />
              </Button>
              <Button
                onClick={(e) => { e.stopPropagation(); next(); }}
                variant="secondary"
                size="icon"
                className="absolute right-3 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full bg-white/90 opacity-0 shadow transition-all hover:bg-white group-hover:opacity-100"
                aria-label="Próxima"
              >
                <ChevronRight size={18} />
              </Button>
            </>
          )}

          {/* Contador + expand */}
          <div className="absolute bottom-3 right-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="bg-ink-900/70 text-white text-[11px] px-2 py-1 rounded backdrop-blur-sm">
              {active + 1} / {images.length}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded bg-ink-900/70 text-white backdrop-blur-sm hover:bg-ink-900/80"
            >
              <Expand size={13} className="text-white" />
            </Button>
          </div>
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
            {images.map((img, i) => (
              <Button
                key={img.id}
                onClick={() => setActive(i)}
                variant="ghost"
                className={cn(
                  "relative h-16 w-16 overflow-hidden rounded p-0 ring-2 transition-all",
                  i === active ? "ring-ink-800" : "ring-transparent opacity-60 hover:opacity-100"
                )}
              >
                <Image
                  src={getImageUrl(img.storage_path)}
                  alt={`Thumbnail ${i + 1}`}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </Button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 flex animate-overlay-in items-center justify-center bg-ink-950/95" onClick={() => setLightbox(false)}>
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
            onClick={() => setLightbox(false)}
            aria-label="Fechar"
          >
            <X size={20} className="text-white" />
          </Button>

          <div
            className="relative mx-4 max-h-[90vh] w-full max-w-5xl animate-lightbox-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video">
              <Image
                src={getImageUrl(images[active].storage_path)}
                alt={`${title} — foto ${active + 1}`}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </div>

            {images.length > 1 && (
              <>
                <Button
                  onClick={prev}
                  variant="ghost"
                  size="icon"
                  className="absolute left-0 top-1/2 h-10 w-10 -translate-x-12 -translate-y-1/2 rounded-full bg-white/10 hover:bg-white/20"
                >
                  <ChevronLeft size={22} className="text-white" />
                </Button>
                <Button
                  onClick={next}
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-1/2 h-10 w-10 -translate-y-1/2 translate-x-12 rounded-full bg-white/10 hover:bg-white/20"
                >
                  <ChevronRight size={22} className="text-white" />
                </Button>
              </>
            )}

            <p className="text-center text-ink-400 text-sm mt-4">
              {active + 1} / {images.length}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
