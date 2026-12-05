"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { ImageAsset } from "@/data/profile";

/** Click-to-enlarge viewer on a native <dialog> (Esc and backdrop click close it). */
export function Lightbox({
  image,
  label,
  onClose,
  aspect = "aspect-video",
}: {
  image: ImageAsset | null;
  label: string;
  onClose: () => void;
  aspect?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (image && dialog && !dialog.open) dialog.showModal();
  }, [image]);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-label={image ? `${label}: ${image.alt}` : label}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="m-auto w-[min(1100px,calc(100vw-2rem))] overflow-visible bg-transparent p-0 backdrop:bg-black/75"
    >
      {image && (
        <div className="relative">
          <button
            type="button"
            onClick={close}
            aria-label="Close image"
            className="absolute -top-12 right-0 inline-flex size-10 items-center justify-center rounded-full bg-card text-ink"
          >
            <X size={20} aria-hidden="true" />
          </button>
          <div className={`relative ${aspect} max-h-[85vh] w-full overflow-hidden rounded-xl border border-line bg-card`}>
            <Image src={image.path} alt={image.alt} fill sizes="1100px" className="object-contain" />
          </div>
        </div>
      )}
    </dialog>
  );
}
