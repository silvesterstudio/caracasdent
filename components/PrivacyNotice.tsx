"use client";

import { CLINIC_EMAIL, CLINIC_PHONE, CLINIC_TEL } from "./clinicContacts";
import { ClinicPageHeader, useSitePreferences } from "./SitePreferences";

const COPY = {
  ro: {
    title: "Protecția datelor cu caracter personal",
    operator: "Site-ul Caracaș Dental prezintă serviciile clinicii S.R.L. „CARACAȘ-DENTAL”, str. Gheorghe Asachi 65, Chișinău.",
    law: "Această informare descrie prelucrarea datelor în legătură cu site-ul în contextul Legii Republicii Moldova nr. 195/2024 privind protecția datelor cu caracter personal.",
    contactTitle: "Contact și programări",
    contact: "Programările se stabilesc telefonic cu recepția. Când ne contactezi prin telefon sau e-mail, clinica folosește datele pe care le comunici pentru a răspunde solicitării. Pentru documente medicale, te rugăm să ceri clinicii un canal potrivit de transmitere.",
    technicalTitle: "Date tehnice și furnizori",
    technical: "Furnizorul de găzduire Vercel primește date tehnice, precum adresa IP și informații despre browser, pentru a furniza și proteja site-ul. Imaginile încărcate de la Unsplash și avatarele recenziilor de la Google implică solicitări către acești furnizori. Linkurile către Google Maps și rețelele sociale deschid servicii cu propriile politici de confidențialitate.",
    cookiesTitle: "Preferințe și videoclipuri",
    cookies: "Browserul poate salva limba aleasă și închiderea informării în memoria locală. Videoclipurile din galerie sunt încărcate automat de la Pexels. Furnizorul primește date tehnice și poate seta cookie-uri, care pot fi gestionate din browser.",
    rightsTitle: "Întrebări și drepturile tale",
    rights: "Pentru întrebări despre utilizarea sau păstrarea datelor și pentru cereri privind accesul, rectificarea, ștergerea ori alte drepturi aplicabile, poți contacta clinica. Poți depune o plângere la Centrul Național pentru Protecția Datelor cu Caracter Personal.",
  },
  ru: {
    title: "Защита персональных данных",
    operator: "Сайт Caracaș Dental знакомит с услугами клиники S.R.L. «CARACAȘ-DENTAL» по адресу ул. Георге Асаки, 65, Кишинёв.",
    law: "В этом уведомлении описана обработка данных, связанная с сайтом, в контексте Закона Республики Молдова № 195/2024 о защите персональных данных.",
    contactTitle: "Контакты и запись на приём",
    contact: "Запись ведётся по телефону через регистратуру. Если вы связываетесь с нами по телефону или электронной почте, клиника использует сообщённые вами данные для ответа на обращение. Чтобы передать медицинские документы, уточните у клиники подходящий способ.",
    technicalTitle: "Технические данные и поставщики",
    technical: "Хостинг Vercel получает технические данные, такие как IP-адрес и информация о браузере, для работы и защиты сайта. Загрузка изображений с Unsplash и аватаров из отзывов Google требует обращений к этим поставщикам. При переходе в Google Maps или социальные сети действуют правила конфиденциальности соответствующих сервисов.",
    cookiesTitle: "Настройки и видео",
    cookies: "Браузер может сохранять выбранный язык и закрытие уведомления в локальном хранилище. Видео в галерее загружаются автоматически с Pexels. Сервис получает технические данные и может устанавливать файлы cookie, которыми можно управлять в браузере.",
    rightsTitle: "Вопросы и ваши права",
    rights: "Вы можете обратиться в клинику по вопросам использования и хранения данных, доступа к ним, исправления, удаления и других применимых прав. Жалобу можно подать в Национальный центр по защите персональных данных Республики Молдова.",
  },
};

export default function PrivacyNotice() {
  const { language } = useSitePreferences();
  const t = COPY[language];
  return (
    <main className="cd-info-page">
      <ClinicPageHeader />
      <article className="cd-privacy-content">
        <h1>{t.title}</h1>
        <p>{t.operator}</p>
        <p>{t.law}</p>
        <h2>{t.contactTitle}</h2>
        <p>{t.contact}</p>
        <h2>{t.technicalTitle}</h2>
        <p>{t.technical}</p>
        <h2>{t.cookiesTitle}</h2>
        <p>{t.cookies}</p>
        <h2>{t.rightsTitle}</h2>
        <p>{t.rights}</p>
        <p className="cd-privacy-contacts">
          <a className="cd-inline-link" href={`mailto:${CLINIC_EMAIL}`}>{CLINIC_EMAIL}</a>
          <a className="cd-inline-link" href={CLINIC_TEL}>{CLINIC_PHONE}</a>
        </p>
      </article>
    </main>
  );
}
