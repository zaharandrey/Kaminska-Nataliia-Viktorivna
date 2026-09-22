import { useReveal } from "../hooks/useReveal";

const FAQ_ITEMS = [
  {
    q: "З якого віку можна звернутися до психолога?",
    a: "Психологічна підтримка може надаватися дітям різного віку, а також підліткам і дорослим членам родини. Конкретні вікові межі та формат роботи варто уточнити у фахівця.",
  },
  {
    q: "Чи потрібно батькам бути присутніми під час роботи з дитиною?",
    a: "Це залежить від віку дитини, теми звернення та конкретної ситуації. Формат участі батьків узгоджується індивідуально.",
  },
  {
    q: "Скільки триває консультація?",
    a: "Тривалість консультації [уточнити у фахівця].",
  },
  {
    q: "Як підготувати дитину до першої зустрічі?",
    a: "Достатньо спокійно пояснити дитині, що вона йде на зустріч із фахівцем, який допомагає дітям краще розуміти свої почуття. Детальніші рекомендації можна отримати безпосередньо у психолога.",
  },
  {
    q: "Чи можна звернутися, якщо я не знаю, чи потрібен психолог?",
    a: "Так. Звернутися можна навіть для того, щоб просто обговорити ситуацію та зрозуміти, чи потрібна подальша підтримка.",
  },
  {
    q: "Чи взаємодіє психолог з іншими спеціалістами?",
    a: "Робота передбачає співпрацю з іншими фахівцями та службами, залученими до супроводу дитини, за потреби та в межах професійної етики.",
  },
];

export default function FAQ() {
  const [revealRef, revealClass] = useReveal<HTMLDivElement>();

  return (
    <section id="faq" className="bg-cream/60 px-5 py-20 sm:px-8 sm:py-28" aria-labelledby="faq-heading">
      <div ref={revealRef} className={`mx-auto max-w-3xl ${revealClass}`}>
        <div className="text-center">
          <span className="text-sm font-medium uppercase tracking-wide text-sage-600">
            Питання та відповіді
          </span>
          <h2 id="faq-heading" className="mt-3 font-heading text-3xl text-graphite-900 sm:text-4xl">
            Часті запитання
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl bg-ivory p-5 shadow-soft open:pb-6 sm:p-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base text-graphite-900 sm:text-lg">
                {item.q}
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="shrink-0 text-sage-600 transition-transform duration-300 group-open:rotate-45"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </summary>
              <p className="mt-3 text-[15px] leading-relaxed text-graphite-700">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
