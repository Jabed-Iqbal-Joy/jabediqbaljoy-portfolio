import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { profile } from "@/data/profile";

// Checked at build time: if the photo is missing, the initials are shown instead.
const hasPhoto = fs.existsSync(path.join(process.cwd(), "public", profile.avatarUrl));

export function Avatar() {
  return (
    // The 2px ink ring keeps the white photo background from blending into the card.
    <div className={`relative mt-[88px] flex size-[132px] shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-card text-[44px] font-bold tracking-[-0.02em] text-white shadow-[0_0_0_2px_var(--ink)] ${
        // Behind the photo use the card colour: a dark fill would show as a grey hairline at the round edge.
        hasPhoto ? "bg-card" : "bg-avatar"
      }`}>
      {hasPhoto ? (
        <Image
          src={profile.avatarUrl}
          alt={profile.name}
          width={132}
          height={132}
          priority
          className="size-full object-cover object-[center_18%]"
        />
      ) : (
        <span aria-hidden="true">{profile.initials}</span>
      )}
    </div>
  );
}
