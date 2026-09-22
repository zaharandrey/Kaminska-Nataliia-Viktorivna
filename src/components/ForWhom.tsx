import { useReveal } from "../hooks/useReveal";

const SITUATIONS = [
  "переживає складні зміни",
  "має труднощі у спілкуванні",
  "проявляє сильні емоційні реакції",
  "потребує допомоги в адаптації",
  "має труднощі у взаємодії з однолітками",
  "потребує підтримки у розвитку самостійності",
  "переживає стрес",
  "потребує безпечного простору для вираження своїх переживань",
];

export default function ForWhom() {
  const [revealRef, revealClass] = useReveal<HTMLDivElement>();

  return (
    <section id="for-whom" className="px-5 py-20 sm:px-8 sm:py-28" aria-labelledby="for-whom-heading">
      <div ref={revealRef} className={`mx-auto max-w-6xl ${revealClass}`}>
        <div className="max-w-2xl">
          <span className="text-sm font-medium uppercase tracking-wide text-sage-600">
            Для кого
          </span>
          <h2 id="for-whom-heading" className="mt-3 font-heading text-3xl text-graphite-900 sm:text-4xl">
            Коли підтримка може бути актуальною
          </h2>
          <p className="mt-4 text-base leading-relaxed text-graphite-700 sm:text-lg">
            Психологічна підтримка може бути корисною, коли дитина:
          </p>
        </div>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {SITUATIONS.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-xl bg-sage-50/70 px-5 py-4 text-[15px] leading-relaxed text-graphite-700"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                className="mt-0.5 shrink-0 text-sage-600"
                aria-hidden="true"
              >
                <path
                  d="M5 13l4 4L19 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-10 rounded-2xl bg-graphite-900 px-7 py-8 text-ivory sm:px-9">
          <p className="font-heading text-xl leading-relaxed sm:text-2xl">
            Іноді допомога потрібна не лише дитині, а й дорослому, який поруч.
          </p>
        </div>
      </div>
    </section>
  );
}
