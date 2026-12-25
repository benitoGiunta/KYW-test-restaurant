# Révision final 2 — entreprise-generale-v2-d04 (24/12/2026)

Verdict recopié dans `JURY-final2.md`. Build OK (`scripts/build-site.mjs`), **controle-gabarit : 0 FAIL, 18 WARN**
(page-pauvre 15, cliche-metier 3) → `qa/controle-revision.json`. Mesures : script Playwright du scratchpad
(`entreprise-generale-v2-d04-final2/verif.mjs`, port 6326), journal `.logs/entreprise-generale-v2-d04-final2-verif.log`.

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 1 | F0 | Horaires déduits (« samedi et dimanche fermé », « Fermé, ouvre lundi ») | fait | `Horaires.astro` : lignes « fermé » déduites retirées, statut d'ouverture coupé par défaut (il supposait week-end et fériés fermés). grep dist : 0 « samedi », 0 « Fermé », 0 « ouvre lundi » (21 pages). Samedi et fériés ajoutés à `a-demander-au-client.md`. |
| 2 | F0 | « qui font elles-mêmes les travaux » | fait | Phrase réduite à « X (rôle) travaille avec Y et Z. » ; grep « elles-mêmes » : 0. |
| 3 | F0 | « Trois photos du même chantier, prises par l'équipe » | fait | Chapeau retiré ; une ligne par étape tirée du sujet (mode `court` de `Sequence.astro`). grep « prises par » : 0. |
| 4 | F0 | Méta-discours de /realisations/ | fait | Chapeau = types de travaux + nombre de chantiers (« Extension, construction neuve, rénovation, aménagement intérieur : 9 chantiers. »). |
| 5 | F2 | « Après » / « Le résultat » sur transformation-03 (en_cours) | fait | Étape « Dernière vue » si la vue est en_cours (`sequenceDe`) ; « Le résultat » n'est plus jamais tiré d'une vue en_cours. Photo des abords finis demandée au client. |
| 6 | F2 | Fiche grange : textes en double | fait | Avec la séquence, le bloc ne garde que « Les travaux » (départ et dernière vue ne sont plus redits). |
| 7 | F2 | Terrasses : lieux différents racontés en temps | fait | `tempsDe` : plus de départ/résultat quand les photos ont plusieurs `chantier` (actifs.json) ; titre « Les travaux ». |
| 8, 11 | F2/F1 | Séquence de la grange trop haute et vide | fait en partie | Pas de 62 → 34 svh, une ligne par étape à l'accueil, inactifs 0,55 → 0,72, cadre à 500 px (colonne fixe). Section accueil 1440 : 1469 px (étapes 306 px), 1024 : 1226 px. **Photo non portée à 55-60 %** : transformation-01 et -03 ont `largeur_max` 500 (cahier : largeur_max respectée), d'où un cadre de 500 px ; vérifié en mouvement normal et réduit (captures seq-1440, seq-1440-reduit, seq-390). |
| 9 | F3 | En-tête d'accueil sur le toit ; tête de /realisations/ sur un gros œuvre | fait en partie | Tête de /realisations/ : terrasse-03 (finie). En-tête d'accueil non touché (signature du premier écran). |
| 10 | F3 | Encart TVA réduite | fait | Conseil `tva` supprimé (rénovation → « Préparer sa demande » / « Avant d'ouvrir le chantier »). grep « TVA réduite » : 0. |
| 12 | F1 | Héros de /realisations/ et de Rénovation | fait | /realisations/ : terrasse dallée et pergola (finie) ; piscine gardée à l'accueil (sinon même photo sur deux pages et phrases-copiees-accueil). Rénovation : plus aucune vue « avant travaux » ; ouvre sur la façade en cours d'isolation (transformation-02), seule vue ≥ 1200 px : l'« après » (transformation-03) ne fait que 500 px. |
| 13 | F2 | Bandes brunes inégales autour des héros | fait | Cadre assumé : 1200 px, même marge sur toutes les pages (`.bandeau-fond .bandeau-photo`). Mesure 1440 : x = 120, largeur 1200 sur /realisations/, maison-brique, terrasses, annexe-bois, services rénovation et construction neuve ; 1024 : 21 + 983 ; 390 : pleine largeur. |
| 14 | F2 | Héros incohérents | fait en partie | Règle : chaque fiche et page de travaux ouvre sur la photo du titre si ≥ 1200 px, sinon la vue extérieure la plus large (finie d'abord, jamais « avant travaux » ni gros œuvre pour les services). Sans photo ≥ 1200 px (intérieurs plafonnés à 640 px, grange dont les vues sont dans la séquence) : enseigne seule, la séquence ou la galerie suit. |
| 15 | F2 | Carte active sans changement de photo (services) | non fait | Plafond de réponses ; nécessite une photo par poste, que le dossier n'a pas pour la plupart des postes. |
| 16 | F2 | Rangée du bas 06, 05, 04 à 768 | fait | Positions des pièces 4 et 6 échangées dans le bloc 640-1023 px (lecture 04, 05, 06) ; 1440 non touché (signature tenue). |
| 17 | F2 | « En photos : … » sans lien | fait | `Cartes.astro` : `liens` ; services : 3 à 5 liens vers les chantiers (mesuré `.carte__liens a`). |
| 18 | F2 | Destination de « Services » | vérifié, sans changement | Lien vers `/#services` : la section de l'accueil liste les six travaux, chacun lié à sa page. |
| 19 | F2 | « Le résultat » = légendes bout à bout | fait | Une seule vue finie décrite. La forme « problème, solution, bénéfice » n'est pas appliquée : aucune donnée (déjà demandée au client). |
| 20 | F2 | « Qui suit le chantier ? » répété | fait | Retiré des fiches et des pages de travaux (reste sur la FAQ) ; fait propre au chantier demandé au client. page-pauvre reste en WARN (15), aucun FAIL. |
| 21 | F2 | Combles sombres, timbres | fait | Vues < 400 px retirées des galeries (renovation-02, -05 à 200 px) ; intérieurs « renovation-0* » éclaircis à l'affichage (brightness 1,22). Photos plus grandes demandées. |
| 22 | F2 | Carte de la zone | non fait | Données absentes (zone = « Malonne et environs » + trois provinces, aucun contour) : un tracé serait inventé ; déjà demandé au client. |
| 23 | F3 | Vide sous la photo des services de l'accueil | non fait | Pas une ligne. |
| 24 | F3 | Fil d'Ariane commençant par « / » | fait | Séparateur en `::after` de l'élément précédent ; à 390 le dernier élément passe à la ligne sans « / » en tête. |
| 25 | F3 | « Fermé, ouvre lundi à 8 h » le 24/12 | fait | Statut retiré (voir 1). |

Débordement : scrollWidth = largeur à 1440, 1024 et 390 sur les 11 pages mesurées.
