"use client";
import {useLanguage} from "../../i18n/Language";
import {skylenClips} from "../../data/clips";
import {site} from "../../data/site";
import s from "./offers.module.css";

function quote(name: string, t: (key:string)=>string) {
  const subject = t("Devis clip")+" — SKYLEN. — " + name;
  const body = [
    t("Bonjour LTC Studios,"),
    "",
    t("Je souhaite un devis pour un clip réalisé par SKYLEN. avec la formule")+" " + name + ".",
    "",
    t("Morceau et univers visuel souhaité")+" : ",
    t("Ville et dates envisagées")+" : ",
    "",
    t("Merci !"),
  ].join("\r\n");
  return "mailto:" + site.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
}

export default function ClipOffers() {
 const {t,locale}=useLanguage();

  return <section lang={locale} className={s.offers} id="clips" aria-labelledby="clips-title">
    <div className={s.heading}>
      <h2 id="clips-title">{t("Clips par SKYLEN.")}</h2>
      <span>{t("Demande de devis par e-mail auprès de LTC Studios")}</span>
    </div>
    <div className={s.packages}>
      {skylenClips.packages.map(({name,price,features}, index) => (
        <article key={name}>
          <div className={s.slate}>SKY / CLIP　0{index+1}</div>
          <h3>{name}</h3>
          <strong>{t(price)}</strong>
          <ul>{features.map(feature => <li key={feature}>{t(feature)}</li>)}</ul>
          <a href={quote(name,t)} aria-label={t("Demander un devis pour le clip")+" "+name+" "+t("de SKYLEN.")}>{t("Demander un devis")} <svg width="20" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <rect x="1" y="1" width="18" height="14" rx="2"/>
              <path d="M2 3l8 6 8-6"/>
            </svg>
          </a>
        </article>
      ))}
    </div>
  </section>;
}
