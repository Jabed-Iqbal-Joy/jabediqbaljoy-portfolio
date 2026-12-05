"use client";

import { FileBadge } from "lucide-react";
import { useState } from "react";
import type { ImageAsset } from "@/data/profile";
import { Lightbox } from "./ui/Lightbox";

/** "View certificate" button that opens the certificate image enlarged. */
export function AwardCertificate({ title, image }: { title: string; image: ImageAsset }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex min-h-10 items-center gap-1.5 self-start rounded-lg border border-line-strong bg-card px-3 text-sm font-medium text-ink transition-colors hover:bg-chip"
      >
        <FileBadge size={15} strokeWidth={1.8} aria-hidden="true" />
        View certificate
      </button>
      <Lightbox image={open ? image : null} label={title} onClose={() => setOpen(false)} aspect="aspect-[1.414/1]" />
    </>
  );
}
