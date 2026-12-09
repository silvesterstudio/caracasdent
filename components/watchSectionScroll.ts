type ViewportPosition = "before" | "visible" | "after";

/** Run a section's scroll effect while visible, plus once when crossing either edge. */
export function watchSectionScroll(section: HTMLElement, update: () => void) {
  let top = 0;
  let bottom = 0;
  let frame = 0;
  let needsMeasure = true;
  let previousPosition: ViewportPosition | undefined;

  const run = () => {
    frame = 0;
    const scroll = window.scrollY;
    if (needsMeasure) {
      const rect = section.getBoundingClientRect();
      top = rect.top + scroll;
      bottom = rect.bottom + scroll;
    }
    const position: ViewportPosition = scroll > bottom
      ? "after"
      : scroll + window.innerHeight < top ? "before" : "visible";
    if (position === "visible" || position !== previousPosition) update();
    previousPosition = position;
    needsMeasure = false;
  };

  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(run);
  };

  const remeasure = () => {
    needsMeasure = true;
    onScroll();
  };

  run();
  const resize = new ResizeObserver(remeasure);
  resize.observe(section);
  resize.observe(document.body);
  // Also catch position changes that leave the overall page height unchanged.
  const intersection = new IntersectionObserver(remeasure);
  intersection.observe(section);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  return () => {
    resize.disconnect();
    intersection.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    if (frame) cancelAnimationFrame(frame);
  };
}
