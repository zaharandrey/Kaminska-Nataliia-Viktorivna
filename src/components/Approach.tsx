import { useReveal } from "../hooks/useReveal";

const PRINCIPLES = [
  {
    title: "Індивідуальність",
    description: "Кожна дитина має власний темп розвитку та потреби.",
  },
  {
    title: "Безпека",
    description:
      "Психологічна підтримка відбувається у прийнятній та доброзичливій атмосфері.",
  },
  {
    title: "Партнерство",
    description:
      "Робота передбачає співпрацю з дитиною, родиною та іншими фахівцями.",
  },
  {
    title: "Комплексність",
    description:
      "Психологічна допомога є частиною загальної підтримки розвитку та соціальної інтеграції.",
  },
];

export default function Approach() {
  const [revealRef, revealClass] = useReveal<HTMLDivElement>();

  return (
    <section
      id="approach"
      className="bg-cream/60 px-5 py-20 sm:px-8 sm:py-28"
      aria-labelledby="approach-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="text-sm font-medium uppercase tracking-wide text-sage-600">
            Професійний підхід
          </span>
          <h2
            id="approach-heading"
            className="mt-3 font-heading text-3xl text-graphite-900 sm:text-4xl"
          >
            На чому ґрунтується моя робота
          </h2>
          <p className="mt-2 text-sm text-graphite-500">
            Загальні принципи роботи, а не офіційна цитата фахівця
          </p>
        </div>

        <div ref={revealRef} className={`mt-10 grid gap-5 sm:grid-cols-2 ${revealClass}`}>
          {PRINCIPLES.map((p, i) => (
            <div
              key={p.title}
              className="flex gap-5 rounded-2xl bg-ivory p-6 shadow-soft"
            >
              <span className="font-heading text-2xl text-sage-400">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-heading text-lg text-graphite-900">{p.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-graphite-700">
                  {p.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
