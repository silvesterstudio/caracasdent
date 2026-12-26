"use client";

import { useEffect, type RefObject } from "react";

// Start a little before entry so the first visible frame is already moving.
export function useViewportActivity<T extends HTMLElement>(
  ref: RefObject<T | null>,
  setActive: (element: T, active: boolean) => void,
) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let near = false;
    const sync = () => setActive(element, near && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      sync();
    }, { rootMargin: "320px 0px" });
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [ref, setActive]);
}

export function syncPlayback(video: HTMLVideoElement, active: boolean) {
  if (!active) video.pause();
  else if (video.paused) void video.play().catch(() => {
    // Autoplay can be blocked or interrupted by a quick change of direction.
  });
}
