# Rapport : Avocats Huet-Duvivier, variante portfolio (25/12/2026)

Gabarit : avocats-d07 (choix argumenté dans `DESIGN.md`). 12 pages et une 404.

## QA (phase 3)

- Captures de l'accueil, des Matières et de la 404 (agent « captures ») : 0 erreur console, 0 requête en échec, 0 violation axe sérieuse, CLS mobile 0, pas de débordement.
- Pages hors crawl (5 matières, Mentions, Rendez-vous, Cabinet, Contact, Honoraires) capturées à 390 et 1440 : réponse 200, pas de débordement, pas d'erreur console.
- `audit.mjs` (passe build) : 0 FAIL, 10 WARN.
- Build final : passe (13 pages).

### Corrigé
- Portrait de Me Duvivier recadré au-dessus des chemises de dossiers (secret professionnel).
- « Protection des données » (Mentions) et « Aide juridique » (Honoraires) : colonne centrée, désalignée du reste de la page.
- Libellés des boutons « Prendre rendez-vous » soulignés comme des liens de texte.

## Contrôle métier et déontologie
- ALERTE « préférentiel » : justifiée, le terme est celui de la fiche annuaire de Me Duvivier et figure sous son seul nom.
- Grep § 9 : « expert » correspond à « Expertises » (matière du site du cabinet) ; « préférenti » est le cas ci-dessus.
- Code de déontologie et aide juridique : réponse 200. Aucune police tierce, aucun montant.
- Formulaire : préparation d'un e-mail, bouton désactivé sans JavaScript, repli `noscript`, mise en garde.

## Sections retirées, faits non trouvés
- Pas de tarifs, premier rendez-vous, documents à apporter, accès ni PMR, assureur, publications, réseaux sociaux : rien n'est affiché.
- Non repris : avis Google, citation, comptes bancaires.

## Placeholders
Aucun. Seule mention illustrative : celle du pied KYW.

## Points ouverts (à vérifier avec le cabinet)
- Responsabilité médicale attribuée aux deux avocates : méta description du site seulement ; l'annuaire ne la cite que pour Me Duvivier.
- Libellé du barreau : « Namur-Dinant » (annuaire) contre « Namur » (site, faits datés).
- Portrait de Me Huet : recadré d'une photo avec des tiers, basse définition (affiché plus petit) ; portrait seul à demander.
- Voir aussi `a_verifier` dans `data/avocats/huet-duvivier/donnees.json`.
