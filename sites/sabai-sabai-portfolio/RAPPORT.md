# RAPPORT sabai-sabai / portfolio (gabarit Ardoise)

## QA (phase 3)
- Source : QA-build.md (agent captures, 3 pages shootées + audit 6 pages) et QA navigateur de la phase 2.
- Console : 0 erreur, 0 requête en échec ; CLS 0 ; pas de débordement horizontal ; focus clavier visible ; mouvement réduit respecté ; FPS 60.
- Corrigé : tiret demi-cadratin « pomme–mangue » (carte.json) remplacé par « pomme-mangue ». Rebuild OK (7 pages) ; vérifié en navigateur : plus aucun tiret cadratin dans le texte visible de /carte/.
- Faux positifs, non corrigés : (1) FAIL « h1 dupliqué » : le nom s'écrit sur deux lignes, « Sabai » / « Sabai » (deux spans, un seul h1) ; (2) « phrase répétée 2 fois » : la barre d'état défile en boucle, la copie est `aria-hidden` ; (3) axe contraste 4,36:1 sur la 404 : réponse brute de serve.mjs ; la vraie 404.html (vérifiée) porte `.kyw-footer__note` en #55646a, lang fr, title et h1 ; (4) pas de robots.txt/sitemap sous base : faux positif connu, sitemap-index.xml généré par Astro.
- Contrastes « à revoir » (4 sur l'accueil, accent orange sur clair) : non tranchés par axe (« incomplete »), pas de violation.
- Poids : page /plats/ ~1,9 Mo (images 1,7 Mo, 18 WebP) ; acceptable pour une maquette.
- Pages non shootées (formules, histoire, plats, reservation) : couvertes par la QA ciblée de la phase 2 (1440, 375, 320) et le crawl audit (0 erreur).

## Placeholders / données non prouvées
- Aucune photo de salle ; pas d'avis ; téléphone = numéro central ; geo null.
- Statut « Ouvert/Fermé » calculé sur l'heure du visiteur (dépend de l'horloge).
- Mention « Maquette KYW, certaines données sont illustratives » sur chaque page.

## Points ouverts
- L'aperçu photo au survol recouvre la description de la ligne (comportement du gabarit, non modifié).
- `gabarits/UTILISATION.md` (ajouter sabai-sabai à la ligne ardoise) : gabarits/ protégé, à faire par la session mère.
