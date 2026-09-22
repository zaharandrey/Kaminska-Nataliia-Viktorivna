import { useReveal } from "../hooks/useReveal";

const SERVICES = [
  {
    title: "Емоційна підтримка",
    description: "Допомога у розумінні та вираженні емоцій.",
    icon: (
      <path
        d="M12 20s-7-4.35-9.5-8.8C.8 7.6 2.3 4 6 4c2 0 3.5 1.2 4.2 2.4C10.9 5.2 12.4 4 14.4 4c3.7 0 5.2 3.6 3.5 7.2C15.4 15.65 12 20 12 20Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Робота з дітьми",
    description: "Психологічна підтримка з урахуванням віку та індивідуальних особливостей.",
    icon: (
      <>
        <circle cx="12" cy="7" r="3.2" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    title: "Підтримка родини",
    description: "Допомога батькам у розумінні емоційних та поведінкових проявів дитини.",
    icon: (
      <>
        <circle cx="8" cy="8" r="2.6" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="16.5" cy="9" r="2.1" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M3 20c0-3 2.3-5 5-5s5 2 5 5M13.5 20c0-2.4 1.8-4 3.7-4s3.8 1.6 3.8 4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    title: "Розвиток соціальних навичок",
    description: "Формування навичок взаємодії, комунікації та адаптації.",
    icon: (
      <>
        <circle cx="7" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="17" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 12h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: "Психологічна діагностика",
    description: "[уточнити у фахівця — за потреби, у межах професійних функцій]",
    icon: (
      <>
        <rect x="5" y="4" width="14" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8.5 9h7M8.5 13h7M8.5 17h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: "Супровід дітей з особливими потребами",
    description: "Психологічний супровід з урахуванням індивідуальних потреб дитини.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 8v4l2.6 2.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
];

export default function Services() {
  const [revealRef, revealClass] = useReveal<HTMLDivElement>();

  return (
    <section id="services" className="bg-cream/60 px-5 py-20 sm:px-8 sm:py-28" aria-labelledby="services-heading">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="text-sm font-medium uppercase tracking-wide text-sage-600">
            Напрями роботи
          </span>
          <h2 id="services-heading" className="mt-3 font-heading text-3xl text-graphite-900 sm:text-4xl">
            Чим я можу бути корисною
          </h2>
        </div>

        <div
          ref={revealRef}
          className={`mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 ${revealClass}`}
        >
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="rounded-2xl border border-graphite-900/5 bg-ivory p-6 shadow-soft transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sage-50 text-sage-700">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  {service.icon}
                </svg>
              </div>
              <h3 className="mt-4 font-heading text-lg text-graphite-900">{service.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-graphite-700">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
