import {beforeMix,collections,published} from "../data/academy";
import LaunchInterest from "../components/LaunchInterest";
import Link from "next/link";
import s from "../components/carnet.module.css";
import {schools} from "../components/AcademySchool";

export const metadata = { title: "LTC Academy · Apprendre, pratiquer, créer", alternates: { canonical: "/academy" } };
export default function Academy(){
  return <>
    <section className={s.cover}><div><p>LTC Academy · Independent creative education</p><h1>Apprendre. Pratiquer. Créer.</h1>
    <p>{beforeMix.summary}</p>
    <p>{beforeMix.title} · PDF gratuit · {beforeMix.pages} page · FR · v{beforeMix.version}</p>
    <a className="button button--paper" href={beforeMix.file} target="_blank" rel="noopener noreferrer">Aperçu du PDF ↗</a>
    <a className="button button--paper" href={beforeMix.file} download>Télécharger la fiche PDF</a></div>
    <aside><h2>Ateliers & guides</h2><p>Les guides approfondis sur le mix et l’écriture rap sont en préparation. La première fiche est accessible librement.</p>
    <Link href="/espace-studio">Préparer ma fiche de session →</Link><LaunchInterest topicId="academy-guides" topic="Nouveaux PDF et guides LTC Academy"/></aside></section>
    <section className="content-section"><div className="brand-grid">{schools.map(school=><article className="brand-card" key={school.id} id={school.id}><p className="eyebrow">LTC / LEARNING</p><h2>{school.name}</h2><p>{school.intro}</p><ul>{school.modules.map(([title,status])=><li key={title}>{title} · {status}</li>)}</ul>{(school.id==="talp"||school.id==="wolf")&&<Link className="button button--ink" href={school.href}>Entrer dans l’Academy →</Link>}</article>)}</div></section><section className={s.journal}><h2>Sommaire · {beforeMix.title}</h2>{beforeMix.chapters.map(([title,body])=><article key={title}><h2>{title}</h2><p>{body}</p></article>)}</section>
    <section className={s.journal}><h2>Collections</h2>
      {Object.entries(collections).map(([id,title])=>{
        const items=published.filter(item=>item.collection===id);
        return <article key={id}><h3>{title}</h3><div>{items.length?items.map(item=>
          <p key={item.id}><a href={item.file} target="_blank" rel="noopener noreferrer">{item.title} · v{item.version} ↗</a></p>
        ):<p>Collection prévue · Aucun PDF publié</p>}</div></article>;
      })}
    </section>
  </>;
}
