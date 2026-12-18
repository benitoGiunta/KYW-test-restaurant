# Révision 1 · les-grignoux · awwwards (F2 seulement, ciblée)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F2-1 axe label-content-name-mismatch | corrigé | `src/components/Header.astro` : `aria-label` retiré (le texte visible nomme le lien) | axe `label-content-name-mismatch` + `color-contrast` à 1440 px : 0 violation sur accueil, carte, La maison, Venir |
| F2-2 « un groupe » inventé | corrigé | `src/pages/reservation.astro` : « Pour une question, écrivez ou appelez. » | grep du texte dans dist |
| F2-3 corps trop petit | corrigé | `src/styles/tokens.css` : `--t-s` = clamp(0.9375rem, 0.85rem + 0.25vw, 1.0625rem), `--t-xs` = clamp(0.8125rem, 0.74rem + 0.2vw, 0.9375rem) | police dominante 17 px (était 14) et mono 15 px (était 13) à 1440 ; 17/14 à 1280 ; 16/14 à 1024 ; 15/13 à 390 ; 0 débordement de page ni de texte (nom, desc, prix, nav) aux largeurs 1440/1280/1024/768/390/360, 4 pages ; hauteur d'en-tête inchangée (64 px) ; capture carte 1440 : lignes lisibles |
| F2-4 pauvreté visuelle | corrigé en partie | `a-propos.astro` + `site.css` : bandeau photo Sauvenière (cadrage 21:8, `object-position` 50 % 62 %) en tête de La maison, avant « Le lieu » ; le Caféo reste seulement dans « Le groupe » | capture La maison 1440 : bandeau visible, plage noire comblée. Accueil : 2e usage déjà recadré (3:4, 84 %), conservé |
| F2-4 (reste) | impossible | carte et Venir sans image : le dossier ne contient que 2 photos exploitables (logos et affiche exclus) ; pas de photo inventée | `src/lib/photos.ts` |

Non traités (hors périmètre F2) : F3-1 à F3-4.
Build : `pnpm build:site sites/les-grignoux-awwwards` OK. DESIGN.md inchangé (concept, palette, typo intacts).
