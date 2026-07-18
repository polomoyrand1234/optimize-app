# Optimize V6 — Jour 1 — Audio V2

## Objectif
Remplacer les boucles musicales V5 trop rigides par des ambiances plus douces, harmoniques, rythmiques et durables, tout en restant 100 % local et sans fichiers audio lourds.

## Modifications
- 10 familles musicales recomposées : Focus, Océan, Feu, Espace, Cyber, Hiver, Nature, Anime, Magie, Sombre.
- Chaque famille possède désormais : progression d'accords, nappe, basse douce, pulsation/mélodie légère et texture discrète.
- Abandon du séquençage « une note à la fois » au profit de mesures harmoniques de 4 temps.
- Fondus d'entrée et de sortie plus longs et plus naturels.
- Changement de thème avec extinction des anciennes voix et redémarrage propre de la nouvelle ambiance.
- Volumes musicaux abaissés à la source et compresseur adouci pour réduire l'agressivité.
- Les sons de clic V5 validés sont conservés.
- Le bouton « Tester l'ambiance musicale » utilise directement le nouveau moteur Audio V2.
- Gestion améliorée du retour d'onglet et de l'autorisation audio navigateur.
- Cache Service Worker versionné pour éviter de conserver l'ancien moteur audio.

## Architecture
Aucun MP3 ni contenu protégé ajouté. L'audio est synthétisé localement via Web Audio API : le ZIP reste léger et compatible avec GitHub Pages.
