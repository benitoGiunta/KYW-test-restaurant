# ETAT · les-potes-au-feu · raw-skills · fin de phase 1 (01/01/2027)

## Fait
- Harnais lu et appliqué : skills `website-art-direction`, `design-imagery-photography`, `section-layout-systems` copiées dans `~/.claude/skills/` ; socle D téléchargé (Refero, design.md, web-typography ; Emil Kowalski réservé à la phase 2).
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (assiettes de couleur, lampes du passe, navet du logo), ampoules éliminées, choix motivé : **les assiettes de couleur**, objet directeur `25-plat-boeuf-confit-michelin.jpg`.
- `DESIGN.md` : front matter design.md (lint : 0 erreur, 5 avertissements « couleur non référencée par un composant »), export `css-vars` → `src/styles/tokens.css` ; palette mesurée sur les photos ; Young Serif + Jost ; composants R1 (Assiette, Marli, Trait, Service) ; table photo → emplacement avec écartées justifiées ; R1 à R22 en Do's and Don'ts ; « Outils raw-skills » (O2, O7, O8, O10 retenus, autres écartés avec raison).
- `PLAN-SECTIONS.md` : 4 pages + 404, motifs par section, R11 (carte < 15 lignes = une composition), R13, R15, R16.
- Pages statiques : `/`, `/carte/`, `/les-potes/`, `/infos/`, `404`. Données dans `src/data/site.ts` (tirées de donnees.json seulement). En-tête sticky (logo réel), pied restaurant complet + `@kyw/footer` (mention unique).
- Build OK (`scripts/q.sh les-potes-au-feu-raw-skills-build node scripts/build-site.mjs …`) ; `verifier-livraison.mjs` : OK R19/R21 (polices 52,3 Ko, og 1200×630, favicon, apple-touch, canonical, JSON-LD, noindex, aucune image JPEG, aucun glyphe d'icône).

## Reste (phases 2 et 3)
- R10 : séquence d'entrée (assiette qui glisse dans la scène), révélation au défilement liée à l'assiette (rotation / marli qui se dessine), interaction signature (les 4 assiettes de la rangée qui se servent au survol/clic), transition de page avec élément partagé (`view-transition-name` sur l'assiette de tête et le h1), reduced-motion.
- QA navigateur (jamais faite en phase 1) : R3 premier écran 1440×900 (vides), R4 taille du h1 (≥ 88 px attendu : 8vw = 115 px), R5 ratio naturalWidth, R17 héros mobile 390×844 (assiette coupée en haut par `margin-top: -18vw`, vérifier marque + CTA dans le pli), R18 h1 intérieurs, R22 largeurs 390/768/1280 (traits et marlis en `vw` : vérifier qu'aucun ne crée de débordement ; sections en `overflow: clip`).
- Points à vérifier en priorité : lisibilité du h1 sur la photo de l'assiette à 960–1200 px ; contraste des étiquettes dorées (#e39a2d) sur ardoise (≈ 7:1, OK) et du texte-doux (#b9ad9c) sur ardoise ; duo de portraits en mobile (chevauchement 112 %) ; tableau horaire à 390 px (3 colonnes).
- `CONTROLE.md` (tableau R1–R22 + relecture R20) : à écrire après la QA.
- `pnpm index` non lancé (laissé à la session mère du lot).

## Décisions et hypothèses
- Note Google 4,8/212 non affichée (source agrégateur, R14) ; seule la sélection Guide MICHELIN 2026 et sa citation sont montrées.
- Rôles de Sara et Jordan non précisés (« épaulés par Sara et Jordan ») ; alt de la photo 03 neutre (personne non confirmée).
- Dates de la frise : hiver 2019, 2020 (clés / société DAMFRA créée le 14/01/2020), 2026 (Michelin) ; « il y a quatorze ans » non repris.
- « Cromesquis de pdt » normalisé en « cromesquis de pomme de terre » ; « Boeuf » → « Bœuf ».
- Photos d'assiettes nommées uniquement par leur `sujet` (index.json) ou par `specialites` (tartare aux tuiles, rosace de pommes).
- Jost livré en un seul fichier variable (les deux graisses téléchargées étaient identiques) : 52,3 Ko au total.
- Plan d'accès stylisé abstrait (cercles et repère rouge), sans rue dessinée (aucune donnée de plan sûre), avec liens OpenStreetMap et Google Maps.
- 4 pages (pas de page « bon cadeau » : bons traités dans la carte, ancre `#bons`).
