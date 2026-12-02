"use client";

import { Eye, Figma, Lock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { type GalleryDesign, readGalleryDesigns } from "@/lib/gallery-designs";
import { galleryCardId, galleryItemList } from "@/lib/gallery-schema";
import { supabase } from "@/lib/supabase";
import { IconBox } from "./icon-box";
import { FigmaButton } from "./ui/figma-button";
import { IconButton } from "./ui/icon-button";

type FetchState = "loading" | "error" | "success";

export function GalleryGrid({
  initialDesigns,
}: {
  initialDesigns: GalleryDesign[] | null;
}) {
  const [fallbackDesigns, setFallbackDesigns] = useState<GalleryDesign[]>([]);
  const [fallbackStatus, setFallbackStatus] = useState<FetchState>("loading");
  const designs = initialDesigns ?? fallbackDesigns;
  const status = initialDesigns === null ? fallbackStatus : "success";

  useEffect(() => {
    if (initialDesigns !== null) {
      return;
    }

    const controller = new AbortController();
    async function fetchDesigns() {
      const data = await readGalleryDesigns(supabase, controller.signal);
      if (controller.signal.aborted) {
        return;
      }
      if (data === null) {
        setFallbackStatus("error");
        return;
      }

      setFallbackDesigns(data);
      setFallbackStatus("success");
    }

    void fetchDesigns();
    return () => controller.abort();
  }, [initialDesigns]);

  if (status === "loading") {
    return (
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            className="flex animate-pulse flex-col overflow-hidden rounded-lg border border-light-background-secondary bg-light-background"
            key={`gallery-skeleton-${String(index)}`}
          >
            <div className="h-60 bg-light-background-secondary" />
            <div className="space-y-2 px-6 py-5">
              <div className="h-4 w-1/2 rounded bg-light-background-secondary" />
              <div className="h-4 w-1/3 rounded bg-light-background-secondary" />
              <div className="h-9 w-full rounded bg-light-background-secondary" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-6 text-center text-red-600 text-sm">
        No pudimos cargar la galería en este momento. Por favor, inténtalo de
        nuevo más tarde.
      </div>
    );
  }

  if (designs.length === 0) {
    return (
      <div className="rounded-lg border border-light-background-secondary bg-light-background px-4 py-10 text-center text-light-secondary text-sm">
        Aún no hay roasts disponibles en la galería. Vuelve pronto para ver los
        nuevos proyectos.
      </div>
    );
  }

  const itemList = galleryItemList(designs);

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {itemList ? (
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD escapes any closing script tokens.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(itemList).replace(/</g, "\\u003c"),
          }}
          type="application/ld+json"
        />
      ) : null}
      {designs.map((design) => (
        <article
          className="flex flex-col overflow-hidden rounded-lg bg-light-background shadow-neutral-soft transition-shadow hover:shadow-neutral-soft-hover"
          data-cursor-label={design.categoria_data?.name}
          key={design.id}
          id={galleryCardId(design.id)}
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-light-background-secondary">
            <Image
              alt={design.title}
              className="object-cover"
              fill
              sizes="(min-width: 1280px) 420px, (min-width: 768px) 50vw, 90vw"
              src={design.image_url}
            />
          </div>
          <div className="flex flex-1 flex-col justify-between px-6 py-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-1 items-center gap-3">
                  <IconBox
                    size={24}
                    type={design.categoria_data?.name}
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-light-primary">
                      {design.title}
                    </h3>
                  </div>
                </div>
                {design.preview_url ? (
                  <IconButton asChild size="default" variant="secondary">
                    <Link
                      aria-label="Abrir preview en Figma"
                      href={design.preview_url}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <Eye className="size-4" />
                    </Link>
                  </IconButton>
                ) : null}
              </div>
            </div>
            <div className="mt-6">
              {design.preview_url ? (
                <>
                  <FigmaButton
                    className="w-full"
                    disabled
                    iconLead={<Lock />}
                    size="large"
                    variant="secondary"
                  >
                    <span className="font-medium text-sm">
                      Descarga bloqueada por ahora
                    </span>
                  </FigmaButton>
                  <p className="mt-3 flex items-center justify-center gap-2 text-light-secondary text-xs">
                    <Figma className="h-4 w-4" />
                    Los archivos de Figma serán de pago. La preview siempre está
                    disponible.
                  </p>
                </>
              ) : (
                <>
                  <FigmaButton
                    className="w-full"
                    disabled
                    iconLead={<Lock />}
                    variant="secondary"
                  >
                    <span className="font-medium text-sm">
                      Descarga bloqueada por ahora
                    </span>
                  </FigmaButton>
                  <p className="mt-3 flex items-center justify-center gap-2 text-light-secondary text-xs">
                    <Figma className="h-4 w-4" />
                    Los archivos de Figma serán de pago. La preview siempre está
                    disponible.
                  </p>
                </>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
