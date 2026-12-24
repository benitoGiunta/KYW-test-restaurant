# ETAT · citalex-avocat · portfolio (phase 3 sur 3 terminée)

## Fait (phase 1)
- Gabarit d06 adapté avec les seuls faits du dossier, 21 pages. Grep déontologie § 9 : restent « garantir le résultat » en
  négation (mots du cabinet), « Garanties », « Expertise » (intitulés de matières), « 10 % » (frais publié).

## Fait (phase 2, 24/12)
- Traits au stylo réparés (`src/motion/trait.ts`, repris de la correction faite sur d06 ailleurs) : ils étaient troués.
- Fiche : `method="dialog"` et bouton inactif sans script (sinon envoi GET), `noscript`, erreurs levées à la saisie,
  récapitulatif focalisé, écrit au stylo, masqué dès qu'on retouche.
- Menu « Sommaire » : Échap, appui dehors, clic sur un lien. Plus de débordement à 320 px (folio masqué sous 380 px).
- Pages des mandats judiciaires : section « Coût » (taux horaire) retirée, aucune source ne l'applique aux mandats.
- Accueil : adresse au premier écran ; cibles 44 px ; contact : horaires non répétés ; noms des avocates sur une ligne ;
  lignes des registres atteignables au clavier (13 sur 13) ; CSS mort du gabarit retiré.
- Contrôle ciblé des 21 pages (1440, 390, 320 en reduced motion) : 0 erreur console, 0 texte caché, 0 trait non tracé ;
  clics d'en-tête, fiche, menu, transition et pied KYW vus. Build OK.

## Fait (phase 3, 24/12)
- QA terminée, voir RAPPORT.md ; og.jpg vu et gardé ; build, index, commit et push.

## Reste
- Rien pour la construction. Revue ensuite ; publication par la session de correction.

## Décisions et hypothèses
- Aucun e-mail publié : pas de mailto ; la fiche ne transmet rien. Mise en garde de la déontologie § 4 mot pour mot.
- TVA omise (numéro du site erroné, taux non précisé). Aide juridique non mentionnée.
- « Pourcentage… fonction du résultat obtenu » repris avec la réserve sur le résultat.
- Matières par avocate (révision 2) : attribuées seulement si la liste de l'annuaire les nomme ; droit civil, immobilier/bail, pénal et mandats sans attribution.
- Lien déontologie : racine `avocats.be` (adresse exacte du code non vérifiée).
- `gabarits/avocats-d06` (protégé) garde : fiche en GET sans script, coût au taux horaire sur les mandats, débordement à 320 px.
