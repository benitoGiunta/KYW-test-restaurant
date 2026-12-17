# Revue awwwards · Casa Mia (Vedrin) · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : une pizzeria de village affichée comme une affiche de nappe à carreaux rouges et blancs sur fond charbon, titres géants en capitales larges, transition « nappe puis brique » entre les pages (inchangée depuis la passe 1).

Preuves : QA-revue2.md et ses planches `home` et `casa-mia-vedrin-item` (lues ; captures 16:31 à 16:37, postérieures au dist 16:31:30 et à `src/` 16:30:36, réutilisées) ; script maison axe-core complet de node_modules (axe à 2 positions de défilement, console, requêtes, débordement, balises) sur 5 pages x 5 largeurs (1440, 1024, 768, 390, 360 : 25 cas) ; script ciblé (écart de la mention d'aide, focus clavier du mur de photos, reduced-motion sur 4 pages, 5 liens internes, liens externes) ; capture `.shots/cmv-r2-resa390.png`. Serveur propre sur le port 4917, PID 4244 arrêté.

Scores /10
- Design 8 : identité vichy rouge/noir/corail et capitales larges intacte, rien cassé par la révision (planche `home`).
- Usabilité 8 : appel en premier, carte en rail, menu mobile ; l'aide de la page Réserver est maintenant séparée de l'étiquette ADRESSE (écart 24 px à 390 et 360, `cmv-r2-resa390.png`).
- Créativité 8 : transition nappe puis brique, aperçu photo au curseur, repos par glissement des carreaux (planche, séquence `d-90-transition-a/b/c`) ; reduced-motion : 0 texte caché sur 4 pages.
- Contenu 8 : la consigne inventée a disparu, l'adresse e-mail est qualifiée, aucun fait faux relevé ; 0 tiret cadratin, 0 tutoiement, 0 filler (« passion » = fruit de la passion, donnée client).
- Technique 8 : 0 violation axe (violations) sur 25 cas, 0 erreur console, 0 requête en échec, 0 débordement, un seul `<footer>`, LCP mobile 1356 ms, CLS 0,012 (QA-revue2).

## Vérification des corrections annoncées par REVISION-1
| Point | Résultat | Preuve |
|---|---|---|
| F1-1 `aria-prohibited-attr` sur le `p.d-xl` | CORRIGÉ | `aria: 'none'` dans `src/engine/reveal.ts:27` ; axe 0 violation sur 25 cas ; 0 `p[aria-label]` dans le DOM rendu |
| F1-2 `scrollable-region-focusable` du mur | CORRIGÉ | `index.astro:97` : `tabindex="0" role="region" aria-label="Photos de la maison"` ; atteint au 7e Tab à 390 px, contour plein 2 px (rgb 168, 39, 28) ; axe 390 et 360 : 0 |
| F1-3 consigne « avant 18 h » inventée | CORRIGÉ | `reservation.astro:14` « Appelez la maison au numéro ci-dessous. » ; `grep "avant 18"` = 0 dans `src/` et `dist/` |
| F2-1 e-mail non confirmé | CORRIGÉ | `reservation.astro:50` « Adresse relevée sur la fiche la-carte.be, à confirmer avec la maison. » dans le HTML servi |
| F2-2 deux `contentinfo` | CORRIGÉ | `Footer.astro` : `<section class="pied" aria-label="Venir et informations pratiques">` ; 1 `<footer>` par page ; axe : ni `landmark-no-duplicate-contentinfo` ni `region`, sur 5 pages x 5 largeurs |
| F2-3 aide collée à ADRESSE (mobile) | CORRIGÉ, vérifié (la révision ne l'avait pas fait) | `margin-bottom` calculé 24 px à 390 et 360 px, écart mesuré 24 px, `cmv-r2-resa390.png` |
| F2-4 « parking public tout proche » | CORRIGÉ | « la maison signale un parking public et dispose d'une terrasse » ; parking et terrasse sont au dossier (lignes 17, 26, 54) ; `grep "tout proche"` = 0 |

## Findings
**F0 : aucun. F1 : aucun. F2 : aucun.** Critères PUBLIABLE : build OK (QA-revue2 exit 0, dist postérieur à src), 0 erreur console, 0 lien mort (5 pages internes, 0 hors base), 0 fait faux, 0 invention non marquée, 0 débordement, 0 violation axe, mention « Maquette KYW, certaines données sont illustratives », logo KYW unique (`.kyw-footer__logo` = 1) et `noindex` présents sur les 5 pages, `lang="fr"`, un `h1` par page, JSON-LD avec `openingHoursSpecification`, titres uniques.

**F3-1 · « au four à bois »** (titre, méta, alt) : le dossier garde « à confirmer pour le type de chauffe » ; à lister « à confirmer » dans le RAPPORT (reporté de la passe 1, sans effet sur la publication).
**F3-2 · Légende « Photos : Casa Mia. » répétée deux fois** sous les deux photos de la page La maison ; une seule mention du crédit suffirait.
**F3-3 · `og.png` 318 Ko** (seuil 300 Ko), sans effet sur le chargement.
**F3-4 · axe « à vérifier » `color-contrast`** (19 accueil, 12 carte, 22 La maison, 19 Réserver à 1440 ; texte sur vichy) : non jugés bloquants, 0 violation ; à confirmer par jury si la publication est visée au plus haut niveau.
Faux positifs à ne pas corriger (cités par QA-revue2) : « no robots.txt / sitemap » (présents dans `dist`), 404 « color-contrast » et « cible 128 x 20 » (réponse brute de `serve.mjs` ; `/404.html` réel : 0 violation, 1 `h1`).

## Ce qui est bien (à ne pas casser)
1. L'identité vichy rouge/noir/corail et les capitales larges : une vraie signature, liée à la salle.
2. La page Réserver : honnête (« pas de module de réservation en ligne », rien n'est envoyé depuis la page), appel en premier, numéro géant.
3. La carte : rail de catégories, prix corail alignés, lisible à 390 px (planche `casa-mia-vedrin-item`, `m-02` à `m-05`).
