"use client";

import { useState } from "react";
import styles from "../components/carnet.module.css";

const sessions = {
  "Prise de voix": ["Instrumentale ou maquette", "Texte et repères de structure", "Référence pour le retour casque"],
  "Mixage": ["Pistes séparées depuis le même point de départ", "Mix de référence de la maquette", "Consignes sur les effets à conserver"],
  "Mastering": ["Mix stéréo dans sa résolution d’origine", "Version de référence", "Formats de diffusion souhaités"],
};
type Session = keyof typeof sessions;

export default function SessionSheet() {
  const [kind, setKind] = useState<Session>("Prise de voix");
  const [title, setTitle] = useState("");
  const [done, setDone] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  function download() {
    const lines = sessions[kind].map(item => (done.includes(item) ? "[x] " : "[ ] ") + item);
    const text = ["LTC Studios — Fiche de préparation", title.trim(), kind, "", ...lines].join("\n");
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "LTC-fiche-session.txt";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    setStatus("Fiche préparée pour le téléchargement.");
  }
  return <section className={styles.sheet} aria-labelledby="fiche">
    <div><p className="eyebrow">Avant la session</p><h2 id="fiche">Préparer mes fichiers.</h2>
      <p>Choisissez la session, cochez ce qui est prêt et gardez la fiche sur votre appareil. Les choix restent dans cet onglet jusqu’à son actualisation.</p></div>
    <div className={styles.inputs}>
      <label>Titre du projet (facultatif)<input maxLength={120} value={title} onChange={e=>{setTitle(e.target.value);setStatus("");}} /></label>
      <label>Type de session<select value={kind} onChange={e=>{setKind(e.target.value as Session);setDone([]);setStatus("");}}>
        {Object.keys(sessions).map(type=><option key={type}>{type}</option>)}</select></label>
      <fieldset><legend>Éléments à préparer</legend>{sessions[kind].map(item=><label key={item} className={styles.check}>
        <input type="checkbox" checked={done.includes(item)} onChange={e=>{setDone(e.target.checked ? [...done,item] : done.filter(x=>x!==item));setStatus("");}} />{item}</label>)}</fieldset>
      <button type="button" className="button button--ink" onClick={download}>Télécharger ma fiche</button>
      <p role="status">{status}</p>
    </div>
  </section>;
}
