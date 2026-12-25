# ETAT · boplaw-legacy · fin de phase 3

## Fait
- Phase 1 : AUDIT, DESIGN, comp, tokens, photos, polices locales, 24 pages.
- États : survol sous `(hover: hover)`, `:active`, `:disabled`, focus ; en-tête en bouton contour « Rendez-vous » ; rangées de compétences cliquables en entier.
- Menu popover : bouton « Fermer le menu », `aria-expanded`, Échap, fermeture au passage en bureau.
- Formulaire : matière (liste du cabinet), validation au blur puis à la saisie, messages sous les champs, mailto encodé (testé avec « Zoé & fils »), bouton désactivé sans script.
- Motion : une entrée CSS (photo des associés), coupée en mouvement réduit.
- Mise en page : ruptures 60rem et 40rem (menu et pied à 72rem), photo du hero bornée par la hauteur, pages de lecture en deux colonnes, aide juridique en trois colonnes, en-tête intérieur en `<header>`.
- `og.jpg` composé au navigateur (à refaire si le texte du hero change).
- sloplint avec rendu : 0 FAIL, 0 REFLEX sur les routes relancées (accueil, honoraires, confidentialité, cookies, famille, compétences, contact, fiche Étienne) après les derniers changements de gabarit ; 3 waivers (23, 44c, 49b).

## Phase 3 (QA) faite
- Sloplint avec rendu sur 23 routes : 0 FAIL, 0 REFLEX. Contrôle métier sans ALERTE. Voir RAPPORT.md.
- Revue : auto-notation seulement ; relecture indépendante à faire par la passe de revue.
- `pnpm index` et push non faits (dist/index.html partagé) : à faire par la publication.

## Pièges
- Le lien d'évitement apparaissait au milieu des captures pleine page (élément fixe) : masqué par `clip-path` hors focus.
- Contrôle de cibles : les e-mails en ligne dans la liste des Mentions font 25 px (liens dans une phrase, laissés).
- Waiver sloplint : trois au plus, la porte 44 exige la clause (44c).

## Décisions et hypothèses
- Slugs d'origine gardés. Barreau « Namur-Dinant » (annuaire). Aide juridique : Me Étienne seul.
- « Spécialisé », « experts », « cinq » collaboratrices, « défense de qualité » non repris.
- Matières par fiche = liste de la fiche ; liens vers pages matières = `donnees.json` matieres[].avocats.
- Montants « euros » tels que publiés, sur la page honoraires seule ; TVA non publiée, non mentionnée.
- Phrase générale sur l'assurance protection juridique (information, sans engagement) : à juger en revue.
- Page cookies : « aucun cookie » et polices servies par le site, vrai pour ce build.
