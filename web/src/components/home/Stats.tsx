import { Container } from "@/components/shared/Container";

const STATS = [
  { value: "+30", label: "élèves déjà accueillis" },
  { value: "2", label: "classes ouvertes : 6e et 3e" },
  { value: "2027", label: "objectif : une troisième classe" },
];

export function Stats() {
  return (
    <section className="bg-green py-10 text-white" aria-label="Chiffres clés">
      <Container>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-7.5 text-center md:grid-cols-3">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col ${i === STATS.length - 1 ? "col-span-full md:col-span-1" : ""}`}
            >
              <dd className="font-heading text-[2rem] font-bold">{s.value}</dd>
              <dt className="mt-1 font-heading text-[0.82rem] text-[#d9ecdf]">
                {s.label}
              </dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
