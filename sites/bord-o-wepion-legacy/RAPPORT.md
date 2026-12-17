# Bord’O · variante legacy · 17/12/2026

## 1. Approche conservée vs site d’origine

| Point | Origine (Wix) | Legacy |
|---|---|---|
| Type | Accueil one-page + `/menu` à onglets + 2 PDF | 5 routes : accueil, `/carte/`, `/ecailler/` (PDF d’annonce cuits en HTML), `/reservation/`, 404 |
| Hero | Photo avec pop-up de plateaux et bandeau cookies | Façade vitrée en plein cadre, plaque de papier (titre, phrase, réserver, téléphone) |
| Nav | Barre brune, logo centré | Pastille flottante, Menu en popover sous 60rem, Réserver toujours visible |
| Carte | Onglets Boissons, Plats, Desserts | Page longue, rangées nom, description, prix, rail de liens |
| Animations | Aucune notable | Un reveal (six rangées de l’accueil), jour courant des horaires |
| Réservation | Liens externes | Liens conservés (aurorarestaurant.pro, seat-flex alternatif à confirmer) |

Dérogations : pop-up et cookies retirés (gate 18), annonce Écailler en bande (waive 8), hero en `dvh`.

## 2. Axes de l’AUDIT traités

- Pop-up et cookies recouvrant le hero : fait, supprimés (capture hero 1280/1440/1920/375).
- Annonces PDF image : fait, page `/ecailler/` en HTML (plateaux, huîtres, dates).
- Noir et blanc purs (7a) : fait, 0 occurrence de `#fff`/`#000`.
- Guillemets droits, `text-wrap: balance`, niveaux de titres : fait (F1, F3, F21).
- Section mince « Informations et contact » (77) : fait, devient Venir (titre, coordonnées, horaires).
- Non traité : adresse n° 27 (restaurants.json) contre n° 29 (site) : n° 29 gardé, à vérifier.

## 3. Résultat sloplint

- Before : 1167 FAIL, 255 REFLEX (HTML Wix). After : 0 FAIL, 0 REFLEX ouvert.
- Reflex waived : 8, 59, 69, 77, 78, chacun avec preuve et raison dans page.css. Answered : F6, F20.
- WARN dismissed : 49 (« Voir les plateaux et les prix » : `white-space: nowrap` sur `.btn`, sloplint ne suit pas l’`@import`, mesuré sans débordement à 320) ; F15 (960 px = plafond de lecture des pages sans grille) ; 77 réservation (4 sections : page de contact courte) ; `kept` non comparé (le HTML d’origine n’est pas rendu par ce run, wiring contrôlé à la main : liens de réservation, `tel:`, `mailto:`, PDF).
- Corrections de cette phase : 34 et 50 portés par Base.astro et carte.astro (sloplint ne suit pas `@import`) ; waivers 69 reformulés ; reworded « Informations et contact » motivé ; `text-wrap: balance` ; bande annonce et section « À emporter » plus aérées (padding `--section-gap-s`).
- Render : 20 captures `.hallmark/shots/`, 4 URL ; compare : `.hallmark/compare.html`. Build : `pnpm build:site` exit 0, 5 pages, noindex, KywFooter et mention vérifiés sur chacune.

## 4. Reviews

- Hero review : self, 4 findings, 3 resolved, 1 partial (phase 2).
- Finish review : self (pas d’outil Agent en session d’agent), 3 findings (34/50 invisibles à sloplint, waivers rejetés, section mince) tous résolus ; stamp : `finish-review: self · 3 findings · 3 resolved 0 unresolved · gap: aucun`.
- Ce que l’ancien site faisait mieux : onglets de carte (une page par famille) ; la page longue demande plus de défilement pour atteindre les desserts.
- QA captures (agent captures) : 0 FAIL, 30 WARN audit ; accueil et carte sans violation axe ; vérifié ici : le contraste « 404 » signalé vient de la réponse brute de serve.mjs, la vraie `404.html` utilise `#55646a` (conforme). Pages ecailler et reservation (non captées) vérifiées à 1440 et 375 : aucun débordement, pas de chevauchement nav/titre (nav 88 px, h1 à 120 px), horaires et jour courant corrects.

## 5. Placeholders et faits manquants

| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Lien de réservation alternatif | /reservation/ | seat-flex.lovable.app (repris du site d’origine) | Confirmation du client ; supprimer si obsolète |
| Boissons | /carte/ | deux groupes ambigus relus de l’original | Relecture client |
| Texte de Semih | accueil | repris de l’original | Vérification client |
| Adresse | partout | n° 29 (site d’origine) | Confirmer (n° 27 dans restaurants.json) |

Aucun plat fictif (`placeholder: false` partout), aucun slot `.fill`, aucun avis, chiffre ni note.

## 6. Demande de matériel

- Hero accueil : façade ou terrasse en 3840 × 2160 de jour, sans passants.
- Rangées de l’accueil : une photo par plat signature.
- Photo qui améliorerait le plus la page : la salle vue depuis l’entrée, pour l’accueil (la façade est forte, la salle est absente de l’écran suivant).

## 7. Leçons structurelles

- sloplint ne suit pas `@import` dans `page.css` : 34 et 50 restent FAIL tant que la règle n’est pas dans un fichier lu (Base.astro `<style is:global>`, ou le `.astro` fautif).
- Un waiver s’écrit `waive <gate> · <preuve> · <raison>` (trois champs) et la raison doit partager un mot avec chaque fichier analysé, sinon REJECTED.
- Un `fullPage` Playwright sur une page à `scroll-behavior: smooth` laisse la nav fixe au milieu de la capture : mesurer les rectangles plutôt que juger l’image.
