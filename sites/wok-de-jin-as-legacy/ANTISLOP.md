# ANTISLOP · Wok de Jin, legacy (copie R&D)

antislop active : during (session override : consigne R&D `rd/antislop-lot2/PROMPT.md`).

Skills appliquées : antislop 4.1.4 (commit 39f240b) + antislop-ui, antislop-copywriting, antislop-human, antislop-layoutmobile ; frontend-design (anthropics/skills, commit c82f95b) ; avoid-ai-writing-fr 1.0.0 (commit 1dac06d).

Design Read : « Reading this as: refonte fidèle du site d'un buffet asiatique pour ses clients habituels, dans un langage photographique noir laqué et corail, dial ENERGY 1 / RHYTHM 2 / MOTION 1. » Direction : `DESIGN.md`.

## Mesure Impeccable 4.13.20 (3 pages HTML)
| | total | slop | quality | top |
|---|---|---|---|---|
| Avant | 3 | 3 | 0 | overused-font 3 |
| Après | 0 | 0 | 0 | |

## Changements
1. Police de texte Instrument Sans (sur-utilisée) remplacée par Schibsted Grotesk (Google Fonts, même chargement, aucune dépendance npm), raison écrite dans DESIGN.md.
2. Titres « mignons » génériques remplacés par ce qu'ils désignent : « Avec les boissons » → « Boissons comprises », « Pour les petits convives » → « Enfants », « Une année de plus à célébrer » → « Anniversaire », « La fraîcheur » → « Poissons et fruits de mer », « La touche sucrée » → « Desserts ».
3. Formules publicitaires et questions rhétoriques réécrites : « Le spectacle est aussi en cuisine. », « Une grande tablée ? Parlons-en au… », « On passe à 2027 ensemble. », « Réservez dès maintenant. », « Gardez une petite place pour le dessert. », « Le buffet, lui, vous attend à l'accueil. » ; CTA générique « Découvrir la soirée » → « Le programme du réveillon ».
4. Légende du hero lisible : elle passait en texte clair sur le plafond blanc de la photo (R-25) ; elle a maintenant un fond noir laqué.
5. Cibles tactiles 44 px en mobile pour les liens isolés (itinéraire, confidentialité, retour) et zone de frappe agrandie pour les liens dans une phrase (téléphone).

## Réécriture des textes (avoid-ai-writing-fr, mode réécriture)
Problèmes trouvés : titres-métaphores (pattern 4 vocabulaire publicitaire, 36 surstructuration), ouvertures par question (24), « à découvrir » (inflation), CTA « Découvrir », slogan sans information en H1 du réveillon. Les textes viennent en partie du site du client : seuls les tics ont été repris, les faits sont inchangés.
Textes réécrits (14) : 5 titres de rangées et de tarifs, 2 textes de rangées (poissons, desserts), titre et texte de la section wok, texte de la salle de jeux, phrase des grandes tablées, H1 et H2 du réveillon, phrase de contact du réveillon, texte de la 404, CTA du bandeau réveillon (le total compte 14 éléments distincts, le CTA inclus).
Second passage : 0 tiret cadratin ; aucun fait ajouté (les détails « macarons, pâtisseries, chocolats » et « bacs frais » viennent des légendes photo d'origine).

## frontend-design (clichés passés)
- Fond quasi noir + accent vif : c'est le noir et corail du client (direction imposée par la refonte, « the brief's own words win »). Gardé.
- Eyebrows, capitales, points médians, flèches, 01/02/03 : aucun dans le rendu. Cartes identiques : non (tableau, rangées, photos).
- Mouvement : survols et focus seulement.

## Delivery Gate (rapport complet)
### Bloc 1 : Hard Gate
- R-02 PASS : 0 « — » dans le texte rendu des 3 pages.
- R-03 PASS : 390 px sans débordement ; cibles < 44 px : 0 ; menu mobile (bouton « Menu » avec `aria-expanded`).
- R-17, R-18, R-23 PASS : prix, horaires, logo et photos du client ; aucun avis.
- R-24 PASS : ancres de navigation vers des sections existantes, routes / et /reveillon/ (crawl : 0 lien cassé) ; liens externes du client gardés.
- R-25 PASS : Impeccable 0 low-contrast ; légende du hero sur fond plein.
- R-26 PASS : chaque bouton mène à une ancre, un `tel:`, l'itinéraire ou la réservation en ligne du client.
- R-27 PASS : pas de vue de données ; jour courant des horaires calculé avec état sans JS.
- R-28 PASS : pas de FAQ.
- R-32 PASS : focus or visible ; menu mobile : clic → `aria-expanded=true`, Escape → `false` (testé).
- R-33, R-34 PASS. R-35 PASS : build OK, 0 erreur console, liens internes 0 cassé, menu testé, cibles mesurées.
- R-36, R-37, R-38 PASS.
- R-39 PASS : pointeur, `alt`, landmarks, un H1 par page, pas de mouvement long.
- R-40 PASS : photo du hero `fetchpriority="high"` non lazy, `width`/`height` sur les images ; la feuille Google Fonts est un CSS en `<head>` (préconnexion, `display=swap`), comme dans l'original. Web Vitals : non mesurés.

### Bloc 2 : Purpose-Gate
R-01 PASS (léger voile sombre sur la photo du hero = lisibilité du titre). R-04, R-07, R-08, R-10, R-13, R-22 PASS (absents). R-06 PASS (Gloock + Schibsted justifiés). R-09 PASS (« Aujourd'hui » = état réel). R-12 PASS (aucune ombre). R-14 PASS. R-19 PASS (MOTION 1 tenu).

### Bloc 3 : Liveliness
Dials 1/2/1 déclarés et tenus. Point focal : la salle rouge plein cadre, puis 16,80 €. Accent unique : la pastille corail. Motif : le prix en Gloock or. Design Read déclaré. Tous OUI.

### Bloc 4 : Craftsmanship
C-1 à C-5 NON. R-05 NON (séquence du site client). R-11 NON (pastille pour l'action, rayon 6 px pour les photos). R-15 NON. R-16 NON. R-20 NON. R-21 NON (noir laqué = identité du client). R-29 NON (noir, corail, or). R-30 NON. R-31 NON.

**Gate : PASS.**

## Skills de soutien
antislop-ui, antislop-human, antislop-layoutmobile, antislop-copywriting : toutes OUI.
