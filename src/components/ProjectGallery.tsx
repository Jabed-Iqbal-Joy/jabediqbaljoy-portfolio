"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useRef, useState } from "react";
import type { ProjectScreenshot } from "@/data/profile";

/** Two-column screenshot grid with a click-to-enlarge lightbox (native <dialog>). */
export function ProjectGallery({ title, screenshots }: { title: string; screenshots: ProjectScreenshot[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<ProjectScreenshot | null>(null);

  const open = (shot: ProjectScreenshot) => {
    setActive(shot);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <ul className="grid gap-3 sm:grid-cols-2">
        {screenshots.map((shot) => (
          <li key={shot.path}>
            <button
              type="button"
              onClick={() => open(shot)}
              aria-label={`Enlarge screenshot: ${shot.alt}`}
              className="relative block aspect-video w-full cursor-zoom-in overflow-hidden rounded-xl border border-line bg-chip"
            >
              <Image
                src={shot.path}
                alt={shot.alt}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, 540px"
                className="object-cover transition-transform duration-300 hover:scale-[1.02]"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={active ? `${title}: ${active.alt}` : title}
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-auto w-[min(1100px,calc(100vw-2rem))] overflow-visible bg-transparent p-0 backdrop:bg-black/75"
      >
        {active && (
          <div className="relative">
            <button
              type="button"
              onClick={close}
              aria-label="Close screenshot"
              className="absolute -top-12 right-0 inline-flex size-10 items-center justify-center rounded-full bg-card text-ink"
            >
              <X size={20} aria-hidden="true" />
            </button>
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-line bg-card">
              <Image src={active.path} alt={active.alt} fill sizes="1100px" className="object-contain" />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
