import { useEffect } from "react";

export function useCaseScrollReveal(rootSelector: string, targetSelector: string) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(rootSelector);
    if (!root || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = new Set<HTMLElement>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });

    const register = (target: HTMLElement) => {
      if (targets.has(target)) return;
      targets.add(target);
      target.classList.add("case-scroll-reveal");
      const rect = target.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) target.classList.add("is-revealed");
      else observer.observe(target);
    };

    root.querySelectorAll<HTMLElement>(targetSelector).forEach(register);
    root.dataset.scrollReveal = "on";

    const mutationObserver = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (!(node instanceof HTMLElement)) continue;
          if (node.matches(targetSelector)) register(node);
          node.querySelectorAll<HTMLElement>(targetSelector).forEach(register);
        }
      }
    });
    mutationObserver.observe(root, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
      root.removeAttribute("data-scroll-reveal");
      targets.forEach((target) => target.classList.remove("case-scroll-reveal", "is-revealed"));
    };
  }, [rootSelector, targetSelector]);
}
