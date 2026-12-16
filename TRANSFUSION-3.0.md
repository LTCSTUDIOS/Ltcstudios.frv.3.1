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
