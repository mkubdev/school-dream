/** Les deux cartes « particulier / entreprise » avec l'avantage fiscal. */
const CARDS = [
  {
    icon: "👤",
    title: "Vous êtes un particulier",
    text: "Devenez ambassadeur du changement en sensibilisant votre entourage aux enjeux humanitaires et en encourageant d'autres personnes à s'impliquer.",
    fiscal: "66% de réduction d'impôt sur le revenu (art. 200 du CGI)",
  },
  {
    icon: "🏢",
    title: "Vous êtes une entreprise",
    text: "L'engagement de votre entreprise en faveur de l'éducation dans les pays défavorisés est un exemple concret de responsabilité sociale, en ligne avec les objectifs de développement durable de l'ONU.",
    fiscal: "60% de réduction d'impôt sur les sociétés (art. 238bis du CGI)",
  },
];

export function SupportCards() {
  return (
    <div className="grid gap-6.5 md:grid-cols-2">
      {CARDS.map((c) => (
        <div
          key={c.title}
          className="rounded-panel border border-line bg-card p-8"
        >
          <h3 className="mb-3.5 text-[1.15rem] font-semibold">
            <span aria-hidden="true">{c.icon}</span> {c.title}
          </h3>
          <p className="text-ink-soft">{c.text}</p>
          <p className="mt-4.5 rounded-[10px] bg-gold/16 px-4 py-3.5 text-[0.88rem] font-semibold">
            {c.fiscal}
          </p>
        </div>
      ))}
    </div>
  );
}
