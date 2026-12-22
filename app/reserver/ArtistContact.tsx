"use client";

import Link from "next/link";
import {useSyncExternalStore} from "react";
import WriteTo, {channels} from "../components/WriteTo";
import {radioTracks, getRadioTracks} from "../data/media";
import {useLanguage} from "../i18n/Language";
import styles from "./artist-contact.module.css";

// Follow POCKET's selection, including pauses and skips. Never retune it here.
function subscribe(update: () => void) {
  const player = document.getElementById("ltc-radio-player");
  const observer = new MutationObserver(update);
  if (player) observer.observe(player, {attributeFilter: ["data-pinned", "data-track"]});
  return () => observer.disconnect();
}

function selectedId() {
  const player = document.getElementById("ltc-radio-player");
  return player?.dataset.pinned === "true" ? player.dataset.track : undefined;
}

// Studio is also credited on artists' tracks. Offer it through the full directory.
const artists = {
  seaklone: channels.seaklone,
  skylen: {name: channels.skylen.name, href: "/artistes/skylen/booking#scene"},
  wolfibeat: channels.wolfibeat,
  rdlo: {name: "RDLO", href: "/artistes/rdlo#contact"},
};

export default function ArtistContact() {
  const {t, locale} = useLanguage();
  const id = useSyncExternalStore(subscribe, selectedId, () => undefined);
  const track = id && (radioTracks.find(item => item.id === id)
    ?? getRadioTracks("laboratory").find(item => item.id === id));
  const contacts = track ? track.universes.filter((key): key is keyof typeof artists =>
    Object.hasOwn(artists, key)) : [];

  return <nav lang={locale} className={styles.contacts} aria-label={t("Contacter un artiste")}>
    {track && contacts.length > 0 && <>
      <small>{t("Contacts du titre")} · {track.title}</small>
      {contacts.map(key => <Link key={key} href={artists[key].href}
        aria-label={t("Écrire à")+" "+artists[key].name}>
        {contacts.length === 1 && t("Écrire à")+" "}{artists[key].name}
        <span aria-hidden="true">→</span>
      </Link>)}
    </>}
    <WriteTo label={t(contacts.length ? "Autre contact" : "Contacter un artiste")} className={styles.choose}/>
  </nav>;
}
