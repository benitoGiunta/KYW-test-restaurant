# Revue awwwards · Le Zorba (Jambes) · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : l'enseigne néon bleue de la façade est le fil du site (tube tracé au défilement, titres en néon, damier de nappe en transition), brun nuit alterné avec des plages crème pour la carte. Inchangé depuis la passe 1.

Scores /10 :
- Design 8 : identité intacte ; hero recadré (`object-position: 50% 38%`), plus de vitrophanie tierce (capture du hero à 1440 et 390 px).
- Usabilité 8 : plus de défilement latéral (F1-1 ci-dessous) ; horaires, téléphone, état « ouvert » inchangés.
- Créativité 8 : concept néon et transition en damier non touchés (`home/d-90-transition-b.png`).
- Contenu 8 : faits corrigés (mezze, reprise de 1982, procédure et limite de 6 personnes inventées retirées) ; 3 finitions restent.
- Technique 8 : 0 écart sur 50 combinaisons page x largeur x tactile, axe 0 violation sur 5 pages x 2 largeurs, 23 liens internes en 200.

Méthode : pas de `REVISION-1.md` dans le dossier ; corrections lues dans le commit `cbdfc372` (diff de `src/`) puis vérifiées une à une. `dist` (21:07) postérieur au commit des sources (21:06), aucun fichier de `src/` plus récent : build réutilisé, non refait. QA-revue2.md lu, planche `home` ouverte. Mesures propres par script maison (via q.sh) sur un serveur `dist` (port 4417, arrêté) : 5 pages x 5 largeurs (320, 360, 390, 412, 1440) x avec et sans émulation tactile, `scrollWidth` contre `documentElement.clientWidth`, erreurs console, requêtes en échec, nombre de `<footer>` de premier niveau ; axe-core à 1440 et 390 px (attente 3 s) ; texte rendu de chaque page grepé ; recadrage du hero capturé ; `og.png` ouvert.

## Vérification des corrections de la passe 1
| Id | Correction | Résultat |
|---|---|---|
| F1-1 | halo borné `width: min(26rem, calc(100vw - 3rem))` | OK : `scrollWidth` = `clientWidth` sur 5 pages, 5 largeurs, tactile et non tactile, 0 écart |
| F2-1 | pied du site passé en `<section aria-label="Contact et horaires">` | OK : axe 0 violation sur les 5 pages à 1440 et 390 px (`landmark-no-duplicate-contentinfo` levé) |
| F2-2 | mezze : calamars et scampis frits, tarama, tzaziki, feta ; poulpe et dolmas en entrée | OK, conforme à `donnees.json` (l. 109, 150, 163) |
| F2-3 | « La famille Sopa Ekrem et ses fils accueille les clients » (accueil et histoire) | OK, aligné sur le dossier (« depuis 1982 ») ; « prennent la suite » et « reprend » absents du rendu |
| F2-4 | « de préférence avant le service » et « dans le centre de la commune » retirés | OK (grep du rendu : 0) |
| F2-5 | « flyer 2023 », « Pas de portrait ici », « selon la carte » retirés ; limite de 6 personnes supprimée ; Feta = « fromage » | OK (grep du rendu : 0 ; /reservation/ ne garde que les 10 personnes du samedi) |
| F2-6 | façade recadrée + `object-position` ; `og.png` refait | OK : vitrophanie 2014 absente du hero (1440 et 390 px) et de `og.png` |
| F3-1 | `og.png` refait | Partiel : cadre propre, boutons coupés disparus, mais 295 Ko (cible 200 Ko) et ni nom ni adresse écrits |
| F3-2 à F3-5 | non annoncés | Restent ouverts (voir ci-dessous) |

Contrôles du critère PUBLIABLE : console 0, requêtes en échec 0, liens internes 0 mort (23), 0 fait faux relevé, 0 invention non marquée relevée, 0 débordement, axe 0 critique ou sérieuse, mention « Maquette KYW, certaines données sont illustratives » + `noindex` présents sur les 5 pages (logo KYW vu en pied sur la planche `home`). La violation `color-contrast` de la 404 du QA (page `--nav` brute) n'existe pas sur la vraie `404.html` (axe : 0).

## Findings

### F3 (finition, aucun ne bloque la publication)
- **F3-1 · `og.png` 295 Ko** (`public/og.png`) : recompresser sous 200 Ko ; y écrire « Le Zorba, Jambes » si l'aperçu de partage doit nommer le lieu.
- **F3-2 · « Le mezze se partage » illustré par trois photos de salades sans légende** (`index.astro:78-80`, photos `saladeBol`, `scampis`, `saladeFeta`) : ajouter une légende neutre (« Salades et scampis. Photos : Le Zorba »).
- **F3-3 · Espace insécable absente avant « : »** : 8 occurrences dans le rendu (carte 4 : « entrées froides : feta », « au choix : pâtes », « Suppléments : sauces », « non passé : sketos » ; histoire 2 : « cuisine grec : », « choisir : » ; accueil 2 : « accompagnement : », « salade : » incl. `index.astro:76`). Remplacer par U+00A0 dans `carte.json`, `histoire.astro`, `index.astro`.
- **F3-4 · Chapitres de la carte et fourchette « 7,00-12 € »** : numéros de chapitre toujours des nombres de lignes en gros chiffres contour, sans légende ; `carte.json:543` affiche « 7,00-12 € » (Apéritifs). Légender (« 6 lignes ») ou retirer ; scinder ou expliquer la fourchette.
- **F3-5 · Survol du téléphone du pied à la couleur seule** (`site.css:216` `.pied__tel`, `hover.colorOnly` = 1 sur accueil et carte, QA-revue2.md) : ajouter un soulignement ou un décalage au survol.
- **F3-6 · Traçabilité** : pas de `REVISION-1.md` listant les corrections annoncées (vérification faite sur le diff) ; `skipLinkFirst: false` dans `report.json` alors que le premier arrêt clavier est « Aller au contenu » (probable faux négatif de `shoot.mjs`, non confirmé).

Info (hors verdict) : `settledMs` 6,5 s bureau et 10,2 s mobile sur l'accueil à cause du halo continu (ETAT.md) ; pas de gêne mesurée (CLS 0, LCP mobile 1476 ms, 60 FPS).

## Ce qui est bien (à ne pas casser)
1. Le néon comme moteur du site, sur les 5 pages, 404 « Fermé » comprise.
2. La carte exacte (73 lignes, noms et prix de `donnees.json`) et la composition mobile pensée.
3. Pages pratiques fiables : horaires, téléphone, état « ouvert maintenant », pied avec adresse et plan ; hero désormais sans publicité tierce.
