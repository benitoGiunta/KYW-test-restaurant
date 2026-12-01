# Revue legacy · Brasserie François · passe 2
Verdict : A_CORRIGER
F0 : 0 · F1 : 0 · F2 : 2 · F3 : 4

Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : brasserie parisienne noir charbon et or, titres condensés en capitales, carte en tableaux, une photo forte par page ; inchangé depuis la passe 1, sobre et fidèle à la marque d'origine.

Méthode : `QA-revue2.md` et ses planches (`.shots-brasserie-francois-legacy-revue2/home/planche.png`, `brasserie-francois-item/planche.png`, postérieures au dernier build : dist 01:11, QA 01:13, aucun fichier de `src/` plus récent que `dist/`), puis contrôles ciblés sur le port 4631 (PID noté, tué) : 7 pages × 1440 et 390 px sous CPU ×4 + 4G lente (console, requêtes en échec, débordement, CLS `layout-shift`, axe-core complet, graisses calculées, cibles < 24 px), 181 liens internes testés sur `dist/` (0 mort), extraction du texte de `brunchs` et `reserver` confrontée à `donnees.json`, `dossier.md` et `site-actuel/`, 8 captures (`rf2/planche-desk.png`, `rf2/planche-mob.png`), envoi réel du formulaire. Script : `scratchpad/revue2-bf-legacy-controle.mjs`, résultats `rf2/controle.json`. Build non relancé (dist déjà régénéré par la révision et la QA, `dist/` et `src/` cohérents) ; `sloplint` non relancé (faux positifs documentés en passe 1, aucun changement de design). Les changements de la révision sont encore non commités dans l'arbre (`git status`).

## Vérification des corrections annoncées par REVISION-1
| id | verdict | preuve |
|---|---|---|
| F1-1 CLS accueil | corrigé | CLS 0,000 sur 13 pages-largeurs sur 14, 0,004 à 390 px sur l'accueil (seuil 0,05), sous CPU ×4 + 4G lente ; QA-revue2 : 0 / 0 ; 0 occurrence `fonts.googleapis` dans `dist/` ; 4 woff2 locaux (68 Ko) préchargés, `@font-face` avec replis `size-adjust` ; `font-weight` calculés tous dans 200/300/400 (pas de gras synthétique) ; accents et « € » rendus dans Sofia et Barlow (`rf2/planche-desk.png`, `home/planche.png`) |
| F2-1 axe contentinfo | corrigé, mais effet de bord (F2-A) | `<footer` présent 1 fois par page (kyw-footer) ; `landmark-no-duplicate-contentinfo` et `landmark-contentinfo-is-top-level` disparus sur 7 pages × 2 largeurs ; en revanche `landmark-unique` (modéré) apparaît sur `contact` |
| F2-2 formulaire / brunch | corrigé, avec une réserve (F2-B) | `reserver` : phrase avant le formulaire « Pour cette maquette, ce formulaire n'envoie rien… » ; envoi réel : message « Rien n'a été envoyé… » (aucun faux merci) ; `brunchs` : consigne « option Brunch » retirée, bouton « Réserver le brunch » vers `bookings.zenchef.com/results?rid=369303` (présent dans le dossier) |
| F2-3 bannière brunch | corrigé | `brunchs` : `desserts.webp` en tête (nette à 1440 et 390 px, `rf2/planche-desk.png`, `rf2/planche-mob.png`), alt « Assiette de desserts : verrine, bille de fruits rouges, financier » conforme au sujet ; paire du bas `passe` + `dressage`, plus de doublon ; plus de texte intégré flou |
| F2-4 og:image + horaires | corrigé | `og:image` présent sur les 7 pages (`…/brasserie-francois/legacy/photos/table.webp`, fichier présent, 58 Ko) ; JSON-LD de l'accueil porte `openingHoursSpecification` (lun-jeu et dim 10:00-23:00, ven-sam 10:00-23:30), conforme à `donnees.json` |

Reste conforme (mesuré, 7 pages × 2 largeurs) : 0 erreur console (même après 6 s), 0 requête en échec, 0 débordement horizontal, 0 lien mort, 0 cible tactile < 24 px, un seul `h1` par page, `lang="fr"`, noindex + mention « Maquette KYW, certaines données sont illustratives » + logo KYW présents partout, axe 0 critique/sérieux (QA-revue2 : 0 serious ; 404 de la racine hors site, voir REVUE-1).

## Scores /10
- Design 7 : inchangé ; la bannière desserts est nette et le CLS nul supprime le saut au chargement, mais les grands vides noirs des bandeaux persistent (F3-2).
- Usabilité 7 : parcours de réservation clair et honnête (Zenchef en premier, téléphone, formulaire explicitement factice) ; trois CTA redondants encore présents (F3-1).
- Créativité 5 : inchangé, fidèle sans signature propre.
- Contenu 8 : faits et prix conformes ; un seul ajout de la révision non fondé par la source (F2-B) ; 0 tiret cadratin, vouvoiement.
- Technique 8 : CLS 0, 0 console, 0 lien mort, polices locales ; une violation axe modérée nouvelle (F2-A).

## Findings

### F2 (mineur)
- **F2-A · axe `landmark-unique` (modéré) sur `contact`, 1440 et 390 px.** Introduit par la correction F2-1 : `src/components/Footer.astro:6` `<section class="site-foot" aria-label="Coordonnées">` porte le même nom accessible que la section de contenu de `src/pages/contact/index.astro:18-20` (`aria-labelledby="h-coord"`, h2 masqué « Coordonnées »). La révision n'avait testé axe que sur accueil, brunchs et réserver. Correction : renommer l'un des deux, par exemple `aria-label="Coordonnées du restaurant"` sur le pied du site (ou « Pied de page » à la place), puis relancer axe sur `contact`.
- **F2-B · Promesse de service ajoutée sans source : « L'agenda électronique de la brasserie confirme votre table tout de suite. »** (`src/pages/reserver/index.astro`, bloc « Réservation en ligne », `d-reserver-2.png`). Le site actuel dit seulement « Réservez votre table en toute facilité grâce à notre agenda électronique » ; « confirme tout de suite » est une invention (T-invente, règle commune sur les procédures). Correction : reprendre la source : « Réservez votre table en toute facilité grâce à l'agenda électronique de la brasserie. »

### F3 (finition)
- **F3-1 · Trois « Réserver une table » dans le premier écran desktop** (en-tête, héros, barre fixe du bas, plus deux fois le téléphone) : non traité (hors liste de révision), toujours visible sur `d-brunchs-1.png`, `d-reserver-1.png`. Retirer la barre du bas sur desktop.
- **F3-2 · Vides noirs des bandeaux de titre** : `reserver` à 1440 px garde environ 300 px entre le titre et l'introduction du formulaire, « Réservation en ligne » flotte bas dans la colonne (`d-reserver-1.png`) ; idem `contact` (`d-contact-1.png`). Réduire le padding vertical du bandeau.
- **F3-3 · « Les murs de la grande salle transpirent son histoire »** : toujours présent dans `salle-de-receptions` (formulation du site actuel), reformuler en « racontent son histoire ».
- **F3-4 · Finitions techniques mineures** : `barlow-300.woff2` est préchargé sur chaque page alors qu'aucun élément ne l'utilise (aucun `Barlow 300` chargé sur 14 mesures : 20 Ko inutiles), retirer le préchargement ou la graisse dans `Base.astro:9` ; `og:image` en WebP (mal pris en charge par certains aperçus de réseaux sociaux), prévoir un JPEG ; libellé « Brunchs » du numéro `+32 477 69 13 75` (page `brunchs` et `contact`) : le dossier le note « brunchs, en-tête du site », mais le site actuel l'affiche en en-tête de toutes les pages, vérifier auprès du client.

## Ce qui est bien (à ne pas casser)
1. CLS 0 sur toutes les pages avec polices locales et replis ajustés, 68 Ko de polices au total, aucune requête externe de police.
2. Parcours de réservation honnête : bouton Zenchef en premier, téléphone, formulaire qui dit clairement qu'il n'envoie rien (aucun faux accusé de réception).
3. Page brunchs : bannière desserts nette, prix 75 / 50 / 25 € avec hausse 2027 datée, alt fidèles au sujet des photos, carte lisible à 390 px.
