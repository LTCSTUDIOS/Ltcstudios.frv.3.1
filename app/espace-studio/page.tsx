import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Espace studio — Tom à la Prod",
  robots: { index: false, follow: false },
};

export default function StudioPortal() {
  return (
    <main className="content-section">
      <p className="eyebrow">Tom à la Prod · Portail studio</p>
      <h1>Votre espace studio</h1>
      <p>Le portail de suivi des sessions est en préparation. Aucun compte ni planning privé n’est encore accessible ici.</p>
      <section aria-labelledby="client">
        <h2 id="client">Espace client</h2>
        <p>À terme : retrouver vos rendez-vous, suivre vos demandes et préparer vos sessions.</p>
        <Link className="button button--ink" href="/marques/tom-a-la-prod#brief">Préparer une demande de session</Link>
      </section>
      <section aria-labelledby="pro">
        <h2 id="pro">Espace professionnel</h2>
        <p>À terme : gérer les disponibilités, les confirmations et le planning studio dans un espace réservé.</p>
        <p>Connexion professionnelle non activée.</p>
      </section>
      <Link href="/marques/tom-a-la-prod">Retour à Tom à la Prod</Link>
    </main>
  );
}
