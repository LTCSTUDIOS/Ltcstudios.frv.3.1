import type { Metadata } from "next";
import { PageHero } from "../components/Elements";
import { site } from "../data/site";

export const metadata: Metadata = {
  title: "Confidentialité",
  description:
    "Politique de confidentialité de la version actuelle du site LTC Studios.",
  alternates: { canonical: "/confidentialite" },
};

export default function ConfidentialitePage() {
  return (
    <>
      <PageHero
        index="L02"
        eyebrow="Informations"
        title="Confidentialité"
        introduction="Informations sur les demandes de prestations, les accès privés et les services tiers."
      />

      <section className="legal-content content-section">
        <article>
          <h2>Données collectées par le site</h2>
          <p>
            Les briefs publics se préparent dans votre navigateur. L’espace sur invitation utilise une clé personnelle et un cookie de session de quatre heures pour afficher le suivi associé. La déconnexion retire le cookie du navigateur. Si vous ouvrez le brouillon Gmail ou l’invitation Google Agenda, le nom, l’email, le créneau et la note saisis sont transmis à Google pour préparer votre demande. L’envoi au studio se fait dans votre agenda ou votre messagerie. Les écoutes externes s’ouvrent à votre demande.
          </p>
        </article>

        <article>
          <h2>Contact par email</h2>
          <p>
            Les boutons de contact ouvrent votre logiciel de messagerie. Si vous
            écrivez à <a href={`mailto:${site.email}`}>{site.email}</a>, les
            informations transmises sont utilisées uniquement pour comprendre
            votre demande, vous répondre et assurer le suivi professionnel
            nécessaire.
          </p>
          <p>
            Vous pouvez demander l’accès, la rectification ou la suppression
            des informations que vous avez communiquées en écrivant à la même
            adresse.
          </p>
        </article>

        <article>
          <h2>Alertes de lancement et actualités</h2>
          <p>Lorsqu’un formulaire d’alerte est disponible, votre adresse e-mail, le sujet demandé et la date de votre demande sont conservés pour permettre le suivi de cette alerte. Recevoir les actualités est un choix distinct. Ces données ne sont pas publiées. Pour retirer votre demande ou vous désinscrire, écrivez à <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </article>

        <article>
          <h2>Liens vers des plateformes tierces</h2>
          <p>
            YouTube, Spotify, Apple Music, Instagram et BeatStars appliquent
            leurs propres politiques lorsque vous choisissez de suivre un lien externe ou de lancer un lecteur intégré. L’ouverture du lecteur YouTube transmet des données techniques, notamment votre adresse IP, à YouTube. Un lecteur BeatStars, s’il est activé, relève également de la politique de ce service.
          </p>
        </article>

        <article>
          <h2>Évolution de cette politique</h2>
          <p>
            Cette page sera mise à jour si un nouvel outil de mesure ou
            un autre traitement de données est ajouté. Aucun dispositif de ce
            type ne sera activé silencieusement.
          </p>
        </article>
      </section>
    </>
  );
}
