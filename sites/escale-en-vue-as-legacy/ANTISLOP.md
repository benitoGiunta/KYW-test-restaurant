# ANTISLOP : Escale en Vue ! legacy (copie `-as`)

Skills : antislop 4.1.4 (cœur + ui, copywriting, human, layoutmobile), frontend-design (Anthropic, main du 22/12/2026), avoid-ai-writing-fr 1.0.0.
Mode antislop : `during`, choisi par la consigne de la session mère (R&D). Design Read et dials : `DESIGN.md`.

La variante d'origine sortait déjà d'une passe Hallmark : 0 signalement Impeccable, pas de capitales espacées, pas de surtitres, pas de tiret cadratin. Les retouches portent sur le texte.

## Changements (texte, avoid-ai-writing-fr)
1. Hero : « Cuisine fraîcheur, créative et locale » (triade tronquée) → les quatre mots du restaurant « fraîcheur, créative, familiale et locale ».
2. Mention de saison : « Saison 2026 : du 19 juin au 6 septembre. Saison 2026 terminée. » (répétition) → « Saison 2026 terminée (du 19 juin au 6 septembre). »
3. Titre de la carte « À table, sans chichi. » (formule d'aphorisme, « sans chichi » non sourcé) → « Ce qu'on sert en saison. »
4. Lieu : « à deux pas de Namur » (cliché de proximité) → « à Dave, section de Namur ».

## Delivery Gate (rapport complet)

### Bloc 1 : Hard Gate
- R-02 PASS : 0 tiret cadratin dans le texte rendu et dans `src/`.
- R-03 PASS : 390 px, `scrollWidth` = 390 ; nav repliée en menu ; cibles de 44 px et plus.
- R-17, R-18, R-23, R-36, R-38 PASS : rien d'ajouté, aucun chiffre ni témoignage.
- R-24 PASS : 3 ancres (#horaires, #carte, #venir), toutes présentes (vérifié).
- R-25 PASS : Impeccable 0 `low-contrast` avant et après.
- R-26 PASS : `tel:`, `mailto:`, ancres, liens externes ; menu en `popover` qui s'ouvre et se ferme (Échap vérifié).
- R-27 PASS (sans objet), R-28 PASS, R-33 PASS, R-34 PASS (sans objet).
- R-32 PASS : lien d'évitement, `:focus-visible` d'origine.
- R-35 PASS : build OK ; Chromium : 12 liens à 200, ancres présentes, menu ouvert et fermé, 0 erreur console ; captures 1440 et 390.
- R-37 PASS (`DESIGN.md`). R-39 PASS. R-40 PASS (photo du hero `eager` + `fetchpriority="high"`). Performance non mesurée.

### Bloc 2 : Purpose-Gate
R-01, R-04, R-06, R-07, R-08, R-09, R-10, R-13, R-22 PASS (rien de concerné). R-12 PASS : une ombre, sur la fiche de la carte (papier posé). R-14 PASS : rangées, pas de cartes identiques. R-19 PASS : survols et ouverture du menu seulement.

### Bloc 3 : Liveliness
Dials déclarés ; tuiles de jours comme motif et point focal de la section horaires ; un accent pêche sur les boutons d'appel ; Design Read déclaré : PASS.

### Bloc 4 : Craftsmanship et Quality Locks
C-1 à C-5 PASS ; R-05, R-11 (24 px cartes, 16 px contrôles, pilule pour la nav), R-15, R-16, R-20, R-21 (vert du logo), R-29, R-30, R-31 PASS.

**Gate : PASS.**

## Impeccable 4.13.20
Avant : 0. Après : 0.
