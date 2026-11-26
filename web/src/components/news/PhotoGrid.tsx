import Image from "next/image";
import type { Photo, PhotoFormat } from "@/lib/sanity-queries";
import { urlFor } from "@/lib/sanity-image";
import { cn } from "@/lib/utils";

const RATIO: Record<PhotoFormat, { className: string; w: number; h: number }> =
  {
    paysage: { className: "aspect-4/3", w: 800, h: 600 },
    portrait: { className: "aspect-3/4", w: 600, h: 800 },
    panoramique: { className: "aspect-[2.4/1]", w: 1520, h: 633 },
  };

/** Regroupe les photos consécutives de même format : une grille par groupe. */
function groupByFormat(photos: Photo[]) {
  const groups: { format: PhotoFormat; photos: Photo[] }[] = [];
  for (const p of photos) {
    const format = p.format ?? "paysage";
    const last = groups.at(-1);
    if (last && last.format === format) last.photos.push(p);
    else groups.push({ format, photos: [p] });
  }
  return groups;
}

/**
 * Photos d'une actualité ou d'une action. Les images Sanity sont recadrées
 * (hotspot respecté) au ratio du format choisi dans le Studio.
 */
export function PhotoGrid({ photos }: { photos?: Photo[] }) {
  const list = photos?.filter((p) => p.asset) ?? [];
  if (!list.length) return null;

  return (
    <div className="space-y-3.5">
      {groupByFormat(list).map((group, gi) => {
        const r = RATIO[group.format];
        const panoramic = group.format === "panoramique";
        return (
          <div
            key={gi}
            className={cn(
              "grid gap-3.5",
              panoramic
                ? "max-w-190 grid-cols-1"
                : "grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))]",
            )}
          >
            {group.photos.map((p) => (
              <Image
                key={p._key}
                src={urlFor(p).width(r.w).height(r.h).fit("crop").url()}
                alt={p.alt}
                width={r.w}
                height={r.h}
                sizes={
                  panoramic
                    ? "(max-width: 820px) 100vw, 760px"
                    : "(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 280px"
                }
                placeholder={p.lqip ? "blur" : "empty"}
                blurDataURL={p.lqip}
                className={cn(
                  "w-full rounded-xl object-cover shadow-soft",
                  r.className,
                )}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}
