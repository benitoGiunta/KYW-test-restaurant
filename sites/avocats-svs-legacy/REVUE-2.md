# Revue legacy · SVS Avocats · passe 2

Verdict : **PUBLIABLE** (aucun F0 ni F1 ; les six corrections annoncées sont faites ; 2 F2 de CSS à reprendre à la correction)
Findings : F0 = 0 · F1 = 0 · F2 = 2 · F3 = 4

Idée du site : un accueil de cabinet (nom, numéro, adresse, trois avocats) sous le trait carmin du logo, puis matières, équipe, honoraires, aide juridique et contact sur une seule page.

## Scores /10
- Design : 6,5. Hiérarchie nette et logo plus grand, mais le trait n'est plus qu'un filet pâle sur mobile (`h375`).
- Usabilité : 8,5. Adresse visible au premier écran à toutes les tailles mesurées, ancres sous la barre, menu collé à la barre.
- Créativité : 4. Un seul geste propre au cabinet (le trait du logo), le reste en listes et colonnes (`home/planche.png`).
- Contenu : 7. Faits rattachés au dossier, liens précis, deux tournures corrigées ; reste un chapeau creux (R7).
- Technique : 9. 0 erreur console, 0 réponse >= 400, 0 violation axe et 0 débordement sur les 3 pages.

## Vérification des corrections de REVISION-1
| id | état | preuve |
|---|---|---|
| R1 | faite | `href="https://avocats.be/deontologie"` dans `dist/`, HTTP 200, titre « Déontologie \| AVOCATS.BE » |
| R2 | faite | `href="https://avocats.be/aide-juridique"` dans `dist/`, HTTP 200, titre « Aide juridique \| AVOCATS.BE » |
| R3 | faite | `index.astro` : deux phrases, conformes au texte demandé |
| R4 | faite | « Les matières pratiquées par les avocats du cabinet. Les explications sont des informations générales. » |
| R5 | faite | logo 110 / 96 / 80 px, barre 94 / 84 / 73 px, menu à `top` 73 et 84, héros 800 px à 1280 × 800 et 900 px à 1440 × 900 |
| R6 | faite, effet de bord (R11) | bas de l'adresse 530 (320 × 568), 504 (360 × 640), 592 (375 × 667 et 390 × 844) ; trait 250 × 156 à 1440 |

## Findings

### F0
Aucun.

### F1
Aucun.

### F2
**R10 · « Menu » illisible après un clic à la souris sous 60rem** · `src/styles/page.css:109` et `:145`
- Preuve : bouton ouvert et survolé à 768 px, texte rgb(174,4,60) sur rgb(34,45,51), soit 1,93:1 (AA : 4,5:1) ; capture `menu375`. Au toucher : 7,29:1, correct. `.btn:hover` donne le fond sombre, la règle `popover-open` impose le texte carmin. Défaut déjà présent en passe 1, non relevé.
- Correction : ajouter `background: var(--color-paper)` à `.nav:has(.nav__menu:popover-open) .nav__btn`.

**R11 · sur mobile, le trait est un filet de 0,6 px** · `src/styles/page.css:49` et `:142`
- Preuve : sous 60rem le SVG mesure 64 × 40 pour une `viewBox` de 320 × 200 ; le `stroke-width: 3` tombe à 0,6 px. Sur `h375` et `m-01-hero`, il se lit comme une rayure pâle sous l'adresse, alors que c'est la signature du site.
- Correction : dans la requête `max-width: 60rem`, `.trait path { stroke-width: 10; }` (environ 2 px), puis vérifier l'animation.

### F3
**R7** (non traité) · `index.astro` : « Les trois avocats travaillent en français. », chapeau creux.
**R8** (non traité) · `index.astro` : compte tiers dans « Prendre contact », déjà dans les mentions.
**R9** (non traité) · `mentions.astro` : nommer « SVS AVOCATS, société civile d'avocats » comme responsable du traitement.
**R12** · `page.css:28` : le mot « AVOCATS » du logo reste à peine lisible à 110, 96 et 80 px (`h1440`, `h320`). Limite du fichier de la marque (141 × 99) ; le nom est écrit dans le `h1`. Ne pas redessiner.

## Points à confirmer par le cabinet (pas des findings)
Inchangés depuis la passe 1 : « Avocate » pour Me Caruso et Me Willems (déduit du prénom) ; aide juridique tirée de l'annuaire et non du site du cabinet ; Me Willems sans matière.

## Vérifications faites
- Déontologie § 9 : grep sur `dist/`, seules occurrences « spécialiste » (Me Versailles, prouvé au dossier) et deux `%20` d'URL. Aucun avis, chiffre, promesse, tarif ni formulaire ; mention de confidentialité présente ; Mentions avec BCE et barreau.
- Mention maquette, logo KYW, `noindex`, `lang="fr"`, un seul `h1` sur les 3 pages ; JSON-LD `LegalService` sans donnée inventée.
- Largeurs 320, 360, 375, 390, 768, 961, 1024, 1280, 1440 : aucun débordement, aucune cible sous 44 px hors pied KYW.
- Ancres et menu : titres sous la barre, menu refermé après clic.
- La violation `color-contrast` de `QA-revue2.md` porte sur la 404 générique de la racine (`dist/404.html`, page des restaurants servie par `serve.mjs`), pas sur le site. `avocats-svs/legacy/404.html` : 0 violation à 390 et 1440.
- Build : non relancé (exit 0 dans `QA-revue2.md`, `dist/` postérieur à `src/`). sloplint : non revérifié (`--render` n'a pas pu lire l'URL locale) ; la révision annonce 0 FAIL, 0 WARN.

## Ce qui est bien (à ne pas casser)
1. Contact immédiat : numéro dans la barre fixe, « Appeler » et adresse au premier écran, même à 320 × 568.
2. Sobriété factuelle : aucune section inventée, spécialisation réservée à Me Versailles.
3. Accessibilité de base : cibles de 44 px, menu au clavier et sans script (Popover), mouvement réduit respecté.
