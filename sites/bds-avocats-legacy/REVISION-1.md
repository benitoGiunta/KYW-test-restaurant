# Révision 1 · BDS - Avocats (legacy) · REVUE-1

| id | décision | ce qui a été changé (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | `barreau: null` pour D'HARVENG (`src/data/donnees.json`) | fiche et mentions sans « barreau de Namur » après son nom (seule reste la ligne de l'Ordre au pied) |
| F1-1 | corrigé | « les avocats dont la fiche cite une matière proche » (`matieres.astro`, `matiere/[slug].astro`) | grep « qui les citent » : 0 |
| F1-2 | corrigé | coordonnées retirées du pied, nav en ligne sur toute la largeur (`Base.astro`, `page.css`) | pied 443 px à 1440 (802 avant), 432 à 768, 437 à 390, 516 à 360 ; capture |
| F1-3 | corrigé | h1 visible porté par le bloc contact, bouton vers `#t-form` (`Contact.astro`, `contact.astro`) | clic à 1440 et 390 : hash `#t-form`, titre du formulaire à 96 px du haut |
| F2-1 | corrigé | pages matière sans avocat : boutons appeler et écrire, pas de bloc contact ; aucun texte inventé | `/matiere/droit-economique/` |
| F2-2 | corrigé | `srcset`/`sizes` sur les images d'ouverture, `fetchpriority` sur nos priorités | LCP 390 px DPR 2, CPU x4, 4G lente, 2 passes : équipe 1,8 s (2,75), priorités 1,3 s (2,55), accueil 1,0 s |
| F2-3 | corrigé | canonique, OG avec `public/og.jpg` (1200x630), JSON-LD `LegalService` à deux adresses, sans horaires | grep `dist/` |
| F2-4 | corrigé | polices auto-hébergées ; droits RGPD et Autorité de protection des données (politique) | 0 requête externe sur 10 pages x 4 largeurs |
| F2-5 | corrigé | cinq fautes de l'article (`article.json`), notées dans `RAPPORT.md` | grep : 0 |

Contrôles : build OK ; 0 débordement et 0 erreur console (10 pages, 1440/768/390/360) ; sloplint 0 FAIL, 0 REFLEX (contact, matières, droit économique) ; grep déontologie § 9 sur `dist/` : rien. F3 non traités (hors liste).
