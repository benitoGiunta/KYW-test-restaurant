# Rapport · entreprise-generale-v2-d14 « Vous avez »

**Concept** : une phrase géante à trou ; le visiteur dit ce qu'il a à faire, la page répond avec le service et les photos.

## Contrôle (`qa/controle-build.json`, 24/12/2026)
21 pages, **0 FAIL**, 21 WARN. Captures 1440, 1024, 768, 390 et 360, mouvement normal et réduit (840 captures,
0 erreur) dans `qa/captures/` ; seul l'accueil a été recapturé après les deux corrections ci-dessous.

WARN justifiés :
- `page-pauvre` (13 : 9 fiches, 3 services, zone) : le dossier ne donne pas d'autre matière ; rien n'est inventé.
- `cliche-metier` (8) : formulations reprises des faits du client.

## Corrections de la phase 3
- Accueil sous 768 px : le résumé et la légende de chaque service tombaient dans la colonne de la vignette
  (6,5 rem, mots coupés) ; ils occupent désormais toute la largeur.
- `charger.ts` : les notes de prise de vue d'actifs.json (« faible lumière », « visages non reconnaissables »,
  « cadrage vertical… ») sortent des légendes et des textes alternatifs.

## Leçon structurelle
Une liste en grille à deux colonnes qui porte trois enfants renvoie le troisième dans la colonne étroite en mobile :
aucun contrôle ne le signale, seules les planches le montrent.
