export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-5 pb-20 pt-14 sm:px-8 sm:pb-28 sm:pt-20"
      aria-label="Вітання"
    >
      {/* soft decorative shape, purely visual */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sage-100 opacity-70 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div className="relative animate-fade-up">
          <p className="mb-5 inline-flex items-center rounded-full bg-sage-50 px-4 py-1.5 text-sm font-medium text-sage-700">
            Практичний психолог · Біла Церква
          </p>

          <h1 className="font-heading text-4xl leading-[1.15] text-graphite-900 sm:text-5xl lg:text-[3.25rem]">
            Камінська Наталія Вікторівна
          </h1>

          <p className="mt-4 text-lg text-graphite-700 sm:text-xl">
            Практичний психолог
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-graphite-700 sm:text-lg">
            Психологічна підтримка, розвиток емоційної стійкості та допомога у
            подоланні труднощів — з увагою до індивідуальних потреб кожної
            дитини та родини.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-sage-600 px-7 py-3.5 text-base font-medium text-white shadow-soft transition-colors hover:bg-sage-700"
            >
              Записатися на консультацію
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-full px-6 py-3.5 text-base font-medium text-graphite-700 underline decoration-sage-400 decoration-2 underline-offset-4 transition-colors hover:text-sage-700"
            >
              Дізнатися більше
            </a>
          </div>

          <p className="mt-8 text-sm text-graphite-500">
            Центр надання соціальних послуг та соціальної інтеграції дітей та
            осіб з інвалідністю
          </p>
        </div>

        <div className="relative animate-fade-up [animation-delay:150ms]">
          <div className="mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] bg-cream shadow-soft sm:max-w-md">
            <img
              src="/images/natalia-kaminska.jpg"
              alt="Камінська Наталія Вікторівна, практичний психолог"
              className="h-full w-full object-cover"
              width={480}
              height={600}
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = "none";
                const placeholder = target.nextElementSibling as HTMLElement | null;
                if (placeholder) placeholder.style.display = "flex";
              }}
            />
            <div
              className="hidden h-full w-full flex-col items-center justify-center gap-3 bg-cream p-8 text-center"
              style={{ display: "none" }}
            >
              <svg width="56" height="56" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="8" r="4" stroke="#74905f" strokeWidth="1.5" />
                <path
                  d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7"
                  stroke="#74905f"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <p className="font-heading text-lg text-graphite-700">
                [ФОТО НАТАЛІЇ ВІКТОРІВНИ]
              </p>
              <p className="text-sm text-graphite-500">
                Фотографію буде додано у /public/images/natalia-kaminska.jpg
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
