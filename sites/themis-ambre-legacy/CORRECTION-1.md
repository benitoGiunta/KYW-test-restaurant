Anti-slop : avant 28/2 → après 28/2 (Impeccable 4.13.20)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| L-01 | contenu | corrige | Placeholders « nom@domaine.be » et « 081 00 00 00 » retirés ; message d'erreur e-mail sans adresse d'exemple | `src/pages/contact.astro` ; grep dist = 0 ; `.shots-a4-apres-themis-ambre-legacy/contact/planche.png` (vue puis supprimée) |
| L-02 | contenu | corrige | Méta-description des honoraires : « barème complet » remplacé par « conditions générales publiées par le cabinet » | `src/pages/cabinet/honoraires.astro` (non visible à l'écran) |
| L-03 | disposition | corrige | Liens sociaux du pied : marge à droite au lieu de gauche | `src/styles/page.css` ; même planche (mobile m-04, supprimée) |

## a_verifier (publié par le cabinet, gardé)
- Honoraires et conditions générales : taux horaire 125 € HTVA (indice de septembre 2018), frais, pourcentages de l'honoraire de résultat (complément du taux horaire, tel que publié) : actualité à confirmer avec le cabinet.
- Me Sohet « médiatrice agréée » : écrit par le cabinet (graphie « agrée »), non vérifié au registre officiel.
- Conditions générales : « S.P.R.L. » alors que le pied dit « SRL ».

## Contrôles
- Grep déontologie § 9 : « expert » (expert-conseil) et « succès » (honoraire de résultat), conditions publiées, gardés.
- Scan brouillon : 3 faux positifs (« le client est invité à vérifier », texte des conditions générales) ; 0 brouillon.
