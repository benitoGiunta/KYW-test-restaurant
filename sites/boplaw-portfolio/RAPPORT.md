# Boplaw Avocats · variante portfolio (gabarit avocats-d10)

## Retiré faute de matière
Mémos, FAQ, questions à la première personne, horaires, étapes et documents du premier rendez-vous, second bureau, fax, LinkedIn.

## Faits non trouvés ou non repris
Horaires, TVA et frais sur les tarifs, date des tarifs, noms des collaboratrices et stagiaires, protection juridique propre au cabinet.

## Contrôles (phase 2, 24/12/2026)
- Build : 17 pages + 404 ; `audit.mjs` : 0 FAIL, 5 WARN (robots et sitemap sous base, phrases de fiche répétées).
- axe (9 pages, 1440 et 390) : 0 violation ; console : 0 erreur ; pas de débordement à 320, 390, 1440.
- Clavier : 47 arrêts sur l'accueil, aucun focus recouvert par la pile. Liens d'en-tête testés par clic réel.
- Formulaire : bouton désactivé sans JS, `mailto:` encodé testé avec « Zoé & fils », préremplissage par matière.
- Contrôle métier : liens avocats.be 200, aucune police tierce, montants sur `honoraires/` seulement, avec conditions.

## Points ouverts (à vérifier avec le cabinet)
- Barreau : le site dit « Namur », l'annuaire « Namur-Dinant » (annuaire retenu).
- Mandats non datés (curateur, administrateur provisoire, médiateur de dettes), cités dans les seules fiches.
- Le site actuel du cabinet montre des photos avec des noms de clients sur des dossiers : à lui signaler (aucune n'est reprise).

## QA (phase 3, 24/12/2026)
- 15 pages non prises par le crawl capturées à 1440 et 390 : 0 erreur console, 0 réponse en échec, aucun débordement. Accueil, matières et 404 relus sur les planches de l'agent captures.
- Texte et liens atteignables au défilement à 1440, 390 et 320 (les panneaux de la pile se recouvrent sans rien masquer définitivement). Sur l'accueil en mobile, la liste des matières est repliée : ouverture vérifiée par clic (10 liens).
- Contrôle métier : aucune ligne ALERTE. Liens avocats.be 200, 0 police tierce. Montants jugés : 50 euros avec sa condition (sans ouverture de dossier), tarifs horaires dans le bloc qui les explique, sur `honoraires/` seulement.
- Aucun défaut à corriger ; build final identique.

## Placeholders
Aucun. Seule mention illustrative : celle du pied KYW.
