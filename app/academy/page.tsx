import Link from "next/link";
import s from "../components/carnet.module.css";

export const metadata = { title: "LTC Academy · Préparer ses pistes", alternates: { canonical: "/academy" } };
export default function Academy(){
  return <>
    <section className={s.cover}><div><p>LTC Academy · Ressource gratuite</p><h1>Avant le mix.</h1>
    <p>Un guide de préparation pour transmettre une session que l’ingénieur du son pourra ouvrir, recaler et écouter dans un autre logiciel.</p>
    <a className="button button--paper" href="/academy/avant-le-mix.pdf" download>Télécharger la fiche PDF</a></div>
    <aside><h2>Ateliers & guides</h2><p>Les guides approfondis sur le mix et l’écriture rap sont en préparation. La première fiche est accessible librement.</p>
    <Link href="/espace-studio">Préparer ma fiche de session →</Link></aside></section>
    <section className={s.journal}>{[
      ["Conserver l’intention","Exportez une écoute témoin du morceau tel que vous l’entendez. Repérez un passage dont l’équilibre, la texture ou le placement de voix doit guider le mix."],
      ["Aligner les pistes","Exportez chaque piste à partir du même point de départ, à la fréquence du projet. Gardez les silences initiaux et laissez finir les queues de réverbération."],
      ["Identifier les prises","Nommez clairement lead, doubles, adlibs et instruments. Si un effet fait partie de l’interprétation, fournissez la voix avec cet effet ainsi qu’une version sèche disponible."],
      ["Vérifier la livraison","Réimportez les fichiers dans une session vide. Écoutez le début et la fin, vérifiez l’alignement avec le témoin et joignez le tempo ainsi que vos priorités de mix."]
    ].map(([title,body])=><article key={title}><h2>{title}</h2><p>{body}</p></article>)}</section>
  </>;
}
