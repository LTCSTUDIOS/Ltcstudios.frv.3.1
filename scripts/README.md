# Exploitation LTC

## Banque musicale

Node 22.18+ et FFmpeg avec ffprobe. Depuis la racine du dépôt, préparer un seul dossier hors dépôt, sur C, sans originaux privés. Fournir audio.mp3 (15 Mo maximum), cover.webp (1,5 Mo maximum), sans métadonnées personnelles, et track.json. Exemple à compléter avec les vrais crédits et la référence interne de validation.

```json
{
  "id":"artiste-titre-2026",
  "title":"Titre",
  "artist":"Artiste",
  "universes":["skylen","studio"],
  "credits":[{"role":"performance","name":"Artiste"},{"role":"mix","name":"Ingénieur"}],
  "rights":{"streaming":false,"artwork":false,"publicRepository":false,"reference":""}
}
```

Stations acceptées : skylen, seaklone, wolfibeat, studio, rdlo. LTC inclut chaque titre. Rôles possibles : performance, writing, composition, production, recording, mix, mastering, artwork, direction. Vérifier manuellement les droits sur les deux fichiers, y compris leur présence dans un dépôt public, puis renseigner les trois validations. Les justificatifs restent hors dépôt.

1. Lancer `node scripts/radio.mjs "C:\LTC WEB\PREPARATION\titre"` pour contrôler les fichiers sans les importer.
2. Relire le résultat, écouter la version et vérifier la pochette. Relancer avec `--approve EMPREINTE` en remplaçant EMPREINTE par le SHA-256 affiché. Tout changement du catalogue ou du dossier impose une nouvelle validation.
3. Vérifier le diff et les deux nouveaux fichiers. Exécuter `node --test tests/*.mjs` puis `npm run check`. Tester en local avant de soumettre un commit. Aucun envoi automatique.

## Simulation commerciale

`node --test tests/sprint03.mjs` vérifie le modèle hors ligne. Les exemples sont fictifs. Aucun tarif commercial ni pourcentage d’acompte n’est fixé par ces tests.

Avant toute connexion, définir les conditions et produits validés. En sandbox uniquement, préparer une session Checkout par étape, calculer les montants côté serveur en centimes et conserver la référence de commande. Pour chaque notification, vérifier la signature sur le corps brut puis relire la session côté serveur. Exiger le mode test, la devise, le montant, la référence et le paiement effectif. Conserver les identifiants de session de façon transactionnelle et unique. Une redirection ne prouve aucun règlement. Ne livrer qu’après paiement total et validation des droits, au moyen d’un accès privé à durée limitée. Prévoir annulation, remboursement, reprise sur erreur et réconciliation avant ouverture. Aucun endpoint ni moyen de paiement n’est activé ici.
