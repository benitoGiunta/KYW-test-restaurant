# Revue portfolio · Jean BOUDRY Avocats · passe 2

Verdict : **A_CORRIGER** (0 F0, 0 F1, 1 F2, 10 F3). Les 11 corrections de REVISION-1 sont vérifiées. Un seul point reste avant publication : le focus clavier masqué sous l'en-tête collant (une règle CSS).

Lecture en une ligne de l'idée du site : un dossier papier annoté au stylo, numéroté par paragraphes, qui met les honoraires écrits au premier plan.

Preuves : `QA-revue2.md`, et des mesures propres sur les 12 pages à 1440, 390 et 320 px (axe complet, console, réponses HTTP, débordement, balises, liens) puis des contrôles ciblés (sans JavaScript, fiche, folio, transition, mouvement réduit, clavier, LCP et CLS sous CPU ×4 et réseau lent, deux passes). Le `dist/` est postérieur aux sources. Build OK (12 pages, QA). Console : 0 erreur. 49 liens distincts, 0 interne mort. noindex, mention et logo KYW : présents sur les 12 pages.

## Vérification de REVISION-1

| id | état | preuve |
|---|---|---|
| F0-1 dénomination | tenu | « Jean BOUDRY Avocats » dans l'en-tête à 1440, 390 et 320 px, et dans le fil d'Ariane |
| F0-2 barème | tenu | phrase des tranches cumulées sous le tableau, « du bon résultat obtenu », totaux non publiés ; pourcentages conformes aux CG art. 2 |
| F0-3 sans JavaScript | tenu | bouton désactivé ; Entrée et clic : URL inchangée, aucune requête ; `noscript` visible avec téléphone et e-mail |
| F1-1 débordement 320 px | tenu | `scrollWidth` = fenêtre sur les 12 pages (320, 390, 1440) |
| F1-2 corps 17 px | tenu | à 390 px, seule la légende du logo est à 14 px (hors pied KYW, non mesuré) |
| F2-1 soulignements | tenu | traits complets sous « barreau de Namur », « complémentaire », « par quelle voie » |
| F2-2 numérotation § | tenu sur l'accueil | folio masqué en haut, puis § 1 à § 7 dans l'ordre, masqué au retour ; restes en F3-5 |
| F2-3 onglets | tenu | 49 liens de 44 × 44 px |
| F2-4 libellés de l'e-mail | tenu | corps relevé : « Matière », « Téléphone », « Plutôt un samedi », « Assurance protection juridique » |
| F2-5 transition | tenu | clic à page visible : 1,06 s (deux passes) |
| F2-6 répétitions | tenu sur l'accueil | reste une note sur `/avocat/` (F3-6) |

Points non revérifiés par la révision, mesurés ici : axe (aucune violation grave ou critique sur les 12 pages), LCP mobile 1,04 à 1,11 s, CLS 0 (accueil) et 0,041 (`/honoraires/`), mouvement réduit et sans JavaScript sans texte caché. La violation de contraste « 404 » du QA vient de la 404 racine de `dist/` ; `404.html` du site n'en a pas.

## Scores /10
- **Design 7,5** : grille à marge et stylo vert cohérents, soulignements désormais complets ; titres d'accordéon en Boska encore fins.
- **Usabilité 7,5** : téléphone et adresse dès le premier écran, fiche claire avec et sans JavaScript ; focus parfois caché sous l'en-tête.
- **Créativité 7** : métaphore du dossier tenue (folio, annotations, feuille tournée, « Pièce manquante »).
- **Contenu 8** : propre au cabinet, honoraires et frais publiés, aucune invention relevée ; deux passages écourtés (F3-2, F3-7).
- **Technique 8** : LCP mobile 1,1 s, CLS sous 0,05, 0 erreur ; restent les landmarks (F3-3) et le focus masqué (F2-1).

## Findings

### F2
1. **F2-1 · Focus clavier entièrement masqué sous l'en-tête collant** (WCAG 2.2 AA, 2.4.11 ; déontologie § 8). Accueil à 1440 px, clic sur l'onglet « § 3 Honoraires » puis Maj+Tab : « § 6 Fiche d'ouverture » prend le focus avec son bord bas à y = 50 px et « § 3 Honoraires » à y = 44 px, sous un en-tête qui descend à 69 px (mesuré 1,4 s après chaque touche). Aucun `scroll-padding-top` ni `scroll-margin` dans `styles/`. Correction : `html { scroll-padding-top }` égal à la hauteur de l'en-tête plus une marge (environ 5,5 rem sur ordinateur, 7,5 rem sous 640 px), puis vérifier que les ancres § arrivent toujours au bon endroit.

### F3
1. **F3-1 · Espaces sécables avant « : » et « ; »** (passe 1, non traité) : 35 occurrences dans le texte des 12 pages ; sur `/mentions/` à 390 px une ligne commence par « ; Ordre des barreaux ». Correction : U+00A0 ou U+202F.
2. **F3-2 · Tribunaux de l'entreprise** (passe 1) : `/avocat/` omet « de Liège (divisions Namur, Dinant, Huy, Marche-en-Famenne ou Liège) » publié à l'accueil du cabinet (`data/site.ts`, `juridictions`).
3. **F3-3 · axe modéré** : `landmark-no-duplicate-contentinfo` sur les 12 pages (pied du site et `kyw-footer`), `region` sur `.coordonnees` en mobile.
4. **F3-4 · Titres d'accordéon** (« Prendre contact », « Choisir le lieu »…) en Boska fine, petite et pâle à 390 et 1440 px. Correction : Switzer, ou un corps plus grand.
5. **F3-5 · Numérotation** : `/avocat/` passe de § 1 à § 1.2 (pas de § 1.1) ; le premier rendez-vous est § 5 sur l'accueil et § 6.1 sur `/ouvrir-un-dossier/`.
6. **F3-6 · Notes de marge sans apport** : « Sur rendez-vous, y compris le samedi. » à côté des juridictions sur `/avocat/` (`pages/avocat.astro`, déjà dans le pied) ; « Matières et situations telles que le cabinet les publie. » sur l'accueil parle du cabinet comme d'un tiers. Retirer les deux.
7. **F3-7 · « Droit applicable » écourté** (`/mentions/`) : « les juridictions de Namur sont compétentes » sans objet. La source (CG) vise la relation entre l'avocat et le client. Correction : « La relation entre l'avocat et son client est soumise au droit belge. Tout litige est de la compétence exclusive des juridictions de Namur. »
8. **F3-8 · En-tête collant mobile haut** : 103 px à 390 px (12 % de l'écran), sur deux rangées depuis la correction F1-1. Le réduire (folio et « Sommaire » à côté du nom) ou le compacter au défilement.
9. **F3-9 · Fiche** : le message « La fiche n'est pas complète » s'affiche en vert, la couleur des notes ordinaires, alors que les champs sont annotés en rouge ; sans JavaScript, le bouton désactivé a l'air actif (ajouter un style `:disabled`).
10. **F3-10 · Premier écran** : « Ensuite : 150 € à 250 € de l'heure hors TVA, frais et débours en plus » n'évoque pas l'honoraire complémentaire en cas de succès, qui n'apparaît qu'au § 3. Ajouter une demi-phrase (`pages/index.astro`).

## Déontologie
Grep du § 9 : 12 occurrences (« expertise(s) » 2, « garantie » 4 : locative et décennale, « succès » 6 : honoraire complémentaire publié), toutes justifiées. Aucun avis, chiffre d'activité, « spécialiste », comparaison, promesse ni cas client. Fiche avec la mise en garde, sans partie adverse ni pièce jointe, aucun envoi par le site. Accordéons du premier rendez-vous confrontés aux textes du cabinet : sourcés. JSON-LD sans horaires ni gamme de prix inventés.

## Ce qui est bien (à ne pas casser)
1. Honoraires : forfaits, frais, taux, barème par tranches et provisions lisibles, avec la méthode à côté des prix.
2. Fiche d'ouverture : erreurs annotées avec focus sur le premier champ, e-mail en français correct, repli sans JavaScript honnête.
3. Identité « dossier annoté » avec folio synchronisé, mise en page mobile pensée (appel et adresse en tête), aucun débordement à 320 px.
