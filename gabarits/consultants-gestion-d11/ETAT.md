# ETAT · consultants-gestion-d11 (Cinq temps, ex Cinq atouts)

## Fait : phase 1 (structure, contenu, voix), 24/12/2026
- Copie du socle, `motion` = M2, polices dans `src/fonts`, tokens et base.css « sombre », DESIGN.md.
- 15 pages (accueil, expertises + 8 fiches, études de cas, cabinet, contact, proposition, 404). Build OK.
- Action d'en-tête = « Demander un entretien » (V1), et non la proposition comme au socle.
- Contrôle : 0 FAIL, 5 WARN `page-pauvre` (fiches conseil stratégique, évaluation, montage, reporting,
  transmission familiale : 195 à 214 mots ; le cahier les veut courtes, sans remplissage). Justifier dans RAPPORT.md.

## Fait : phase 2 (signature, art direction, mouvement), 24/12/2026
- `src/motion/atouts.ts` (nouveau), genres `atouts` et `bascule` dans `src/motion/gsap.ts`, `data-motion` posés sur
  l'accueil (`.phrase` et les cinq h2), index `.phrase__index` dans `index.astro`, CSS de signature en fin
  d'`accueil.css`, survols et en-tête 1024-1279 en fin de `base.css`. Détail : DESIGN.md § Mouvement.
- Preuves (port 5500, captures ciblées) : épinglage GSAP détecté à 1440 et 1024, course 1305 px = 145 vh ; 0/25/50/75/100 %
  = 1/5, 2/5, 3/5, 4/5, 5/5, aucun état résiduel ; 1366×768, 1280×800 et 1024×768 épinglés (scène 693 à 785 px) ;
  390 en liste, h1 + phrase + atout 1 + compteur au premier écran ; mouvement réduit = liste statique, aucun
  pin-spacer ; redimension 1440 → 390 sans erreur (matchMedia rétablit la liste) ; 0 pageerror.
- `controle-gabarit --pages /` : 0 FAIL, 0 WARN. Build OK.

## Fait : phase 2b (pages intérieures), 24/12/2026
- `src/motion/crans.ts` (nouveau) : genres `reponse` et `crans` branchés dans `motion/gsap.ts` ; `liste` exportée
  d'`atouts.ts` (réutilisée) ; CSS en fin de `base.css` (§ Phase 2b), exception d'opacité étendue aux deux genres.
- Variantes par type : /expertises = question fixe, réponse qui bascule à son entrée (`reponse`, 8) ; fiches = résumé
  qui bascule sous la question (`reponse`) + « Deux temps » en `crans` (1/2 → 2/2, grand compteur collant ≥ 900 px) ;
  /etudes-de-cas = contexte fixe, « Notre rôle » puis « Ce qui a suivi » qui basculent (`reponse`, 9 cas, R-Medic sans
  suite) ; /cabinet = méthode en `crans` 1/5 → 5/5, listée au repos, sans épinglage (rien de masqué) ; contact (phrase
  fixe), proposition (avertissement slab vert) et 404 (slab seul) inchangés, 404 complétée d'une phrase de liens.
- Preuves (port 5500, script ciblé) : crans cabinet 1/1 … 5/5 et fiche cession 1/1, 2/2 à 1440 et 390 (compteur
  masqué à 390, tête collante à 102 px à 1440) ; 0 pageerror ; débord 0 ; premier bloc ≠ accueil partout
  (1440 : accueil 2102 dont piste, intérieures 425 à 733 ; 390 : accueil 1075, intérieures 256 à 752).
- `controle-gabarit --pages toutes` : 0 FAIL, 5 WARN (page-pauvre des fiches courtes, déjà en phase 1). Build OK.
- Mots visibles : / 379 · /expertises 312 · acquisition 324 · cession 518 · levée de fonds 331 · conseil stratégique
  208 · évaluation 202 · montage 195 · reporting 195 · transmission familiale 214 · /etudes-de-cas 1519 ·
  /cabinet 1333 · /contact 192 · /proposition 213 · 404 46. Fiches courtes : aucune matière de plus dans
  donnees.json (résumé et une question, ni déroulé ni opération) ; le cahier les veut courtes sans remplissage.

## Reste
- Phase 3 (QA complète, apercu.png, FICHE.md, RAPPORT.md ; WARN page-pauvre des 5 fiches courtes à justifier par le
  cahier `pages_interieures.fiche.longueur`, ou fondre ces fiches dans /expertises si la QA l'exige).

## Pièges et points à vérifier
- `src/data/reperes.ts` : texte générique par fiche ; une partie (4 repères, les questions) dépasse la matière
  d'`exemples.json`. À relire en QA.
- Captures pleine page : les portraits en chargement différé restent vides (pas un défaut ; faire défiler avant).
- `image-surdimensionnee` sur les petits portraits : passer `sizes` à `Portrait`.
- `pnpm install` a inscrit le gabarit dans `pnpm-lock.yaml` (à commiter à la clôture avec le gabarit et `dist/`).
- Phase 2 : `.phrase__index` duplique le texte des atouts (aria-hidden, visible seulement en volets) : si un contrôle
  le compte un jour en double, le réduire aux numéros. Les captures de `capture-gabarit` à 1024 utilisent une fenêtre
  de 900 px de haut : tester aussi 1024×768 et 1366×768 à la main (script de mesure, scène ≤ fenêtre).
- Phase 2b : le `poser(0)` de `crans` fait basculer le premier cran au chargement même hors écran (sans effet
  visible). `controle-gabarit --pages` : la 404 se nomme `404.html` (sans barre), sinon l'accueil est mesuré.

## Fait : phase 3 (QA), essai 1, étape build, 24/12/2026
- Captures complètes (`qa/captures`, 96 Mo, à ne pas commiter si la clôture les exclut) et contrôle
  (`qa/controle-build.json`) : 0 FAIL, 5 WARN page-pauvre justifiés. FICHE.md, RAPPORT.md, apercu.png écrits.
- Aucun code modifié, build inchangé.

## Fait : révision 1 (jury p1), 25/12/2026
- JURY-1.md (verdict calculé) et REVISION-1.md (22 corrections faites ou en partie, 2 F3 non faites et pourquoi).
- Signature : index en cinq volets chiffrés, bouton sous la phrase à 5/5 ; « 23 » composé en grand ; frise du registre.
- Équipe une par rangée + liste compacte ; études de cas avec sommaire, fiche, contexte replié ; formulaires à côté du titre.
- `reperes` supprimés ; fiches complétées par voisines et cas liés (205-232 mots) ; année 2026 retirée (non vérifiée).
- Contrôle : 0 FAIL, 7 WARN page-pauvre (`qa/controle-revision.json`).

## Fait : révision 2 (jury p2), 25/12/2026
- JURY-2.md (verdict calculé) et REVISION-2.md (25 corrections : 20 faites, 2 en partie, 3 non faites et pourquoi).
- Accueil : associés à droite du titre ≥ 1280 (dans « Un moment clé » dessous), épinglage 100 vh, section pleine fenêtre
  et phrase en bas, bouton sous la jauge retiré, chiffres lining ; 1280×720 désormais en volets.
- Études de cas : titre = client, « Au départ » visible ; cabinet : parcours résumés + ancres ; proposition : repères avant
  le formulaire ; fiches : frise couverte, registre à 5 lignes, temps inactifs en encre.
- controle-gabarit : 0 FAIL, 7 WARN page-pauvre (`qa/controle-revision.json`).
## Reste
- Données à demander (durée, livrables, déclencheur, FAQ par expertise ; période du registre) : `client/a-demander-au-client.md`.

## Fait : révision de collection (REVUE-COLLECTION § 7 d11), 25/12/2026
- REVISION-collection.md : 3 corrections faites (F0 contenu, F1 diversité, F1 créativité) ; directions.json (nom, pitch,
  pitch_galerie, concept) mis à jour, matrice-diversite 0 FAIL ; apercu.png recopié.
- controle-gabarit : 0 FAIL, 7 WARN page-pauvre (`qa/controle-revision.json`).

## Fait : révision final2 (jury final), 25/12/2026
- JURY-final2.md (verdict calculé) et REVISION-final2.md (23 corrections : 18 faites, 3 en partie, 1 non faite, 1 vérifiée).
- Accueil : h1 avec Namur, « 23 » sous le h1, rail des temps franchis (fin en aplat vert), une phrase 2025/2026.
- `data/temps.ts` + `components/Frise.astro` (repère des cinq temps, fiches et cas) ; fiches sans bloc commun ; cas en avant.
- Cabinet : atouts en intertitres prouvés, associés en grand ; proposition : formulaire d'abord, facultatifs repliés.
- controle-gabarit : 0 FAIL, 7 WARN (`qa/controle-revision.json`). apercu.png recopié. Reste : cahier (consigne 17) à aligner.

## Fait : révision final3 (jury final2), 25/12/2026
- JURY-final3.md (verdict calculé) et REVISION-final3.md (26 corrections : 24 faites, 1 en partie, 1 F3 non faite).
- `data/temps.ts` : premier contact et bouclage allumés pour les quatre opérations ; `Frise.astro` : légende, pas de frise
  éteinte (reporting), compacte en liste verticale ; fiches : un seul bloc « Où nous intervenons », cas résumés,
  « Qui s'en charge » ; accueil : rail vertical + pavé final sous 1024, dossier Omega en grand, équipe = associés.
- Cabinet : bios en sous-grille, 390 photo + nom en tête ; études de cas : faits saillants, registre replié à 8.
- controle-gabarit : 0 FAIL, 9 WARN (`qa/controle-revision.json`).
