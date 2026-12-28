import { useEffect, useRef } from "react";

// Only explicitly marked graphics move. Text and card containers stay still.
export function useHomeGraphicMotion() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const registered = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (!preference.matches) entry.target.classList.add("home-motion-played");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    const register = () => {
      root.querySelectorAll("[data-home-motion]").forEach((graphic) => {
        if (registered.has(graphic)) return;
        registered.add(graphic);
        observer.observe(graphic);
      });
    };
    register();
    // Testimonials can arrive after the initial render.
    const changes = new MutationObserver(register);
    changes.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      changes.disconnect();
    };
  }, []);

  return ref;
}