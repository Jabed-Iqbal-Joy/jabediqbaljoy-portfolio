/** Below this width the phone-sized cover is used. */
const MOBILE_QUERY = "(max-width: 479px)";

type CoverSet = { desktop: string; mobile: string };

/**
 * Art-directed cover: phones load a 390px-wide version composed for narrow screens,
 * larger screens load the wide banner, so each device downloads only one of them.
 * The files are already small WebP, so they are served as-is (no re-encoding).
 */
function Cover({ src, className }: { src: CoverSet; className: string }) {
  return (
    <picture className={className}>
      <source media={MOBILE_QUERY} srcSet={src.mobile} />
      <img
        src={src.desktop}
        alt=""
        width={924}
        height={140}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 size-full object-cover object-left max-[479px]:object-center lg:object-center"
      />
    </picture>
  );
}

export function HeroCover() {
  return (
    <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[140px] bg-[var(--cover)]">
      <Cover src={{ desktop: "/cover-light.webp", mobile: "/cover-light-mbl.webp" }} className="dark:hidden" />
      <Cover src={{ desktop: "/cover-dark.webp", mobile: "/cover-dark-mbl.webp" }} className="hidden dark:block" />
    </div>
  );
}
