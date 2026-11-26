import Image from "next/image";
import type { ReactNode } from "react";
import { Kicker } from "@/components/shared/Kicker";
import { cn } from "@/lib/utils";

/** Bloc photo + texte (photo à gauche par défaut, à droite avec `reverse`). */
export function MediaSplit({
  image,
  alt,
  kicker,
  title,
  reverse = false,
  children,
}: {
  image: string;
  alt: string;
  kicker: string;
  title: string;
  reverse?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="grid items-center gap-14 md:grid-cols-2">
      <div
        className={cn(
          "relative aspect-16/11 overflow-hidden rounded-panel shadow-soft",
          reverse && "md:order-2",
        )}
      >
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 530px"
          className="object-cover"
        />
      </div>
      <div className="[&>p]:mt-4 [&>p]:text-ink-soft">
        <Kicker className="mb-5.5">{kicker}</Kicker>
        <h2 className="mb-4 text-2xl font-semibold leading-snug">{title}</h2>
        {children}
      </div>
    </div>
  );
}
