# ETAT · huet-duvivier legacy · phase 2 terminée (2026-12-25)

## Fait
- Phase 1 : AUDIT.md, DESIGN.md, comp.md, 4 pages (accueil, /rgpd/, /mentions-legales/, 404).
- Phase 2 : lien actif et menu au clavier ; trait de la lignée des serments (une fois, sans script ni mouvement réduit : dessiné) ; en-tête corrigé de 320 à 432 px (le bouton « Appeler » sortait de l'écran) ; hero sur un écran (bureau) et deux colonnes en 844x390 ; coordonnées en tête des pages juridiques et 404 ; og.jpg ; sloplint 0 FAIL 0 REFLEX sur accueil, rgpd, mentions ; build OK ; contrôle métier passé.

## Reste (phase 3)
- RAPPORT.md, vérification des retraits, passe finale. Pas de capture complète faite (agent « captures »).

## Décisions et hypothèses
- Alertes métier jugées : deux titres en question et « garantissons » viennent de la politique de confidentialité du cabinet (texte juridique) ; « préférentielles » = libellés de l'annuaire, fiche de Me Duvivier seulement.
- Aucune matière attribuée par personne hors annuaire. Aucune pour Me Huet (responsabilité médicale : méta description seulement, a_verifier).
- Barreau actuel : « Barreau de Namur-Dinant » (annuaire) ; les faits datés du site gardent « Namur ».
- `/rgpd/` : politique reprise, coquilles corrigées, paragraphe COVID-19 retiré (périmé, a_verifier).
- Dropped : avis et étoiles (`#avis`), citation « médecin de Camus », chiffres « 2 / 1998 », comptes bancaires, photo du palais de justice, crédit cofen.be.
- Bouton du contact raccourci en « Rendez-vous par e-mail » (le libellé long passait sur deux lignes).
- Baseline gardée mot pour mot ; une insécable après « à ».

## Pièges
- Shift+Tab avec défilement doux : mesurer après 2 s, sinon le focus paraît hors écran.
- Les liens de 24 px signalés sont dans des phrases (exception WCAG « inline »).

## Phase 3 terminée (2026-12-25)
- QA sans défaut cassé, aucun changement de code ; RAPPORT.md et DESIGN.md à jour ; build et contrôle métier passés.
- `pnpm index` non relancé (dist/index.html partagé : à la publication). Entrée de `.hallmark/log.json` déjà présente, non réécrite.
