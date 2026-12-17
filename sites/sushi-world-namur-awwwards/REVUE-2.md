# Revue awwwards · Sushi World Namur · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : un roll de huit pièces que le couteau coupe puis écarte au défilement (hero, rideau de transition, 404 « Hors rayon » en huit cercles), fuchsia et noir nori, titres Clash Display géants.

Méthode : `dist/` (20:53) postérieur à `src/` (aucun fichier plus récent) ; `QA-revue2.md` (20:59) et ses 3 planches lues ; mesure maison sur mon port 4742 (serveur arrêté par `kill`) : axe-core complet à 2 positions de défilement, console, requêtes, débordement, cibles < 24 px, balises, JSON-LD, 5 pages x 1440 et 390 px (dont la vraie `404.html`, que le QA ne couvre pas : sa « 404 » est la page générique du dépôt, d'où son axe `color-contrast` 4,36:1 sur `.kyw-footer__note`, hors site) ; 23 liens internes testés ; Tab x9 ; mouvement réduit sur 4 pages ; LCP/CLS mobile sous CPU x4 + 4G lente en 2 passes ; captures pleine page de histoire, réservation, 404 (`.shots/r2/r2-desk.png`, `r2-mob.png`) ; texte extrait du dist confronté à `donnees.json` et `dossier.md`.

Scores /10 :
- Design 8 : signature tenue de l'accueil à la 404 (`r2-desk.png`, `d-01-hero`) ; pages intérieures plus plates mais cohérentes, mot de pied désormais entier à 390 px.
- Usabilité 8 : 3 chemins de réservation, logo mobile 176x44 (était 176x15), rail de photos focusable, Tab x9 avec contour 2 px sur chaque arrêt, 0 cible < 24 px sur 10 cas.
- Créativité 8 : le verbe « trancher » traverse hero, rideau et 404 ; rien de générique ajouté.
- Contenu 7 : les 2 faits faux de la passe 1 sont corrigés (« rolls classiques en huit, Amazing Rolls en douze » : 8 Amazing sur 8 à 12 pièces, maki concombre 8 pièces à 5,00 € ; « du soja à 0,80 € au Menu 5 Party à 124,90 € ») ; reste un surplus de promesse sur ingrédients et allergènes (F2) et deux détails de formulation (F3).
- Technique 9 : 0 erreur console, 0 requête en échec, 0 lien mort, 0 débordement, axe 0 violation sur 10 cas (5 pages x 2 largeurs, complet), LCP 1 996 ms et CLS 0,0094 en 2 passes sous throttle (source : `.btn--ligne` et `hero__media`), mouvement réduit : 0 texte à opacité < 0,5 sur 4 pages, `lang="fr"`, un h1, noindex, mention, un seul logo KYW, JSON-LD Restaurant (adresse, `openingHoursSpecification` lundi-samedi 11:30-21:30, téléphone).

## Vérification des corrections annoncées (REVISION-1)
| id | résultat | preuve |
|---|---|---|
| T-faux-1 roll en huit | confirmé | texte dist « 8 pièces par roll, dès 5,00 € … classiques en huit, Amazing Rolls en douze » ; `donnees.json` : Amazing 8/8 à 12 pièces, Maki Concombre 5,00 € 8 pièces ; Sésame roll et Crispy végé existent (8 pièces) |
| T-faux-2 phrase tronquée | confirmé | histoire : plus de phrase ; pied : « Du soja à 0,80 € au Menu 5 Party à 124,90 € » |
| terrasse/salle | confirmé | accueil : « Installez-vous rue de la Monnaie, ou emportez… » ; reste « terrasse » dans l'alt de la façade (F3) |
| e-mail d'enseigne | confirmé | « Écrire à l'enseigne » (`mailto:info@sushiworld.be`) |
| texte de service | confirmé | phrase absente de `reservation/` |
| aria-prohibited-attr | confirmé | axe complet : 0 sur 10 cas |
| contentinfo dupliqué | confirmé | `footers = 1` sur 10 cas ; pied du site = `SECTION` « Contact et informations » |
| rail focusable | confirmé | axe 390 px : 0 ; `tabindex`/`role`/`aria-label` présents sur `.mur__rail` |
| cible logo | confirmé | 176x44 sur histoire, réservation, 404 (mobile) |
| mot de pied coupé | confirmé | `.pied__mot` scrollWidth = clientWidth = 358, texte 337 px ; capture `m-06-scroll` : « SUSHI WORLD » entier |
| histoire : tuiles / double CTA | confirmé | 2 tuiles (2007 « pas de ce restaurant », 15 km), un seul bloc CTA |
| 404 message | confirmé en partie | « Page introuvable. » présent ; marges mobiles encore serrées (F3) |
| hover « Tout voir » refusé | refus justifié | mesure souris : soulignement 1 px → 3 px ; la couleur seule ne change pas, mais le trait s'épaissit |

## Findings
### F0 / F1 : aucun

### F2 mineur
- **T-promesse · ingrédients et allergènes « pour chacun »** · accueil (« Chaque plat de la carte indique ses ingrédients et ses allergènes ») et `histoire.astro` (« avec ingrédients et allergènes indiqués pour chacun »). Preuve : le dossier ne dit que « Carte complète avec prix, ingrédients et allergènes » (affirmation du site de l'enseigne) ; dans `donnees.json`, les 31 boissons n'ont aucune description et la page `/carte/` du site n'affiche ni ingrédients ni allergènes. Correction : « Le site de l'enseigne détaille ingrédients et allergènes » (même attribution que la phrase déjà présente en bas de `/carte/`), sans « chaque » ni « pour chacun ».

### F3 finitions
- **404 serrée** : sous-titre collé au h1 à 1440 px, huit cercles à ~10 px des boutons à 390 px (`r2-desk.png` colonne 3, `r2-mob.png` colonne 3) ; ajouter 1 rem de marge entre sous-titre, cercles et boutons (reliquat du F3 de la passe 1).
- **Histoire : « burgers de riz » et « mochis »** : le dossier dit « burgers de sushi » ; « mochis » ne figure pas dans la carte (seul le sujet de la photo `17-mochis-fond-rose` le dit). Remplacer par « burgers de sushi » et retirer « mochis » ou le garder avec « desserts glacés » si la carte le prouve.
- **Alt de la façade** : « sa terrasse de chaises roses » (histoire, réservation) : la photo est « à confirmer » dans `photos/index.json` ; alt neutre « La façade rose du restaurant et ses chaises roses ».
- **Zenchef et e-mail sans réserve visible** : la phrase « à confirmer pour Namur » a été retirée comme demandé ; l'incertitude ne reste que dans la mention de pied. Acceptable pour une maquette ; à rétablir en `title` ou en note courte si le client doit la lire.
- **Phrase répétée** « Croquez la vie à plein sushi ! » (hero puis pied) : WARN de l'audit, tolérée (accroche d'enseigne).
- Faux positifs ignorés (leçons communes) : WARN robots.txt et sitemap du QA (présents dans le dist), `skipLinkFirst: false` (Tab 1 = « Aller au contenu »), « 404 » du QA.

## Ce qui est bien (à ne pas casser)
- Le hero en huit tranches (pilote `huit.ts`) et le rideau de transition : lisibles en mobile, 60 fps, LCP 1 996 ms sous throttle, CLS 0,0094.
- La 404 « Hors rayon » et la structure d'accessibilité acquise (un seul `footer`, rail focusable, 0 violation axe sur 10 cas).
- Les faits chiffrés de la carte (286 articles, catégories « dès X € », prix des quatre menus et nombres de pièces) conformes à `donnees.json`.

## Check-list de publication
Build du jour en `dist/` postérieur à `src/` ; console 0 ; requêtes en échec 0 ; liens internes 23/23 ; débordement 0 ; axe 0 sur 10 cas ; mention + logo unique + noindex sur 5 pages ; faits faux 0 ; inventions non marquées 0 (mochis, burgers de riz et terrasse en alt : F3). Publiable ; 1 F2 et 5 F3 à corriger de préférence avant la remise au client.
