import Link from "next/link";
import Image from "next/image";
import {useLanguage} from "../i18n/Language";
import {minimumStudioHours, studioRate} from "../data/studio";
import s from "./kits.module.css";

export default function Kits() {
  const {t} = useLanguage();
  const kits = [
    {
      name: "SeaKlone", role: t("Presse & scène"),
      image: "/media/identites/seaklone-ascenseur.webp", profile: "/artistes/seaklone",
      detail: t("Rap introspectif en français. Concert, showcase ou live filmé."),
      links: [
        [t("Proposer une date"), "/artistes/seaklone/booking#scene"],
        [t("Dossier presse · PDF FR / EN"), "/press/SeaKlone-FR-EN.pdf"],
      ],
    },
    {
      name: "Tom à la Prod", role: t("Sessions & postproduction"),
      image: "/media/residences/madrid/portraits/micro.webp", profile: "/ingenieurs-son/tom-a-la-prod",
      detail: t("Au QG") + " · " + studioRate + " €/h · " + minimumStudioHours + " h min. " + t("Studio mobile sur devis."),
      links: [
        [t("Demander une session"), "/reserver#calendrier"],
        [t("Mixage"), "/reserver#mixage"], ["Mastering", "/reserver#mastering"],
      ],
    },
    {
      name: "WOLFIBEAT", role: t("Productions & licences"),
      image: "/media/identites/wolfibeat-capuche.webp", profile: "/beatmakers/wolfibeat",
      detail: t("Instrumentales mélodiques et cinématiques. Conditions de licence sur BeatStars."),
      links: [
        [t("Contacter WOLFIBEAT via LTC"), "/beatmakers/wolfibeat#brief"],
        [t("Écouter"), "/beatmakers/wolfibeat#productions"], [t("Licences"), "/beatmakers/wolfibeat/store"],
      ],
    },
  ];
  return <section className={s.wrap} aria-labelledby="kits-pro">
    <h1 id="kits-pro">{t("Services")} <span>/ {t("Kits pro")}</span></h1>
    <p>{t("Préparez votre demande, puis envoyez-la vous-même. Toute date ou session reste à confirmer.")}</p>
    <div className={s.grid}>
      {kits.map(kit => <article key={kit.name}>
        <Link className={s.identity} href={kit.profile}>
          <Image src={kit.image} alt="" width={300} height={300} unoptimized/>
          <div><small>{kit.role}</small><h2>{kit.name} <svg aria-hidden="true" width="0.65em" height="0.65em" viewBox="0 0 16 16"><path d="M2 8h12m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none"/></svg></h2></div>
        </Link>
        <p>{kit.detail}</p>
        <div className={s.actions}>
          {kit.links.map(([label, href]) => href.endsWith(".pdf")
            ? <a key={href} href={href}>{label}</a>
            : <Link key={href} href={href}>{label}</Link>)}
        </div>
      </article>)}
    </div>
    <p>{t("Chaque mission commence par un diagnostic du projet. Le périmètre, les livrables, le calendrier et le devis sont confirmés avant toute production.")}</p>
  </section>;
}
