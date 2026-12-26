"use client";

import Link from "next/link";
import {useLanguage} from "../../i18n/Language";
import {usePocketDemo} from "../../components/usePocketDemo";
import TransportIcon from "../../components/TransportIcon";
import styles from "./cinema.module.css";

export default function FirstListen({trackId, title}: {trackId:string; title:string}) {
  const {t,locale} = useLanguage();
  const {playing,elapsed,error,toggle} = usePocketDemo("seaklone",trackId);
  const action = playing ? t("Mettre en pause") : elapsed > 0 ? t("Reprendre") : t("Écouter");
  return <div className={styles.entry} lang={locale} data-sea-entry="">
    <button type="button" onClick={toggle}>
      <span><TransportIcon playing={playing}/></span>
      <span><small>{t("Maquette")}</small>{action} {title}</span>
    </button>
    <Link href="/artistes/seaklone/booking#scene">
      <span><small>{t("Scène")}</small>{t("Proposer une date")}</span>
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
        <path d="M2 8h12m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none"/>
      </svg>
    </Link>
    {error && !playing && <span role="alert">{t("Lecture impossible. Réessayez.")}</span>}
  </div>;
}
