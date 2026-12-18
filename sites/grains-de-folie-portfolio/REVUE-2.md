# Revue portfolio · Grains de Folie · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans relire DESIGN.md) : inchangée depuis la passe 1, un collage de cases-étiquettes sur aplats orange, jaune, rose et bleu, en mono et serif, pour un traiteur événementiel qui se vend par formule et par devis.

Preuves : `dist/` (08:57) postérieur à tout fichier de `src/` et `public/` (`find -newer` vide) ; QA-revue2.md (build exit 0, 7 pages, 0 erreur console, 0 requête en échec) ; script maison via `scripts/q.sh` (axe-core de node_modules à 2 positions de défilement, console, requêtes, débordement, `h1`, `lang`, `<footer>`, logo KYW, 7 pages × 1440 et 390 px) ; second script (délai du loader en navigation dans un même onglet, axe `color-contrast` tous les 700 px) ; captures pleines pages de /concepts/, /maison/, /formules/ à 1440 et 390 px ; grep de `dist/` ; 191 liens internes confrontés aux fichiers de `dist/` (0 mort) ; faits confrontés à `dossier.md` et `donnees.json`.

## Vérification des corrections annoncées (REVISION-1.md)
| id | verdict | preuve |
|---|---|---|
| F1-1 | confirmé | grep `dist/` : « tables généreuses », « au bar », « soirée décontractée », « cuisine de rue », « au plateau », « verrines et amuse-bouche » : 0 ; seul « comptoir » reste, dans l'alt d'une photo de food truck (sujet de la photo, pas une affirmation). Textes maison, formules et salles = faits du dossier ou « à confirmer ». |
| F1-2 | confirmé | axe `aria-prohibited-attr` : 0 sur 7 pages × 1440 et 390 px. |
| F2-1 | confirmé pour le texte visible | 112 U+00A0 dans `dist/` ; 0 « mot : » à espace simple dans le texte affiché (captures maison et concepts : plus de ligne qui commence par « : »). Reste des espaces simples dans des `<meta description>` (F3-A). |
| F2-2 | confirmé | 1 seul `<footer>` par page (7 pages × 2 largeurs), 0 `landmark-no-duplicate-contentinfo`, 0 `region`. |
| F2-3 | confirmé | `html.is-loaded` à 1 900 ms à la 1re page, 60 ms à la 2e et 3e (même onglet, `sessionStorage`) ; sous le seuil de 2,6 s. |
| F2-4 | confirmé, avec reste | `<em>` : 0 sur formules, salles, concepts, maison ; 7 sur l'accueil, 1 sur devis. Chiffres 01/02 de /concepts/ retirés (capture). Reste les étiquettes « À TABLE / DEBOUT / EN ROUTE » au-dessus des titres de formule (F3-B). |
| F2-5 | confirmé | concepts : vignettes ~30 % de la largeur en 4/3, page remplie (`concepts-1440`) ; maison : cartes vides remplacées par deux cartes nom + fonction. |
| F2-6 | confirmé | note jaune « photos d'ambiance, sans lien prouvé avec le lieu » sur /concepts/ (capture 1440 et 390). |
| F2-7 | confirmé | pied de page : « Téléphone et adresse À CONFIRMER avec le traiteur » sur les 7 pages (captures). |
| F2-8 | refusé par le réviseur, vérifié | voir F3-C : faux positif d'axe, contraste réel mesuré à la lecture des captures. |
| F3-1 | confirmé | `404.html` : 0 canonical. |
| F3-3 | confirmé | Bruxelles, Beez, Bioul, Mirwart, Feluy : chacun avec l'étiquette « à confirmer » dans la liste des salles. |

## Scores /10
- Design 8 : identité tenue sur 7 pages, /concepts/ et /maison/ ne sont plus creuses, mobile composé (`concepts-390`), photos d'événement de qualité.
- Usabilité 8 : CTA devis partout, loader 1,9 s puis 60 ms, 0 débordement, cibles tactiles ≥ 24 px.
- Créativité 7 : cases qui se décollent, coupe, 404 « Décollé » ; l'accueil garde 7 mots en italique.
- Contenu 8 : 0 fait faux relevé, 0 invention non marquée, « à confirmer » partout où le dossier doute ; reste une redondance visible (F3-D).
- Technique 8 : 0 erreur console, 0 requête en échec, 0 débordement, CLS 0, LCP mobile ~1 s (QA), 0 violation axe en position réelle de lecture, 7 pages × 2 largeurs.

## Findings
Aucun F0, F1 ni F2. Critères de publication : build OK, 0 erreur console, 0 lien mort (191 liens internes), 0 débordement, mention « Maquette KYW, certaines données sont illustratives », logo KYW unique (`.kyw-footer__logo` = 1) et `noindex, nofollow` sur les 7 pages, `lang="fr"`, un seul `h1` par page.

### F3 finition (non bloquant)
- **F3-A · espaces simples avant « : »** dans les `<meta name="description">` (devis : « à Namur : téléphone », formules : « Les cinq formules de Grains de Folie : buffet »). Invisible sur la page, visible dans un aperçu de recherche. Correction : U+00A0 dans ces deux descriptions.
- **F3-B · étiquettes au-dessus des titres de formule** (« À TABLE », « DEBOUT », « EN ROUTE », `formules-1440`) : motif « eyebrow » du prompt. Correction : supprimer l'étiquette ou la déplacer dans la ligne de prix.
- **F3-C · axe `color-contrast` (serious) sur l'accueil** : 3 nœuds de `#t-table > .etiquette--ink` (2,25 et 1,67 : 1) quand l'élément est hors fenêtre ; 0 dès qu'il est dans la fenêtre (balayage tous les 700 px). La capture montre #f2eee6 sur fond encre #0b0b0b (~16 : 1). Faux positif dû aux masques `split-line-mask`, à ne pas corriger ; à garder en tête si un outil externe note le site.
- **F3-D · redondance « à confirmer »** (`site.ts:91, 97, 103`, `formules.astro:26`) : garden party et food truck affichent « Le détail de la formule est à confirmer avec l'équipe » suivi de l'étiquette « À CONFIRMER ». Correction : garder la phrase seule, ou l'étiquette seule.
- **F3-E · hérités de la passe 1, non traités par le réviseur** : `og.jpg` sans texte ni logo (F3-2) ; texte courant mono ~12 px dans les listes de formules à 1440 px (F3-4). « Du sur mesure, pas de menu imposé » (maison, « Ce qui compte ») : « pas de menu imposé » est une reformulation de « sur mesure » (donnees.json : « sur mesure », « flexibilité selon budget »), sans conséquence factuelle.

### Faux positifs du QA revue 2, à ne pas corriger
- « Clavier bloqué » sur /formules/ : déjà établi en passe 1 (18 arrêts distincts, focus visible).
- « Pas de robots.txt / sitemap » : `robots.txt` et `sitemap-0.xml` / `sitemap-index.xml` présents dans `dist/` (relevé dans la liste des fichiers).
- Axe `color-contrast` 404 : réponse brute du serveur ; le vrai `404.html` n'a aucune violation (script maison, 0).
- WARN « phrase répétée » de l'audit : c'est F3-D.

## Ce qui est bien (à ne pas casser)
1. Honnêteté des données : « à confirmer », formulaire marqué démonstration, notes sur les photos d'ambiance, aucun prix ni avis inventé.
2. Loader plafonné à 1,9 s puis sauté pendant la session, sans perte d'identité d'entrée.
3. Mobile réellement composé et pages concepts et maison désormais denses, cases-étiquettes et mécanique de l'en-tête cohérentes sur 7 pages.
