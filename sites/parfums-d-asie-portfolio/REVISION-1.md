# Révision 1 · Parfums d'Asie · portfolio

Aucun F0. 7 findings : 6 corrigés, 1 refusé (F2-6), 0 impossible. Rebuild OK (7 pages).

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 | corrige | `base.css` : `.ligne__texte .badge { text-indent: 0 }` | 18 badges, 0 text-indent non nul (accueil, 390/360/1440) ; capture du plat 59B à 390 px : « THAÏ » dans sa pastille |
| F2-1 | corrige | nouveau `components/Cherche.astro` (extrait d'Ardoise), monté sur `carte.astro` dans un `data-ardoise` ; titres de groupe et nav masqués pendant une recherche | `/carte/`, « canard » : « 14 plats sur 116 » |
| F2-2 | corrige | `data/site.ts` : menu thaï cite « le n° 59 de la carte (libellé à confirmer) » | texte rendu sur `/formules/` |
| F2-3 | corrige | `site.acces` devient « Quartier de Salzinnes. » | `/reservation/` : « Rue Patenier 11, 5000 Namur » une seule fois, puis la ligne Salzinnes |
| F2-4 | corrige | `.mots` sous 768 px : `clamp(2.8rem, 12vw, 4.4rem)` | `/salle/` : bord droit max 350 px pour 390, 322 pour 360, 1409 pour 1440 |
| F2-5 | corrige | `Footer.astro` : `footer` devient `div` (kyw-footer seul contentinfo, 1 `<footer>`) ; `.etat` en `role="region"` ; `aria-label` des numéros retiré ; h2 de panneau lisible lecteurs d'écran (visually-hidden) au lieu de `display:none`, rétablit h1 > h2 > h3 | comptages DOM : 1 footer, 0 `.ligne__num[aria-label]` ; axe non relancé (hors périmètre ciblé) |
| F2-6 | refuse (F2 de direction artistique) | Héros desktop : non modifié (choix de DA, risque de casser le gabarit) | décision : F2 raisonnable écarté, signalé ci-dessous |

Hypothèse : scrollWidth = fenêtre sur accueil aux 3 largeurs. Le serveur de mesure (port 4871) était déjà occupé par un autre processus servant le même `dist/`.

Note F2-6 : refusé, le héros est celui du gabarit (DESIGN.md) ; finding F2 purement esthétique.
