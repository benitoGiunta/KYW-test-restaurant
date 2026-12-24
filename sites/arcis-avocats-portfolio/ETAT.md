# ETAT (phase 3, 24/12/2026)

## Fait
- Phase 1 : gabarit d15 adapté (données `src/data/site.ts`, publications.json), 8 pages.
- Phase 2 : signature vérifiée (pose, détachement vers la mosaïque et retour, chute sous 900 px), reduced motion statique,
  cibles d'ancre allumées et recalées après transition (`engine/scroll.ts` `recalerAncre`), Échap ferme le menu,
  états survol/focus/actif, textes à 17 px au minimum, titres longs hors des pavés verticaux, initiales des pages
  intérieures avec cases creuses, 404 à 5 lettres sur une rangée au téléphone, rangées de la mosaïque calées sur les
  portraits, barre d'appel mobile, styles morts retirés.
- Build OK. Contrôle métier : aucune ALERTE (lignes §9 justifiées : titre de spécialiste prouvé, diplôme, titre d'ouvrage).
- Vérifié par captures ciblées : clics réels de l'en-tête, pied visible, ancres, formulaire JS coupé (bouton désactivé,
  rien ne part), aucun débordement ni erreur console de 320 à 1440.

## Phase 3 (QA, terminée)
- Pages non crawlées capturées (390/1440) ; soulignement des liens de la page Matières ; insécables avant « : ».
- Build final OK, contrôle métier sans ALERTE, RAPPORT.md écrit.

## Reste
- Rien. Publication par l'agent dédié.

## Décisions et hypothèses
- « Barreau de Namur » (site du cabinet) ; l'annuaire dit « Namur-Dinant ».
- Matières préférentielles non affichées : donnees.json et dossier.md divergent.
- Fonction publique et pénal social listés sans avocate. Pas de TVA ni d'assureur (non publiés).
- Numéro 081 de la BCE non repris. Coordonnées géographiques omises du JSON-LD.
- Portraits en noir et blanc (traitement du gabarit). Aucun mouvement au repos (décision du gabarit).
- Au scrub, les pavés volent en blocs pleins, le texte revient à l'atterrissage (voulu).

## Pièges
- L'index git partagé porte des fichiers non fusionnés d'une autre session (agents/lecons/portfolio-*).
