# Revue legacy · Diabolo Events (enseigne publique : La Piste Mettet) · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : une affiche de course pour un restaurant éphémère de raclette (bleu cobalt, caractère condensé très gras, formules en classement P3 / pole position / P2, rubriques de carte en « virages »), inchangée par la révision, dont la mise en page reste sage mais cohérente.
Phase : test (agents figés). Sources : REVISION-1.md vérifiée point par point ; QA-revue2.md et ses 3 planches lues (captures de 13:23 à 13:31, postérieures au `dist/` de 13:22:57 et à `src/` de 13:22:41 : réutilisées) ; mesures propres sur serveur de contrôle port 4761 (PID 32024, arrêté par `kill`), 3 pages réelles dont `/404.html` × 1440, 1024 et 390 px.

Scores /10 :
- Design 7,5 : le podium P2 / pole position / P3 remplace la rangée de trois cartes égales (capture d'élément #formules, 1440 px), critères sans numéros en lignes titre + texte ; reste le bloc Qualifs à trois colonnes de texte et la mise en page sage.
- Usabilité 8 : 0 débordement (scrollWidth = largeur à 1440, 1024 et 390), skip link présent (`keyboard.stops[0]` = « Aller au contenu » ; le `skipLinkFirst: false` du QA est un faux positif connu), menu burger et formulaire inchangés, pied lisible (Contact et Adresse sur la même rangée).
- Créativité 7 : lexique de course tenu partout (« Arrêt au stand », « Hors piste. », podium) ; aucun nouveau geste visuel fort.
- Contenu 8 : 0 fait faux, 0 invention ; la révision n'a touché que des libellés de structure (numéros retirés, `colophon` Archivo vers Barlow), vérifié par `git show f8896f65 -- site.ts` ; JSON-LD conforme à `donnees.json`.
- Technique 8,5 : CLS 0 sur 4 passes mobile sous CPU ×4 + 4G (et avec woff2 retardés de 1,5 s), LCP mobile 0,96 à 1,7 s, 0 erreur console, 0 requête en échec, 0 lien mort, axe : une seule violation, modérée.

## Vérification des corrections annoncées (REVISION-1.md)
| Id | Annonce | Constat passe 2 |
|---|---|---|
| F1-1 CLS | corrigé, 0 mobile, 0,00004 desktop | **Confirmé.** `PerformanceObserver('layout-shift')` sous CPU ×4 + 150 ms / 1,6 Mbit/s, 2 passes × 2 conditions (woff2 normaux, woff2 retardés de 1,5 s), pages `/`, `/entreprises/` à 390 et 1440 px, `/404.html` à 390 px : CLS 0 partout (avant : 0,331 / 0,161). Seules sources résiduelles à 1440 px : `NAV`, `A.strip__tel`, valeur arrondie à 0 (< 0,00005). Polices : 3 woff2 de 22 Ko dans `dist/.../fonts/`, aucune requête `googleapis`, `document.fonts` = Barlow 400, 500 et Barlow Condensed 800 `loaded`. LCP mobile : home 1232 à 1240 ms, entreprises 1684 à 1692 ms, 404 836 à 848 ms. |
| F2-1 JSON-LD | corrigé | **Confirmé.** 1 bloc `application/ld+json` par page (3 pages), `JSON.parse` OK, type `Restaurant`, adresse Rue Saint-Donat 6, 5640 Mettet, BE, téléphone +32 499 47 94 95, e-mail, `openingHoursSpecification` jeudi à dimanche dès 18:00, `validFrom` 2026-11-19, `validThrough` 2027-02-07 : identiques à `donnees.json`. `servesCuisine` reprend le champ `type_cuisine` du dossier. |
| F2-2 pied | corrigé | **Confirmé.** `.pied__col--contact` x = 512 et `.pied__col--adresse` x = 848, même y (1440 px) ; x = 373 et 605, même y (1024 px) ; empilés à 390 px sans débordement. Capture d'élément du pied 1440 px : logo, Contact, Adresse alignés, crédits sur deux lignes. |
| F2-3 numéros et grilles | corrigé | **Confirmé.** Critères de la home sans numéro (capture `.criteres` 1440 et 390 px : titre + phrase, deux largeurs) ; plus de « Q1 » dans le `dist` ; formules en podium à 1440 px (P2, pole position teintée au centre, P3), ordre P3, P2, pole position en mobile (DOM). Nuance : le centre est teinté mais pas « surélevé » comme annoncé (même ligne de départ que ses voisines, voir F3-7). |
| F3-2 | corrigé | **Confirmé.** `Typographie&nbsp;: Barlow.` (aucune coupure sur la capture du pied 1440 px et 390 px) ; colophon aligné (Barlow). |
| F3-5 | corrigé | **Confirmé.** Plus de .ttf ni de Google Fonts ; polices 66 Ko au total. |

## Findings
Aucun F0, F1 ni F2. Restent des finitions, toutes déjà déclarées « non traitées » par REVISION-1.md :

### F3 (finition)
- **F3-1 · Axe `landmark-no-duplicate-contentinfo` (moderate)**, 1 nœud `.pied`, sur les 3 pages aux 3 largeurs. Seule violation axe (règles complètes, axe-core de `node_modules`). `footer.pied` et `footer.kyw-footer` sont deux `contentinfo`. Correction : passer `.pied` en `<div role="region" aria-label="Coordonnées">` (`Pied.astro`).
- **F3-3 · `og:image` = `/diabolo-events/legacy/photos/logo.png`** (relatif, logo et non image 1200 × 630) sur les 3 pages. Déjà noté placeholder dans RAPPORT.md.
- **F3-4 · Cible tactile du lien « 0499 47 94 95 » de la bande haute (`A.strip__tel`) : 83 × 14 px** à 1440 et 1024 px sur les 3 pages ; 0 cible < 24 px à 390 px. Correction : `padding-block` ou `min-block-size: 24px` sur `.strip__tel`.
- **F3-6 · Survol** : 2 cibles sans changement visible sur la home (« 0499 47 94 95 », logo, QA-revue2.md) ; ajouter un soulignement ou un décalage.
- **F3-7 · Podium annoncé « surélevé » mais plat** (capture #formules 1440 px : trois colonnes sur la même ligne, seule la teinte de la pole position les distingue) ; soit retirer « surélevé » du rapport, soit décaler le centre de 1 à 2 rem vers le haut.
- **F3-8 · Qualifs : trois colonnes de texte égales** (« Cochez les Qualifs », « Réglez en ligne », « Sim-Area cale votre créneau ») : étapes réelles, donc acceptable, mais la répétition du motif à trois est encore visible avec les trois critères et les trois formules (home 1440 px). Variante possible : une liste verticale numérotée pour les étapes Qualifs.
- **F3-9 · Sloplint servi (`--url`) : 1 FAIL « 135 words on one screen (from y=7950) » sur la home** et 3 REFLEX (404 : hero court ; entreprises : titres de section de 31 px sous un h1 de 158 px). Le FAIL tombe sur la zone FAQ : le texte compté inclut vraisemblablement les réponses repliées (`innerText` visible de la zone : 34 mots), donc probablement un faux positif ; à confirmer, REVISION-1.md annonce 0 FAIL (mesure sur fichiers sans CSS, non comparable). Un sloplint lancé sur fichiers donne 21 FAIL de rendu sans CSS : ne pas le prendre en compte (leçon : servir `dist/` et passer `--url`).

### Faux positifs écartés (leçon commun.md)
- La « 404 » de la planche de QA-revue2 est la réponse brute de `serve.mjs` ; son `color-contrast` serious et son `skipLinkFirst: false` n'existent pas sur la vraie `/404.html` (1 `h1`, `lang="fr"`, titre « Page introuvable · La Piste Mettet », mention, noindex, 1 seule violation axe : F3-1).
- WARN `robots.txt` / sitemap de `audit.mjs` : site noindex, `sitemap-index.xml` présent dans `dist/`.
- Petite cible « la page d'accueil » 128 × 20 de la 404 du QA : lien en ligne dans un paragraphe (exempté), et propre à la réponse brute.

## Mesures de contrôle
- Build : `dist/` (13:22:57) postérieur à `src/` (13:22:41) et aux sources de la révision ; QA-revue2 : build exit 0, 3 pages. Non relancé (aucun fichier plus récent que le `dist`).
- Console 0 erreur, requêtes en échec 0 (3 pages × 3 largeurs). Débordement horizontal 0. `h1` unique, `lang="fr"`, `meta robots noindex`, mention « Maquette KYW, certaines données sont illustratives » et 1 `.kyw-footer__logo` sur chaque page, aux 3 largeurs.
- Liens : 43 liens internes et ancres testés sur `dist/` (fichiers et `id`), 0 mort ; liens externes = `lapiste-bistro.be/#inscription` (site du client), Instagram du dossier (`lapiste.brasserie`), kyngroup.be.
- Remarque de cadrage inchangée : l'établissement est à Mettet, pas à Namur ; le site reprend très fidèlement le texte du site actuel.

## Ce qui est bien (à ne pas casser)
1. CLS à 0 obtenu par woff2 auto-hébergés, préchargés, avec repli ajusté (`size-adjust`) : tient même avec polices retardées de 1,5 s ; ne pas remettre Google Fonts.
2. Hero « À table. Prêts. Raclez. » et bandeau « Ouvert ce soir dès 18 h » calculé selon le jour ; carte en « virages » lisible à 390 px (m-03 à m-04).
3. Honnêteté fonctionnelle : formulaire de devis qui dit « Rien n'a été envoyé », aucun avis ni chiffre inventé, JSON-LD cohérent avec la saison et les horaires du dossier.
