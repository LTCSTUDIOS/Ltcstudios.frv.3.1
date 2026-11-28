"use client";

import { useState, type FormEvent } from "react";
import { site } from "../../data/site";
import styles from "./studio.module.css";

const services = ["Prise de son", "Réalisation artistique", "Mixage", "Mastering", "À définir avec Tom"];

export default function StudioBrief() {
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(null);
  const [status, setStatus] = useState("");

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    if (!value("project")) {
      const input = form.elements.namedItem("project") as HTMLTextAreaElement;
      input.setCustomValidity("Décrivez votre morceau en quelques mots.");
      input.reportValidity();
      return;
    }
    setDraft({
      subject: value("service") + " — Tom à la Prod",
      body: ["Bonjour Tom,", "Je vous contacte pour mon projet.", value("service"), value("project"),
        value("listen") && "Écoute : " + value("listen"),
        value("deadline") && "Échéance : " + value("deadline")].filter(Boolean).join("\n\n"),
    });
    setStatus("Votre message est prêt à relire.");
  }

  async function copy() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft.body);
      setStatus("Message copié.");
    } catch {
      setStatus("Sélectionnez le texte du message pour le copier.");
    }
  }

  return (
    <section id="brief" className={`content-section ${styles.brief}`} aria-labelledby="brief-title">
      <div>
        <p className="eyebrow">Contact studio</p>
        <h2 id="brief-title">Parlez-moi de votre morceau.</h2>
        <p>Une maquette, des pistes à mixer ou une première idée ? Dites-moi où vous en êtes et ce que vous aimeriez entendre.</p>
        <a className={styles.email} href={`mailto:${site.email}`}>{site.email}</a>
      </div>
      <div>
        <form className={styles.form} onSubmit={prepare} onChange={() => { setDraft(null); setStatus(""); }}>
          <label>Votre besoin<select name="service" defaultValue="À définir avec Tom">{services.map(s => <option key={s}>{s}</option>)}</select></label>
          <label>Votre morceau<textarea required name="project" rows={4} maxLength={1200} placeholder="J’ai enregistré les voix de mon EP. J’aimerais leur donner plus de présence dans le mix…"
            onInput={e => e.currentTarget.setCustomValidity("")} /></label>
          <label>Lien d’écoute (facultatif)<input type="url" name="listen" maxLength={500} placeholder="https://" /></label>
          <label>Échéance (facultatif)<input name="deadline" maxLength={100} placeholder="Par exemple, avant ma session de décembre" /></label>
          <button type="submit" className="button button--ink">Relire mon message</button>
          <small>Le brouillon reste sur cette page. Vous choisissez quand l’envoyer.</small>
        </form>
        <p role="status" className={styles.status}>{status}</p>
        {draft && <div className={styles.review}>
          <h3>Votre message à Tom</h3>
          <p className={styles.message}>{draft.body}</p>
          <div className={styles.actions}>
            <a className="button button--ink" href={`mailto:${site.email}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}>Ouvrir ma messagerie</a>
            <button type="button" onClick={copy}>Copier le message</button>
          </div>
        </div>}
      </div>
    </section>
  );
}
