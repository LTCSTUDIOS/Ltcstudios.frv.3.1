# Transmission LTC Web

## P0 · Sécurité de diffusion

Départ vérifié sur main et www.ltcstudios.fr après #23, commit 0ae0704e31e42bee1d0f82aa2989d43519ab4971, Vercel dpl_FvoRS8yL4MvHUNwqrg4hqcZhWxT9. #18 et #20 déjà intégrées. PR #1 et modifications locales de planning laissées séparées. Voir AGENTS.md pour le cycle de publication.

CRIMES retiré. Sabes et WALKIN IN THE VALLEY suspendus en attendant la preuve de diffusion, sans décision artistique. Copies binaires vérifiées hors site, sources inchangées. Fichiers, entrées et visualisations retirés du déploiement. La suppression sur main ne purge ni l’historique Git public ni les anciens déploiements, caches et copies. Pour les futurs originaux privés, stockage hors Git et hors public, contrôle serveur avant tout envoi. Ne jamais déposer un master privé dans une preview.

Audit des 27 MP3 initiaux par décodage FFmpeg avec arrêt sur erreur, empreintes Chromaprint complètes et mesure EBU R128. Aucun échec ou doublon exact d’empreinte. Durées de 131 à 274 s. Aucune fin tronquée démontrée. La durée ne certifie pas une version finale. De −23,6 à −10,2 LUFS intégrés. Pics vrais positifs à contrôler à l’écoute sur L0G1QU3 (+2,7 dBTP), BIG BO, TIMELESS, NO WAY, ESSENCIA et POLIES MOI. Aucune normalisation écrite. TOI est bien le MP3 MAP V2 validé (135 s, empreinte dans tests/audio.mjs), malgré sa balise SABES erronée. Lecture à la demande sur deux fiches, hors antenne. Les autres radio MP3 n’ont pas de titre ID3 exploitable. Les crédits affichés restent la référence de travail. Confirmer les rôles détaillés manquants et le stade des autres versions avant de les qualifier de master, rough, extrait ou essai.

Vérifications reproductibles depuis la racine

- node --experimental-strip-types --test --test-isolation=none tests/*.mjs tests/unit/*.mjs
- npm run check
- Tester le lecteur, les deux fiches, les favoris et les URL retirées. Contrôler le SHA Vercel associé au domaine après fusion.

Rollback par PR inverse du lot avec les mêmes contrôles. Pour P0 conserver le retrait des fichiers et des références même en cas de régression. Ne pas réactiver une ancienne version contenant ces titres sans autorisation.

## P1 · Programmation

P0 publié par #24, f738e279c58f7aed360078af5cc27d00854b0c56, dpl_GD6tYuoZXMstpghPsCy2PHw7bBHt. Preview et domaine contrôlés. Les anciennes URL renvoient le HTML 404, y compris en lecture partielle. TOI lu sur les deux fiches à 390 et 1440 px en production. Ce déploiement est le point de retour de P1.

app/data/rotation.ts contient les décisions de programmation, le poids et la cadence. Les 23 entrées du catalogue public restant sont retenues, avec un poids initial de 2 pour les anciennes priorités et 1 pour les autres. Poids 0 pour une écoute à la demande uniquement. Une entrée absente du registre est rejetée. LABORATORY reste soumis à la validation séparée et aux droits de media-bank.ts. Tout retrait exige également de sortir le fichier de public et du manifeste. Aucun changement de droits via le navigateur.

Fenêtres UTC de 3 h, prochaine heure affichée dans le fuseau de l’auditeur. La synchronisation suppose une horloge système correcte. Au plus cinq titres. Les créneaux impairs évitent les deux créneaux pairs voisins. Les petits catalogues alternent deux groupes séparés. Le transport conserve l’index du morceau chargé. MY RADIO garde l’ordre personnel.

26 tests dont 250 transitions par station et contrôle de la pondération, npm run check et Chromium à 390, 768 et 1440 px. Relancer python tests/radio-browser.py après le build avec Playwright et Chromium installés. Horloge simulée pendant la lecture, passage au nouveau programme après la fin, favoris filtrés, navigation LAB sans interruption. Retour par annulation de la PR P1 ou restauration du déploiement P0.

## P2 · Academy et pilotage

P1 publié par #25, ab810cb0bc3f33e5b30b4b77c99eea4153313106, dpl_8Xdc7ECuDrHj1RTZ4pQypV6Jdpf7. Rotation et fin de piste contrôlées sur www aux trois formats après adaptation du test à la latence réseau. Retour P2 par restauration de ce déploiement ou PR inverse.

Pour ajouter une fiche, reprendre le modèle Resource de app/data/academy.ts. Renseigner auteur et droits dans le document validé, identifiant stable, collection, version, langue, nombre de pages, résumé et chapitres. Ajouter à resources. Réserver public/academy aux PDF gratuits autorisés. Pour une révision, incrémenter la version, utiliser une URL distincte et archiver le précédent hors du site. Vérifier le fichier et son sommaire. Les six collections sont prévues, seule Avant le mix est publiée. La démo Écouter un mix reste générée derrière le contrôle de commande, absente du catalogue gratuit et désactivée en production.

Founder Control vérifie la session et le rôle sur le serveur avant d’afficher les indicateurs de configuration. Le simulateur ne sauvegarde rien. Reporter les réglages validés dans policy et les poids dans register, puis passer par le cycle Git. Un poids nul conserve la disponibilité à la demande.

27 tests et build réussis. Comptes factices, simulation et réinitialisation des réglages, refus hors fondateur, téléchargement réel du PDF gratuit sur trois formats. Test à 390 px avec PostgreSQL local et prestataires simulés, annulation et signature invalide refusées, répétitions concurrentes, un accès et une notification, expiration vérifiée. Aucune vente, transaction Stripe ou livraison mail externe.

## Fallback ChatGPT · TOI sur les deux antennes

P2 : PR #26 ouverte puis fusionnée après contrôle du rapport Codex, du diff, de la garde fondateur et de la preview READY. Base b3a04b0. Autorisation explicite de Tom : ajouter le MP3 MAP V2 déjà publié à CYCLONE RADIO et TALP RADIO. Même URL et empreinte, aucune modification du gain ou du fichier. Statut unreleased maintenu ; dérogation de programmation limitée à cette version et ces deux stations, et favoris personnels. Pas de LAB ni de radio générale. Ne pas réintroduire CRIMES, Sabes ou WALKIN IN THE VALLEY. Tests adaptés et à exécuter avant fusion. Les autres priorités restent analytics réels, immersion WOLFIBEAT et personnalisation facultative ; reprendre depuis main et les PR ouvertes, sans refaire P0–P2.
