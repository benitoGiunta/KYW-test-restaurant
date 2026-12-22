# Révision finale (revue de collection) · entreprise-generale-d10-deux-etats (Deux états)

Entrée : section « d10-deux-etats » de `data/portfolio-entreprise-generale/REVUE-COLLECTION.md` (6,85 ; 2 F1, 3 F2) et
défauts communs n° 1, 2, 4 et 5 qui visent d10. Corrections faites dans le système de `DESIGN.md` (un seul verbe,
basculer ; palette, Albert Sans et motion inchangées). Build vert, 13 pages
(`scripts/q.sh d10-revc-build node scripts/build-site.mjs gabarits/entreprise-generale-d10-deux-etats`), le 22/12/2026.

Preuves : `/tmp/claude-0/s/467410499116/scratchpad/rc/` (non versionné) : `photos.py` (photos citées / présentes),
`verif.mjs` (serveur `dist/` sur 4581, arrêté), captures `d-home-bascule.png`, `d-entreprise.png`, `d-devis-bande2.png`,
`d-fiche-garage.png`, `m-services-renov.png`, `m-devis.png`, planche `planche.png` ; journal `.logs/d10-revc-verif.log`.

| # | Correction | Statut | Preuve |
|---|---|---|---|
| 1 | **F1 · technique** : `transformation-02-cadre-m.webp` cité dans le `srcset` de `services/` mais absent | **fait** | Variante 640×358 générée (Pillow, Lanczos, q78, 41 Ko) dans `public/photos/`. Contrôle de toutes les photos citées par les 13 HTML (`src`, `srcset`, `imagesrcset`, `og`) : **73 citées, 0 absente**. 390 px DPR 1 : le cadre « Isolation de façade » charge `transformation-02-cadre-m.webp` (`m-services-renov.png`). |
| 2 | **F1 · usabilité** : `services/` déborde de 58 px en 390 px | **fait** | Cause : l'image cassée rendait son `alt` en largeur min-content. Image rétablie (n° 1) et, en garde-fou, `min-width: 0; max-width: 100%` sur `.etat__cadre`, `display: block; max-width: 100%` sur son image. `scrollWidth` sur les 13 pages : **13/13 = 390** et **13/13 = 360**. |
| 3 | **F2 · design** : état basculé, cadre étroit 10 px plus haut, légende sur deux lignes | **fait** | Acte épinglé (≥ 900 px, mouvement) : chaque `figcaption` réserve deux lignes (`min-height: calc(var(--t-s) * 3 + 2px)`), les deux cadres (`1fr`) ont donc la même hauteur. Mesure 1440×900, accueil : au repos bas des cadres **820 / 820**, basculé **370 / 370** ; haut des légendes 385 / 385 (« Façade et menuiseries posées » 2 lignes, première ligne sur la même ligne de base que « Coffrage de l'arche »). `d-home-bascule.png`. |
| 4a | **F2 · design** : Entreprise en liste titre / filets | **fait** | Le diptyque « équipe au travail / dalle coulée » (`paireEquipe`) passe en tête, juste sous le h1, avec préchargement de sa grande photo (`preload={paireEquipe}`, `critical`). Mesure 1440 : diptyque à 446 px, premier h2 à 1179 px. `d-entreprise.png`. |
| 4b | **F2 · design** : colonne gauche du devis vide sur ~900 px | **fait** | La colonne gauche de la bande pierre porte « Demande de devis », téléphone, e-mail, adresse (`dl.devis__fiche`) et horaires, en `position: sticky` (`.collant`) pendant que le formulaire défile ; la section « Coordonnées » du bas est retirée (FAQ seule, titre à gauche). Mesure après 600 px de défilement : coordonnées à y 92-325 pendant que le formulaire est à -499-450. `d-devis-bande2.png`. |
| 5 | **F2 · contenu** : fiches sans ligne de faits | **fait** | Ligne `acte__faits` dans l'en-tête des 7 fiches : type, puis commune et année si les données les ont, sinon le badge marqué « commune, année : données d'exemple ». Rien d'inventé. Mesure fiche garage : « Construction neuve \| commune, année : données d'exemple ». `d-fiche-garage.png`. |
| C2 | **Défaut commun 2** : engagement tronqué « Transparence du devis à la fin de chantier » | **fait** | Titre corrigé en « Transparence » ; phrases de preuve reprises mot pour mot du site du client (« Un suivi constant et rigoureux. » sans l'ajout « le patron présent chaque jour », « Car construire, c'est plus qu'un travail, c'est une vocation. »). `grep` dist : 0 « Transparence du devis » ; `entreprise/` : « Transparence » + « Des échanges clairs, du devis à la fin de chantier. ». `donnees.json` partagé non modifié (à faire en clôture, voir revue). |
| C1 | Défaut commun 1 : photo d'ouverture `neuf-01` / `neuf-04` | **non fait, voulu** | La revue garde la paire de d10 (c'est son concept) ; d15, d07 et d11 bougent. |
| C4 | Défaut commun 4 : variantes mobiles | **fait pour d10** | Toutes les variantes citées existent (n° 1). Le composant image commun relève du socle. |
| C5 | Défaut commun 5 : débordement 390 / 360 | **fait** | n° 2, mesuré sur les 13 pages. |

## Non fait
Rien dans la liste. Non vérifié ici (QA de la passe suivante) : LCP de la page Entreprise avec le diptyque en tête,
axe, FPS ; F3 de JURY-3 hors liste de la revue (balayage des liens de services de l'accueil, hauteur du `select`,
phrase répétée « Un état comparable chez vous ? »).

## Fichiers touchés
`src/data/site.ts` (engagements, `lignesEngagements`), `src/pages/entreprise.astro`, `src/pages/devis.astro`,
`src/pages/realisations/[slug].astro`, `src/styles/base.css` (`.etat__cadre`, légendes réservées, `.acte__faits`,
`.devis__fiche`, `.entreprise__tete`), `public/photos/transformation-02-cadre-m.webp`.
