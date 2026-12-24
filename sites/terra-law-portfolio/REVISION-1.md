# Révision 1 · Terra Law portfolio (REVUE-1)

| id | décision | ce qui a été changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | Droit des assurances passe de « Construction et immobilier » au groupe « Autres matières » (cabinet.json, site.ts, tokens.css, base.css) | /matieres/ et la page assurances affichent « Autres matières » (capture 1440) |
| F1-2 | corrigé | Liste à crans pour ≤ 1023 px, tactile ou ≤ 560 px de haut, même condition en CSS et JS (base.css, Roue.astro) ; touch-action posé par Draggable retiré ; `overflow-y: hidden` sur la liste (elle captait le glissement vertical, déjà au téléphone) ; tête compacte en paysage bas | gestes tactiles CDP (dispatchTouchEvent) à 844x390, 834x1112, 390x844, 1024x700 : la page défile de 239 à 247 px, compteur inchangé ; cran choisi à y 268-292 (844x390), 394-418 (834x1112), 397-421 (900x700), 347-371 (1024x700 tactile) ; roue conservée à 1024x700, 1280x720, 1440x900 souris |
| F1-3 | corrigé | Chapô : « Urbanisme, voiries, marchés publics : les articles du cabinet. » (actualites.astro) | build, contrôle métier |
| F2-1 | corrigé | `scroll-padding-top` 6rem (1rem si en-tête statique), `scroll-padding-bottom` 6rem sous 800 px (base.css) | Tab et Maj+Tab (40 + 40) à 390, 900, 1440, accueil et urbanisme : 0 élément recouvert ; ancre #ecrire toujours à 96 px |
| F2-2 | corrigé | Circulation routière, droit social, droit des étrangers ajoutés (roue, /matieres/, pages, formulaire) ; phrase de la fiche sur les pages assurances et circulation routière | roue 51 entrées ; `?matiere=droit-social` ne propose que Loïc Anciaux de Faveaux ; `?sujet=droit-social-droit-social` choisit le sujet |
| F3-3 | corrigé au passage | texte du cran centré verticalement dans la liste | captures 844x390, 900x700 |
| F3-1, F3-2, F3-4, F3-5 | non traités | hors révision ciblée (F0 à F2) | |

Image OG non régénérée : composition statique (nom et accroche), aucun de ses textes n'a changé.
Mesures : 0 débordement horizontal (320 à 1440), 0 erreur de page. À 320x568 le cran reste sous le premier écran (y 639), comme avant la révision (hors finding).
