import Link from "next/link";
import type {Member} from "./access";
import s from "../components/carnet.module.css";

const sections = {
  tom: ["Agenda", "Réservations", "Projets", "Catalogue", "Demandes", "Administration"],
  sky: ["Projets artistiques", "Médias", "Écoutes privées", "Agenda", "Collaborations"],
} as const;

// Presentation only. Never resolve a user or an entitlement from a route or a display name.
export default function Dashboard({member}:{member:Member}) {
  const view=member.dashboard;
  if (view!=="tom" && view!=="sky") return null;
  return <section className={s.journal} aria-label="Tableau de bord">
    <h2>{view==="tom"?"TOM OS":"SKY OS"}</h2>
    {sections[view].map(label=>{
      const note=member.updates?.[label];
      return <article key={label}>
        <h3>{label}</h3>
        <div>
          {typeof note==="string" && note.trim() ? <p>{note}</p> :
            label==="Administration" ? <p>Aucune commande d’administration activée.</p> :
            label.startsWith("Projets") ? <p>{member.project}</p> :
            label==="Écoutes privées" ? <p>Les liens disponibles figurent dans votre fiche projet.</p> :
            <p>Aucune information partagée pour le moment.</p>}
          {label==="Catalogue" && <Link href="/projets">Catalogue public →</Link>}
          {label==="Médias" && <Link href="/artistes/skylen/dvd">Vidéothèque publique →</Link>}
        </div>
      </article>
    })}
  </section>;
}
