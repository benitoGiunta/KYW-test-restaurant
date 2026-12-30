# Revue raw-skills · Pizzeria Napoli Jambes · passe 2

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site : le nœud papillon tricolore du logo devient la structure, 30 cm à gauche, 50 cm à droite, le nom de la pizza au nœud.

F0 : 0 · F1 : 2 · F2 : 1 · F3 : 8.

## Scores /10

- Design : 7. Frise horaire en barres pleines et 404 à deux ailes en aplat : les deux effets « rendu cassé » de la passe 1 ont disparu.
- Usabilité : 8. Bas des actions du héros à 871 px pour 900 ; `scrollWidth` égal à la largeur sur 5 pages × 7 largeurs.
- Créativité : 7. Les ailes de prix restent propres à la carte en deux tailles.
- Contenu : 6. Boissons en français et faux article retiré, mais l'accueil annonce « 59 Pizzas » pour 30 pizzas et la carte affirme à tort « en 30 cm seulement » pour la Fior di latte.
- Technique : 8. 0 violation axe grave, 0 lien interne mort, LCP mobile 1772 ms, CLS ≤ 0,005 ; une erreur console au shoot, non reproduite.

## Vérification de REVISION-1.md

| Id | Annoncé | Constaté |
|---|---|---|
| F0-1 | corrigé | oui : 0 « Votre commande » et 0 « 0,00 € » dans `dist/`, 143 références, 20 boissons |
| F1-1 | corrigé | oui : `elementFromPoint` rend la légende aux 7 largeurs ; alt non relu |
| F1-2 | corrigé | oui : actions à 871 px (1440 × 900), 761 px (1024 × 768) |
| F1-3 | corrigé | oui pour l'accueil et la maison ; la carte garde un défaut voisin (F1-2 ci-dessous) |
| F1-4 | corrigé | oui : titres « Horaires, adresse, téléphone » et « Téléphone », 0 « Par téléphone » ou « appeler ». Refus de « numéro à confirmer » accepté (R14) |
| F1-5 | corrigé | oui : 20 libellés français, triés par type puis format |
| F2-1 | corrigé | oui : 0 débordement à 320 px |
| F2-2 | corrigé | oui : barres pleines, repères alignés (Infos 1440) |
| F2-3 | corrigé | oui pour le repère « 55 » (au bord de la voie) ; nom de rue coupé à 320 px (F2-1 ci-dessous) |
| F2-4 | corrigé | oui : 404 à 1440 et 390 |
| F2-5 | corrigé | oui : 7 familles, rangées pleines ; les nombres affichés sont faux (F1-1 ci-dessous) |
| F2-6 | corrigé | oui : 0 ancienne formulation |

## Findings

### F0 bloquant

Aucun.

### F1 majeur

**F1-1 · L'accueil annonce « 59 Pizzas » et « 27 Pizzas spéciales » : ce sont des nombres de prix** (`src/data.ts:102-103`, `src/pages/index.astro:46-48`)
- Preuve : accueil 1440, ruban « 59 Pizzas / 27 Pizzas spéciales ». La carte dit « 30 pizzas, 59 prix » et « 14 pizzas, 27 prix », son index « Pizzas 30 / Pizzas spéciales 14 ». La maison dit « 44 pizzas ».
- Effet : l'accueil gonfle presque du double le nombre de pizzas et contredit deux pages ; le lien mène à une liste de 30.
- Correction : dans le ruban, afficher `lignes.length` pour les deux familles jumelées, ou écrire « 59 prix ». La somme des sept nombres ne vaudra alors plus 143 : garder « 143 références » comme donnée à part, ou titrer sans total.

**F1-2 · Fior di latte listée deux fois, dont une « en 30 cm seulement » alors qu'elle existe en 50 cm** (`src/data.ts:57`, `jumeler`)
- Preuve : `donnees.json` contient « Pizza fior di latte » dans Pizzas 30cm (13,00), Pizzas 50cm (26,50) et Pizzas spéciales 30cm (13,00). La carte affiche « 30 cm 13,00 € · 50 cm 26,50 € » puis, sous les spéciales, « 30 cm 13,00 € · en 30 cm seulement ». L'audit signale aussi la phrase répétée.
- Effet : information fausse sur un format disponible. La maison compte « 44 pizzas » (`maison.astro:6`) pour 43 noms distincts.
- Correction : écarter des spéciales la ligne déjà présente dans Pizzas avec le même prix (ou lui donner son prix 50 cm), puis compter les noms distincts (43). Signaler le doublon côté données.

### F2 mineur

- **F2-1 · Nom de rue coupé sur le plan à 320 px** (`src/styles/site.css:206-207`, `272-276`). Capture Infos 320 : « …ENUE DU BOURGMESTRE JEAN MATERN… ». Complet à 390. Correction : sous 22 rem, réduire le corps et l'interlettrage du libellé, ou le passer sur deux lignes.

### F3 finition

- **F3-1 · Une erreur console au shoot** : accueil desktop, `pageerror: Transition was aborted because of invalid state. ViewTransition opt-in disabled` (`.shots-…-revue2/home/report.json`). Non reproduite en navigation accueil, carte, maison, infos puis retour, avec et sans reduced motion. Probablement liée à la séquence du shooter (hypothèse) ; à revérifier, `PUBLIABLE` exige 0 erreur console.
- **F3-2 · Navigation d'en-tête à 320 px** : « La carte » et « La maison » se coupent chacun sur deux lignes (capture Infos 320). Ajouter `white-space: nowrap` et réduire l'écart.
- **F3-3 · Coquilles de la carte toujours là** (F3-1 de la passe 1) : « jambon de parme » (3 fois), « Sauce tomates, fruits de mer », « Tomates crème, scampis ».
- **F3-4 · Titre du héros sur quatre lignes à 390, 360 et 320 px** (F3-2 passe 1).
- **F3-5 · Mot rouge en italique et surtitre répétés** sur presque chaque page (F3-3 passe 1) ; sur Infos, le chapeau redit le titre (« Horaires, adresse, téléphone » puis « Horaires, téléphone, … »).
- **F3-6 · axe `region` (modéré)** sur `.cta-mobile`, 5 pages à 390 px (F3-4 passe 1).
- **F3-7 · Image du héros de 780 Ko** en grande largeur (audit ; F3-5 passe 1).
- **F3-8 · Mention « Hallal »** toujours absente (F3-6 passe 1) ; ne l'ajouter que si elle est confirmée.

## Ce qui est bien

1. La ligne « ailes » (30 cm, nom au nœud, 50 cm), lisible aussi sur mobile.
2. La 404 à deux ailes écartées et la frise horaire en barres vertes et rouges.
3. La base technique : noindex, mention et pied KYW, liens et ancres internes valides, aucun débordement de 320 à 1920 px.

## Méthode

Build existant (aucun fichier de `src/` plus récent que `dist/`), planches du QA (accueil, carte), script Playwright sur 5 pages × 1920, 1440, 1024, 768, 390, 360 et 320 px (débordement, console, légende, liens ; axe à 1440 et 390), captures ciblées Infos, Maison, 404 et accueil, texte de `dist/` comparé à `donnees.json`. Liens externes non testés.
