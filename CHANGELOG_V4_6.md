# Optimize V4.6 — Refonte esthétique, événements mensuels et prestige

## Nouveautés

- Catalogue porté à plus de 80 thèmes, avec 141 références thématiques incluant les éditions mensuelles.
- 60 événements mensuels programmés de janvier 2026 à décembre 2030.
- Un thème différent pour un même mois selon l’année.
- Nouvelle page Profil > Rôles.
- Rôle Administrateur local activable par code personnel.
- Nouvelle page Profil > Prestige.
- Prestige volontaire à partir du niveau 100.
- Paliers de récompenses Prestige : Secret, Ancestral, Mythique, Céleste et Temporaire.

## Collection et raretés

- 12 raretés : Commun, Peu commun, Rare, Épique, Légendaire, Mythique, Secret, Ancestral, Transcendant, Céleste, Temporaire et Administrateur.
- Séparation entre rareté, origine et disponibilité.
- Origines prévues : standard, mensuel, saisonnier, événement, prestige, secret et administrateur.
- 3 thèmes, 3 titres, 3 animations, 3 compagnons et 3 cartes Administrateur.
- Les objets Admin sont exclus de la boutique et du gacha normal.

## Améliorations visuelles

- Les nouveaux thèmes pilotent le fond, les surfaces, les boutons, les cartes, les bordures, les jauges et les accents.
- Motifs d’arrière-plan légers selon l’univers : particules, grilles, neige, feuilles, code, bulles et autres ambiances.
- Barre supérieure et éléments interactifs harmonisés avec le thème.
- Cartes de collection plus réactives, avec effets de survol et état équipé plus visible.
- Ondes de clic aquatiques retravaillées en trois cercles rapides.
- L’effet précédent est supprimé dès un nouveau clic, afin d’éviter les animations persistantes.
- Respect du réglage système « réduire les animations ».

## Équilibrage

- Progression XP accélérée sur les tâches, objectifs, devoirs, projets, journal, compétences et idées.
- Taille d’un niveau réduite de 90 à 72 XP de progression calculée.
- Boost global plafonné à 70 %.
- Échelle des boosts enrichie jusqu’aux raretés Administrateur.
- Boutique protégée contre les objets à prix nul.

## Compatibilité et sécurité locale

- La clé de stockage V4.5 est conservée afin de retrouver automatiquement les données sur la même adresse.
- Les sauvegardes V4.4, V4.5 et les anciens exports Supabase restent importables.
- Aucune donnée personnelle ni sauvegarde utilisateur n’est incluse dans le ZIP.
- Le code Administrateur n’est pas stocké en clair dans l’application ; seul son hash est présent.
- Une application locale reste inspectable : ce système protège l’usage normal, mais ne remplace pas une authentification serveur.

## Points à tester

- Import de la sauvegarde la plus récente.
- Récupération de l’événement mensuel actif.
- Affichage et équipement des nouveaux thèmes.
- Activation du rôle Administrateur.
- Présence des objets Admin dans la collection après activation.
- Affichage du Prestige et verrouillage avant le niveau 100.
- Fluidité des effets sur ordinateur et téléphone.
