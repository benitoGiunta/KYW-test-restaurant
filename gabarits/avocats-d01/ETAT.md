# ETAT · avocats-d01 « Fardes tirées »

## Fait (phase 1, 23/12/2026)
- DESIGN.md (concept, système, wireframes, généricité).
- Socle copié, polices Zodiak + Supreme auto-hébergées, portraits en WebP (autres photos retirées : le cahier n'en veut pas).
- Données : `src/data/site.ts` (client), `src/data/memos.ts` (111 titres), `src/data/dossiers.ts` (cotes, couleurs, réponses = FAQ reliées par titre : 43).
- Pages : accueil, 43 mémos, matières (liste + 9), avocats (liste + 5 fiches), honoraires, exposer (formulaire prérempli par ?matiere=&question=), contact, mentions, 404.
- Composants : Tiroir (statique, parois en trapèze, 4+3 onglets devant, fond coté, façade de 9 cotes, changement de matière en JS, à plat en mobile et mouvement réduit), Registre, Portraits, Header + barre basse mobile.
- Build OK (65 pages + 404), 0 lien interne cassé, un h1 par page, aucun tiret long.

## Fait (phase 2, 23/12/2026, partielle : plafond de réponses atteint)
- Plongée CSS 3D : `.tiroir` perspective 1200 px, `.tiroir__caisse` rotateX(35deg) autour du bord avant, overflow clip, margin-top -5rem ; façade debout. Seulement ≥ 768 px et sans mouvement réduit (sinon liste à plat inchangée). Mesuré : à 1440x900 caisse 278-790, façade 790-881 (tout le tiroir au premier écran) ; à 1024x768 façade 825-927 (sous la ligne de flottaison).
- Entrée du tiroir (intro) et changement de matière : `.dossiers` glisse de -120 px (0,8 s / 0,6 s), onglets de devant en file ; sans opacité ; en mobile glissement de 14 px des onglets.
- Survol/focus : onglet devant passe au premier plan (`:has`), ombre portée renforcée.
- Transition dossier : `transition:name="dossier-<slug>"` + `transition:animate="initial"` + `view-transition-class: dossier` sur l'onglet (Tiroir) et sur la `.farde` du mémo (plus sur le h1) ; CSS `::view-transition-*(*.dossier)` dans base.css (0,8 s, images non étirées, farde qui se déplie) ; liens `data-vt` (dossiers à réponse, « Retour au tiroir ») : `src/motion/setup.ts` saute alors le rideau. Autres liens : rideau couleur caisse 0,45 s / 0,55 s (`--c-curtain`).
- Loader retiré de Base (plus de compteur nulle part). Révélations : `data-split="lines"` sur les h2 `.section__title` des pages (pas dans Registre, masqué), `data-reveal="up"` sur les valeurs de l'accueil, `data-split="words"` sur le taux ; entrée latérale des portraits (Portraits.astro, ScrollTrigger, sautée en mouvement réduit). `main { overflow-x: clip }` (le décalage des portraits faisait déborder la page : scrollWidth 1498).
- favicon.svg refait (onglet kraft, H). Build OK (66 pages), 0 erreur console sur l'accueil.

## Reste, phase 2 (à reprendre en priorité)
- **Transition dossier invisible pendant l'animation** (Chromium 1243, ralenti par CDP Animation.setPlaybackRate 0.1) : le groupe `::view-transition-group(dossier-…)` tourne (keyframes matrix3d avec perspective → matrix, 325x116 → 896x597) mais rien n'est peint à sa place ; la farde n'apparaît qu'à la fin. Piste : retirer `overflow: clip` du groupe et `object-fit: none` / `block-size: 100%` des images (base.css, fin), puis tester ; sinon nommer un élément hors du plan 3D ou, en repli, Flip GSAP. Vérifier aussi sans ralentissement.
- 1024x768 : façade sous le pli (réduire encore les rangs du fond ou plafonner à 10 dossiers au fond entre 768 et 1100 px).
- Accueil, section « Le cabinet » : un « ~ ~ » vu à mi-révélation sous le registre (h2 `c.accroche` en data-split ?) : vérifier.
- `public/og.jpg` encore celui du socle (`node .claude/skills/awwwards/scripts/og.mjs`).
- Formulaire : « une question par écran » en mobile et erreurs inline non faits.
- Planche à deux avec l'étalon stripe et passe « retire un accessoire » non faites.

## Reste, phase 3 (QA)
- Aucune vérification navigateur faite : mesurer 1440 / 1024 / 820 / 390, hauteur du tiroir à 1440x900, débordement des 9 cotes entre 768 et 1000 px, chevauchement du dossier soulevé, sens de `color-mix` sur la page mémo (contraste du lien retour).
- apercu.png, FICHE.md, RAPPORT.md.

## Pièges
- Le scratchpad est partagé avec les sessions parallèles : un autre agent a écrasé `cap.mjs` ; utiliser un sous-dossier propre. Chromium : `executablePath: /opt/pw-browsers/chromium-1243/chrome-linux64/chrome`. Serveur : `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4500`, URL `/gabarits/avocats-d01/`. Les sélecteurs du tiroir doivent viser `[data-classeur]:not([hidden])` (les 9 classeurs sont dans le DOM).
- `dist/gabarits/avocats-d01/` généré, rien n'est commité. `pnpm-lock.yaml` modifié (nouveaux paquets des gabarits parallèles).
- Exemples marqués : formulaire, étapes, documents. Coût et durée du premier rendez-vous : null, non affichés.

## Phase 3 (QA) faite, 23/12/2026
Transition partagée retirée (rideau + montée de la farde), réglage écrans bas, césure « peut-être », montant des honoraires, og.jpg, apercu.png, FICHE.md, RAPPORT.md. Build OK, audit 0 FAIL. dist/ généré, non commité.

## Révision 1 faite, 23/12/2026
Corrections de JURY-1 (3 F1, 7 F2, 2 F3) toutes traitées : voir REVISION-1.md. Registre.astro supprimé (répétition). Build OK (65 pages). Reste : passe de jury 2 ; façade de Famille à ~880 px sur 900 après changement de matière.

## Révision 2 faite, 23/12/2026
JURY-2 : C1 (F1) et C2-C5 (F2) faits, C7, C8, C10 faits, C6 non fait, C9 partiel : voir REVISION-2.md. Build OK (65 pages), dist/ non commité. Reste : passe de jury 3 ; pages Avocats / Contact / Mentions encore plates (C6).

## Révision de collection faite, 23/12/2026
F1 de REVUE-COLLECTION (compteurs de la section valeurs) fait : quatre fardes = les quatre valeurs du cabinet en mots, « 15 pôles » dans le texte, Eurojuris sans nombre. Défauts communs 1-3 vérifiés absents. Build OK (65 pages), dist/ non commité. Voir REVISION-collection.md. Reste : apercu.png à régénérer par la clôture.
