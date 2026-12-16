# LTC Studios — site officiel

Version `0.1.1` du site public de LTC Studios.

## Positionnement

LTC Studios est une Creative House indépendante dédiée à la création
artistique, à la production musicale et au développement de catalogues.

Le site présente :

- LTC Studios ;
- SeaKlone ;
- WOLFIBEAT ;
- Tom à la Prod ;
- les services et projets sélectionnés ;
- les coordonnées professionnelles.

## Développement

```bash
npm ci
npm run dev
```

## Validation

```bash
npm run check
```

Sur cette branche, Next.js précompile les pages publiques et sert /espace dynamiquement. La production
est déployée automatiquement sur Vercel depuis la branche `main`.

## Prévisualisation digitale 2027

Le portail /espace lit exclusivement deux variables serveur. Réserver leur cible à la branche de prévisualisation. LTC_SESSION_KEY est un secret aléatoire d’au moins 32 caractères. LTC_MEMBERS est une liste JSON de fiches individuelles (id, name, role, project, note, digest et listeningUrl facultatif). Rôles admis : Client, Artiste, Professionnel. Utiliser uniquement des données fictives sur cette preview.

Une invitation individuelle est une clé de 32 octets aléatoires encodée en base64url (43 caractères). Conserver uniquement son empreinte SHA-256 hexadécimale dans digest. Transmettre la clé hors site. La session chiffrée expire après quatre heures. Chaque lecture recoupe la session avec la fiche serveur. Le changement de digest ou le retrait de la fiche prend effet sur les déploiements reconstruits ; un ancien déploiement conserve son ancienne configuration et doit voir son accès retiré avant tout usage réel. La déconnexion retire le cookie local. Les liens [untitled] sont limités aux domaines du service ; leur partage et leur révocation se gèrent aussi chez [untitled].

Le brief studio ouvre un email et un brouillon Google Agenda individuel. Aucun événement n’est créé sur les agendas de l’équipe. Les PDF sont des ressources publiques. Les guides payants sont au stade éditorial.

Retour arrière : utiliser la preview du commit 12b8187 sur work/continuite-studio-residences. La version publique suit main.

### Réservations

La page /reserver propose une demande par email à confirmer par Tom. Pour ouvrir la prise de rendez-vous directe, renseigner LTC_STUDIO_BOOKING_URL avec le lien public du planning Google Agenda approuvé, puis reconstruire la preview. Les durées, disponibilités et confirmations sont gérées dans ce planning. Un lien absent ou invalide conserve le parcours assisté. La page /booking#scene prépare les propositions de scène en français et anglais pour SeaKlone, Skylen ou le duo.

### Vérification de disponibilité

Sur /reserver, le serveur interroge Google Calendar FreeBusy pour l’intervalle choisi à la relecture. Le navigateur reçoit uniquement un statut. Un chevauchement bloque la proposition. Une panne ou une installation sans identifiants conserve la confirmation manuelle. Cette lecture ne pose aucun verrou de réservation.

Pour activer la lecture en production, partager uniquement l’agenda studio en mode libre/occupé avec le compte de service Google dédié (Calendar API activée). Renseigner ses variables serveur LTC_GOOGLE_STUDIO_CALENDAR_ID, LTC_GOOGLE_SERVICE_EMAIL et LTC_GOOGLE_PRIVATE_KEY dans Vercel, puis redéployer. Garder la clé hors du dépôt et du navigateur.

### LTC Launch (#15), phase 1

The launch forms on Merch, Academy and Club render their existing explicit mail fallback when the new register is off. To test the server register in a dedicated environment with a provisioned PostgreSQL database, apply `scripts/db/launch-interest.sql`. Set server-only `LTC_LAUNCH_DATABASE_URL` using a least-privilege app role (table SELECT and INSERT only; no public/browser grants), and opt in with `LTC_LAUNCH_ENABLED=true`. Leave the flag unset in production. No database or credentials are provisioned by this branch.

The server accepts allowlisted product IDs only, and the database deduplicates normalized email + topic pairs. An optional checkbox records a separate news row; an alert alone is not consent to news. The honeypot and global throughput cap reduce bulk abuse but do not prove mailbox ownership. No outgoing email or purchase is implemented. Before production enablement, validate the database integration with test data, owner-controlled retention/withdrawal and mailbox confirmation before sending automated communications.

Admin operations are intentionally offline in this phase: only an authorized database operator on a private connection may export and delete records. Use a scoped topic/date query for export; verify the requester before deleting their matching normalized email and affected topics (all topics for account-wide deletion). The read-only Founder Control route remains protected and no public endpoint lists contacts. Do not retain or circulate exports unnecessarily. Configure and exercise deletion before rollout. Rollback: unset `LTC_LAUNCH_ENABLED` and redeploy or revert the branch; the mail path does not require the database.
