"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { CLINIC_EMAIL, CLINIC_MAP_URL, CLINIC_PHONE, CLINIC_SOCIALS, CLINIC_TEL } from "./clinicContacts";
import { watchSectionScroll } from "./watchSectionScroll";

const FOOT_BG = "#eb7180"; // brand coral — footer background
const LIGHT = "#fdf0f2"; // blush content on the coral footer (site-wide: no pure white)

export type FooterCopy = {
  contactTitle: string;
  address: string;
  scheduleTitle: string;
  schedule: { days: string; time: string }[];
  copyright: string;
  privacy: string;
  credit: string;
};

// the footer's domed top only overlaps the timeline by this much (= the dome
// height), so there is NO empty gap — the coral sits right under the timeline,
// and only the dome's cut corners reveal the timeline's ink behind them.
const DOME = 130;

/** the roll-up hover label (user likes it): two stacked copies, hover slides both up */
function Roll({ text }: { text: string }) {
  return (
    <span className="cd-roll">
      <span>{text}</span>
      <span aria-hidden>{text}</span>
    </span>
  );
}

export default function SiteFooter({ footer, serif }: { footer: FooterCopy; serif: string }) {
  const capRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    const cap = capRef.current;
    const fill = fillRef.current;
    if (!el || !cap || !fill) return;
    let lastCurve = -1;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const span = Math.min(vh, r.height) || 1;
      const progress = Math.max(0, Math.min(1, (vh - r.top) / span));
      const curve = Math.round((1 - progress) * DOME * 10) / 10;
      if (curve === lastCurve) return;
      lastCurve = curve;
      cap.style.transform = `scaleY(${curve / DOME})`;
      fill.style.transform = `translateY(${curve}px)`;
    };
    return watchSectionScroll(el, update);
  }, []);


  return (
    // the footer sits DIRECTLY under the timeline, pulled up by just the dome
    // height so its curved top overlaps the timeline's dark tail (the cut
    // corners reveal that ink). No tall rise-space → no empty gap. The convex
    // top flattens as you scroll in (see the effect above).
    <footer
      className="cd-footer"
      ref={rootRef}
      style={{
        position: "relative",
        zIndex: 5,
        marginTop: `-${DOME}px`,
        background: `linear-gradient(transparent ${DOME}px, ${FOOT_BG} ${DOME}px)`,
      }}
    >
      {/* Only the top strip moves. The curved layer scales vertically and
          overlaps the solid fill so fractional pixels cannot open a seam. */}
      <div aria-hidden style={{ position: "absolute", inset: "0 0 auto", height: DOME + 1, overflow: "hidden", zIndex: -1 }}>
        <div ref={capRef} style={{
          position: "absolute", inset: "0 0 auto", height: DOME * 2,
          background: FOOT_BG, borderRadius: "50% 50% 0 0 / 50% 50% 0 0",
          transformOrigin: "top", willChange: "transform",
        }} />
        <div ref={fillRef} style={{
          position: "absolute", inset: 0, background: FOOT_BG,
          transform: `translateY(${DOME}px)`, willChange: "transform",
        }} />
      </div>
      <div className="cd-foot-logo">
        {/* logo tinted to blush (not pure white) via a mask, so it matches
            the site-wide no-white rule; aspect from the SVG viewBox 834×346 */}
        <div
          role="img"
          aria-label="Caracaș Dental"
          style={{
            height: "clamp(70px,7.5vw,104px)",
            aspectRatio: "834 / 346",
            background: LIGHT,
            opacity: 0.95,
            WebkitMaskImage: "url(/caracas-logo.svg)",
            maskImage: "url(/caracas-logo.svg)",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskSize: "contain",
            maskSize: "contain",
            WebkitMaskPosition: "center",
            maskPosition: "center",
          }}
        />
      </div>

      <div id="formular" className="cd-foot-locs">
        <section>
          <h2 style={{ fontFamily: serif }}>{footer.contactTitle}</h2>
          <a className="cd-foot-phone" href={CLINIC_TEL}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M5 3h3l2 5-2 2a15 15 0 0 0 6 6l2-2 5 2v3a2 2 0 0 1-2 2C11 21 3 13 3 5a2 2 0 0 1 2-2Z" />
            </svg>
            {CLINIC_PHONE}
          </a>
          <a href={CLINIC_MAP_URL} target="_blank" rel="noreferrer">
            {footer.address} <span aria-hidden>↗</span>
          </a>
          <a href={`mailto:${CLINIC_EMAIL}`}><Roll text={CLINIC_EMAIL} /></a>
        </section>
        <section>
          <h2 style={{ fontFamily: serif }}>{footer.scheduleTitle}</h2>
          <dl>
            {footer.schedule.map(({ days, time }) => (
              <div key={days}>
                <dt>{days}</dt>
                <dd>{time}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <div className="cd-foot-bar">
        <div className="cd-foot-copy">
          © 2026 {footer.copyright}
          <Link href="/confidentialitate" className="cd-inline-link">{footer.privacy}</Link>
        </div>
        <div className="cd-foot-socials">
          {([
            {
              label: "Instagram",
              d: "M8 5.7A2.3 2.3 0 1 0 8 10.3 2.3 2.3 0 0 0 8 5.7Zm0-1.2a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Zm3.8-.3a.8.8 0 1 1-1.6 0 .8.8 0 0 1 1.6 0ZM8 2.4c-1.7 0-1.9 0-2.6 0-1.5.1-2.3.9-2.4 2.4 0 .7 0 .9 0 2.6s0 1.9 0 2.6c.1 1.5.9 2.3 2.4 2.4.7 0 .9 0 2.6 0s1.9 0 2.6 0c1.5-.1 2.3-.9 2.4-2.4 0-.7 0-.9 0-2.6s0-1.9 0-2.6c-.1-1.5-.9-2.3-2.4-2.4-.7 0-.9 0-2.6 0ZM8 1.2c1.8 0 2 0 2.7 0 2.1.1 3.3 1.3 3.4 3.4 0 .7 0 .9 0 2.7s0 2 0 2.7c-.1 2.1-1.3 3.3-3.4 3.4-.7 0-.9 0-2.7 0s-2 0-2.7 0C3.2 13.3 2 12.1 1.9 10c0-.7 0-.9 0-2.7s0-2 0-2.7C2 2.5 3.2 1.3 5.3 1.2c.7 0 .9 0 2.7 0Z",
            },
            {
              label: "Facebook",
              d: "M9.2 14V8.9h1.7l.3-2H9.2V5.6c0-.6.2-1 1-1h1.1V2.8c-.2 0-.9-.1-1.6-.1-1.6 0-2.7 1-2.7 2.8v1.4H5.2v2H7V14h2.2Z",
            },
          ] as const).map((s) => (
            <a
              key={s.label}
              href={CLINIC_SOCIALS[s.label]}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="cd-foot-social"
            >
              <svg width="19" height="19" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
                <path d={s.d} />
              </svg>
            </a>
          ))}
        </div>
        <a href="https://dentalmedia.md/" className="cd-inline-link cd-foot-credit">
          {footer.credit} DentalMedia
        </a>
      </div>
    </footer>
  );
}
