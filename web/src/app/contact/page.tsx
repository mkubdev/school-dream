import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageBanner } from "@/components/shared/PageBanner";
import { Section } from "@/components/shared/Section";
import { buildPageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildPageMeta({
  path: "/contact",
  title: "Contact",
  description:
    "Contactez l'association Une école et des rêves : partenariat, don, événement ou intervention en école.",
});

const ITEMS = [
  {
    icon: Mail,
    label: "Email",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
  { icon: Phone, label: "Téléphone", value: SITE.phone, href: SITE.phoneHref },
  { icon: MapPin, label: "Siège de l'association", value: SITE.seat },
  { icon: Globe, label: "Projet", value: SITE.project },
];

const SOCIAL = [
  { label: "Facebook", href: SITE.facebook, short: "f" },
  { label: "Instagram", href: SITE.instagram, short: "◎" },
].filter((s) => s.href);

export default function ContactPage() {
  return (
    <>
      <PageBanner
        kicker="Restons en contact"
        title="Contact"
        lead="En tant que jeune association, nous sommes ouverts aux discussions afin de valoriser comme il se doit vos actions et vos dons."
      />
      <Section spacing="tight" containerClassName="grid gap-12 md:grid-cols-2">
        <div>
          <ul className="grid gap-4.5">
            {ITEMS.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="flex size-10 flex-none items-center justify-center rounded-[10px] bg-green/12 text-green-ink"
                >
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="font-heading text-[0.92rem] font-semibold">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      className="text-[0.88rem] text-ink-soft hover:text-green-ink"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-[0.88rem] text-ink-soft">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          {SOCIAL.length > 0 && (
            <div className="mt-5.5 flex gap-3">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-10.5 items-center justify-center rounded-full border border-line text-ink no-underline hover:border-green hover:text-green-ink"
                >
                  <span aria-hidden="true">{s.short}</span>
                  <span className="sr-only">{`${s.label} — ${SITE.name}`}</span>
                </a>
              ))}
            </div>
          )}
        </div>
        <ContactForm />
      </Section>
    </>
  );
}
