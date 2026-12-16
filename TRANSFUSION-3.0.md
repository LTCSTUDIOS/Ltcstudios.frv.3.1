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
