# Passage anti-slop : partage, variante awwwards (23/12/2026)

## Mesures (Impeccable 4.13.20, dist/partage/awwwards/)
- Avant : 5 signalements (0 slop, 5 quality), 3 distincts. Après : identique (un faux positif unique).

## Texte (15 passages réécrits)
- Formules et chutes retirées (accueil, carte, histoire, réservation, 404), « au cœur du » supprimé.
- « Moins guindé, aussi soigné » → « Moins guindé qu'Attablez-vous » ; « On en parle » → « Dans la presse ».
- Retiré « devant vous » (absent de la source sur les arrosticini).

## UI
- Libellés (`.etiquette`, « Au milieu », « par personne ») : capitales espacées → casse de phrase.
- Reflet sur le chêne : boucle de 12 s sans fin → un seul passage de 4,5 s à l'arrivée (vérifié au navigateur).

## Gardé
- `low-contrast` sur `a.lien` (×5) : faux positif, l'ocre n'est qu'un soulignement (taille 0 % au repos, 3 px au survol).
- Palette, Panchang en capitales (titres, noms), chemin de table, mot coupé PAR/TAGE, assiette ronde et son ombre.
- « Sincère et gourmande » : voix du restaurant (site actuel), désormais attribuée.

## Contrôles
- Build OK ; accueil, carte, histoire en 1440 et 390 : aucun débordement, aucune erreur JS.

## Faits
- Aucun corrigé. Téléphone et heures de service restent « à confirmer » (donnees.json).
