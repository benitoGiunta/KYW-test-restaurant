# Passe anti-slop (avocat v2), 24/12/2026

## Mesures (Impeccable 4.13.20)
Avant : 1 signalement (slop 0, qualité 1, 1 défaut distinct). Après : 1 (slop 0, 1 distinct).

## Texte (7 passages)
- Accueil, chapô : « et ce qui les entoure » retiré (formule vide).
- Accueil, ruralité : « des questions très concrètes » et chute à deux-points remplacées par la liste dite simplement.
- Matières, droit rural : fausse amplitude « du… à…, en passant par » remplacée par une énumération.
- Cabinet, chapô : « Être conseillé avant évite le procès après. » présentée comme la devise du cabinet, et non comme un effet affirmé (donnees.json `citation_cabinet` ; F3-1 de REVUE-2). À confirmer avec le cabinet.
- 404 : « elle tombe en dehors du plan » après deux-points, réécrit.
- Honoraires, chapô : fragment « Trois postes distincts : » réécrit en phrase.
- Rendez-vous : « Vérifiez votre contrat d'assurance avant de venir. » retiré (sans source, F2-1 de REVUE-2).

## UI et qualité
- Numéros de Namur et de Bruxelles : cible de 44 px au moins (F2-2 de REVUE-2), mesurée à 390 et 1440.
- Aucun eyebrow, capitale espacée, flèche, dégradé ni lueur.
- Mouvement : aucune boucle. Le tour des jalons (`bornage.ts`) dure moins de 5 s et s'arrête ; `gsap.ticker` ne sert qu'à Lenis.

## Gardé
- `tight-leading` 0,98 sur `.devise` : phrase de composition au corps des titres (display).
- « de l'achat de son pain à la vente de sa maison » : phrase du cabinet.
- Bornes et jalons rouges, parcelles en aplats, palette, polices, mise en page : signatures et DA de DESIGN.md.

## Contrôles
Build, contrôle métier (occurrences § 9 : « expertises », « experts », légitimes), captures 1440 et 390 (accueil, rendez-vous, cabinet) sans débordement ni erreur JS. `og.jpg` inchangé : aucun texte qu'il porte n'a été modifié.
