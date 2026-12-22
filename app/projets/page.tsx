import Collection from "./Collection";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Catalogue",
  description:
    "Découvrez une sélection de sorties SeaKlone et le catalogue de productions WOLFIBEAT.",
  alternates: { canonical: "/projets" },
};

export default function ProjetsPage() {
  return (
    <>
      <Collection/>
      <section className="archive-note content-section content-section--ink">
        <p className="eyebrow eyebrow--light">Archive ouverte</p>
        <h2>Les œuvres sont la mémoire active de la maison.</h2>
        <p>Les crédits détaillés restent disponibles sur les plateformes de diffusion.</p>
        <p>
          Chaque nouvelle fiche sera ajoutée avec un statut, une année, des
          crédits vérifiés et des liens d’écoute fiables.
        </p>
      </section>
    </>
  );
}
