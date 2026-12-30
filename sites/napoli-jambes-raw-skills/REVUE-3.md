# Revue raw-skills · Pizzeria Napoli Jambes · passe 3

Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site : le nœud papillon tricolore du logo devient la structure, 30 cm à gauche, 50 cm à droite, le nom de la pizza au nœud.

F0 : 0 · F1 : 0 · F2 : 0 · F3 : 9.

## Scores /10

- Design : 7. Héros, ailes de prix, frise horaire et 404 rendus sans défaut à 1440 et 390.
- Usabilité : 8. `scrollWidth` égal à la largeur sur 5 pages × 6 largeurs (320 à 1440) ; liens et ancres internes en 200.
- Créativité : 7. La carte en deux tailles porte l'idée.
- Contenu : 8. 142 prix affichés pour 143 en source (seul le doublon écarté manque, aucun prix ajouté) ; comptes cohérents entre accueil, carte et maison.
- Technique : 8. Build OK, 0 erreur console, 0 violation axe grave, LCP mobile 1776 ms, CLS 0.

## Vérification de REVISION-2.md

| Id | Annoncé | Constaté |
|---|---|---|
| F1-1 | corrigé | oui : ruban 30, 13, 21, 4, 7, 5, 20 ; titre « La carte en sept familles » sans total ; 0 « 59 Pizzas » et 0 « 143 références » sur l'accueil |
| F1-2 | corrigé | oui : une seule « Fior di latte » (13,00 / 26,50) ; « 13 pizzas, 26 prix » ; maison « 43 pizzas » (30 + 13) et « 142 références » ; comparaison automatique carte / `donnees.json` : seul le 13,00 en double est écarté |
| F2-1 | corrigé | oui : « AVENUE DU BOURGMESTRE JEAN MATERNE » entier sur le plan à 320, 360, 390 et 1440 |

Le doublon fior di latte reste à confirmer avec le restaurant (note côté données).

## Findings

### F0, F1, F2

Aucun.

### F3 finition

- **F3-1 · Navigation d'en-tête à 320 px** : « La carte » et « La maison » sur deux lignes (liens de 77 px de haut contre 50). `white-space: nowrap` et écart réduit (`src/styles/site.css`).
- **F3-2 · Coquilles de la carte** : « jambon de parme » (3 fois), « Sauce tomates, fruits de mer », « Tomates crème, scampis » (`src/data.ts`, `propre`).
- **F3-3 · Titre du héros sur quatre lignes à 390 px** (planche accueil, `m-01-hero`).
- **F3-4 · Mot rouge en italique et surtitre répétés** sur les pages ; sur Infos, le chapeau redit le titre.
- **F3-5 · axe `region` (modéré)** sur `.cta-mobile`, 5 pages à 390 px.
- **F3-6 · Image du héros de 780 Ko** en grande largeur (audit).
- **F3-7 · Mention « Hallal »** absente ; ne l'ajouter que si elle est confirmée.
- **F3-8 · Plan à 320 px** : le haut du « J » de « Jambes » touche la bande de l'avenue (capture ciblée Infos 320).
- **F3-9 · Téléphone à 320 px** : « 081 30 45 51 » déborde de la gouttière de droite, sans défilement horizontal (capture Infos 320).

## Écarts apparents non retenus

- La violation axe `color-contrast` de `QA-revue3.md` vient de la 404 générique de la racine `dist/` (titre « Page introuvable · KYW »), servie par `serve.mjs`. Le `404.html` du site n'a que le point F3-5.
- L'erreur console `ViewTransition` de la passe 2 ne s'est pas reproduite (shoot avec navigation, puis 30 chargements de page).
- Les 12 tirets de l'audit sur Infos sont des plages horaires.

## Ce qui est bien

1. La ligne « ailes » (30 cm, nom au nœud, 50 cm), lisible sur mobile.
2. La 404 à deux ailes écartées et la frise horaire en barres vertes et rouges.
3. La base technique : noindex, mention et pied KYW, JSON-LD avec adresse et horaires, liens valides, aucun débordement.

## Méthode

Planches et chiffres de `QA-revue3.md` (accueil, carte), script Playwright sur 5 pages (dont Infos et `404.html`) × 1440, 1024 (mouvement réduit), 768, 390, 360 et 320 px (débordement, console, liens ; axe à 1440 et 390), captures ciblées Infos, Maison, 404 et accueil, prix de `dist/` comparés à `donnees.json`. Liens externes non testés.
