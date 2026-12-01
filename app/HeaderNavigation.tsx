"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import "./headerNavigation.css";

type HeaderNavigationProps = {
  label: string;
  openLabel: string;
  closeLabel: string;
  onOpen?: () => void;
  children: ReactNode;
};

export function HeaderNavigation({ label, openLabel, closeLabel, onOpen, children }: HeaderNavigationProps) {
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

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div className="header-navigation" ref={wrapperRef}>
      <button
        ref={buttonRef}
        className={`mobile-menu-button${open ? " is-open" : ""}`}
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
      <nav
        id={id}
        className={`site-nav${open ? " is-mobile-open" : ""}`}
        aria-label={label}
        onClickCapture={(event) => {
          if ((event.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        {children}
      </nav>
    </div>
  );
}
