import { useReveal } from "../hooks/useReveal";

const STEPS = [
  { number: "01", title: "Знайомство", description: "Перша зустріч для встановлення контакту та довіри." },
  { number: "02", title: "Визначення потреб", description: "Спільне з'ясування, яка підтримка потрібна дитині чи родині." },
  { number: "03", title: "Вибір напрямку роботи", description: "Формування подальшого напрямку психологічного супроводу." },
  { number: "04", title: "Психологічний супровід", description: "Послідовна робота відповідно до визначених потреб." },
  { number: "05", title: "Аналіз динаміки", description: "Спостереження за змінами та за потреби — коригування підходу." },
];

export default function Process() {
  const [revealRef, revealClass] = useReveal<HTMLOListElement>();

  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28" aria-labelledby="process-heading">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="text-sm font-medium uppercase tracking-wide text-sage-600">
            Як проходить робота
          </span>
          <h2 id="process-heading" className="mt-3 font-heading text-3xl text-graphite-900 sm:text-4xl">
            Загальні етапи супроводу
          </h2>
          <p className="mt-4 text-base leading-relaxed text-graphite-700 sm:text-lg">
            Кожна ситуація індивідуальна, тому кількість та тривалість етапів
            може відрізнятися.
          </p>
        </div>

        <ol
          ref={revealRef}
          className={`mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 ${revealClass}`}
        >
          {STEPS.map((step, i) => (
            <li key={step.number} className="relative flex flex-col items-start">
              <span className="font-heading text-4xl text-sage-300">{step.number}</span>
              <h3 className="mt-3 font-heading text-lg text-graphite-900">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-graphite-700">
                {step.description}
              </p>
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="mt-5 hidden h-px w-full bg-gradient-to-r from-sage-300 to-transparent lg:block"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
