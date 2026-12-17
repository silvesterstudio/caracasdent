"use client";

import Link from "next/link";
import { CLINIC_MAP_URL, CLINIC_TEL } from "@/components/clinicContacts";
import { ClinicPageHeader, useSitePreferences } from "@/components/SitePreferences";

const COPY = {
  ro: {
    title: "Cum a fost",
    accent: "experiența ta?",
    intro: "Îți mulțumim că ne împărtășești experiența ta.",
    review: "Lasă o recenzie pe Google",
    feedback: "Pentru feedback în privat, poți suna direct la clinică.",
    call: "Sună la clinică",
    privacy: "Confidențialitate",
  },
  ru: {
    title: "Как прошёл",
    accent: "ваш визит?",
    intro: "Спасибо, что делитесь своим опытом.",
    review: "Оставить отзыв в Google",
    feedback: "Если вы хотите поделиться отзывом лично, позвоните в клинику.",
    call: "Позвонить в клинику",
    privacy: "Конфиденциальность",
  },
};

export default function ReviewPage() {
  const { language } = useSitePreferences();
  const t = COPY[language];
  return (
    <main className="cd-info-page cd-review-page">
      <ClinicPageHeader />
      <section className="cd-review-card" aria-labelledby="review-title">
        <div role="img" aria-label="Caracaș Dental" className="cd-review-logo" />
        <h1 id="review-title">{t.title} <em>{t.accent}</em></h1>
        <p>{t.intro}</p>
        <a className="cd-solid-action" href={CLINIC_MAP_URL} rel="noreferrer">{t.review}</a>
        <p className="cd-private-feedback">{t.feedback} <a className="cd-inline-link" href={CLINIC_TEL}>{t.call}</a></p>
        <Link href="/confidentialitate" className="cd-inline-link cd-review-privacy">{t.privacy}</Link>
      </section>
    </main>
  );
}
