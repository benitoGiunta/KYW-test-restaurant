# REVISION-final2 · entreprise-generale-v2-d06 (24/12/2026)

Verdict traité : `JURY-final2.md` (A_REVISER, note stricte 6,75). Ordre : F0, F1, puis F2 dans l'ordre du critique,
F3 à une ligne. Preuves : `scripts/q.sh` journaux `.logs/entreprise-generale-v2-mesure-avant.log` (47 écarts) et
`…-mesure-apres2.log` (0 écart), mesure maison `mesure.mjs` (largeur effective en `cover` = max(l, h × ratio) de chaque
photo de `main`, 21 pages × 1440/1024/390, contre min(largeur_max, 640 si intérieur, 320 pour annexe-05/neuf-01 à l'accueil)).

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 1 | F0 | « samedi et dimanche : fermé » | fait | `Horaires.astro` n'affiche plus les groupes sans plage ; `grep -c "fermé</dd>"` sur l'accueil : 0. Horaires du week-end ajoutés à `a-demander-au-client.md`. |
| 2 | F1 | intérieurs sous largeur_max et 640 px | fait | `Photo.astro` pose `data-borne`, `--lmax`, `--lr` (min(largeur_max, source, 640 si intérieur, 480 si exclu, `max` de la page)) ; `gabarit.css` borne la boîte en largeur et en hauteur (lmax / ratio). sanitaire-04 1280 → ≤ 640, renovation-03 1716 → ≤ 600, renovation-05/-02 401 → 200. |
| 3 | F1 | garage-piscine-03 ≤ 600 px | fait | volet 03 : boîte collée en bas à droite, `width: min(50%, lmax)`, `height: min(100%, lmax / ratio)` (`borneDe`, collection.ts) ; 1166 → 600. |
| 4 | F1 | annexe-05 ≤ 320 px à l'accueil | fait | prop `max` (Photo → Vignette → CarteRealisation) : 320 pour annexe-05 et neuf-01 dans « Allez voir », toutes les photos des cartes métiers à 320 ; 497/643/491 → ≤ 320. |
| 5 | F2 | grange transformation-03 étirée | fait | même borne (500 px) sur /realisations/, la fiche, les services et le volet 02 ; mesure 0 écart. |
| 6 | F3 | sous-titre du cahier | fait | `voix.sousTitre` = « Cinq engagements de l'entreprise, chacun illustré par ce qui se fait sur chantier. » |
| 7 | F3 | « Il reprend… » | fait | section « Comment se déroulent ces travaux » retirée (voir n° 13) ; reste « Qui suit le chantier » (réponse de FAQ). |
| 8 | F1 | fiches : commune, année, durée, demande… | non fait (forme) | données `null` et consigne du cahier (« ni commune, ni année, ni surface, ni durée ») : rien inventé ; demandé au client (`a-demander-au-client.md`). Étiquette d'étape une fois par groupe (n° 27). |
| 9 | F1 | faits forts dans le héros | fait | ligne `ouverture__faits` tirée des données : « Eric Depasse, 25 ans d'expérience, est chaque jour sur le chantier avec deux ouvriers qualifiés et un apprenti. » (equipe, experience_annees, méthode). Le h1 « avec passion et exigence » est imposé mot à mot par le cahier, gardé. |
| 10 | F1 | mobile : métiers après 6 écrans | fait | sommaire des six métiers (liens) sous la photo du héros, sous 900 px seulement ; « Décrire mon projet » toujours visible à 390×844 (bas du bouton 757 px). |
| 11 | F1 | double code couleur | fait en partie | un seul code gardé (teinte = métier, révision 2) et rendu lisible : chaque volet dit « Couleur du métier : <métier>. Sur le chantier » avant le chantier. Les cinq teintes d'engagement du cahier restent. |
| 12 | F2 | héros des services | non fait | plafond de réponses ; la photo de service est de plus bornée à sa largeur_max (souvent < moitié d'écran). |
| 13 | F2 | « Comment se déroulent ces travaux » | fait | supprimé (recopiait la liste et la méthode). |
| 14 | F2 | avant/pendant/après grange | non fait | plafond ; les trois photos sont de plus bornées (500 px), un grand format les exposerait. |
| 15 | F2 | photos pleine largeur plus hautes que l'écran | fait | `.vignettes > li:only-child { max-width: 40rem }`, `.vignettes .cadre { max-height: 60vh }`, photo de tête de fiche ≤ 60vh. |
| 16 | F2 | salle de bain / combles sombres | non fait | aucune autre vue au dossier ; bornées à 640/600 px, elles sont moins exposées. |
| 17 | F2 | même grange en héros et en carte (Rénovation) | fait | `vueCarte` : la carte prend une autre photo que celle de la tête de page. |
| 18 | F2 | Toiture ouverte sur un mur bâché | fait | `PHOTO_SERVICE['toiture-facade']` = transformation-08 (toiture neuve en tuiles noires), seule toiture finie du dossier. |
| 19 | F2 | page Entreprise (portrait, BCE ×3) | fait en partie | compteur « (10) » retiré ; pas de portrait (consigne : aucun visage ; demandé au client). |
| 20 | F2 | mention données + mentions légales | fait | phrase sous le formulaire + page `/mentions/` (identité légale de donnees.json, données du formulaire) liée depuis le pied de chaque page. |
| 21 | F2 | cartes métiers de l'accueil | fait | flèche dans l'onglet, trois travaux en liste à filets, titre « Nos six métiers : par où commence votre projet ? ». |
| 22 | F2 | devis : moitié droite vide | fait | colonne droite : engagement « La présence sur le terrain » (mot à mot) et son chantier (garage-piscine-03, borné). |
| 23 | F2 | têtes de pages intérieures | non fait | plafond de réponses. |
| 24 | F2 | zone sans carte | non fait | plafond ; aucune commune de chantier au dossier (consigne), une carte « par commune » inventerait. |
| 25 | F3 | tuiles orphelines | non fait | plus d'une ligne. |
| 26 | F3 | bloc-marque mobile | non fait | plus d'une ligne. |
| 27 | F3 | « PENDANT » ×5, compteurs | fait | étiquette d'étape sur la première photo de chaque groupe ; « (3) » et « (10) » retirés. |

## Contrôle
`controle-gabarit` : **0 FAIL**, 40 WARN (`qa/controle-revision.json`). Les WARN phrases-copiees-accueil montent (2 → 15)
parce que l'accueil liste maintenant les travaux de chaque métier un par un (textes réels des services) ; image-surdimensionnee
1 (srcset de la grange servi au `sizes` de la fiche) ; cible-trop-petite /mentions/ corrigée (padding).
