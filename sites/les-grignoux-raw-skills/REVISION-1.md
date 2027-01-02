# Révision 1 · les-grignoux · raw-skills (02/01/2027)

Périmètre : F0, F1, F2 de REVUE-1.md. F3 non traités. Révision ciblée, sans QA complète.

| Finding | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F1 n° 1 téléphone illisible | corrigé | numéro en `--toile`, survol souligné en lime (`site.css`) | couleur calculée rgb(241,239,230) aux 4 largeurs, contraste 5,11:1 (calcul, axe non relancé) |
| F1 n° 2 affiche étirée | corrigé | `.cartons__label img { height: auto }` hors media query (`site.css`) | 238 × 304 = taille naturelle à 1440/768/390/320 |
| F1 n° 3 terrasse et wifi | corrigé | phrase sourcée (`site.ts`), accueil « comptoir » et La maison « cour » | « ombragée » et « wifi » présents sur les 2 pages aux 4 largeurs |
| F1 n° 4 agenda non sourcé | corrigé | phrase remplacée par un lien vers grignoux.be/fr/agenda (`infos.astro`) | lien présent ; URL en HTTP 200 |
| F2 n° 5 « Venir sans réserver » vers Maps | corrigé | le bouton mène à /infos/, libellé gardé (DESIGN R16) (`index.astro`) | href `/les-grignoux/raw-skills/infos/` |
| F2 n° 6 plan inventé | corrigé | SVG retiré, adresse et itinéraire gardés ; PLAN-SECTIONS mis à jour | aucun `.plan` ; capture 1440 et 390 |
| F2 n° 7 horaires sans saison | corrigé | « du 1er avril au 31 décembre » dans le pied (`Pied.astro`) | présent dans le pied des 3 pages contrôlées (composant commun) |
| F2 n° 8 JSON-LD sans horaires | corrigé | `openingHoursSpecification` (heures du bar, validFrom/validThrough de l'année du build) ; DESIGN R14 mis à jour | 7 entrées dans le JSON-LD |
| F2 n° 9 bière sans volume | corrigé | volume ajouté au détail du générique (`index.astro`) | « 25 cl » dans le bloc à l'affiche |

Build : `scripts/q.sh build pnpm build:site sites/les-grignoux-raw-skills` réussi (5 pages). `scrollWidth` égal à la fenêtre à 1440/768/390/320 sur accueil, La maison et Infos.

Hypothèses : l'année de validité du JSON-LD est celle du build (2027), la saison du site client n'étant pas datée.
