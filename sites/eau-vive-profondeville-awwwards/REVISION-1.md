# Révision 1 · L’Eau Vive (awwwards)
Périmètre : F0, F1, F2 de REVUE-1.md. Rebuild via `scripts/q.sh revision-build pnpm build:site` : OK. Vérification ciblée (axe sur 4 pages × 390/1440, mesure DOM, pixels), serveur arrêté.

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F0 | sans objet | aucun finding | - |
| F1-1 | corrigé | `src/pages/index.astro` : `<ul class="mur__liste" tabindex="0" role="list" aria-label="Photos de la maison, défilement horizontal">` | axe `scrollable-region-focusable` : 0 nœud, accueil 390 et 1440 |
| F2-1 | corrigé | `src/components/Footer.astro` : `<footer class="pied">` devenu `<section class="pied" aria-label="Coordonnées de la maison">` ; paquet KYW intact | axe `landmark-no-duplicate-contentinfo` et `region` : 0 violation, 4 pages × 2 largeurs ; 1 seul `<footer>` dans `dist` |
| F2-2 | corrigé | `src/data/site.ts` : description réduite à la partie lisible « Tartare, pomme soufflée, caviar Osciètre impérial » (le commentaire de lecture à confirmer reste) | grep « joue confite » dans `dist/.../carte` : 0 |
| F2-3 | corrigé | `src/pages/reservation.astro` + `site.css` : jours abrégés en minuscules comme le pied (« lun., jeu., ven., dim. »), une ligne par service (« Midi, 12 h à 14 h » / « Soir, 19 h à 21 h »), `white-space: nowrap` ; les espaces insécables existaient déjà dans `site.ts` | hauteurs de ligne = 1 ligne à 390 et 1440, `scrollWidth` = fenêtre |
| F2-4 | corrigé | `site.css` `.plein__voile` : dégradé plus sombre (0,92 en bas, 0,8 à 38 %, 0,15 à 78 %) | pixels sous le paragraphe, texte masqué : contraste 95e/99e centile 10,2/9,8 à 390 px et 10,8/10,1 à 1440 px (avant 3,8/3,3 et 4,5/3,7) |

Décisions : 0 refusé, 0 impossible. F3 non traités (hors périmètre). Hypothèse : le « 21 h » coupé du constat venait du retour à la ligne de la ligne entière ; passer à une ligne par service le supprime.
