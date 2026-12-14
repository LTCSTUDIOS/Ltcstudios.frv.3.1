"use client";

import { useState, type FormEvent } from "react";
import { minimumStudioHours, studioPrice, studioRate, validStudioHours } from "../data/studio";
import { site } from "../data/site";
import styles from "./brief.module.css";

import { briefs } from "../data/briefs";

export default function ProjectBrief({ brand, reservation = false }: { brand: keyof typeof briefs; reservation?: boolean }) {
  const brief = briefs[brand];
  const [service,setService]=useState<string>(brief.services[0]);
  const isRecording=brand==="studio"&&(reservation||/enregistrement|prise de voix|prise de son|session au studio/i.test(service))&&!/mixage|mastering|mobile|résidence/i.test(service);
  const [draft, setDraft] = useState<{ subject: string; body: string; calendar?: string } | null>(null);
  const [hours, setHours] = useState(String(minimumStudioHours));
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
    const requested = isRecording ? value("slot") : "";
    const start = requested ? new Date(requested) : null;
    if (start && (!Number.isFinite(start.getTime()) || start.getTime() <= Date.now())) {
      const field = form.elements.namedItem("slot") as HTMLInputElement;
      field.setCustomValidity("Choisissez un créneau dans le futur.");
      field.reportValidity();
      return;
    }
    const duration = Number(hours) * 60;
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const dates = start && stamp(start) + "/" + stamp(new Date(start.getTime() + duration * 60000));
    setDraft({
      calendar: dates ? "https://calendar.google.com/calendar/render?" + new URLSearchParams({
        action: "TEMPLATE", text: "Option studio · à confirmer avec Tom", dates,
      }) : undefined,
      subject: value("service") + " — " + brief.name,
      body: [brief.greeting, value("service"), value("project"),
        value("contact") && "Contact : " + value("contact"),
        start && "Créneau souhaité : " + start.toLocaleString("fr-FR", {timeZone: timezone}) + " (" + timezone + "), " + duration + " min",
        start && "Studio à Gréoux-les-Bains : " + studioRate + " €/h · Total pour la durée souhaitée : " + studioPrice(Number(hours)),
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
          {isRecording && <fieldset><legend>{reservation ? "Créneau souhaité" : "Session au studio à Gréoux-les-Bains (facultatif)"}</legend>
            <label>Date et heure locales<input type="datetime-local" name="slot" required={reservation} onInput={e => e.currentTarget.setCustomValidity("")} /></label>
            <label>Durée souhaitée en heures<input type="number" name="hours" min={minimumStudioHours} step="1"
              required value={hours} onChange={e => setHours(e.target.value)}/></label>
            <p aria-live="polite">{validStudioHours(Number(hours)) ? studioPrice(Number(hours)) + " pour " + hours.replace(".", ",") + " h au studio" : "Choisissez au moins 2 heures, par heures entières."}</p>
            <small>Votre fuseau est joint à la demande. Tom confirmera la disponibilité par email.</small>
          </fieldset>}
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
            {draft.calendar && <a href={draft.calendar} target="_blank" rel="noreferrer">Garder une option dans mon Google Agenda ↗</a>}
            <button type="button" onClick={copy}>Copier le message</button>
          </div>
        </div>}
      </div>
    </section>
  );
}
