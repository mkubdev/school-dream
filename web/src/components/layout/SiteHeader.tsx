import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { buildNav } from "@/components/layout/nav";
import { NavLinks } from "@/components/layout/NavLinks";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { getActualiteYears } from "@/lib/content";
import { SITE } from "@/lib/site";

/**
 * En-tête collant translucide. Composant serveur : il lit les années
 * d'actualités dans Sanity ; seuls le lien actif (`NavLinks`) et le menu
 * mobile sont des îlots client.
 */
export async function SiteHeader() {
  const nav = buildNav(await getActualiteYears());

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-6 py-3">
        <Link
          href="/"
          className="flex items-center gap-3 font-heading text-[0.95rem] leading-tight font-bold text-ink no-underline sm:text-[1.05rem]"
        >
          <Image
            src="/images/logo.jpg"
            alt=""
            width={44}
            height={44}
            className="size-11 flex-none rounded-full object-cover"
            priority
          />
          {SITE.name}
        </Link>

        <NavLinks items={nav} />

        <div className="flex flex-none items-center gap-2.5 sm:gap-3.5">
          <ButtonLink href="/faire-un-don" size="sm">
            Faire un don
          </ButtonLink>
          <MobileMenu items={nav} />
        </div>
      </div>
    </header>
  );
}
