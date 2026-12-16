# LTC Academy · un PDF de démonstration

Page isolée `/academy/pdf-test`. Aucun lien ajouté au catalogue. Le guide gratuit existant reste accessible. Les 3 000 centimes fictifs viennent du test de vente de `tests/sprint03.mjs`. Aucun prix public proposé.

## Préversion de test

La page produit reste visible avec le paiement désactivé si la configuration manque. Le parcours est bloqué sur Vercel Production. Ne fournir aucune valeur réelle dans Git, les journaux ou les variables publiques.

Dans une base PostgreSQL de test isolée, appliquer `scripts/db/academy-pdf-test.sql`. Limiter le compte applicatif au schéma academy_test, à la lecture et insertion des commandes et ventes, et à la mise à jour de notified_at. Configurer uniquement côté serveur sur une preview de confiance.

- ACADEMY_PDF_TEST doit valoir enabled.
- ACADEMY_TEST_ORIGIN contient l’origine HTTPS exacte de la preview sans barre finale.
- ACADEMY_TEST_DATABASE_URL pointe vers la base de test.
- ACADEMY_TEST_STRIPE_KEY doit commencer par sk_test_.
- ACADEMY_TEST_WEBHOOK_SECRET correspond à l’endpoint de test POST /academy/pdf-test/webhook pour checkout.session.completed. Vérifier la joignabilité depuis Stripe sans ouvrir l’ensemble de la preview protégée.
- ACADEMY_TEST_RESEND_KEY doit être réservée aux essais. L’unique destination est delivered@resend.dev, adresse de simulation de Resend. Ne pas configurer le service sans autorisation et vérification des quotas.

La session est créée côté serveur. Un cookie aléatoire HttpOnly par commande lie le navigateur au téléchargement. La base conserve son empreinte. Seul un webhook signé suivi d’une relecture de la session Stripe peut créer une vente. Le lien réutilise le même droit pendant 15 minutes. Un autre navigateur ou la perte du cookie empêche l’accès. Aucun document payant n’est stocké dans public.

La ligne de vente unique sert aussi de file de notification. Un échec retourne 503 pour relance par Stripe. Le verrou PostgreSQL et la clé d’idempotence Resend par commande couvrent les doublons et les réponses perdues. Surveiller les ventes sans notified_at. Au bout de 23 h, vérifier manuellement l’état chez le fournisseur avant toute intervention pour éviter un renvoi hors fenêtre. Une acceptation par le fournisseur ne prouve pas la réception dans une boîte réelle.

## Vérification locale

Installer les dépendances avec npm ci et exécuter npm run build. Lancer `node --experimental-strip-types --test tests/unit/academy.test.mjs`. Le test mobile nécessite Chromium dans /usr/bin/chromium, Python avec Playwright, pdftotext et une base locale vide. Utiliser une nouvelle base par essai, nommée academy_disposable ou academy_disposable suivi d’un trait de soulignement et de chiffres. Faire pointer ACADEMY_TEST_DATABASE_URL vers cette base sur 127.0.0.1. Ne pas utiliser une base partagée.

Depuis la racine, lancer `python tests/academy/mobile.py`, puis sur une deuxième base `LOSE_ACK=1 python tests/academy/mobile.py`. Les ports locaux 3661 et 3662 doivent être libres. Le script ne démarre que le serveur Next et les simulations. PostgreSQL doit déjà fonctionner. Le navigateur intercepte Checkout, les appels Stripe et Resend sont redirigés vers les doubles locaux. Les clés et signatures sont éphémères. Aucune saisie sur le vrai formulaire Stripe, aucun envoi externe.

## Avant une vente réelle

Faire valider produit, droits, prix, fiscalité, CGV, rétractation, remboursements et conservation des données. Tester le véritable Checkout sandbox et la réception des webhooks. Prévoir protection anti-abus, récupération sécurisée du lien, suivi des échecs et destination Tom validée. Toute ouverture réelle nécessite un lot distinct. Pour désactiver le test, retirer le drapeau et redéployer la preview. Conserver les lignes pour réconciliation.
