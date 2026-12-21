import Crew from "./Crew";
import ui from "./space.module.css";
import ClientRequest from "./ClientRequest";
import MusicPreferences from "../components/MusicPreferences";
import Dashboard from "./Dashboard";
import Link from "next/link";
import { available, currentMember, listeningLink } from "./access";
import { signIn, signOut } from "./actions";
import { upcomingSessions } from "./member-model";
import styles from "../components/carnet.module.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "Mon espace", alternates: { canonical: "/espace" }, robots: { index: false, follow: false } };

function sessionClock(){return Date.now()}
export default async function MemberSpace({searchParams}: {searchParams: Promise<{acces?: string}>}) {
  const member = await currentMember();
  const url = listeningLink(member?.listeningUrl);
  return <><section className={styles.cover+" "+ui.hero}>
    <div><p className={ui.label}>LTC Studios · Espace personnel</p><h1>{member ? member.name : "Mon espace."}</h1>
      <p>{member ? member.role : "Votre invitation donne accès au suivi de votre projet, à vos écoutes et à vos sessions."}</p>
      <nav aria-label="Mes raccourcis" className={ui.links}>
        <a href="#sessions">{member?"Mes sessions":"Sessions"}</a>
        <a href="#equipage">Équipage</a>
        <a href="#music-preferences-heading">Ma musique</a>
        {member?.dashboard && <a href="#console">Tableau de bord</a>}
      </nav></div>
    <aside>{member ? <>
      <h2>{member.project}</h2><p>{member.note}</p>
      {url && <p><a href={url} rel="noreferrer" target="_blank">Écouter sur [untitled] ↗</a></p>}
      <form action={signOut}><button className="button button--paper">Se déconnecter</button></form>
    </> : <>
      <h2>Accès sur invitation</h2>
      {available() ? <form action={signIn} className={styles.inputs}>
        <label>Clé personnelle fournie par le studio<input name="invitation" type="password" autoComplete="current-password" required maxLength={100}/></label>
        {(await searchParams).acces === "refuse" && <p role="alert">Clé non reconnue. Vérifiez la clé transmise par le studio.</p>}
        <button className="button button--paper">Ouvrir mon espace</button>
      </form> : <p>Les invitations sont fermées sur cette version.</p>}
      <ClientRequest/>
      <Link href="/espace-studio">Préparer une session sans compte →</Link>
    </>}
    <Link href="/contact">Contacter le studio →</Link></aside>
  </section>
  <section id="sessions" className={styles.journal+" "+ui.agenda} aria-labelledby="sessions-heading" style={{scrollMarginTop:"7rem"}}>
    <h2 id="sessions-heading">{member?"Mes prochaines sessions.":"Préparer ma session."}</h2>
    {member ? <>
      {(() => {
        const upcoming = upcomingSessions(member, sessionClock());
        return upcoming.length ? upcoming.map(s=><article key={s.id}>
          <h3>{s.title}</h3>
          <p><time dateTime={s.startsAt}>{new Intl.DateTimeFormat("fr-FR",{dateStyle:"full",timeStyle:"short",timeZone:"Europe/Paris"}).format(new Date(s.startsAt))}</time> · Heure de Paris</p>
          <p>{s.place}</p>
          <p>{s.status==="confirmed"?"Session confirmée":"Demande en attente de confirmation"}</p>
        </article>) : <p>Aucune prochaine session renseignée dans votre espace.</p>;
      })()}
      <p>Les demandes envoyées au studio apparaissent ici après leur enregistrement par LTC. Cet espace n’est pas encore synchronisé automatiquement avec l’agenda.</p>
    </> : <p>Connectez-vous avec votre invitation personnelle pour consulter uniquement vos propres sessions.</p>}
    <Link href="/ingenieurs-son/tom-a-la-prod/reserver">Demander une nouvelle session →</Link>
  </section>
  {member && <Dashboard member={member}/>}
  <Crew/>
  <MusicPreferences/></>;
}
