import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "#about", label: "Про мене" },
  { href: "#services", label: "Напрями роботи" },
  { href: "#for-whom", label: "Для кого" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Контакти" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ivory/90 backdrop-blur-sm shadow-[0_1px_0_0_rgba(42,41,37,0.08)]" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#top"
          className="font-heading text-lg font-medium text-graphite-900 sm:text-xl"
        >
          Наталія Камінська
        </a>

        <nav aria-label="Основна навігація" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[15px] text-graphite-700 transition-colors hover:text-sage-700"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#contact"
          className="hidden rounded-full bg-sage-600 px-5 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-sage-700 md:inline-block"
        >
          Записатися на консультацію
        </a>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full text-graphite-900 md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Закрити меню" : "Відкрити меню"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {menuOpen ? (
              <path
                d="M6 6L18 18M6 18L18 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7H20M4 12H20M4 17H20"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Мобільна навігація"
          className="border-t border-graphite-900/10 bg-ivory px-5 pb-6 pt-2 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base text-graphite-700 hover:bg-sage-50 hover:text-sage-700"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-3 block rounded-full bg-sage-600 px-5 py-3 text-center text-[15px] font-medium text-white hover:bg-sage-700"
          >
            Записатися на консультацію
          </a>
        </nav>
      )}
    </header>
  );
}
