"use client";
import { useState, type FormEvent } from "react";
import { site } from "../data/site";
import s from "../components/brief.module.css";

export default function LiveRequest({artist}: {artist:string}) {
  const [draft,setDraft] = useState<{subject:string; body:string}>();
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key:string) => String(data.get(key) ?? "").trim();
    setDraft({
      subject: [value("artist"), value("format"), value("place"), value("date")].filter(Boolean).join(" · "),
      body: [
        "Booking — " + value("artist"), value("format"),
        "Lieu / Venue: " + value("place"), "Date: " + (value("date") || "À discuter / To discuss"),
        value("details"), "Contact: " + value("contact"),
      ].filter(Boolean).join("\n\n"),
    });
  }
  return <section id="scene" className={`content-section ${s.brief}`} aria-labelledby="live-title">
    <div><p className="eyebrow">LTC Studios · Live booking</p><h2 id="live-title">Proposer une date.</h2>
      <p>Choisissez l’artiste et présentez votre événement. LTC transmet la proposition pour validation avec les artistes concernés.</p>
      <p lang="en">Select an artist and tell us about your event. The artists will confirm availability and terms after reviewing your proposal.</p>
      <a className={s.email} href={"mailto:" + site.email}>{site.email}</a></div>
    <div><form className={s.form} onSubmit={prepare} onChange={()=>setDraft(undefined)}>
      <label>Artiste / Artist<select name="artist" defaultValue={artist}><option>SeaKlone</option><option>Skylen</option><option>SeaKlone × Skylen</option></select></label>
      <label>Format<select name="format"><option>Concert</option><option>Showcase</option><option>Live filmé / Filmed session</option></select></label>
      <label>Salle, ville, pays / Venue, city, country<input required name="place" maxLength={150}/></label>
      <label>Date envisagée / Proposed date<input type="date" name="date"/></label>
      <label>Jauge, durée, budget, régie / Capacity, set length, offer, tech<textarea name="details" rows={3} maxLength={800}/></label>
      <label>Email de contact / Contact email<input name="contact" autoComplete="email" type="email" required maxLength={180}/></label>
      <button className="button button--ink">Relire / Review proposal</button>
    </form>
    {draft && <div className={s.review} aria-live="polite"><h3>{draft.subject}</h3><p className={s.message}>{draft.body}</p>
      <p>Envoyez depuis votre messagerie. / Send from your email app.</p>
      <a className="button button--ink" href={"mailto:"+site.email+"?"+new URLSearchParams({subject:draft.subject,body:draft.body}).toString().replaceAll("+","%20")}>Ouvrir mon email / Open email</a>
    </div>}</div>
  </section>;
}
