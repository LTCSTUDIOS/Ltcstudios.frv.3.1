"use client";

import { useState, type FormEvent } from "react";
import {StudioAction} from "../reserver/StudioAction";
import Link from "next/link";
import { site } from "../data/site";
import styles from "./brief.module.css";

import { briefs } from "../data/briefs";

export default function ProjectBrief({ brand, reservation = false }: { brand: keyof typeof briefs; reservation?: boolean }) {
  const brief = briefs[brand];
  const [service,setService]=useState<string>(brief.services[0]);
  const isRecording=brand==="studio"&&(reservation||/enregistrement|prise de voix|prise de son|session au studio/i.test(service))&&!/mixage|mastering|mobile|résidence/i.test(service);
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(null);
  const [status, setStatus] = useState("");

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    if (!value("project")) {
      const input = form.elements.namedItem("project") as HTMLTextAreaElement;
      input.setCustomValidity("Décrivez votre projet en quelques mots.");
      input.reportValidity();
      return;
    }
    setDraft({
      subject: value("service") + " — " + brief.name,
      body: [brief.greeting, value("service"), value("project"),
        value("contact") && "Contact : " + value("contact"),
        value("listen") && brief.link + " : " + value("listen"),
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
        <p className="eyebrow">{brief.eyebrow}</p>
        <h2 id="brief-title">{reservation ? "Votre demande de session" : brief.title}</h2>
        <p>{reservation ? "Relisez la demande puis envoyez-la avec votre messagerie. Le créneau est réservé après confirmation de Tom." : brief.intro}</p>
        <a className={styles.email} href={`mailto:${site.email}`}>{site.email}</a>
      </div>
      <div>
        <form className={styles.form} onSubmit={prepare} onChange={() => { setDraft(null); setStatus(""); }}>
          <label>Votre besoin<select name="service" value={service} onChange={e=>setService(e.target.value)}>{brief.services.map(s => <option key={s}>{s}</option>)}</select></label>
          <label>{brief.field}<textarea required name="project" rows={4} maxLength={1200} placeholder={brief.hint}
            onInput={e => e.currentTarget.setCustomValidity("")} /></label>
          <label>{brief.link} (facultatif)<input type="url" name="listen" maxLength={500} placeholder="https://" /></label>
          {isRecording && <Link href="/ingenieurs-son/tom-a-la-prod/reserver#calendrier"><StudioAction label="Choisir un créneau et demander une session REC →"/></Link>}
          {reservation && <label>Email de réponse<input required name="contact" type="email" autoComplete="email" maxLength={180}/></label>}
          <label>Échéance (facultatif)<input name="deadline" maxLength={100} placeholder="Par exemple, avant ma session de décembre" /></label>
          <button type="submit" className="button button--ink">Relire mon message</button>
          <small>Le brouillon reste sur cette page. Vous choisissez quand l’envoyer.</small>
        </form>
        <p role="status" className={styles.status}>{status}</p>
        {draft && <div className={styles.review}>
          <h3>Votre message à {brief.recipient}</h3>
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
