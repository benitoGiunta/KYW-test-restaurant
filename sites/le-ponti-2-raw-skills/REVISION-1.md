# Révision raw-skills · Le Ponti 2 · passe 1

Liste traitée : 0 F0, 4 F1, 9 F2. 13 corrigés, 0 refusé, 0 impossible. F3 non traités (hors demande).
Vérification ciblée : build OK, Playwright (360 à 1920), grep `dist/`, axe sérieux/critique à 390 et 1440 sur les pages touchées, 0 erreur de page. Pas de QA complète.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | Titre sans fond ni marge négative, arches arrêtées au-dessus, tablier sous le titre (`site.css`) | écart photo → h1 de 12 à 16 px aux 7 largeurs ; h1 dans le premier écran dès 390×844 ; captures 1440 et 1024 |
| F1-2 | corrigé | `pathLength`/dasharray retirés, tracé par `scaleX` (`Tablier.astro`, `site.css`) | à 1920 : ligne 1,00 de la largeur, cintres 0,91 (= tracé prévu 1200/1320), `stroke-dasharray: none` |
| F1-3 | corrigé | « 20 pizzas », « 4 salades », « N choix » ; compte retiré de la meta (`carte.astro`) | grep ` lignes` = 0 |
| F1-4 | corrigé | Plan dessiné supprimé, remplacé par la photo réelle de la façade ; itinéraire conservé (`infos.astro`, `DESIGN.md`) | grep « Plan stylisé » = 0 ; capture 390 |
| F2-1 | corrigé | Trois arches identiques, contenu centré sous le cintre (`site.css`) | captures 1440 et 390 |
| F2-2 | corrigé | « Pâtes, pizzas, escalopes », « en trois parties », « La Margherita est à 14,00 €. » | grep « travées » = 0 |
| F2-3 | corrigé | « Trois plats de la carte », « deux plats de la maison » | grep = 0 |
| F2-4 | corrigé | `tabindex="0"` et `aria-label` sur la liste (`carte.astro`) ; chiffres de l'index mobile passés en bordeaux (contraste relevé par axe) | axe 390 carte : 0 sérieux |
| F2-5 | corrigé | `max-height` + `overflow-y:auto`, l'index suit la rubrique active (`site.css`, `mouvement.ts`) | 900 et 768 px de haut : lien actif visible pour pizzas, cocktails, digestifs |
| F2-6 | corrigé | Barre collante 64 px ; navigation repliée en descendant, revient en remontant ou au focus | 390 : barre 64 px, nav masquée en descente, visible en remontée |
| F2-7 | corrigé | Arches 5:6 moins hautes, `nowrap` sur bouton et surtitre (`site.css`) | 1024×768 : bouton 48 px sur une ligne, aucun débordement des arches ; le haut des arches reste volontairement libre |
| F2-8 | corrigé | Même découpage Entrée / Plat / Dessert sur la carte (`data.ts`, `carte.astro`, `index.astro`) | capture de la section |
| F2-9 | corrigé | Deux phrases réécrites (`maison.astro`) | build ; lecture du source |

Hypothèse : pour F1-4, pas de carte OpenStreetMap statique (dépendance réseau et conditions d'usage des tuiles) ; la revue autorisait la suppression.
