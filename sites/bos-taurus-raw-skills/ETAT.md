# ETAT · bos-taurus · raw-skills · fin de phase 1 (01/01/2027)

## Fait
- Harnais : skills du dossier copiées dans `~/.claude/skills/` ; socle D téléchargé (Refero @89174b8, design.md @326ec86, web-typography @5702729) dans `~/.claude/skills/`.
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels, choix **le mur de cubes signé** (`photos/16-vache-mur-signatures.jpg`, `22-salle-cave.jpg`).
- `DESIGN.md` (front matter design.md : couleurs, typo, espacements, composants) : principes, palette du lieu avec fichiers, deux voix (Cormorant 600 / Work Sans variable), composants R1 (Mur, Carreau, Arête, Inscription, Cube-prix), table photo → emplacement, R1 à R22 en Do's and Don'ts, « Outils raw-skills » (O1, O7, O9, O10, O12 retenus).
- `PLAN-SECTIONS.md` : sections des 5 pages, formes exclusives par page.
- Site Astro : `src/data.ts` (tout depuis donnees.json, normalisation œ / ’ / insécables / prix fr-BE), `layouts/Base.astro` (og, canonical, JSON-LD Restaurant, favicons, noindex, pied complet + `@kyw/footer`), `components/Carreau.astro`, pages accueil, carte (24 lignes, index collant, côtes à l'os en Cube-prix), maison (photo de l'objet en entier, provenances en nid d'abeilles), infos (numéro en très grand, seule occurrence ; plan stylisé SVG), 404.
- Polices auto-hébergées sous-ensemble latin (pyftsubset, venv du scratchpad) : 50,9 Ko. Motif `public/cubes.svg` généré par script ; `og.png` 1200 × 630 composé (PIL).
- Build OK (`scripts/q.sh bos-taurus-raw-skills-build node scripts/build-site.mjs sites/bos-taurus-raw-skills`) ; `verifier-livraison.mjs` : R19 complet.

## Reste (phases 2 et 3)
- Phase 2 : mouvement R10 (entrée, révélation liée au mur, interaction signature, transition de page à élément partagé), survols à 2 propriétés sur tous les liens, reduced motion.
- Phase 3 : contrôle C (captures 1440/390, mesures R3, R4, R5, R8, R11, R17, R18, R22), `CONTROLE.md`, relecture R20. Aucun contrôle navigateur n'a été fait en phase 1.
- Points à vérifier en priorité : premier écran accueil à 1440 × 900 (Inscription + Carreau en chevauchement, R3) et à 390 × 844 (CTA dans le premier écran, R17) ; index collant mobile de la carte (`top: 6.1rem` estimé sous l'en-tête sur deux lignes) ; nid d'abeilles maison à 390 ; contraste du texte sur Inscription posée sur le motif.
- `og.png` pèse ~800 Ko : le réduire (quantification) en phase 3.
- `pnpm index` et commit non faits par cet agent (phase de test).

## Décisions
- Note Google non affichée (marquée « à confirmer » dans donnees.json, R14). Règles de maison du dossier (paiement, cuissons) non reprises : elles ne sont pas dans donnees.json.
- Pas de photo plein cadre : sources 1400 px (affichage max 930 px, R5) ; les photos passent dans des Carreaux hexagonaux.
- Une photo n'illustre un plat que si son sujet (photos/index.json) le montre : seules les croquettes ont une photo sur l'accueil ; burger et tagliata en texte.
- Horaires : une phrase (mêmes heures du mardi au samedi), pas de tableau (R15).
- Nom en texte HTML dans l'en-tête (aucun fichier logo disponible).
- Astro copie les JPG d'origine dans `_astro/` quand un composant lit `src.width` : les largeurs du srcset sont fixes (480 à 1360).
