import type { Metadata } from "next";
import Link from "next/link";
import SessionSheet from "./SessionSheet";
import styles from "../components/carnet.module.css";

export const metadata: Metadata = {
  title: "Espace studio — Tom à la Prod",
  description: "Préparez une prise de voix, un mix ou un mastering avec Tom.",
  alternates: { canonical: "/espace-studio" },
  robots: { index: false, follow: false },
};
export default function StudioPortal() {
  return <>
    <section className={styles.cover}><div><p>Tom à la Prod · Préparation</p><h1>Votre espace studio.</h1>
      <p>Préparez votre morceau avant le premier échange avec Tom.</p>
      <a href="#fiche">Préparer ma fiche ↓</a><p><Link href="/espace">Accéder à mon projet privé →</Link></p></div>
      <aside><h2>Demander une session</h2><p>Présentez votre projet et vos disponibilités dans le brief. Tom confirme personnellement le périmètre et le créneau.</p>
      <Link href="/marques/tom-a-la-prod#brief">Ouvrir le brief studio →</Link></aside>
    </section><SessionSheet />
  </>;
}
