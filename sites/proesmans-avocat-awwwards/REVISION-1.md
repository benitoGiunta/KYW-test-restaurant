# Révision 1 (awwwards) · Proesmans Avocats

Bilan : 7 findings F1/F2 corrigés (aucun F0), 0 refusé, 0 impossible. F3 hors liste, non traités.

| id | décision | ce qui a été changé | preuve |
|----|----------|---------------------|--------|
| F1-1 | corrigé | `clip-path` supprimé sur `.phrase__apres`, `.seuil__apres`, `.talon__apres` (`site.css`) ; bandes pleines au téléphone | mesure : `clip-path: none` sur les 7 pages à 8 tailles |
| F1-2 | corrigé | `Entete.astro` : téléphone (44 px) et adresse complète dans la marge ; au téléphone, bloc au-dessus du titre ; nom du cabinet ajouté sous 26rem | lien `tel:` entier et cliquable dans le premier écran de 7 pages à 320x568, 360, 390, 768, 1024x700, 1280x720, 1366x768, 1440x900 : 0 écart |
| F1-3 | corrigé | `404.astro` : « Cette page n’existe pas. » et « Revenez à l’accueil. » | capture 404 à 1440 |
| F2-1 | corrigé | pied : « Nous joindre » (`Base.astro`) | dist reconstruit |
| F2-2 | corrigé | contenus redondants retirés des bandes (cabinet, honoraires, rendez-vous, mentions) ; hauteur `min(48svh, 26rem)` | captures matières et cabinet |
| F2-3 | corrigé | liste « La mission / Le taux » et phrase de clôture supprimées ; chapô remplacé (`honoraires.astro`) | dist reconstruit |
| F2-4 | corrigé | navigation masquée et bouton « Menu » affiché seulement sous `.js` ; sans script la navigation passe à la ligne | JS coupé à 320 et 390 : 3 liens visibles, pas de bouton, 0 débordement ; après navigation interne, menu toujours actif |

Contrôles : build réussi ; contrôle métier sans ligne ALERTE ; 0 débordement horizontal. OG non régénérée (premier écran de l'accueil inchangé).

Reste (F3, non traité) : SRL 0835.333.316 à ajouter à `a_verifier` (hors des chemins de ce site) ; F3-2 à F3-5.
