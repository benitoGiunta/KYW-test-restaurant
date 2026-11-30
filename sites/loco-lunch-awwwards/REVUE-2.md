# Revue awwwards · Loco · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : un mur de carreaux colorés aux lettres L-O-C-O (rose, vert, jaune, noir), un palier de prix par couleur, ton « la folie se mange » (inchangé depuis la passe 1).

Périmètre : vérification de chaque correction de REVISION-1.md (F1-1, F2-1, F2-2) puis balayage de non-régression sur les 5 pages. `dist/loco-lunch/awwwards/` (18:43) est postérieur aux sources modifiées (18:36) : build réutilisé, pas relancé. Serveur propre port 4911 (PID 21681, arrêté par `kill`). Mesures par Playwright + axe-core (5 pages x 1440 et 390 px, après défilement complet) ; captures lues : `histoire` 1440, `reservation` 390, pied mobile ; planches du QA-revue2 non reprises telles quelles (voir « Écartés »).

## Vérification des corrections annoncées
| id | annoncé | constaté | statut |
|---|---|---|---|
| F1-1 | bouton « Ouvrir mon e-mail » supprimé de l'en-tête de `/reservation/` | `dist` : 0 « Ouvrir mon e-mail » ; l'en-tête ne garde que « Appeler le 081/24.10.21 » (`tel:+3281241021`, 186 x 49 px, pleine largeur à 390 px). 2 `mailto:info@loco-lunch.be` restent : bloc « Business lunch » (« Commande par e-mail au plus tard la veille à 14 h », conforme au dossier) et pied de page (contact général). | corrigé |
| F2-1 | `.bande` focusable, `role="region"`, `aria-label` | `dist` : `<div class="bande" tabindex="0" role="region" aria-label="Photos de la cuisine">` ; focus effectif, contour `solid 3px` (`.bande:focus-visible`) ; à 390 px scrollable (`scrollWidth > clientWidth`) ; axe sur `/histoire/` : 0 violation (1440 et 390), `scrollable-region-focusable` disparu. | corrigé |
| F2-2 | alt et légende neutres, h1 conservé | alt « Une équipe au travail dans la cuisine », légende « Une équipe en cuisine. Photos : Loco » ; 0 « Trois personnes » / « La cuisine au travail ». Le h1 « Trois amis, un peu fous. » reste au-dessus de la photo (`hist-1440`). | corrigé en partie, résiduel reclassé F3-7 |

Non-régression : 5 pages x 2 largeurs : 0 erreur console, 0 requête en échec ou en 4xx, `scrollWidth` = largeur de fenêtre partout, 0 élément texte à `opacity: 0` une fois la page parcourue, un seul `h1`, `lang="fr"`, `noindex` et mention « Maquette KYW, certaines données sont illustratives » sur chaque page, un `kyw-signature` par page (logo visible aussi à 390 px, `foot-390`). Axe : 0 violation sur accueil, carte, histoire, commander ; 404 : 1 `heading-order` moderate (F3-2 de la passe 1, non traité). Faits inchangés : téléphone, adresse, horaires lundi-vendredi 11 h à 14 h, Business lunch par e-mail la veille avant 14 h, 15 plats (`carte` non modifiée depuis la passe 1).

## Scores /10
- Design : 9. Identité de carreaux intacte, pied « LOCO » et 4 aplats tenus (`hist-1440`, `res-390`).
- Usabilité : 9. La page Commander n'a plus qu'une action exacte (appel avant 11 h) ; bande de photos atteignable au clavier avec focus visible.
- Créativité : 9. Inchangée.
- Contenu : 9. Plus aucune procédure inventée ; reste le h1 « Trois amis » à côté d'une photo d'équipe (F3-7).
- Technique : 9. 0 erreur, 0 débordement, 0 violation axe sérieuse ou critique ; LCP non remesuré (aucune image ni script modifiés ; passe 1 : 860 ms accueil sous bridage).

## Findings
**F0 : aucun. F1 : aucun. F2 : aucun.**

F3 (finitions, aucune ne bloque la publication ; F3-1 à F3-6 repris de la passe 1, non traités car hors périmètre de la révision, constatés encore présents) :
- **F3-1 · Cibles** : `/reservation/`, bloc Adresse et Business lunch : « Voir sur le plan » 117 x 22 px (105 x 20 mobile) et « info@loco-lunch.be » 158 x 22 (142 x 20), `display: inline`, sur leur ligne ; le pied est à 40 px. Correction : `.lien { display: inline-block; padding-block: .4rem }` hors pied aussi.
- **F3-2 · 404.html** : `h3` après `h1` (« Au comptoir », « Horaires », « Commander »), axe `heading-order`. Correction : `h2` ou `p` stylé.
- **F3-3 · Survol** du logo « Loco » sans changement (QA `h-06`).
- **F3-4 · Typographie** : « Rue de Bruxelles 80 » en capitale en milieu de phrase (accueil, histoire, réservation) ; 5 à 6 nœuds de texte sous 13 px par page (crédit « Photos : Loco », libellés du pied).
- **F3-5 · Mur de l'accueil** : carreaux sans lien vers `/carte/#p1…#p3`.
- **F3-6 · Pastilles de l'histoire** (« Convivial », « Original »…) : bordures qui évoquent des boutons non interactifs (`hist-1440`).
- **F3-7 · Histoire** : h1 « Trois amis, un peu fous. » directement au-dessus d'une photo où l'on voit trois personnes ; légende et alt sont neutres, mais l'association implicite subsiste. Correction souhaitable : photo placée sous le paragraphe d'ouverture, ou h1 « Un peu fous. »

**Écartés (faux positifs du QA-revue2, reproduits à l'identique de la passe 1)**
- « sans robots.txt ni sitemap » : `dist/.../robots.txt` (26 o) et `sitemap-index.xml` + `sitemap-0.xml` présents.
- « `<h3>` dupliqué T'chin T'chin » (audit) : copie décorative, non reproduite dans le DOM de passe 1 ; carte inchangée depuis.
- « 404 : color-contrast serious » : réponse brute de `serve.mjs` ; sur `404.html` réel, axe ne remonte que `heading-order`.
- « LCP mobile accueil 9 820 ms » : artefact du `shoot` (0,86 s mesuré en bridage en passe 1, page non modifiée).
- « 8 cibles < 24 px sur l'accueil » : carreaux en cours de reveal ; mesure au repos : aucune cible < 24 px hors `inline` sur l'accueil.
- « skipLinkFirst false » : le lien « Aller au contenu » est le premier arrêt de tabulation (QA lui-même).

## Ce qui est bien (à ne pas casser)
1. Les quatre aplats et le pied « LOCO » colorés, de l'accueil à la 404.
2. La page Commander, désormais limpide : un appel, trois étapes, un seul canal pour le lunch du jour, l'e-mail réservé au Business lunch.
3. Mobile 390 px : composition repensée, 0 débordement, menu « Menu », pied et mention visibles.

## Décompte
F0 : 0 · F1 : 0 · F2 : 0 · F3 : 7. Build OK (dist de 18:43), console propre, 0 lien mort, 0 fait faux, 0 invention. Les modifications de `src/` et `dist/loco-lunch/awwwards/` de la révision ne sont pas commitées au moment de la revue.
