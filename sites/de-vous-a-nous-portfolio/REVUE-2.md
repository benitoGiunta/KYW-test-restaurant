# Revue portfolio · De Vous à Nous · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : un « rideau » vert sapin et cuivre autour de la cuisine d'un chef en villa, avec de grands chiffres cuivre (3, 45, 2005, 40) qui ouvrent chaque chapitre ; inchangé depuis la passe 1, sobre et cohérent.

Base de la revue : `QA-revue2.md` n'existe pas (captures interrompues : `summary.json` indique « browser has been closed », dossiers `404/` et `de-vous-a-nous-item/` vides). Seules les 13 captures d'accueil (11:21-11:24, postérieures au build de 11:21:41, `src/` plus ancien que `dist/`) sont exploitables : lues en planche (d-01 à d-07, d-92). Le reste est mesuré par moi sur mon serveur (port 4873, PID 32750, arrêté) : extraction du texte des 7 pages du `dist`, grep de chaque correction, axe-core complet (7 pages x 1440/390, après défilement), 36 URL internes testées en `curl` (toutes 200), captures ciblées `/menu/` (bloc suppléments 1440 et 390), vrai `404.html`, `/histoire/`, `/reservation/`, `/privatisation/` 390. Build non relancé (dist à jour par mtime, REVISION-1 annonce build OK).

Scores /10
- Design 7 : identité sapin/cuivre/ivoire intacte, hero lisible (accroche 12,1:1 mesuré) ; galerie d'accueil toujours en noir et blanc (`d-06-scroll`).
- Usabilité 8 : les prix de suppléments tiennent sur une ligne à 1440 et 390 (`dvnp2-menu-opt-d/m`), 404 renvoie l'accueil et la réservation, plus de note de production visible.
- Créativité 7 : inchangée (rideaux de chapitre, chiffres monumentaux, statut « ouvert » calculé).
- Contenu 8 : 0 fait faux (adresse 404 corrigée), 0 invention restante, textes de passe 1 réécrits ; reste la répétition du prix 45 € sous le titre (F2-1).
- Technique 9 : 0 erreur console, 0 requête en échec, 0 débordement (scrollWidth = fenêtre sur 14 mesures), 0 cible < 24 px, un seul `footer`, axe 0 violation sauf le filigrane 2005.

## Vérification des corrections de REVISION-1
| id | verdict | preuve |
|---|---|---|
| F0-1 | OK | `404.html` : « rue de Grand Bry 42, à Montigny-le-Tilleul » ; « avenue de la Plante » : 0 occurrence (`dvnp2-404-d`) |
| F1-1 | OK | privatisation : « appelez le restaurant au +32 71 47 47 03. » ; « se discute » : 0 |
| F1-2 | OK | `priceBreak` vide sur menu/carte/histoire/réservation ; `+4 €`, `+12 €`, `22 €`, `27 €` sur une ligne à 1440 et 390. Réserve : « +16 € avec la sélection de vins » est dans la description, avant le « +12 € » aligné à droite (voir F2-2) |
| F1-3 | OK | « RestoBookings » et « n'est pas identifié » : 0 ; réservation : « Le plus simple : appelez le restaurant. » + « à confirmer » |
| F2-1 | OK | 404 : h1 « Page introuvable », « Rideau » : 0 |
| F2-2 | OK | 1 `<footer>` par page (7/7), axe `landmark-no-duplicate-contentinfo` disparu |
| F2-3 | OK | axe `scrollable-region-focusable` disparu sur l'accueil 390 |
| F2-4 | OK en partie | « 12 h à 14 h » partout (« 12:00 » reste seulement dans le JSON-LD, correct) ; le « : » en début de ligne a disparu (chapô réécrit) ; mais voir F2-1 : « (52 / € » coupé |
| F2-5 | OK | « si l'appétit » : 0 ; « il cuisine français » : 0 ; chapô du menu réécrit |
| F2-6 | OK | « Filet de biche +4 € » une seule fois (sur `/menu/`), liens « Les formules » |
| F2-7 | OK | « Marjorie » et « Verhaegen » : 0 ; signature « Un client » ; « De Vous à Nous » accentué |
| F2-8 | OK (mesuré) | pixels sur `d-01-hero` et `d-05-scroll` : accroche 12,1:1, adresse cuivre 6,7:1, paragraphe « groupes » 7,5:1, onglets 4,9:1 ; les 23 « incomplete » d'axe sont des fonds non déterminables (pseudo-éléments, photos), pas des défauts |

## Findings (nouveaux ou restants)

### F2 (mineur)
- **F2-1 · accueil, prix coupé et répétition** (`src/pages/index.astro:49`) : « possible (52 » / « €) » : l'espace avant « € » n'est pas insécable, le symbole passe seul à la ligne (`d-02-scroll`, 1440 ; octets `(52 €)` avec espace simple). Même cause pour « 12 h » / « à 14 h » à 390 dans le pied. Correction : U+00A0 avant « € » et « h » dans `site.ts` et `index.astro` (ou `white-space: nowrap` sur les montants). Dans le chapitre « 45 », le titre « le Menu Dégustation avec une entrée, 52 € avec deux » est répété mot pour mot par le paragraphe « 45 € le Menu Dégustation avec une entrée, 52 € avec deux » (`d-03-scroll`) : garder l'un des deux, ajouter la sélection de vins ou les produits de Rungis au paragraphe.
- **F2-2 · `/menu/`, ligne « Fromages »** : « … à préciser en début de repas ; +16 € avec la sélection de vins » puis « +12 € » à droite : le +16 € se lit avant le +12 €. Correction : « Fromages à la place du dessert (à préciser en début de repas) » avec « +12 €, +16 € avec les vins » dans la colonne de prix, comme `donnees.json` (« 12 € de supplément (16 € avec sélection de vins) »).
- **F2-3 · axe `color-contrast` serious sur `/histoire/` (1 nœud, 1440 et 390)** : le filigrane « 2005 » (`aria-hidden`, opacité 0,16), déjà noté F3-1 en passe 1 et non traité. Décoratif, mais c'est la seule violation axe restante ; `role="presentation"` ou retirer le texte du flux (pseudo-élément `content`) la supprime.

### F3 (finition, non traités à la révision, inchangés)
- F3-2 galerie d'accueil en noir et blanc (`d-06-scroll`) ; F3-3 en-tête mobile massif (non revérifié, pas de capture mobile d'accueil dans ce lot) ; F3-4 petites capitales au-dessus de plusieurs titres ; F3-5 horaires répétés ; F3-6 titre « Trois prix, une cuisine » sur `/carte/` (toujours présent).
- **F3-7 · 404 : canonique et `og:url` pointent vers `/de-vous-a-nous/portfolio/404/`** (URL qui n'existe pas) ; pour la 404, retirer le canonique ou viser l'accueil. Sans effet visible (noindex).

## Critères PUBLIABLE
Build OK (dist à jour) ; 0 erreur console ; 0 lien mort (36 URL en 200) ; 0 fait faux ; 0 invention non marquée ; 0 débordement ; 0 violation axe critique (1 serious décorative) ; mention « Maquette KYW, certaines données sont illustratives. », logo KYW unique et `noindex, nofollow` (conforme au prompt de variante) sur les 7 pages. Aucun F0 ni F1.

## Ce qui est bien (à ne pas casser)
1. L'ambiance sapin/cuivre/ivoire et les chiffres monumentaux (3, 45, 2005, 40) ; hero lisible sur la photo de salle.
2. La rigueur des données : prix, plats, horaires exacts ; tous les doutes marqués (« à confirmer », « illustratif »), plus aucune note d'agence visible.
3. La technique : 0 erreur, 0 débordement, statut « ouvert maintenant » calculé, prix des suppléments désormais insécables.

## Hypothèses et limites
- Pas de planche pour menu, histoire, privatisation, réservation, 404 (QA interrompu) : captures ciblées vues par moi, sans les 19 vues par page de `shoot.mjs` ; clavier, survol, FPS, LCP non remesurés (la passe 1 donnait LCP mobile 1,34 s, CLS 0 ; aucune modification de moteur depuis).
- F3 (hors périmètre de la révision) laissés tels quels : à traiter seulement si le temps le permet.
