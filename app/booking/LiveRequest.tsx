"use client";
import { useState, type FocusEvent, type FormEvent } from "react";
import Link from "next/link";
import { site } from "../data/site";
import s from "../components/brief.module.css";

// Let the browser finish its own focus scroll before checking the fixed controls.
function revealField(event: FocusEvent<HTMLFormElement>) {
  const field = event.target;
  if (!window.matchMedia("(max-width: 600px)").matches) return;
  requestAnimationFrame(() => {
    if (document.activeElement !== field) return;
    const dock = document.querySelector('.radio-dock[data-skin="seaklone"] .pocket-strip');
    if (!dock?.getClientRects().length) return;
    const rect = field.getBoundingClientRect();
    const orbit = document.querySelector('.universe-controller[data-controller="seaklone"] summary');
    const covered = [dock, orbit].some(control => {
      if (!control) return false;
      const box = control.getBoundingClientRect();
      return box.width && box.height && rect.right > box.left && rect.left < box.right
        && rect.bottom > box.top && rect.top < box.bottom;
    });
    if (covered) field.scrollIntoView({block:"center", behavior:"instant"});
  });
}

export default function LiveRequest({artist,duo=false}: {artist:string;duo?:boolean}) {
  const [primary,setPrimary]=useState(artist);
  const [guest,setGuest]=useState(duo);
  const names=["SeaKlone","Skylen"];
  const second=names.find(n=>n!==primary);
  const roster=[primary,guest?second:""].filter(Boolean);
  const [draft,setDraft] = useState<{subject:string; body:string}>();
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key:string) => String(data.get(key) ?? "").trim();
    setDraft({
      subject: [roster.join(" × "), value("format"), value("place"), value("date")].filter(Boolean).join(" · "),
      body: [
        "Artiste principal — " + value("artist"), guest?"Avec — "+second:"", value("format"),
        "Lieu / Venue: " + value("place"), "Date: " + (value("date") || "À discuter / To discuss"),
        value("details"), "Contact: " + value("contact"),
      ].filter(Boolean).join("\n\n"),
    });
  }
  return <section id="scene" className={`content-section ${s.brief}`} aria-labelledby="live-title">
    <div><p className="eyebrow">LTC Studios · Live booking</p><h2 id="live-title">Proposer une date.</h2>
      <p>Choisissez l’artiste et présentez votre événement. LTC transmet la proposition pour validation avec les artistes concernés.</p>
      <p lang="en">Select an artist and tell us about your event. The artists will confirm availability and terms after reviewing your proposal.</p>
      <div aria-live="polite">
      {roster.includes("SeaKlone")&&<p><Link href="/artistes/seaklone/sorties">SeaKlone · Références</Link><br/><a href="/press/SeaKlone-FR-EN.pdf" download>Dossier de presse SeaKlone · FR / EN ↓</a></p>}
      {roster.includes("Skylen")&&<p><Link href="/artistes/skylen/sorties">SKYLEN. · Références</Link><br/>Dossier photo en attente de validation.</p>}
      </div>
      <a className={s.email} href={"mailto:" + site.email}>{site.email}</a></div>
    <div><form className={s.form} onFocus={revealField} onSubmit={prepare} onChange={()=>setDraft(undefined)}>
      <label>Artiste principal / Main artist<select required name="artist" value={primary} onChange={e=>{setPrimary(e.target.value);setGuest(false)}}>
        <option value="">Choisir un artiste</option>{names.map(n=><option key={n}>{n}</option>)}</select></label>
      {primary&&<label>Formation<select name="formation" value={guest?"group":"solo"} onChange={e=>setGuest(e.target.value==="group")}><option value="solo">{primary} · Solo</option><option value="group">{primary} × {second}</option></select></label>}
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
