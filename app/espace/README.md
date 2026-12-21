# Mon espace — badge d’équipage

Le badge et le raccourci sont facultatifs et disponibles avant connexion. Les profils de ce navigateur partagent la préférence, y compris après déconnexion. « Retirer mon badge » efface le choix. Le navigateur enregistre uniquement une valeur de la liste publique dans `ltc.crew.v1`. Si le stockage est bloqué, la sélection reste sur la page. Aucune transmission du choix à une API, aucun avantage financier ou droit supplémentaire.

Une synchronisation future nécessiterait une préférence nullable séparée des rôles. Sous /espace, identifier le membre par sa session serveur et vérifier l’origine et la protection CSRF pour chaque écriture. Valider la valeur selon la liste publique, limiter lecture et modification au titulaire et permettre la suppression. Demander une confirmation avant de copier un choix local dans le compte. Ne jamais accepter d’identifiant du client pour ce rattachement.

Après npm run build, lancer python tests/browser/crew.py dans un environnement de test isolé sans configuration de production. Les comptes éphémères utilisent un serveur de boucle locale. La prévisualisation distante sert à vérifier la vue visiteur seulement.
