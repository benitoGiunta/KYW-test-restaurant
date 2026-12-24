# ETAT d11-carnet-de-chantier

## Phase 1 (structure et contenu) : faite
- Pages (11) : `/`, `/albums/`, `/albums/{neuf,annexes,transformations,abords,salle-de-bain,garage-piscine}/`, `/le-patron/`, `/devis/`, `404`.
- Données : `src/data/site.ts` (fin du fichier : `albums`, `couverture`, `selectionAccueil`, `dimensions`) ; 50 planches, photos ≥ 800 px de large uniquement, variantes `-960.webp`.
- Composants : `Planche`, `Index`, `Marge`, `Header`, `Patron`, `Services`, `DevisForm`. Polices, favicon, og.jpg en place.
- Build OK (`scripts/q.sh d11-build node scripts/build-site.mjs gabarits/entreprise-generale-d11-carnet-de-chantier`). Cadres vérifiés par surimpression PIL ; aucune vérification navigateur.

## Phase 2 (signature, art direction, mouvement) : faite (22/12/2026)
- `src/components/Cadre.astro` (repère réutilisé : planches, titre de couverture, page vierge), `src/motion/repere.ts` (signature + index actif au défilement), `src/motion/setup.ts` (transition « repère autour de la fenêtre »), `Loader.astro` supprimé (pas de chargeur), hovers et états dans `base.css`, détail dans DESIGN.md (Motion).
- Comparaison étalon (builtenvirons) : trait aminci à 1,5 px, coins 7 px ; titre de couverture sans coins (annotation secondaire). « Retire un accessoire » : bordure grise de la page vierge retirée (le cadre rouge suffit).
- Correctifs : h1 des pages albums agrandi (`.contenu > h1`, min(t-xl, 8vw)) ; lien d'évitement masqué (`translateY(calc(-100% - var(--gutter) - 1rem))`) ; Le patron en `data-reveal="fade"`.
- Vérifié par captures ciblées (port 4520) : 1440 (entrée, défilement en cours de tracé, survol, transition, albums, page vierge + focus clavier), 390 (accueil, albums neuf et transformations), reduced motion ; 0 erreur console, aucun débordement, `stroke-dashoffset` 0 et légendes visibles en fin de course. Build OK.

## Reste (phase 3)
- Captures, audit, 390 px (planches, index replié par script, tableau des services), clavier, `apercu.png`, FICHE.md, RAPPORT.md.
- À regarder : en 390, l'en-tête passe sur deux lignes (nom, puis nav) ; l'index actif bascule un peu avant l'intertitre (déclencheur `top 45%` sur la section, qui commence par son padding) ; `.loader` reste dans engine.css (inutile, sans effet).

## Pièges
- Les états « avant tracé » sont en CSS sous `html.motion` : tout nouvel élément `[data-pose]` doit contenir un `[data-cadre]` et être pris par `repere.ts`, sinon il reste non tracé.
- `.planche` a un ratio en variable `--ratio` ; ne jamais recadrer l'image (object-fit interdit), sinon les cadres se décalent.
- Pas de section « récemment terminé » (référence havenconstructions) : aucune date connue. Pas de citation du fondateur ni FAQ (hors cahier). Méthode ajoutée en révision 1 (données `site.methode`, étapes marquées « (illustratif) »).
- Aide TVA 6 % marquée « (exemple) ». Accord du client à obtenir pour les photos ; une camionnette au numéro visible sur terrasse-07.
- `pnpm-lock.yaml` modifié par `pnpm install` (nouveau paquet) : à commiter à la clôture avec le gabarit et `dist/gabarits/entreprise-generale-d11-carnet-de-chantier/`.

## Phase 3 (QA) : faite (22/12/2026)
- CLS mobile, bouton Devis courant, meta albums, h2 de Le patron corrigés ; build, audit (0 FAIL), axe OK. `apercu.png`, FICHE.md, RAPPORT.md écrits. Reste : clôture (commit, pnpm-lock).

## Révision 1 (jury 1) : faite (22/12/2026)
- 10 corrections sur 10 traitées (détail et preuves : REVISION-1.md) : couverture en ligne d'affiche, intertitres en chapitres, maîtresse + vignettes (accueil) et maîtresse/paire (albums), zoom de survol sur la zone cadrée, transition « repère de la planche → cadre de la fenêtre », 26 photos sans logo et 4 sans bandes blanches (cadres recalculés dans site.ts), champ fichier stylé, en-tête mobile sur une ligne (61 px), CTA à poignées, liens à soulignement tracé, Méthode + zone de travail (accueil, Devis), ligne « Repère » masquée quand elle redit la légende, pied « Bureau » en une police.
- Build OK. Originaux des photos avant recadrage : non conservés dans le dépôt (sauvegarde de session seulement).
- À regarder au jury 2 : vignettes sans ligne « Repère » sur l'accueil ; transformation-01/03 ne font plus que 677 px de large (bandes et logo retirés) ; un nom d'entreprise à plus de deux mots ferait autant de lignes au titre de couverture (`min-content`).

## Révision 2 (jury 2) : faite (22/12/2026)
- 7 corrections sur 8 (détail et preuves : REVISION-2.md) : légendes des vignettes sous le numéro au téléphone, légende entière en fondu au téléphone et écriture plafonnée à 0,3 s au bureau, signature enrichie (8 poignées, étiquette du repère posée sur le cadre, voile hors sélection), pied en cartouche, services « Poste 01… », focus des champs au repère à poignées, nav mobile « Patron », index au filet rouge au survol, mention unique sous la méthode. Non fait : F3 poids des images / FPS mobile (à mesurer).
- Build OK, 0 erreur console, 0 débordement (360 à 1440).

## Révision finale (revue de collection) : faite (22/12/2026)
- 4 corrections sur 4 + défaut commun n° 2 (engagements `{titre, texte}` exacts) + titre de couverture plafonné à 360 (détail : REVISION-collection.md).
- Couverture sur Pl. 01 `neuf-05` (neuf-04 = maîtresse de l'album neuf sur l'accueil), og.jpg refait ; marge sous le contenu sous 860 px ; titres display plafonnés à `100cqi / 13.6` ; variantes `-640.webp` (50) dans le srcset.
- Mesures : 0 débordement sur 11 pages × 4 largeurs ; page la plus lourde 1,35 Mo (390, DPR 2). Build OK.
- Reste : `apercu.png` à refaire (ancienne couverture) ; donnees.json à corriger en clôture.
- Piège : `scrollWidth` du document ne voit pas les débordements (`overflow-x: clip` du socle) : mesurer le texte des titres.
