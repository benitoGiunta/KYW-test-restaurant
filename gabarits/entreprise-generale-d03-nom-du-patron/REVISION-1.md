# RÉVISION 1 : entreprise-generale-d03-nom-du-patron (corrections de JURY-1.md)

22/12/2026. Entrée : `JURY-1.md` (0 F0, 0 F1, 7 F2, 5 F3). Corrections faites dans le système de `DESIGN.md`
(cases à filets 1 px, aplat craie déplié pour les actions, filet brique pour les cases liens, radius 0, aucun effet
ajouté). Build final : `scripts/q.sh d03-rev1-build pnpm build:site gabarits/entreprise-generale-d03-nom-du-patron`
(13 pages, OK). Vérifications : `/tmp/claude-0/s/467410499116/scratchpad/d03-rev1-verif.mjs` et `d03-rev1-verif2.mjs`
(serveur port 4515, arrêté), journaux `.logs/d03-rev1-verif.log`, `.logs/d03-rev1-verif2.log`, captures
`d03-rev1-*.png` et `d03-rev1b-*.png` du scratchpad.

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F2 design | Grille chantiers trouée (photo portrait) | **fait** | Cause : `min-height: auto` d'une boîte à `aspect-ratio` (le contenu portrait l'agrandissait). `.chantier figure { min-height: 0; position: relative }` + image en `inset: 0`. Mesure accueil 1440 : 4 cartes `648/492` (case/photo), identiques ; capture `d03-rev1-home-chantiers.png`. |
| 2 | F2 technique | LCP mobile services 3 568 ms, chantiers 4 232 ms | **fait** | Variantes `-640.webp` et `-960.webp` générées (27 et 24 fichiers, `public/photos/`) ; `Photo.astro` sert `srcset` + `sizes` ; première image de services, de l'index et de la fiche en `loading="eager"` + `fetchpriority="high"`, sans fondu d'entrée. Mesure 390 px, DPR 2, 1,6 Mb/s, 150 ms, CPU × 4, deux passes : services 2 040 / 1 992 ms, chantiers 1 156 / 1 144, fiche 1 156 / 1 240, accueil 1 288 / 1 328 (toutes < 2,5 s). |
| 3 | F2 design (interaction) | CTA texte et voie basse sans geste | **fait** | `.lien` reçoit le geste des actions : aplat craie déplié depuis la gauche + texte ardoise, flèche `→` qui avance de 6 px (« Voir la feuille du patron », « Demander un devis pour un projet proche ») ; filet brique déplié ajouté sur l'e-mail de la voie basse. Survol mesuré : lien patron et lien fiche `color, bgSize, child:translate` ; nav, téléphone, e-mail `bg, before:transform` (le filet se déplie) ; téléphone de la page devis `bg, before:transform, child:color`. |
| 4 | F2 contenu | Puce « description d'exemple » vide sur les cartes | **fait** | `Chantier.astro` : étiquette « Type · n photos », titre, puis `realisations[].texte` suivi de la marque « description d'exemple » ; 7 textes sur l'index, visibles sur `d03-rev1-home-chantiers.png`. |
| 5 | F2 usabilité | Filtre par type sur les chantiers | **fait** | `realisations.astro` : rangée de cases radio (Tous 7, Extension 2, Construction neuve 2, Rénovation 2, Intérieur 1), filtrage par `:has()` sans JS ; filtré, la grille passe en flux (aucun trou). Clics mesurés : extension 2, neuf 2, intérieur 1, tous 7 ; état choisi en aplat craie (`d03-rev1-filtre.png`). Commune absente (données `null`). |
| 6 | F2 design | Champ fichier natif anglais ; formulaire en 3 étapes | **fait** | Trois `fieldset` numérotés « 1/3 Les travaux », « 2/3 Lieu, surface, budget, échéance », « 3/3 Vos coordonnées » (titres en brique + Cabinet Grotesk). Champ fichier caché (`sr-only`) dans un bouton cadré « Choisir des photos ou des plans + » au geste craie, état en français dans une zone `aria-live` (« 2 fichiers choisis : à joindre à l'e-mail préparé. », mesuré). Captures `d03-rev1b-devis-d.png`, `-m.png`, sans débordement. |
| 7 | F2 design | Fiche : photos empilées avec bandes vides | **fait** | `realisations/[slug].astro` : bloc « En cours, après » (premier « en cours » face au premier « après », 2 cases), puis « Autres vues » ; chaque case porte une légende `01 · En cours de chantier` + `sujet` de la photo. Photos en `cover`, rangée à hauteur fixe sur bureau (`min(34vw, 30rem)`), 4:3 sur mobile : mesure 704×480 / 704×480 / 1408×480 (image = case, plus de bande) ; `d03-rev1-fiche.png`, `d03-rev1b-fiche-d.png`. |
| 8 | F3 design | Numéro à la largeur de sa case | **fait** | `.numero` 14 → 16,6 cqi : 852 px sur 890 de contenu (96 %) sur bureau, 327 / 342 sur mobile, sans débordement. |
| 9 | F3 design | Césure « de-vis » | **fait** | `.engagements .valeur { hyphens: manual }` (5 cases mesurées `manual`). |
| 10 | F3 design | 404 : deux cases vides | **fait** | Cases vides retirées : case « Feuilles existantes » (5 liens), case téléphone sur toute la largeur ; mesure 0 case vide, cases 704/704/1408 ; `d03-rev1-404.png`. |
| 11 | F3 contenu | Rôle redondant dans « L'équipe » | **fait** | Rôle masqué quand le nom le contient déjà : « Eric Depasse · Fondateur, bachelier… » \| « Deux ouvriers qualifiés » \| « Un apprenti ». |
| 12 | F3 usabilité | `reduced.hiddenText: 3` sur l'accueil | **non fait** | Faux positif : les 3 éléments sont les cases du cartouche réduit (`fixe__tel`, `fixe__mail`, `fixe__adresse`), masquées par conception sur l'accueil bureau tant que le grand cartouche montre les mêmes faits (`visibility: hidden`, hors de l'arbre d'accessibilité), avec ou sans mouvement réduit. Rien n'est caché par une animation. |

Fichiers touchés : `src/components/Photo.astro`, `Chantier.astro`, `src/pages/realisations.astro`,
`realisations/[slug].astro`, `devis.astro`, `404.astro`, `a-propos.astro`, `services.astro`, `index.astro`,
`src/styles/base.css` (bloc « Révision 1 » en fin de fichier), `public/photos/*-640.webp`, `*-960.webp`.

Non regardé (pour la passe suivante) : apercu.png et og.jpg non refaits (premier écran inchangé hors numéro) ;
QA complète non refaite (règle de révision).
