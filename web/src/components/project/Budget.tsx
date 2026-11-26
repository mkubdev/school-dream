import { ButtonLink } from "@/components/shared/ButtonLink";
import { Kicker } from "@/components/shared/Kicker";
import { Pill } from "@/components/shared/Pill";

const ROWS: { label: string; amount: string; done?: boolean }[] = [
  { label: "Bâtiments — 2 classes", amount: "13 824,00", done: true },
  { label: "Bâtiments — Bureau administration", amount: "5 854,50" },
  { label: "Bâtiments — Latrines", amount: "5 320,13" },
  { label: "Bâtiments — Cantine", amount: "5 258,50" },
  { label: "Mobilier — Armoires (x3)", amount: "482,58" },
  { label: "Mobilier — Bureaux & chaises (x3)", amount: "459,60" },
  { label: "Mobilier — Tables-bancs (x100)", amount: "4 979,04" },
  { label: "Accès à l'eau — Forage", amount: "4 059,83", done: true },
  {
    label: "Accès à l'eau — Château d'eau 5000L",
    amount: "7 602,61",
    done: true,
  },
];

export function Budget() {
  return (
    <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
      <div>
        <h3 className="mb-5 text-[1.2rem] font-semibold">
          Budget détaillé — Phase 1
        </h3>
        <div className="overflow-x-auto rounded-card shadow-soft">
          <table className="w-full border-collapse bg-card text-[0.92rem]">
            <thead>
              <tr className="bg-paper-alt font-heading text-[0.78rem] uppercase tracking-[0.03em] text-ink-soft">
                <th scope="col" className="px-4 py-3 text-left font-semibold">
                  Poste
                </th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  Montant (€)
                </th>
              </tr>
            </thead>
            <tbody className="text-ink-soft">
              {ROWS.map((r) => (
                <tr key={r.label} className="border-t border-line">
                  <td className="px-4 py-3">
                    {r.label}
                    {r.done && <Pill className="ml-2 px-2 py-0.5">fait</Pill>}
                  </td>
                  <td className="px-4 py-3 text-right text-ink tabular-nums">
                    {r.amount}
                  </td>
                </tr>
              ))}
              <tr className="border-t-2 border-green font-bold text-ink">
                <td className="px-4 py-3">Total phase 1</td>
                <td className="px-4 py-3 text-right tabular-nums">47 841,00</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[0.84rem] text-ink-soft">
          Devis détaillés disponibles sur demande.
        </p>
      </div>

      <div className="self-start rounded-panel border border-line bg-card p-7.5 shadow-soft">
        <Kicker className="mb-5.5">Où en sommes-nous</Kicker>
        <p className="font-heading text-[2.4rem] font-bold leading-tight text-green-ink">
          2 classes ouvertes
        </p>
        <p className="mt-3 text-[0.85rem] text-ink-soft">
          Les deux premières classes, une 6<sup>e</sup> et une 3<sup>e</sup>,
          ont ouvert leurs portes à la rentrée 2026. Notre objectif est
          désormais d'aider l'établissement à se développer.
        </p>
        <p className="mt-3.5 text-[0.85rem] text-ink-soft">
          Nous devons encore mobiliser des fonds pour ouvrir une troisième
          classe à la rentrée 2027 — merci à tous nos donateurs !
        </p>
        <ButtonLink href="/faire-un-don" className="mt-4 w-full">
          Aider à ouvrir une troisième classe
        </ButtonLink>
      </div>
    </div>
  );
}
