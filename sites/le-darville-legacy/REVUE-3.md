# Revue legacy · Le D'Arville · passe 3
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : une table de ferme en vert forêt profond, titres en Prata, pilule jaune-vert « Réserver », façade et plats en photo, sobre et sans animation (inchangé depuis la passe 2).

Scores /10 :
- Design 7 : pages intérieures moins creuses (chèque cadeau : `main` 724 px contre 768, écart sous-titre/contenu 40 px) mais le texte courant reste petit sur la planche desktop.
- Usabilité 8 : 0 violation axe (18 cas : 9 pages x 1440/390, axe complet) ; 8 liens de pied à 22 px de haut en desktop (F3-3, non traité), 0 cible < 24 px en mobile.
- Créativité 6 : inchangé, aucune retouche demandée.
- Contenu 8 : F1-1 levé ; faits (tél., adresse, e-mail, horaires, prix 73/90/45/28 €, congés, traiteur 20 au 31 décembre, réservation « plus de 6 personnes ») confrontés à `dossier.md` et `donnees.json`, 0 écart, 0 invention.
- Technique 9 : build OK (9 pages), 0 erreur console, 0 requête en échec, `scrollWidth` = fenêtre sur 18 cas, un seul `<footer>`, 238 liens internes sans lien mort.

Preuves : `dist/` et `src/` cohérents (`find -newer` vide ; `dist/` postérieur à REVISION-2). QA-revue3 réutilisé (accueil, menus, 404 brute) : planches `home/planche.png` et `le-darville-item/planche.png` ouvertes ; script maison (axe-core de `node_modules`, console, requêtes, débordement, balises, tailles, 9 pages dont `404.html` réelle x 1440 et 390) journal `.logs/relecteur3-mesure.log` ; mesure d'écart `.logs/relecteur3-gap.log` ; planche PIL des pages modifiées (chèque cadeau, séminaires, traiteur à 1440 ; chèque cadeau, séminaires à 390) ouverte ; contrôle de texte par script Python sur le `dist/`. Serveur port 4961, PID 9800, arrêté par `kill`.

## Vérification des corrections annoncées (REVISION-2.md)
| Item | Résultat | Preuve |
|---|---|---|
| F1-1 procédure inventée (chèque cadeau) | CONFIRMÉ | `grep « appelez ou »` dans `cheque-cadeau/index.html` : 0 ; texte du `main` : « Offrez une table au D'Arville : le restaurant propose un chèque cadeau. Montants et modalités : à confirmer » + boutons Appeler / Écrire ; chèque cadeau attesté par `dossier.md:16`. Les boutons Appeler/Écrire restent des coordonnées, pas une procédure affirmée. |
| F2-4 écart sous-titre / contenu | CONFIRMÉ | mesure Playwright lead → premier élément visible : **40 px** sur 7 pages x 1440 et 390 (chèque cadeau, séminaires, traiteur, menus, réservation, chambres, photos) ; `page.css:141` `.pagehead + section { padding-top: var(--space-md) }` l'emporte sur `.sec--tight` (60 px). La rectification de la preuve (24 px faux, 84 px mesurés) est exacte. |
| F3-7 `.conges` 14 px | CONFIRMÉ (par le code) | `page.css:132` `font-size: var(--text-md)` ; bloc « Congés 2027 » visible sur la planche mobile de l'accueil à taille de corps ; non mesuré par `getComputedStyle` sur le desktop (le script a lu `main p`), sans enjeu. |
| Non-régression | CONFIRMÉ | 0 axe, 0 erreur console, 0 débordement, mention + 1 logo + noindex sur 18/18 cas, 0 tiret cadratin, JSON-LD sur accueil et réservation seulement. |

## Findings (par gravité)

### F0 bloquant
Aucun.

### F1 majeur
Aucun.

### F2 mineur
Aucun nouveau. La page chèque cadeau reste courte (une phrase, un slot « à confirmer », une photo) faute de données : choix honnête, à ne pas combler par du texte inventé.

### F3 finition (non traités, hors périmètre des deux révisions)
- **F3-1** guillemets avec espaces ordinaires (0 U+00A0 dans le dist) : « Menu « Tendance de saison » » se coupe sur deux lignes en mobile (planche `le-darville-item` m-01) ; 5 occurrences sur accueil, menus et chambres, 3 sur traiteur. Correction : U+00A0 à l'intérieur des « ».
- **F3-2** accueil, bloc « 23 h / room service, jusqu'à » : le libellé placé après le chiffre se lit mal (« 23 h room service, jusqu'à ») ; inverser en « room service jusqu'à » avant « 23 h » (donnée : `dossier.md:16`).
- **F3-3** 8 liens de pied de page à 22 px de haut à 1440 px (tél., e-mail, 6 liens) ; 0 en mobile.
- **F3-4** pas d'`og:image` ni d'`og:title` (0 occurrence).
- **F3-5** 5 fichiers `-1600.webp` > 300 Ko ; fontes en TTF/OTF (QA : 83 WARN, 0 FAIL).
- **F3-6** `/404.html` à 1440 px : page de 900 px, pied KYW arrêté avant le bas de la fenêtre.
- **F3-8** (nouveau) menus et carte à 390 px : « Le chariot de fromages affinés » est comprimé en colonne étroite (« Le chariot / de / fromages / affinés ») à côté de « 17 € en remplacement du dessert » (planche `le-darville-item` m-04), et un vide d'environ 150 px précède « Les entrées » (m-02). Correction : passer la note de prix sous le nom, retirer la marge haute.

## Faux positifs écartés
- QA : violation axe `color-contrast` sur la « 404 » : réponse brute de `serve.mjs` ; `/404.html` réelle : 0 violation, h1 et lang présents.
- QA : `skipLinkFirst: false`, « hover sans changement » : déjà écartés aux passes 1 et 2.
- QA : 3 pages capturées sur 9 : couvert par le script maison sur 9 pages x 2 largeurs.
- Les cibles de 22 px signalées par le QA sont les liens du pied (F3-3).

## Ce qui est bien (à ne pas casser)
1. Pied du site en `<section aria-label>` : un seul `contentinfo`, 0 violation axe sur 18 cas.
2. Honnêteté du contenu : slots « à confirmer » visibles (séminaires, traiteur, chèque cadeau, desserts), aucune procédure déduite restante, mention KYW + logo unique + noindex sur 9/9 pages.
3. Écart sous-titre/contenu uniforme (40 px) sur toutes les pages intérieures, JSON-LD `Restaurant` sobre sans heures inventées.
