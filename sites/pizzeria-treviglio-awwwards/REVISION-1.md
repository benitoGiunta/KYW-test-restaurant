# Révision 1 · Pizzeria Treviglio · awwwards
Périmètre : F0, F1, F2 (F3 non traités). Rebuild via q.sh : exit 0.

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 accents tronqués | corrigé | `engine.css` `.split-line` : padding-top 0,22em / margin-top -0,22em | captures d'élément 1440 : « LA PÂTE REPOSE », « ENTRÉES CHAUDES » accents entiers |
| F2-1 anneau hors champ | corrigé | `site.css` `.hero__disc` : `--hd`, marge droite 12 % de la largeur du disque | bord droit de l'anneau 1439 px pour 1440 (OK) ; 1024 OK ; 390 OK ; reste +2 à +6 px sur 1280-1536 (boîte englobante du SVG en rotation, cercle de texte dans le champ, hero.png) |
| F2-2 double contentinfo | corrigé | `Footer.astro` : `<footer>` → `<section aria-label="Coordonnées">` | axe 4 pages : 0 violation, 1 contentinfo |
| F2-3 décompte | corrigé | `index.astro` : 6 chapitres, ligne Accompagnements incluse, « 1 plat » au singulier, fourchette unique si min = max | texte « La carte, en 6 chapitres », 6 lignes |
| F2-4 photos agrandies | corrigé | disque hero plafonné à 21,25 rem (340 px) ; `.pair__a/.pair__b .disc` max-width 21,25 rem | CSS ; build OK |
| F2-5 voûte inventée | corrigé | `site.ts` : « dans le four à bois en briques » | `voûte` absent de a-propos |

Refusés : 0 · impossibles : 0. DESIGN.md inchangé. Hypothèse : la carte de l'accueil montre désormais aussi Accompagnements (1 plat à 3 €).
Publiable : oui (F3 restent : og.png, répétition accueil/a-propos, survol lien courant).
