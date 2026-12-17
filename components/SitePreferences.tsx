"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Language = "ro" | "ru";

const LANGUAGE_KEY = "caracas-language";
const NOTICE_KEY = "caracas-privacy-notice-v1";

const COPY = {
  ro: {
    dataTitle: "Protecția datelor cu caracter personal",
    dataNotice: "La vizitarea site-ului se prelucrează date tehnice, cum ar fi adresa IP și informații despre browser, pentru funcționarea și securitatea site-ului. Clinica folosește datele pe care i le comunici direct pentru a răspunde solicitării.",
    details: "Cum folosim datele tale",
    continue: "Continuă pe site",
  },
  ru: {
    dataTitle: "Защита персональных данных",
    dataNotice: "При посещении сайта для его работы и безопасности обрабатываются технические данные, включая IP-адрес и сведения о браузере. Клиника использует данные, которые вы сообщаете ей напрямую, для ответа на ваше обращение.",
    details: "Как мы используем ваши данные",
    continue: "Продолжить",
  },
};

const Preferences = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
} | null>(null);

export function useSitePreferences() {
  const preferences = useContext(Preferences);
  if (!preferences) throw new Error("Site preferences provider is missing.");
  return preferences;
}

export function ClinicPageHeader() {
  const { language, setLanguage } = useSitePreferences();
  return (
    <header className="cd-page-header">
      <Link href="/" className="cd-inline-link">← {language === "ro" ? "Înapoi la site" : "Назад на сайт"}</Link>
      <div role="group" className="cd-language-options" aria-label={language === "ro" ? "Limba site-ului" : "Язык сайта"}>
        {(["ro", "ru"] as const).map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={language === option}
            onClick={() => setLanguage(option)}
          >
            {option.toUpperCase()}
          </button>
        ))}
      </div>
    </header>
  );
}

function savePreference(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // A blocked browser store still allows a choice for the current page session.
  }
}

export default function SitePreferences({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [language, updateLanguage] = useState<Language>("ro");
  const [noticeSeen, setNoticeSeen] = useState(false);
  const [ready, setReady] = useState(false);
  const t = COPY[language];

  useEffect(() => {
    const readPreferences = () => {
      try {
        updateLanguage(localStorage.getItem(LANGUAGE_KEY) === "ru" ? "ru" : "ro");
        setNoticeSeen(localStorage.getItem(NOTICE_KEY) === "seen");
      } catch {
        // Use the default language and show the notice.
      } finally {
        setReady(true);
      }
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === LANGUAGE_KEY || event.key === NOTICE_KEY) readPreferences();
    };
    readPreferences();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((next: Language) => {
    updateLanguage(next);
    savePreference(LANGUAGE_KEY, next);
  }, []);

  const dismissNotice = () => {
    setNoticeSeen(true);
    savePreference(NOTICE_KEY, "seen");
  };

  const value = useMemo(() => ({ language, setLanguage }), [language, setLanguage]);

  return (
    <Preferences.Provider value={value}>
      {children}
      {pathname === "/" && ready && !noticeSeen && (
        <aside className="cd-cookie-panel" aria-labelledby="personal-data-notice-title">
          <div className="cd-cookie-heading">
            <h2 id="personal-data-notice-title">{t.dataTitle}</h2>
          </div>
          <p>{t.dataNotice}</p>
          <div className="cd-cookie-actions">
            <Link href="/confidentialitate" className="cd-outline-action">{t.details}</Link>
            <button type="button" className="cd-outline-action" onClick={dismissNotice}>{t.continue}</button>
          </div>
        </aside>
      )}
    </Preferences.Provider>
  );
}
