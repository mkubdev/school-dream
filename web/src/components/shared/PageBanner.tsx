import type { ReactNode } from "react";
import { Container } from "@/components/shared/Container";
import { Kicker } from "@/components/shared/Kicker";

/** Bandeau d'en-tête des pages intérieures (surtitre, h1, chapô). */
export function PageBanner({
  kicker,
  title,
  lead,
}: {
  kicker: string;
  title: string;
  lead: ReactNode;
}) {
  return (
    <div className="bg-linear-to-b from-paper-alt to-paper pt-14 pb-10">
      <Container>
        <Kicker className="mb-3.5">{kicker}</Kicker>
        <h1 className="mb-3 text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold leading-tight tracking-[-0.01em]">
          {title}
        </h1>
        <p className="max-w-[64ch] text-[1.02rem] text-ink-soft">{lead}</p>
      </Container>
    </div>
  );
}
