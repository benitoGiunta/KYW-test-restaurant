# Anti-slop : chez-guillaume, awwwards (23/12/2026)

## Mesure (impeccable 4.13.20, --no-config, dist/chez-guillaume/awwwards/)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 14 | 10 | 4 | 6 |
| après | 14 | 10 | 4 | 6 |
Total inchangé : tout ce que le détecteur relève est de la DA protégée ou un faux positif.

## Changements
- Texte (11 passages) : accueil, carte, histoire, réservation, 404. Retirés : « vrai », « au cœur de », « à quelques pas de votre
  assiette », chutes à deux-points, « L'idée tient en… », « Personne : … » ; libellés « Dates sourcées » et « Ils sont venus » précisés.
- UI : 8 libellés hors régie passés des capitales espacées à la casse de phrase (données, services, formulaire, pied, sommaire…).
- Qualité : heure de la barre mobile (21,6 px) en `--c-accent-texte` (contraste AA).
- Faux contenu : aucun trouvé (le formulaire dit déjà qu'il n'envoie rien).

## Signalements gardés
- `cream-palette` ×5 : mur de plâtre `#EEEAE4`, palette du DESIGN.md.
- `repeating-stripes-gradient` ×5 : plis du rideau de la transition (signature du concept).
- `low-contrast` ×4 (#cd3b08, 4,1:1) : contrôle navigateur 1440 et 390 (mouvement réduit), aucun texte de moins de 24 px dans
  cette teinte dans le flux ; grands titres et time-codes, seuil 3:1.
- Capitales espacées des libellés de régie, de la navigation et des boutons, pastilles : déclarées dans DESIGN.md (conduite).

## Faits
Aucune correction. « Le lundi, le spectacle se passe de menu » reformulé d'après donnees.json (« Spectacle sans repas complet »).
