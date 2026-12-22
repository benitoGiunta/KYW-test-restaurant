# ETAT · d14-regles-de-chantier

## Fait (phase 1, 22/12/2026)
- DESIGN.md ; socle copié ; dépendances installées ; polices League Gothic et Atkinson dans `public/fonts/`.
- Pages : accueil (affiche, 5 règles, devis, services, garanties), chantiers, services, devis, 404.
- Contenu dans `src/data/site.ts` (données client + `regles`, `textes`, `dimensions`).

## Fait (phase 2, 22/12/2026)
- Préchargement des polices corrigé (2 × 404 : noms de fichiers faux dans Base.astro), 0 erreur console.
- Remplissage des règles et du numéro géant au pixel : `src/motion/ajuste.ts` (`data-ajuste`, `data-ajuste-ref`,
  `data-ajuste-max`), branché par `onPage` dans `motion/setup.ts` ; plafond CSS relevé à min(30rem, 60svh).
  Mesuré : mot le plus long = largeur des colonnes 2-4 à 1440, 1024, 820 et 390 (écart < 1 %) ; aucun débordement.
- Mouvement M0 acté (voir DESIGN.md, « Mouvement ») : rideau masqué, transition instantanée même en mouvement réduit,
  `setLoaderFormat` retiré ; `engine/transition.ts` : `setTransition(t, alsoReduced)`.
- Alignement : tout contenu décalé de `--u` depuis les filets de la grille (titres de section, affiche en mobile,
  pied de page sur 4 colonnes avec filets, numéro géant calé à gauche). Garanties : cadres remplacés par des filets
  (passe « retire un accessoire »).
- Affiche mobile : accent de RÈGLES qui touchait le I de CINQ, séparé (padding 0,1em par ligne).
- Photos transformation-01/02/03 rognées (marges blanches et logo du site client) ; `dimensions` à jour.
- États hover/actif/focus par rôle (base.css, bloc « États actifs »).
- Build OK ; captures ciblées accueil 1440/390 et services, chantiers, devis, 404 à 1440/390 : 0 débordement, 0 erreur.
- Planche à côté de l'étalon elicyon faite : composition multi-corps tenue ; plus brute, assumé.

## Reste
- Phase 3 : QA navigateur (axe, clavier, LCP/CLS), `public/og.jpg` (encore celui du socle), apercu.png, FICHE.md,
  RAPPORT.md.

## Pièges
- Build : chemin relatif `gabarits/<nom>` (un chemin absolu est refusé par build-site.mjs).
- `ajuste.ts` : enfants en bloc = une ligne chacun ; enfants en ligne = l'élément entier est la ligne. Ne pas mettre
  `data-ajuste` sur un élément au-dessus de la ligne de flottaison (CLS).
- Règle 4 volontairement nue (voir DESIGN.md, écarts) : ne pas y ajouter de preuve.
- Atkinson Hyperlegible dessine le zéro barré (TVA, horaires) : choix de la police, pas un bug.
- `pnpm-lock.yaml` modifié par l'ajout du paquet (à commiter par la clôture, avec `gabarits/` et `dist/gabarits/`).

## Fait (phase 3, 22/12/2026)
- QA : 5 pages à 1440 et 390, axe sans violation, 0 erreur, 0 débordement, clavier OK ; `og.jpg`, `apercu.png`,
  FICHE.md, RAPPORT.md ; build à jour dans `dist/gabarits/`. Rien ne reste (remplace « Reste » ci-dessus). Non commité.

## Révision 1 (22/12/2026) · voir REVISION-1.md
- Fait : méthode de chantier (accueil), zone d'intervention (bloc devis + pied), filets masqués derrière les cellules
  (fond retiré de 1 px par bord), survol commun inversion noire + filet rouge 6 px, bandes basses réduites, numéros
  rouges sur devis/services/chantiers, interligne 404, photos de chantiers à 400 px, espace note/formulaire en mobile.
- Non fait : zéros barrés d'Atkinson (dessin de la police). Build OK, non commité.
- Piège : un filet de grille tombe dans le dernier pixel de la cellule de gauche ; un fond plein le cache : garder le
  fond `linear-gradient … 1px 0 / calc(100% - 2px)`.

## Révision 2 (22/12/2026) · voir REVISION-2.md
- Fait : photo-preuve des règles sur les colonnes 3-4 sous le filet ; filets continus (bloc devis, formulaire recalé
  sur la grille) ; titres de services composés sur plusieurs corps ; intitulés du devis en capitales numérotées ;
  sélecteur sur 2 colonnes ; survol du logo. Build OK, non commité.
- Non fait : preuves des règles 2/4/5 (écart assumé), filet doublé sous l'en-tête, zéros barrés, transition (M0).
- Piège : le compteur des intitulés du formulaire utilise `content: … / ''` pour ne pas entrer dans le nom accessible.
