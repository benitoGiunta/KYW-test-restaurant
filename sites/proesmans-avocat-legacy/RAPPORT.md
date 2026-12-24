# Proesmans Avocats · variante legacy · 24/12/2026

## 1. Approche conservée vs site d'origine
| Poste | Origine (Mobirise) | Legacy |
|---|---|---|
| Type | EB Garamond, Jost (Google Fonts) | les mêmes, auto-hébergées en woff2 |
| Hero | photo de la citadelle, citation latine | citadelle entière (CC BY-ND), devise du cabinet, appeler et écrire |
| Nav | icônes sans libellé | libellés, téléphone toujours visible, menu Popover sous 60rem |
| Matières | deux pavés | rangées à filets, listes du cabinet |
| Avocat | fiche courte | fiche avec matières du site et matières préférentielles de l'annuaire |
| Animations | blocs Mobirise | une seule : surligneur sous « avant » et « après » |
| Pages | one-page FR et NL | one-page, Mentions légales, 404 |

Dérogations : Poster vers Stage (licence CC BY-ND), « Domaines d'intervention » (déontologie), citation latine retirée, version NL non reprise, carte Google et envoi mobirise.eu remplacés par un lien de carte et un brouillon mailto.

## 2. Axes traités (AUDIT.md)
Menu lisible, mentions et BCE, formulaire avec mise en garde et sans envoi tiers, polices locales, méta description : faits. Non traité : version néerlandaise.

## 3. Sloplint et QA (phase 3)
- Before : 21 FAIL, 16 REFLEX. After : 0 FAIL, 0 REFLEX, 5 WARN, 4 WAIVED, 4 NOTE, render exécuté sur les 3 URL (15 captures).
- WARN écartés : 59 (10 sections : ordre du site conservé) ; 77 (Mentions et 404 courtes par nature) ; kept (le relevé « avant » porte sur l'ancien site : aucun élément comparé, câblage vérifié à la main : tel, mailto, carte, aide juridique).
- NOTE 58 : devise citée mot pour mot (14 mots), listes du cabinet non coupées.
- Kept : « nothing recorded ». Dropped : voir section 1 et 5. Compare : non produit.
- Build : passe. Contrôle métier : aucune ALERTE ; liens avocats.be en 200 ; polices tierces 0.
- Vues à 320, 360, 390, 961, 1024, 1280, 1366 et 1440 sur les 3 pages : pas de débordement, aucun texte sous 17 px, polices chargées.
- Corrigé en phase 3 : chapô des Mentions collé aux jambages du titre.
- « Lien sans focus visible » de l'audit : faux positif (contour 2 px bordeaux mesuré 700 ms après Tab).
- Restent en WARN (audit.mjs) : pas de canonical, twitter:card ni robots.txt (maquette en noindex).

## 4. Reviews
Hero review et finish review : auto-notation (`self`), pas d'outil de sous-agent. Ce que l'ancien site faisait mieux : version néerlandaise. Jury non lancé.

## 5. Faits manquants et contrôle déontologique
Aucun placeholder. Absents, non inventés : horaires, montants, premier rendez-vous, accès et parking, TVA, assureur RC, photos des bureaux.
Grep § 9 sur dist : seules des valeurs CSS et d'URL (45 %, 54 %, « %201 », « %205020 ») ; aucune occurrence métier.
Retiré : texte de 2009 sur la continuité des entreprises (périmé), photo de banque, « All Rights Reserved », « Free AI Website Builder ».

A vérifier avec le cabinet (hors site) : téléphone 081/72.16.30 de l'annuaire ; rôle de la SRL 0835.333.316 ; licence de la photo de Luc Viatour ; dénomination du barreau (Namur-Dinant, BAJ cité : Namur) ; néerlandais (site, pas l'annuaire).

A vérifier (revue 1, F2-5) : quelle structure édite le site, Me Jean Proesmans en personne physique (0831.822.312) ou la SRL « PROESMANS Jean - Avocat » (0835.333.316, connue par la BCE seulement) ; les deux numéros ne paraissent que dans les Mentions, sans lien affirmé entre eux.

## 6. Demande de matériel
Photo des bureaux ou de l'entrée rue des Cognassiers (paysage, 2000 px), la plus utile pour « Appeler ou venir » ; horaires ; portrait plus haute définition ; logo vectoriel à jour.

## 7. Leçons structurelles
Aucune nouvelle.
