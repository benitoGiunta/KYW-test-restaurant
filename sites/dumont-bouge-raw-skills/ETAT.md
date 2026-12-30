# ETAT · dumont-bouge-raw-skills · construction phase 1 (30/12/2026)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels, choix « coup de pinceau rose » (logo 05, serviettes 03, texture 07) + étiquette de vitrine (01).
- `DESIGN.md` : frontmatter de jetons, implementation principles, palette mesurée (#e91d75 sur 07), deux voix (Young Serif / Switzer), 5 composants de l'objet (Trait, Masque pinceau, Etiquette, Diagonale, Index pinceau), table photo → emplacement, R1–R22 en Do's/Don'ts, « Outils raw-skills » (O2, O6, O7, O8, O12 retenus).
- `PLAN-SECTIONS.md` : sections des 5 pages, forme exclusive par page.
- Pages : accueil, carte (224 lignes : sélection illustrée, index collant mobile compris, rubriques en `<details>`, formats Dagobert en tableau), maison, infos (numéro géant unique, horaires, plan stylisé), 404.
- Données : tout vient de `donnees.json` via `src/data.ts` (normalisation des rubriques, heures fr-BE).
- Build OK (`scripts/q.sh dumont-bouge-raw-skills-build node scripts/build-site.mjs sites/dumont-bouge-raw-skills`) ; `verifier-livraison.mjs` : R19 complet, polices 42,4 Ko (sous-ensemble latin par fonttools, venv du scratchpad). R12 : 264 prix retrouvés sur la carte, 0 manquant.
- Fichiers générés hors dépôt (`scratchpad/db-rs-prep.cjs`) : og.png, favicons, pinceau.webp (masque alpha), logo WebP, photo 06 recadrée (bandes noires et bandeau « Activer le son » retirés).

## Reste (phases 2 et 3)
- Aucune capture faite (phase 1 sans QA navigateur) : vérifier R3/R4 (h1 accueil ≥ 88 px, premier écran plein), R17 (390×844, en-tête sur 2 lignes + CTA), R22 (débordements, masques pinceau à 390/768/1280), lisibilité du texte sur la scène vitrine.
- R10 : séquence d'entrée, révélation du Trait au défilement, signature (trait qui se peint), transition de page avec `view-transition-name` ; filtre de la carte par moment (R11).
- Skills du socle D non téléchargées (Refero, design.md lint/export, web-typography, Modern Web Guidance, Emil Kowalski) faute de budget de réponses : `npx @google/design.md lint` sur DESIGN.md reste à passer.
- `CONTROLE.md` (tableau R1–R22) et relecture R20 : phase 3.
- Contrôler le contraste du texte blanc sur la photo d'accueil (dégradé) et du rose-texte #b80f5a sur crème.

## Décisions et hypothèses
- Marque affichée : « Dumont Bouge » (nom de donnees.json) ; la maison Dumont et 1958 apparaissent sur la page maison seulement, présentés comme l'année de la maison.
- Le lien de réservation Wix (dumontbouge.com/reservations) n'existe plus (site en refonte, constat du 30/12) : action principale = Appeler le 081 22 96 02.
- Horaires de Bouge identiques chaque jour → une phrase ; Namur (dimanche fermé) → tableau. Aucun statut ouvert/fermé (jours fériés inconnus, R14).
- Formules petit-déjeuner prises dans la carte du tea-room (et non dans `menus`, dont la description de la formule Français diffère).
- Bouton plein en #d1156a (blanc 5,1:1) ; le rose mesuré #e91d75 reste réservé au trait et aux matières.
- JSON-LD de type Restaurant (contrôle R19 du harnais).
- Grep des glyphes R21 : les correspondances de `grep '[↗→…]'` étaient des faux positifs d'octets (sur « € ») ; contrôle Python à refaire en phase 3.
