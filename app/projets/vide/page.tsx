import type { Metadata } from "next";
import Link from "next/link";
import MusicHero from "../../components/MusicHero";
import { projects } from "../../data/site";
import styles from "../../components/carnet.module.css";
const record = projects.find(project => project.owner === "SeaKlone" && project.title === "VIDE")!;
export const metadata: Metadata = {
  title: "VIDE — SeaKlone × Prymus", description: record.description,
  alternates: { canonical: "/projets/vide" },
  openGraph: { title: "VIDE — SeaKlone × Prymus", description: record.description, url: "/projets/vide", images: record.cover ? [record.cover.src] : [] },
};
export default function Vide() {
  return <><MusicHero name={record.title} role="SeaKlone × Prymus · EP" introduction={record.description} cover={record.cover} caption="15 juillet 2026">
    {record.links.map(link=><a target="_blank" rel="noopener noreferrer" href={link.href} key={link.href}>{link.label} ↗</a>)}
  </MusicHero><section className={styles.journal}><h2>Les crédits du disque.</h2><p>{record.details?.join(" · ")}</p>
    <Link href="/artistes/seaklone#discographie">Retrouver la discographie de SeaKlone →</Link></section></>;
}
