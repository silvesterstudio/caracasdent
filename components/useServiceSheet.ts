"use client";

import { useCallback, useEffect, useRef, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { useLenis } from "lenis/react";
import { useSitePreferences } from "./SitePreferences";

export function activateOnKey(event: ReactKeyboardEvent, activate: () => void) {
  if (event.key !== "Enter" && event.key !== " ") return;
  event.preventDefault();
  if (!event.repeat) activate();
}

export function useServiceSheet(open: boolean, setOpen: (open: boolean) => void) {
  const sheet = useRef<HTMLDivElement | null>(null);
  const lenis = useLenis();
  const { language } = useSitePreferences();
  const attachSheet = useCallback((node: HTMLDivElement | null) => {
    sheet.current = node;
    if (node) node.inert = !open;
  }, [open]);

  useEffect(() => {
    const panel = sheet.current;
    if (!open || !panel) return;

    const previousFocus = document.activeElement;
    const root = document.documentElement;
    const body = document.body;
    const rootOverflow = root.style.overflow;
    const bodyOverflow = body.style.overflow;
    if (lenis) {
      lenis.stop();
    } else {
      root.style.overflow = "hidden";
      body.style.overflow = "hidden";
    }

    panel.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const controls = panel.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex="0"]'
      );
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (lenis) {
        lenis.start();
      } else {
        root.style.overflow = rootOverflow;
        body.style.overflow = bodyOverflow;
      }
      if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    };
  }, [open, setOpen, lenis]);

  return { sheet: attachSheet, closeLabel: language === "ro" ? "Închide" : "Закрыть" };
}
