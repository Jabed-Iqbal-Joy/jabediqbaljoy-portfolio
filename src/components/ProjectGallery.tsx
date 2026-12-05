"use client";

import Image from "next/image";
import { useState } from "react";
import type { ImageAsset } from "@/data/profile";
import { Lightbox } from "./ui/Lightbox";

/** Two-column screenshot grid with a click-to-enlarge lightbox. */
export function ProjectGallery({ title, screenshots }: { title: string; screenshots: ImageAsset[] }) {
  const [active, setActive] = useState<ImageAsset | null>(null);

  return (
    <>
      <ul className="grid gap-3 sm:grid-cols-2">
        {screenshots.map((shot) => (
          <li key={shot.path}>
            <button
              type="button"
              onClick={() => setActive(shot)}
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
      <Lightbox image={active} label={title} onClose={() => setActive(null)} />
    </>
  );
}
