import {skylenClips} from "../../data/clips";
import {site} from "../../data/site";
import s from "./offers.module.css";

function quote(name: string) {
  const subject = "Devis clip — SKYLEN. — " + name;
  const body = [
    "Bonjour LTC Studios,",
    "",
    "Je souhaite un devis pour un clip réalisé par SKYLEN. avec la formule " + name + ".",
    "",
    "Morceau et univers visuel souhaité : ",
    "Ville et dates envisagées : ",
    "",
    "Merci !",
  ].join("\r\n");
  return "mailto:" + site.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
}

export default function ClipOffers() {
  return <section className={s.offers} id="clips" aria-labelledby="clips-title">
    <div className={s.heading}>
      <h2 id="clips-title">Clips par SKYLEN.</h2>
      <span>Demande de devis par e-mail auprès de LTC Studios</span>
    </div>
    <div className={s.packages}>
      {skylenClips.packages.map(({name,price,features}, index) => (
        <article key={name}>
          <div className={s.slate}>SKY / CLIP　0{index+1}</div>
          <h3>{name}</h3>
          <strong>{price}</strong>
          <ul>{features.map(feature => <li key={feature}>{feature}</li>)}</ul>
          <a href={quote(name)} aria-label={"Demander un devis pour le clip " + name + " de SKYLEN."}>
            Demander un devis
            <svg width="20" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <rect x="1" y="1" width="18" height="14" rx="2"/>
              <path d="M2 3l8 6 8-6"/>
            </svg>
          </a>
        </article>
      ))}
    </div>
  </section>;
}
