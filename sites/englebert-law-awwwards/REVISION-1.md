# Révision 1 (avocat v1, awwwards) : englebert-law

Révision ciblée F0, F1, F2. Build : `scripts/q.sh revision-build pnpm build:site sites/englebert-law-awwwards` (7 pages, OK). Vérification : script Playwright temporaire à 1440, 390 et 360 px, captures ciblées, grep sur `dist/`. Pas de QA complète.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrige | « La méthode de calcul et de facturation figure dans les conditions générales d'intervention (PDF). » (honoraires.astro) | grep : ancienne phrase absente |
| F1-1 | corrige | pas de remise à zéro au retour arrière ni avec une ancre ; Lenis aligné sur la cible (engine/astro.ts, index.ts, scroll.ts) | 2 ancres depuis l'accueil, 1440 et 390 : haut de cible à 0 px ; retour arrière : position non nulle restaurée |
| F1-2 | corrige | mots-clés en texte courant séparé par des points médians ; le trait reste aux liens d'ancre (matieres.astro, base.css) | capture 390 |
| F1-3 | corrige | « Trois matières. » (index.astro) | grep |
| F2-1 | corrige | phrase sur l'honoraire de résultat complémentaire, fixé en concertation (donnees.json `honoraires.methode`) (honoraires.astro) | grep : 1 occurrence |
| F2-2 | corrige | h1 : barre fermée dès le premier rendu, levée en CSS (0,15 s + 0,6 s), une fois par session (Base.astro, base.css, trait.ts) | fond du trait 101 % au chargement, 0 % à 2 s ; classe `premiere` absente après navigation |
| F2-3 | corrige | barres 0,28 s et 0,32 s (motion/setup.ts) | rideau visible 785 à 811 ms (1440 et 390) |
| F2-4 | corrige | accueil : trois lignes courtes tirées du texte du cabinet et lien « Le cabinet » ; texte complet sur la page cabinet (index.astro, site.ts) | build |
| F2-5 | corrige | `--t-s` 17 px, `--t-xs` 14 px, boutons 17 px (tokens.css, base.css) | mesuré : téléphone 17 px, légende 14 px |
| F2-6 | corrige | meta « lien vers la carte » (rendez-vous.astro) | grep |
| F2-7 | corrige | « 6e étage, bte 7 » (site.ts : mentions, pied, contact, JSON-LD) ; règle aussi F3-3 | grep : 23 occurrences, aucun « 6ème » |
| F2-8 | corrige | photo alignée sur le haut du h1, fond blanchi et fondu (multiply), hauteur bornée (index.astro) | pixel du fond photo = fond de page (243,245,246) ; crédit sous 900 px |
| F2-9 | corrige | en-tête sur une rangée avec « Appeler » ; numéro visible sous l'adresse du hero (Base.astro, base.css, index.astro) | hauteur 86 px (136 avant), aucun débordement à 390 et 360 sur 6 pages |
| F2-10 | corrige | trois formulations (site.ts, cabinet.astro) | grep : anciennes absentes |

F3 non traités hors F3-3. Bilan : 14 corrigés, 0 refusé, 0 impossible. Aucune erreur JS. Site jugé publiable, sous réserve de la revue suivante.
