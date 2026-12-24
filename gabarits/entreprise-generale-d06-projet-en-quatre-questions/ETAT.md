# ETAT d06 « Projet en quatre questions »

## Phase 1 (structure et contenu) : faite
- DESIGN.md (concept, système, wireframes, règles, généricité).
- Build OK : `scripts/q.sh build node scripts/build-site.mjs gabarits/entreprise-generale-d06-projet-en-quatre-questions`.
- Pages : accueil (bon, deux voies, projets comparables, ce qui se passe ensuite, TVA et permis), services (6, lien `/?type=<id>`), réalisations, tva-et-permis, contact (envoi mailto + fiche + FAQ), a-propos (« L'entreprise », en plus du cahier), 404.
- Fichiers clés : `src/data/bon.ts` (questions, règles, communes, liens, photos comparables), `src/lib/fiche.ts` (état sessionStorage), `components/{Bon,Fiche,Barre,Envoi}.astro`, polices Archivo (wdth 100-125) et JetBrains Mono dans `public/fonts`. Photos du client seulement.

## Phase 2 (signature, art direction, mouvement) : faite
- Frappe : `src/motion/fiche.ts` (`initFiche`, appelé par `setupMotion`) écoute `fiche:ecrite` ; la valeur s'écrit lettre à lettre (découpe du texte, pas SplitText : SplitText réserve la place et le curseur resterait en bout de ligne). Texte complet en `sr-only`, frappe `aria-hidden`, texte brut rétabli à la fin. Puis la case se coche (numéro vert retenu par `data-ecrit` pendant la frappe, pop `back.out`), pop du point d'avancement et du compteur. Lignes « À vérifier » nouvelles (`data-neuf`) tapées à la suite ; titre du bloc en fondu quand il apparaît (`data-apparu`).
- `peindre()` (lib/fiche.ts) ne réécrit un noeud que si son texte change (`data-texte`) : sinon le second appel (Barre, sur `fiche:change`) écrasait la frappe. Même chose pour le bloc de vérifications (`data-lignes`).
- Curseur : `.case[data-active]` (posé par `afficher()` dans Bon.astro) ; clignote (steps) sous `html.motion`, fixe en reduced motion, masqué ailleurs pendant une frappe (`.fiche:has(.is-frappe)`).
- Envoi : `basculer()` dans Bon.astro, Flip (nested) de la fiche et de ses cases : la fiche quitte sa colonne, passe pleine largeur, cases en rangée de 4 (≥ 900 px) ; vérifs et talon en fondu après ; défilement vers la fiche (`hautFiche` mesuré avant les transforms Flip). `bon__fin` masqué quand l'envoi est ouvert. Mobile : la fiche apparaît « posée » (pas de Flip, elle était masquée).
- Entrée : la fiche se pose (y, rotation -1,6°, transform seul) puis ses cases s'impriment (stagger) dans le timeline `intro` ; `data-reveal` retiré de l'aside.
- Mobile 390 : la barre affiche la dernière valeur tapée en vert (`[data-derniere]`, ajouté aux noeuds de `fiche:ecrite` par peindre).
- Annonce lecteur d'écran : un seul `aria-live` (`[data-annonce]` dans Bon.astro, « Case 2, Commune : Malonne. ») ; `aria-live` retiré des fiches (doublons).
- Art direction : fiche agrandie au repos en desktop (padding 3u, valeurs jusqu'à 1,75 rem) ; talon perforé (ligne de points + deux encoches) ; puces de `.points` supprimées (bug « 1. 1 2. 2 ») ; réponses avec case à cocher imprimée (se remplit au survol, pleine si choisie) ; nav en trait qui se dessine ; transitions de boutons ; transition de page : feuille ardoise en clip-path (0,5 / 0,55 s), `--c-curtain` = ardoise.
- Vérifié par capture ciblée (script scratchpad, port 4510) à 1440 et 390, normal et reduced motion : 0 erreur console, pas de débordement horizontal. Comparé à cover desktop-frame-4 (champ tapé + curseur) : la fiche tient la comparaison ; « retire un accessoire » : rien d'autre ajouté.

## Reste
Phase 3 (QA) : shoot complet et audit (agent captures) ; parcours au clavier des 4 questions, Modifier, `?type=`, barre (desktop après défilement), envoi mailto, sans JS, axe, LCP/CLS ; header mobile sur deux lignes de nav (à juger) ; og.jpg du socle à remplacer ; Flip retour (Modifier depuis l'envoi ouvert) non capturé.

## Décisions et pièges
- Pas de loader (retiré de Base) : le bon doit être peint tout de suite.
- Communes reconnues : provinces de Namur, Hainaut, Brabant wallon (liste écrite de mémoire, à relire) ; hors liste = « à confirmer », jamais de refus.
- Marqués « exemple » : étapes 1, 3, 5, titres et textes des réalisations, texte de l'aide TVA. Titres des réalisations et paires avant/après à confirmer par le client ; droits photos à demander.
- `[hidden]` forcé en `display: none !important` (les grilles l'écrasaient).
- `pnpm-lock.yaml` modifié par `pnpm install` (nouveau paquet) : à commiter par la clôture.

## Phase 3 (QA) : faite
- FICHE.md, RAPPORT.md, apercu.png écrits ; corrections listées dans RAPPORT.md. Reste : og.jpg propre, validations client, commit par la clôture.

## Révision 1 (22/12/2026) : faite
- Voir REVISION-1.md : 11 corrections, 10 faites, 1 sans objet (logo 404 chargé, paresseux).
- Photos client rognées (bande blanche + filigrane vert) dans public/photos ; dimensions à jour dans site.ts. Si les photos sont recopiées depuis data/.../client/photos, refaire le rognage.
- Nouveau : components/Repere.astro, mini-fiche et filtre (realisations), case cochable (services), voile + Fermer (Barre), bloc « Après l'envoi » (Bon), 6 étapes avec durées d'exemple, perforation entre sections.
- Reste : jury 2 ; vraies données des réalisations et durées ; commit par la clôture.

## Révision 2 (22/12/2026) : faite
- Voir REVISION-2.md : 4 F2 faites, F3 5, 6 (survols), 7 faites, F3 8 à moitié (survol « Tous » ; filtre par commune non fait), F3 9 hors gabarit.
- Nouveau : souches A/B et talon des étapes (base.css, bloc « Révision 2 »), libellés courts de nav sous 900 px (`nav__long` / `nav__court` dans Header.astro), `aVerifier` à une ligne par case (`src/lib/fiche.ts`, textes dans `verifications` de `src/data/bon.ts`), durée et contrainte d'exemple par chantier (`site.ts`, mini-fiche cases 5 et 6).
- Reste : jury 3 ; vraies durées et contraintes des chantiers ; filtre par commune des réalisations ; commit par la clôture.

## Révision 3 (23/12/2026) : faite
- Voir REVISION-3.md : F1 (pages intérieures tirées du bon) et les 4 F2 faits ; F3 6 à 9 faits ; F3 10 (h1) non fait.
- Nouveau : en-tête `.tete` + ticket ardoise (`.ticket`, base.css « Révision 3 ») sur L'entreprise, TVA et permis, Contact ; filtre par commune (réalisations) ; variantes `public/photos/800/` (sharp) et `srcset` dans `Photo.astro` ; engagements en phrases complètes du client.
- Reste : jury 4 ; vraies données des réalisations ; durée de visite d'exemple à confirmer ; commit de clôture.
