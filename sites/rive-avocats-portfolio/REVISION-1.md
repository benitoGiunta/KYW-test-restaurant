# Révision 1 · Rive Avocats · portfolio (revue REVUE-1.md)

Périmètre : F0 (aucun), F1 (R1, R2), F2 (R3 à R8). F3 non traités. Build `pnpm build:site` : OK, 14 pages. Vérification ciblée Playwright (`.logs/rive-revision-verif.log`).

| id | décision | changement (fichier) | preuve |
|----|----------|----------------------|--------|
| R1 | corrigé | nav mobile sur une ligne (`nowrap`, `space-between`, corps borné en vw) ; en-tête masqué par `translate: 0 calc(-100% - 1rem)` (`base.css`) | 320/360/375/390 : 1 ligne, en-tête 109 px, `scrollWidth` = largeur, bas à -16 px une fois masqué |
| R2 | corrigé | toutes les matières sur les cartes (`Equipe.astro`) | Richir : 3 matières ; Velle : 4 (celles de `site.ts`) |
| R3 | corrigé | adresse et deux lignes nommées en bas à gauche du hero dès 768 px (`base.css`) | 768, 1024, 1280×720, 1440, 1920 sur 10 pages : visibles dans le premier écran, aucun recouvrement du titre ni de l'arche |
| R4 | corrigé | destinataire de repli selon la matière (accroche de la matière ; pénal : Me Velle), annoncé avant le bouton (`rendez-vous.astro`) | défaut Richir ; pénal Velle ; « Je ne sais pas » Richir ; e-mail préparé en pénal pour Velle |
| R5 | corrigé | un paragraphe par fiche repris de `donnees.json` > `bio`, sans « deux ans » (`site.ts`, `avocats/[id].astro`) | « Moria » présent sur la fiche Richir |
| R6 | corrigé | lien vers https://avocats.be/deontologie (`mentions.astro`) | page vérifiée le 24/12 : HTTP 200, titre « Déontologie \| AVOCATS.BE » |
| R7 | corrigé | le bouton « Rendez-vous » part avec l'en-tête (le `translate` en fait son bloc conteneur) | après descente : bas du bouton à -13 px ; à la remontée : revenu à 12 px du haut |
| R8 | corrigé | phrase du hero retirée de la liste de l'accueil ; déroulé réduit aux titres + lien sur matières et fiches ; `/avocats/` ne redit plus présentation ni valeurs | liste sans la phrase ; 0 paragraphe d'étape sur matière et fiche, lien présent ; accueil inchangé (3) |

Grep déontologie § 9 sur `dist/rive-avocats/portfolio/` : 0 occurrence.
