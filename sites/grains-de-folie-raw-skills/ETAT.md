# ETAT — grains-de-folie-raw-skills (fin de la phase 3 sur 3, 02/01/2027)

## Fait
- Direction : `DIRECTION.md` (audit observations / hypothèses, 3 directions sur objets réels, choix motivé). Objet directeur : le **tablier noir brodé du logo**, `photos/01-serveuse-tablier-coupes.jpg`.
- Système : `DESIGN.md` (front matter de jetons, principles, palette mesurée sur les photos, Cinzel 600 + Figtree, composants Bavette / Cordon / Poche / Écusson / Toile, table photo → emplacement, R1–R22 en Do's and Don'ts, « Outils raw-skills » : O2, O3, O7, O9, O11 retenus).
- Plan : `PLAN-SECTIONS.md` (motifs par page, formes exclusives : poches, grille asymétrique de formules, étiquettes brodées, cartons de table, plan stylisé).
- Pages statiques : `/`, `/formules/` (la carte, 5 formules, « Sur devis » une fois), `/maison/`, `/lieux/` (11 salles), `/contact/` (téléphone en très grand, unique sur le site), `404`. Données dans `src/data.js`, tirées de `donnees.json`.
- Livraison : favicon svg/ico, apple-touch-icon, 5 og 1200×630 composées (PIL : toile + photo en bavette + logo clair), JSON-LD, canonical, noindex, polices woff2 auto-hébergées préchargées (34,5 Ko), AVIF/WebP via `astro:assets`.
- Build OK : `scripts/q.sh grains-de-folie-raw-skills-build node scripts/build-site.mjs sites/grains-de-folie-raw-skills` ; `verifier-livraison.mjs` → « OK R19 ».

## Fait en phase 2
- Mouvement R10 (détail dans DESIGN.md § Mouvement) : entrée (h1 ligne à ligne, photo resserrée, surpiqûre cousue), cordon qui se noue au défilement + poches/formules/espaces/cartons en cascade (`src/scripts/mouvement.js`, IntersectionObserver, classe `io`), signature « le tablier suit le pas » (bavette qui se balance au pointeur), transition de page cross-document avec élément partagé `bavette` (600 ms, sortie puis entrée sans superposition), survols à 2 propriétés et plus sur tous les liens (pied du traiteur compris, pied KYW intact). Tout coupé sous reduced-motion (pas de classe `motion`, `@view-transition` à `none`, règle globale).
- Finitions : pied du traiteur passé de `<footer>` à `<section aria-label>` (un seul contentinfo, celui du paquet KYW) ; `.scene__ecusson` retiré de la CSS ; numéro géant dimensionné sur sa poche (`container-type` + `100cqi / 7.7`, il débordait de la poche à 1280/1440) ; ouvertures intérieures centrées au bureau (h1 à 252–440 px à 1440×900, R18).
- Mesures (Playwright, serveur propre, reduced-motion pour la mise en page) : R17 accueil 390×844 : h1 149–287, CTA bas 451, photo 520–835, logo dans l'en-tête ; pages intérieures : bouton « Devis » plein de l'en-tête sticky dans chaque premier écran ; `scrollWidth` = fenêtre à 360, 390, 1280, 1440 sur les 6 pages ; h1 accueil 103,7 px à 1440 ; entrée et révélations finies (0 bloc resté caché après défilement, cordons à offset 0), rotation signature 0,99° mesurée, 0 erreur console ; transition de page jouée en Chromium (capture à mi-course vérifiée).
- Build OK (`scripts/q.sh gdf-rs-build node scripts/build-site.mjs sites/grains-de-folie-raw-skills`), `verifier-livraison.mjs` → « OK R19 ».

## Phase 3 (QA) : terminée
- Contrôle R1–R22 : `CONTROLE.md` ; bilan : `RAPPORT.md`. Build final OK, R19 OK.
- Reste : rien de bloquant. Piège : avec `object-fit: cover`, `sizes` doit déclarer la largeur recadrée (calculé dans `Photo.astro`).

## Décisions et hypothèses
- Coordonnées : celles que le traiteur affiche sur son site (`adresse_site` Ciney, `telephone_site` +32 490 11 25 52), plutôt que le siège BCE (Namur, +32 497 02 13 46). Le h1 dit « à Namur » (traiteur namurois selon le dossier et le positionnement).
- Aucune année (2022 / 2023 contradictoires), aucune ancienneté (20 / 30 ans), aucun avis, aucun horaire (R14) : phrase client « Sur devis, pour vos événements ».
- Aucun prix dans donnees.json : R12 sans objet, « Sur devis » une seule fois sur la page formules.
- Garden party et food truck n'ont pas de description utilisable dans donnees.json : phrase neutre tirée du nom et de la photo (« La réception se tient dehors… », « La cuisine se sert au comptoir du camion »).
- Communes des salles : seulement celles que donne donnees.json (5 salles sans commune affichée).
- JSON-LD `FoodEstablishment` (+ `additionalType` Restaurant) : pas de salle ouverte au public.
- Photos écartées et raisons : table de DESIGN.md.

## Publication (phase test, agent publication)
- Fait : build de la variante raw-skills (build-site.mjs, exit 0, 6 pages, noindex et pied KYW vérifiés par le script) ; index régénéré (dist/index.html : ligne raw-skills présente, suivi variantes 60/60).
- Vérif locale (serve.mjs, port 4620, PID noté et arrêté) : kyw-footer présent sur la page, lien /grains-de-folie/raw-skills/ présent dans l'index.
- Verdict de revue retenu : REVUE-2 A_CORRIGER, F0 0 et F1 0 (F2 1, F3 9), donc publiable selon la règle du prompt.
- Reste : revue F2 (une phrase à réécrire) et F3 hors périmètre, à traiter dans une révision ultérieure si le porteur le demande.
- Piège : la consigne publication.md dit de pousser sur la branche de travail, tandis que lecons/publication.md et scripts/publier.sh poussent sur la branche « publication ». Suivi ici : push sur la branche de travail uniquement, sans commit [publier].
