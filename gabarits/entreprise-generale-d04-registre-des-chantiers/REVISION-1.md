# Révision 1 : entreprise-generale-d04-registre-des-chantiers

Corrections de `JURY-1.md` (passe 1), le 22/12/2026. Build final : `scripts/q.sh d04-rev1-build node scripts/build-site.mjs …`,
exit 0, 12 pages. Vérification ciblée : script Playwright de session (1440 × 900 et 390 × 844, serveur 4508 arrêté),
journal `.logs/d04-rev1-verif.log`, captures dans le scratchpad (`d04-rev1-*.png`, planches `d04-rev1-planche1/2.png`).
0 erreur console. Pas de QA complète : la passe de jury 2 la fera.

| # | Gravité | Correction | Statut | Preuve |
|---|---|---|---|---|
| 1 | F1 design | Photo de survol franche, dans une zone réservée, sans pavé blanc | **Fait** | Bureau (motion + pointeur) : la photo de la ligne active occupe les colonnes 8 à 12 jusqu'au bord de la page, en 4:3, **586 × 440 px, 41 % de la largeur** ; aucune information n'occupe plus cette zone (titre, métiers, phases, photos passés sous le type, colonnes 2 à 7) : **0 collision** texte visible / photo au repos, au survol de la ligne 3 et de la ligne 6 ; fonds papier des libellés supprimés. Ancrage vertical : vers le bas (lignes 1-2), centré (3-5), vers le haut (6-7) ; ouverture en clip-path depuis la ligne. Suivi du pointeur en x retiré (zone fixe). `home-repos`, `home-survol-3`, `home-survol-6`. |
| 2 | F1 design | Type en vrai display, colonnes secondaires allégées, ligne active par défaut | **Fait** | Type `clamp(2.75rem, 6vw, 8rem)`, interlignage 0,88, approche -0,045em : **86,4 px** à 1440 (36 px avant) ; infos en 14 px, métiers/phases/photos en gris, sur une sous-grille alignée sur les en-têtes. Au repos la ligne 01 est active (n° bleu, photo ouverte, image `fetchpriority=high`) : la frame d'arrivée tient seule (`home-repos`). Hors bureau (mobile, mouvement réduit, sans pointeur), mise en page inchangée (`ligne__infos` en `display: contents`). |
| 3 | F2 design | Galerie de fiche en registre : vues numérotées, phase, rythme varié, largeur bornée | **Fait** | « Vue 01 · En chantier / Terminé · sujet » (état lu du champ `avant` des photos) ; rythme grande à gauche (8 col.), paire (6 + 6), grande à droite ; une vue « en chantier » suivie d'une « terminée » forme toujours une paire avant/après ; portrait jamais en grand. Largeur max 60rem (sources 960 px) : grandes 906 px, paires 671 px à 1440 ; écarts réduits (`u × 5`). `fiche-vues`, `fiche2-vues`, `mobile-fiche` (une colonne, 0 débordement). |
| 4 | F2 technique | Morph réservé à la ligne cliquée | **Fait** | `transition:name` retiré du registre et de la fiche ; `data-vt` + noms posés à la demande (`motion/setup.ts`) : éléments du lien cliqué, ou en-tête de fiche quand on va au registre ; page d'arrivée nommée en `astro:before-swap` d'après les noms posés. Accueil → Services : **0 élément nommé** (`vers-services-90`) ; ligne → fiche : morph type + photo conservé (`clic-250`) ; fiche → registre et « Réalisation suivante » passent par le même mécanisme (`retour-250`). |
| 5 | F2 usabilité | Un même geste de survol pour les liens primaires | **Fait** | Trait qui se dessine (dégradé `background-size`) sur nav, logo, tri, `.link` (dont téléphone) : inactif `0% 2px → 100% 2px`, actif (« Registre », « Numéro ») et liens de texte `100% 1px → 100% 2px` ; mesuré sur les 5 cas, aucun n'est plus « couleur seule » ni sans changement. |
| 6 | F2 contenu | Astérisque sur les titres hors registre | **Fait** | `services/` : 13/13 liens de réalisation finissent par « * » + note `* {mentionExemple}` sous la liste ; « Réalisation suivante » : « Maison en brique à grande baie cintrée* » (mention déjà dans le cartouche de la fiche). |
| 7 | F3 design | Champ fichier natif en anglais | Non fait | Le libellé « Choose Files » vient de la langue du navigateur (Chromium headless en anglais), pas de la page ; un libellé français exige un composant (label + input masqué + liste des fichiers), plus d'une ligne. À reprendre si le jury 2 le maintient. |
| 8 | F3 usabilité | Communes et engagements soulignés comme des liens | **Fait** | `.zone li` en étiquettes (filet 1 px gris sur tout le pourtour, plus de soulignement noir) ; une règle CSS, accueil et entreprise. |
| 9 | F3 contenu | « Annexe bardée de bois et terrasse » répétée 3 fois sur Services | Non fait | Le chantier relève de trois services ; regrouper les renvois demande de restructurer la page (plus d'une ligne). |

Fichiers touchés : `src/components/Registre.astro`, `src/styles/base.css`, `src/motion/setup.ts`,
`src/pages/realisations/[slug].astro`, `src/pages/services.astro`. Leçon ajoutée : `agents/lecons/revision.md`.

À regarder en jury 2 : ligne 3 survolée près du bas de l'écran, la photo centrée peut déborder du viewport (pas du
registre) ; quand le pointeur quitte le registre, la ligne 01 se rouvre en 0,5 s (visible si l'on clique la nav aussitôt).
