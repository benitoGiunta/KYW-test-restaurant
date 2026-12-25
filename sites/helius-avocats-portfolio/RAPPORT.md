# Rapport : Helius Avocats, variante portfolio (avocat v3)

Gabarit avocats-d08 (choix et matrice dans `DESIGN.md`). 14 pages, dont la 404.

## QA (phase 3)
- Captures de l'agent captures (accueil, matières, 404) : 0 erreur console, 0 requête en échec, 0 violation axe sérieuse, CLS 0, pas de débordement. Audit : 0 FAIL, 3 WARN.
- 11 autres pages capturées à 1440 et 390 : un seul h1, pas de débordement, aucun texte sous 17 px, aucune erreur.
- Axe : non lancé sur ces 11 pages.
- Corrigé : titres de chapitre plus larges que leur colonne entre 900 et 1440 (Mentions « professionnelles » sur le texte voisin, « intervenons », « Honoraires », « Provisions », « Protection juridique »). Vérifié à 320, 900, 1024, 1440 sur 10 pages.
- WARN laissés : phrase sur Me Vandermeeren répétée (deux chapitres) ; robots et sitemap (faux positifs sous base).
- Textarea du formulaire : au Tab, 5 px sous la fenêtre à 390x844 (défilement natif), non corrigé.

## Contrôle métier
- Code de déontologie (`https://avocats.be/deontologie`) lié sur 14 pages, liens avocats.be en 200, aucune police tierce, protection des données présente, aucun montant, pied KYW à 17 px.
- ALERTE « Matières préférentielles » jugée conforme : terme de l'annuaire, Me Vandermeeren seul.
- Grep § 9 : « expert(ise) » (débours, expertises) et « 21 % » (TVA) conformes ; les autres occurrences de la page contact sont dans l'adresse du plan.

## Placeholders
Aucun contenu inventé. Seule mention illustrative : celle du pied KYW.

## Non repris faute de source ou par déontologie
- « Plus de vingt-cinq ans », « publie régulièrement » (adverbe), « nos relations », phrase datée sur le livre 3 du Code civil.
- Photo `05-contact.jpg` (pile de dossiers).
- Aide juridique mentionnée pour Me Ramaekers seule (annuaire).

## Reste
`pnpm index` et publication : agent publication.
