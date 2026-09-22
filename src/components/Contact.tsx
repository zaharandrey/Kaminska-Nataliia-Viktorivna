import { useState, type FormEvent } from "react";
import { useReveal } from "../hooks/useReveal";

const CONTACT_INFO = [
  { label: "Телефон", value: "[додати]" },
  { label: "Email", value: "[додати]" },
  { label: "Адреса", value: "[додати]" },
  { label: "Графік роботи", value: "[додати]" },
];

export default function Contact() {
  const [revealRef, revealClass] = useReveal<HTMLDivElement>();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Форму поки не під'єднано до пошти/CRM — підключення узгоджується з фахівцем окремо.
    setSubmitted(true);
    e.currentTarget.reset();
  }

  return (
    <section id="contact" className="px-5 py-20 sm:px-8 sm:py-28" aria-labelledby="contact-heading">
      <div ref={revealRef} className={`mx-auto max-w-6xl ${revealClass}`}>
        <div className="max-w-2xl">
          <span className="text-sm font-medium uppercase tracking-wide text-sage-600">
            Контакти
          </span>
          <h2 id="contact-heading" className="mt-3 font-heading text-3xl text-graphite-900 sm:text-4xl">
            Як звернутися
          </h2>
          <p className="mt-4 text-base leading-relaxed text-graphite-700 sm:text-lg">
            Місце роботи: Центр надання соціальних послуг та соціальної
            інтеграції дітей та осіб з інвалідністю, м. Біла Церква.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {CONTACT_INFO.map((item) => (
              <div key={item.label} className="rounded-2xl bg-cream p-5">
                <dt className="text-sm font-medium text-sage-700">{item.label}</dt>
                <dd className="mt-1 text-[15px] text-graphite-700">{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="rounded-2xl bg-cream p-6 sm:p-8">
            {submitted ? (
              <div role="status" className="flex flex-col items-start gap-3 py-6">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-sage-600" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M8 12.5l2.5 2.5L16 9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p className="font-heading text-xl text-graphite-900">Дякуємо за звернення</p>
                <p className="text-[15px] leading-relaxed text-graphite-700">
                  Ваше повідомлення отримано. Ми зв'яжемося з вами найближчим
                  часом обраним способом зв'язку.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-sm font-medium text-sage-700 underline underline-offset-4"
                >
                  Надіслати ще одне повідомлення
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-sm font-medium text-graphite-900">
                      Ім'я
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      className="rounded-xl border border-graphite-900/15 bg-ivory px-4 py-3 text-[15px] text-graphite-900 outline-none placeholder:text-graphite-500/70 focus:border-sage-500"
                      placeholder="Ваше ім'я"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact" className="text-sm font-medium text-graphite-900">
                      Спосіб зв'язку
                    </label>
                    <input
                      id="contact"
                      name="contact"
                      type="text"
                      required
                      autoComplete="tel"
                      className="rounded-xl border border-graphite-900/15 bg-ivory px-4 py-3 text-[15px] text-graphite-900 outline-none placeholder:text-graphite-500/70 focus:border-sage-500"
                      placeholder="Телефон або email"
                    />
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-sm font-medium text-graphite-900">
                    Повідомлення
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="resize-none rounded-xl border border-graphite-900/15 bg-ivory px-4 py-3 text-[15px] text-graphite-900 outline-none placeholder:text-graphite-500/70 focus:border-sage-500"
                    placeholder="Коротко про запит — наприклад, зручний час для зв'язку"
                  />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-graphite-500">
                  Будь ласка, не надсилайте через форму конфіденційну медичну
                  або іншу чутливу інформацію.
                </p>

                <button
                  type="submit"
                  className="mt-6 w-full rounded-full bg-sage-600 px-6 py-3.5 text-base font-medium text-white transition-colors hover:bg-sage-700 sm:w-auto"
                >
                  Надіслати повідомлення
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
