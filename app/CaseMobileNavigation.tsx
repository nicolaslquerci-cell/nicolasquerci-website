"use client";

import { useEffect, useId, useRef, useState } from "react";
import "./caseMobileNavigation.css";

type CaseMobileNavigationProps = {
  label: string;
  openLabel: string;
  closeLabel: string;
  items: readonly { id: string; label: string }[];
  activeSection: string;
  onOpen?: () => void;
};

export function CaseMobileNavigation({ label, openLabel, closeLabel, items, activeSection, onOpen }: CaseMobileNavigationProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const closeOnHashChange = () => setOpen(false);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("hashchange", closeOnHashChange);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("hashchange", closeOnHashChange);
    };
  }, [open]);

  return (
    <div className={`case-mobile-nav${open ? " is-open" : ""}`} ref={wrapperRef}>
      <button
        ref={buttonRef}
        className="case-mobile-nav__toggle"
        type="button"
        aria-label={open ? closeLabel : openLabel}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          if (!open) onOpen?.();
          setOpen((current) => !current);
        }}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
      <nav id={id} aria-label={label}>
        {items.map(({ id: sectionId, label: itemLabel }) => (
          <a
            key={sectionId}
            href={`#${sectionId}`}
            className={activeSection === sectionId ? "is-active" : undefined}
            aria-current={activeSection === sectionId ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            {itemLabel}
          </a>
        ))}
      </nav>
    </div>
  );
}
