const LINKS = [
  { href: "#top", label: "Головна" },
  { href: "#about", label: "Про мене" },
  { href: "#services", label: "Напрями роботи" },
  { href: "#contact", label: "Контакти" },
];

export default function Footer() {
  return (
    <footer className="border-t border-graphite-900/10 bg-graphite-900 px-5 py-12 text-ivory sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div>
          <p className="font-heading text-lg">Камінська Наталія Вікторівна</p>
          <p className="mt-1 text-sm text-ivory/70">Практичний психолог</p>
        </div>

        <nav aria-label="Посилання у футері">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ivory/80">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-ivory/10 pt-6 text-sm text-ivory/60">
        © 2026 Камінська Наталія Вікторівна
      </div>
    </footer>
  );
}
