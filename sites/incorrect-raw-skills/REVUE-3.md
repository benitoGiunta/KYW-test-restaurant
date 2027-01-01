# Revue raw-skills · INCORЯECT · passe 3

Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site : une affiche de pizzeria rock, vert nuit et ambre, coupes en biais, où une lettre des grands titres se retourne comme le Я de l'enseigne.

## Vérification de la révision 2

| id | état | preuve |
|---|---|---|
| R22 | confirmé | Maj+Tab depuis le bas, 5 pages à 360, 390 et 720 x 450 : Venir, La maison, La carte à y = 0, Réserver à y = 48, logo à y = 54 ; sans focus, en-tête de retour à -44 |
| R23 | confirmé | captures de fenêtre à 360, 390, 412, 768, 820, 844 x 390, 1024, 1440, 1920 : plus d'arête à travers le titre ; h1 mesuré sur les pixels : min 3,51 (1920), 4,76 à 5,41 (844 à 1440), 7,26 et plus en colonne, 0 % sous 3:1 ; baseline 12,95 et plus |

Point laissé ouvert par la révision (ordre de focus sous 768 px : logo avant la navigation affichée au-dessus) : tout reste visible au focus, non retenu.

Contrôle de non-régression sur le `dist/` : 5 pages x 9 tailles (45 cas), 0 débordement, 0 erreur console, 0 requête en échec, 0 lien interne mort, un `h1`, `noindex`, mention et logo KYW sur chaque cas. Seul `src/styles/global.css` est postérieur à la révision 1 ; `src/data/donnees.json` est identique à la source. La violation de contraste « 404 » du QA vient de l'adresse inexistante sondée par le crawl ; `404.html` du site n'en a aucune.

## Scores /10

- design : 8. La photo du hero se fond dans le fond à toutes les tailles (captures 360 à 1920) ; reste la pastille de la baseline (R25).
- usabilité : 8. Navigation visible au clavier ; en Maj+Tab, des liens de page passent encore sous l'en-tête (R26).
- créativité : 7. Le Я retourné reste une signature propre à ce restaurant.
- contenu : 8. Données identiques à la source, aucun texte modifié par la révision 2.
- technique : 8. 45 cas propres ; CLS 0 et LCP mobile 1,5 s (QA) ; axe : un seul motif, le doublon `contentinfo`.

## Findings

### F0 bloquants

Aucun.

### F1 majeurs

Aucun.

### F2 mineurs

- **R26** (antérieur à la révision 2, non relevé aux passes précédentes) `src/styles/global.css:68` (en-tête `sticky`, aucune `scroll-margin-top` sur les liens de page). En Maj+Tab, le navigateur amène le lien focalisé en haut de fenêtre, sous l'en-tête : il est entièrement masqué (WCAG 2.4.11). Mesuré à 390 (La maison, article de presse ; Venir, « Ouvrir le plan »), à 720 x 450 (pied : La carte, Accueil, sur les 4 pages), à 1024, 1280 et 1440 (carte, liens d'index ou de rubrique ; Venir à 1024, « Réserver une table »). Preuve : capture à 720 x 450, « Accueil » focalisé à y = 0 derrière un en-tête de 56 px. Correction essayée en injection : `main :is(a,button,summary,[tabindex]), .pied a { scroll-margin-top: 8rem; }` supprime les cas de masquage vertical (les relevés restants, sur l'index horizontal de la carte, sont dus à la mesure trop tôt : 0 sur 19 après 1,5 s).

### F3 finitions

- **R18** (non traité) « à » reste en fin de ligne avant « Namur » à 360, 390, 412 et 1440 ; « La carte, lue à l'envers » ne dit rien de la carte.
- **R19** (non traité, non remesuré) Carte à 1440 : revenu en haut, l'index marque « Cocktails ».
- **R20** (non traité) axe, 45 cas : `landmark-no-duplicate-contentinfo` (`.pied`). Correction : `div` au lieu de `footer`.
- **R21** (non traité) La mention « le futur classic de la maison » du M.A.G.A est absente de la page carte construite.
- **R24** (non traité) « Chescesake » : graphie du PDF du restaurant, à lui demander.
- **R25** (atténué) À 844, 1024 et 1440, un rectangle `--nuit` reste perceptible derrière la baseline (`.scene__pied p`). Correction : `background: none`, le contraste tient avec le fondu (à remesurer après retrait).
- **R27** `src/styles/global.css:80`. Après un toucher sur « Réserver » (contexte tactile, 390), le focus reste sur le lien : l'en-tête garde ses deux rangées (104 px) au défilement. Correction : `.entete:has(:focus-visible) { top: 0; }` à la place de `:focus-within`, puis refaire le test Maj+Tab.

## Ce qui est bien

1. R22 et R23 sont corrigés en deux règles CSS, sans effet de bord sur les 45 cas.
2. Le titre du hero gagne en contraste et la photo reste lisible (mains, pizzas, bouteille).
3. La navigation, la réservation et la carte complète restent accessibles à toutes les largeurs.

## Méthode et limites

`QA-revue3.md` et ses planches (accueil, carte), captures postérieures au `dist/`, lui-même postérieur à la révision ; puis scripts ciblés : balayage 5 pages x 9 tailles, clavier Tab et Maj+Tab, toucher, pixels du hero. Survol et transitions : repris du QA, non rejoués. Horaires, prix et notes d'avis restent à confirmer auprès du restaurant. Serveur local (port 4771) arrêté par son PID.
