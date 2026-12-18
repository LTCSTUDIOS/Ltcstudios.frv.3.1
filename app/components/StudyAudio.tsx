"use client";
import {useLanguage} from "../i18n/Language";
import TransportIcon from "./TransportIcon";
import RadioVolume from "./RadioVolume";
import {usePocketDemo} from "./usePocketDemo";
import styles from "./study-audio.module.css";

function clock(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
}

export default function StudyAudio({trackId, title}: {trackId: string; title: string}) {
 const {t,locale}=useLanguage();

  const {playing, elapsed, duration, error, toggle, seek} = usePocketDemo("studio", trackId);
  const position = duration ? Math.min(100, elapsed / duration * 100) : 0;
  return <article lang={locale} className={styles.rack} aria-labelledby="toi-study">
    <div className={styles.plate}>
      <strong>TaLP / Studio Rack</strong>
      <span data-on={playing}>{t(playing ? "Lecture" : elapsed ? "Pause" : "Prêt")}</span>
    </div>
    <div className={styles.console}>
      <div className={styles.screen}>
        <small>{t("SeaKlone · Mise à plat V2")}</small>
        <div className={styles.line}>
          <h3 id="toi-study">TOI</h3>
          <span>{clock(elapsed)} <small>/ {duration ? clock(duration) : "–:––"}</small></span>
        </div>
        <input type="range" aria-label={t("Position dans TOI")} aria-valuetext={clock(elapsed)}
          style={{backgroundSize:position+"% 4px, 100% 4px"}}
          min={0} max={duration || 1} step={1} value={Math.floor(elapsed)}
          disabled={!duration} onChange={e=>seek(e.currentTarget.valueAsNumber)}/>
      </div>
      <button type="button" className={styles.play} aria-label={t(playing?"Pause":"Écouter")+" : "+t(title)} onClick={toggle}>
        <TransportIcon playing={playing}/> {t(playing?"Pause":"Écouter")}
      </button>
      <RadioVolume/>
    </div>
    {error && <p role="status">{t("L’extrait est momentanément indisponible.")}</p>}
    <div className={styles.notes}>
      <details>
        <summary>{t("Crédits")}</summary>
        <dl>
          <dt>{t("Artiste")}</dt><dd>SeaKlone</dd>
          <dt>{t("Production")}</dt><dd>Prymus</dd>
          <dt>{t("Réalisation et mise à plat")}</dt><dd>Tom à la Prod</dd>
        </dl>
      </details>
      <details>
        <summary>{t("Notes de session")}</summary>
        <div>{t("Résidence de décembre 2026. Cette version de travail intègre les traitements de voix, le montage, la balance et une finition provisoire. Le niveau d’export d’origine est conservé. Le master reste à valider. Ce titre est inédit.")}</div>
      </details>
    </div>
  </article>;
}
