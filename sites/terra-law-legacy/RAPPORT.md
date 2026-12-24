# Terra Law · variante legacy · 2026-12-24

## Approche conservée et site d’origine
| | Origine | Legacy |
|---|---|---|
| Type | multi-pages | multi-pages, mêmes routes, plus Mentions et 404 |
| Hero | carrousel | Stage : photo de réunion dans le cadre en galet |
| Matières | douze tuiles à icône | liste, puis une page détaillée |
| Avocats | grille de portraits | portraits du cabinet et 8 fiches |
| Mouvement | carrousel | un seul geste, l’image se pose dans son cadre ; statique en mouvement réduit |

## Axes traités
Détail et preuves dans AUDIT.md et DESIGN.md : identité gardée (bleu nuit, galet, portraits, articles datés), contact direct par avocat, formulaire sans envoi réel avec mise en garde, polices auto-hébergées.

## QA (phase 3)
- Pages non prises par le crawl : 12 pages capturées à 1440 et 390, contrôlées à 320. Aucun débordement, aucune erreur console ni requête en échec, un seul h1. Seul texte sous 17 px : le pied KYW (composant partagé).
- Sans JavaScript : le bouton du formulaire reste désactivé.
- Corrigé : fiche Lucas Conroux (« matières préférentielles », terme que l’annuaire n’emploie pas, devient « pratique principalement ») ; double virgule dans une publication de Gautier Beaujean (coquille de la source) ; og.jpg dédiée et twitter:card ; raisons des trois retraits sloplint trop courtes.
- Contrôle métier : aucune ALERTE. Ligne § 9 « Expertise » : intitulé de situation du cabinet (expertise en construction), gardé.
- WARN d’audit gardés : phrase répétée sur Matières (même recours en Urbanisme et Environnement, mots du cabinet) ; robots.txt absent sous la base.
- sloplint : avant 13 FAIL et 7 REFLEX ; après 0 FAIL, 0 REFLEX, 4 WARN (kept : retraits dont la raison était trop courte, corrigée ensuite sans relance ; `.hallmark/site-actuel/index.html` non lu par ce run), 59 WAIVED (waivers 23, 49b, 44c, 79, 59, 77, 78), 10 NOTE.
- Build : 15 pages, vert.

## Reviews
Hero review et finish review en auto-notation `self` (pas d’outil Agent). Jury non lancé.

## Placeholders et faits manquants
Aucun placeholder ni contenu illustratif hors la mention du pied KYW. Absents, donc non affichés : horaires, tarifs, téléphone et e-mail généraux du cabinet ; Lucas Conroux n’a ni téléphone ni e-mail sur le site du cabinet. L’accueil mobile montre l’adresse et « Joindre un avocat », pas de numéro, faute de numéro général.

## À vérifier avec le cabinet
Bloc matières de la fiche Anciaux ; BCE de Loïc Anciaux et des collaborateurs ; barreau « Namur-Dinant » (annuaire) contre « Namur » (fiches).

## Demande de matériel
La photo qui améliorerait le plus la page : une vue de la façade ou de l’entrée, rue Jean-Baptiste Brabant (paysage, 2400 px).

## Non fait
`pnpm index` (dist/index.html partagé, laissé à la publication) ; preflight.json.
