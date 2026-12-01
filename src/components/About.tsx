import { useReveal } from "../hooks/useReveal";

const FACTS = [
  {
    label: "Медична освіта",
    values: [
      "Медичний університет імені М. І. Пирогова, м. Вінниця",
      "Кваліфікація: спеціаліст. Після інтернатури — лікар-лаборант",
    ],
  },
  {
    label: "Психологічна освіта (друга)",
    values: ["Білоцерківський інститут неперервної професійної освіти"],
  },
  {
    label: "Місце роботи",
    values: [
      "Центр надання соціальних послуг та соціальної інтеграції дітей та осіб з інвалідністю",
      "Індивідуальна психологічна практика",
    ],
  },
  {
    label: "Напрям роботи",
    values: [
      "За потреби — когнітивно-поведінкова терапія (КПТ) та інші психологічні методи",
    ],
  },
];

export default function About() {
  const [revealRef, revealClass] = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="px-5 py-20 sm:px-8 sm:py-28" aria-labelledby="about-heading">
      <div
        ref={revealRef}
        className={`mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 ${revealClass}`}
      >
        <div>
          <span className="text-sm font-medium uppercase tracking-wide text-sage-600">
            Про мене
          </span>
          <h2 id="about-heading" className="mt-3 font-heading text-3xl text-graphite-900 sm:text-4xl">
            Кілька слів про мою роботу
          </h2>

          <dl className="mt-8 space-y-4 rounded-2xl bg-cream p-6">
            {FACTS.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-0.5">
                <dt className="text-sm font-medium text-sage-700">{fact.label}</dt>
                {fact.values.map((value) => (
                  <dd key={value} className="text-[15px] leading-relaxed text-graphite-700">
                    {value}
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-6 text-base leading-relaxed text-graphite-700 sm:text-lg">
          <p>
            Я працюю практичним психологом у Центрі надання соціальних послуг
            та соціальної інтеграції дітей та осіб з інвалідністю, де
            супроводжую дітей, підлітків та їхні родини на шляху до кращого
            розуміння себе та своїх емоцій.
          </p>
          <p>
            У своїй роботі я приділяю увагу індивідуальним особливостям кожної
            дитини, спираюсь на професійні принципи та підтримую тісну
            співпрацю з батьками й іншими фахівцями, які беруть участь у
            супроводі дитини.
          </p>
          <p className="text-graphite-500">
            [Додати інформацію про професійні інтереси та досвід роботи з
            дітьми і родинами]
          </p>

          <blockquote className="relative border-l-2 border-sage-400 py-1 pl-6 font-heading text-xl italic text-graphite-900 sm:text-2xl">
            «Моя мета — допомогти дитині краще зрозуміти себе, свої емоції та
            власні можливості, а дорослим — краще зрозуміти потреби дитини».
            <span className="mt-3 block text-sm font-sans not-italic font-normal text-graphite-500">
              — чорновий варіант тексту, підлягає підтвердженню фахівцем
            </span>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
