# LTC · Next Level / The Other World

Base réconciliée le 16 décembre 2026 avec 6df9e96. Les fonctions de MY RADIO, du contrôle fondateur, de l’Academy, les crédits et les alertes restent sur cette base. Les rôles, la connexion et les secrets sont gérés séparément.

## Parcours

- Depuis SeaKlone et SKYLEN, choisir un service, ouvrir le menu de la carte, consulter la fiche ou marquer un favori. Les préférences du navigateur restent communes avec Mon espace. Les favoris des œuvres sont distincts des favoris de titres radio pour ne pas intégrer une source externe dans MY RADIO. Aucun partage d’abonnement.
- Pour poursuivre un film ou un lecteur officiel, ouvrir POCKET et choisir Mini-lecteur avant de changer de page. La même instance est déplacée si le navigateur prend en charge Element.moveBefore. Un rechargement complet ferme les lecteurs. Les commandes et la durée de lecture dépendent du fournisseur. Le volume mémorisé concerne la radio.
- La fissure utilise les enveloppes stéréo des enregistrements publics. Cliquer sur le signe + dans POCKET pour rejoindre le LAB. Effets visuels permet de la figer. Le mouvement réduit est prioritaire.
- La page /booking permet une affiche solo ou collective. Les pages artistes proposent leur artiste principal. Une demande nécessite toujours un envoi par le visiteur.
- /radio/laboratory est vide. Le modèle garde séparés retrait, droits de diffusion, statut, accès et statistiques agrégées. Aucun stockage de retours, aucune collecte et aucun classement actif.

## Prochain sprint média

Le dépôt est public. Préparer séparément des copies d’écoute, images, clips et sous-titres avec identifiants stables, version, date, ayants droit, crédits, territoires et autorisations pour chaque usage. Garder les justificatifs, maquettes privées et originaux hors Git. Ne pas importer de contenu réservé aux membres dans public ou dans le code client. Un retrait ne supprime pas l’historique Git. Les contenus révocables nécessitent un stockage privé et un service de diffusion contrôlé.

Vérifier la correspondance exacte du titre et de la version avant de lier radioId au catalogue. Conserver les liens officiels par service. Actualiser app/data/rooms.ts, app/data/catalog.ts et app/data/artwork.json uniquement sur validation. Pour les fichiers radio, suivre scripts/README.md puis exécuter node scripts/studio-levels.mjs. Le script ne lit que les fichiers du catalogue public. Le contrat préparatoire des éditions et du LAB est dans app/data/media-bank.ts.

Tester avec npm run lint, node --test tests/*.mjs tests/unit/*.mjs et npm run build. Vérifier manuellement la bascule des lecteurs et les accès individuels. Restent à valider sur appareils physiques les lecteurs tiers, les gestes tactiles, les abonnements éventuels et les parcours assistés. Aucun paiement à activer.

