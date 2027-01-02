import {useStudioAction} from "../reserver/StudioAction";
import {useState} from "react";
import {site} from "../data/site";
import Link from "next/link";
import Image from "next/image";
import {useLanguage} from "../i18n/Language";
import {minimumStudioHours, studioRate} from "../data/studio";
import s from "./kits.module.css";

function CopyKit({name, text}: {name: string; text: string}) {
  const {t} = useLanguage();
  const [result, setResult] = useState<"idle" | "copied" | "manual">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setResult("copied");
    } catch {
      setResult("manual");
    }
  }
  return <div className={s.copy}>
    <button type="button" onClick={copy} aria-label={t("Copier la fiche") + " · " + name}>
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="7" y="6" width="10" height="12" rx="2"/><path d="M4 14H3V2h10v1"/>
      </svg>
      {t("Copier la fiche")}
    </button>
    <span role="status">{result === "copied" ? t("Fiche copiée") : result === "manual" ? t("Sélectionnez et copiez le texte") : ""}</span>
    {result === "manual" && <textarea readOnly rows={6} aria-label={name} value={text} onFocus={e=>e.currentTarget.select()}/>}
  </div>;
}

export default function Kits() {
  const {t, locale} = useLanguage();
  const studio=useStudioAction();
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
      detail: t("Au QG") + " · " + studioRate + " €/h · " + minimumStudioHours + " h min. " + t("Studio mobile sur devis.") + (studio.notice ? " · "+studio.notice : ""),
      links: [
        [studio.open?t("Demander une session"):studio.view, "/reserver#calendrier"],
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
        <CopyKit name={kit.name} key={locale} text={[
          kit.name + " · " + kit.role, kit.detail, site.domain + kit.profile,
          ...kit.links.map(([label, href]) => label + " — " + site.domain + href),
          "LTC Studios · " + site.email,
          t("Toute date ou session reste à confirmer."),
        ].join("\n")}/>
      </article>)}
    </div>
    <a className={s.contact} href={"mailto:" + site.email}>LTC Studios · {site.email}</a>
    <p>{t("Chaque mission commence par un diagnostic du projet. Le périmètre, les livrables, le calendrier et le devis sont confirmés avant toute production.")}</p>
  </section>;
}
