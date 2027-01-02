# Rapport QA · Le Félicien, variante raw-skills

Site : 4 pages et une 404, sortie `dist/le-felicien/raw-skills/`. Build et contrôle R19 passent. Détail : `CONTROLE.md`.

## Placeholders et éléments omis
- Aucun texte ni photo de remplissage.
- Plan d'accès stylisé (grille et repère, sans rues) avec les coordonnées du dossier.
- Premier étage : photo de table de Noël, à remplacer par une photo d'étage hors saison.
- Suggestions de la semaine : formules et prix affichés, plats de la semaine non repris.
- Omis : notes et avis, offres de fêtes, nombre de couverts.

## Limites
- `scripts/audit` (0 FAIL, 10 WARN avant corrections) non relancé après corrections.
- Survols non remesurés ; détecteur Impeccable non lancé.
- Contraste du pied KYW (4,36:1) : à traiter dans `packages/kyw-footer`.
- R5 et R8 tenus partiellement.
