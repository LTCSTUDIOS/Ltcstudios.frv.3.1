import LaunchInterest from "../components/LaunchInterest";
import Link from "next/link";
import s from "../components/carnet.module.css";
import {schools} from "../components/AcademySchool";

export const metadata = { title: "LTC Academy · Apprendre, pratiquer, créer", alternates: { canonical: "/academy" } };
export default function Academy(){
  return <>
    <section className={s.cover}><div><p>LTC Academy · Independent creative education</p><h1>Apprendre. Pratiquer. Créer.</h1>
    <p>Un guide de préparation pour transmettre une session que l’ingénieur du son pourra ouvrir, recaler et écouter dans un autre logiciel.</p>
    <a className="button button--paper" href="/academy/avant-le-mix.pdf" download>Télécharger la fiche PDF</a></div>
    <aside><h2>Ateliers & guides</h2><p>Les guides approfondis sur le mix et l’écriture rap sont en préparation. La première fiche est accessible librement.</p>
    <Link href="/espace-studio">Préparer ma fiche de session →</Link><LaunchInterest topicId="academy-guides" topic="Nouveaux PDF et guides LTC Academy"/></aside></section>
    <section className="content-section"><div className="brand-grid">{schools.map(school=><article className="brand-card" key={school.id} id={school.id}><p className="eyebrow">LTC / LEARNING</p><h2>{school.name}</h2><p>{school.intro}</p><ul>{school.modules.map(([title,status])=><li key={title}>{title} · {status}</li>)}</ul>{(school.id==="talp"||school.id==="wolf")&&<Link className="button button--ink" href={school.href}>Entrer dans l’Academy →</Link>}</article>)}</div></section><section className={s.journal}><h2>Première leçon · Avant le mix</h2>{[
      ["Conserver l’intention","Exportez une écoute témoin du morceau tel que vous l’entendez. Repérez un passage dont l’équilibre, la texture ou le placement de voix doit guider le mix."],
      ["Aligner les pistes","Exportez chaque piste à partir du même point de départ, à la fréquence du projet. Gardez les silences initiaux et laissez finir les queues de réverbération."],
      ["Identifier les prises","Nommez clairement lead, doubles, adlibs et instruments. Si un effet fait partie de l’interprétation, fournissez la voix avec cet effet ainsi qu’une version sèche disponible."],
      ["Vérifier la livraison","Réimportez les fichiers dans une session vide. Écoutez le début et la fin, vérifiez l’alignement avec le témoin et joignez le tempo ainsi que vos priorités de mix."]
    ].map(([title,body])=><article key={title}><h2>{title}</h2><p>{body}</p></article>)}</section>
  </>;
}
