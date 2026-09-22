import { useEffect, useRef, useState } from "react";

/**
 * Adds a gentle fade-up-on-scroll effect without a heavy animation library.
 * Respects prefers-reduced-motion via the CSS override in index.css.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, visible ? "animate-fade-up" : "opacity-0"] as const;
}
