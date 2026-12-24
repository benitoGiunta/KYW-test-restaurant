# Correction 1 · arcis-avocats portfolio · 24/12/2026

Anti-slop : avant 12/3 → après 12/3 (Impeccable 4.13.20)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| C1 (F1-1) | animation | corrige | noms.ts : la pose est terminée avant le détachement et non jouée si la page est déjà défilée ; sous 1200 px elle anime la lettre entière et la chute ses pavés | retour et rechargement puis haut de page à 390, 1024, 1366, 1440 : 0 pavé masqué ; data/review/arcis-avocats/captures/portfolio-01.webp |
| C2 (F1-2) | lisibilite | corrige | base.css : scroll-padding-top à toutes les largeurs, ancres sans marge en double | Maj+Tab à 900x700, 1024x700, 1280x720, 1440x900 sur 7 pages : 0 focus masqué |
| C3 | disposition | corrige | barre d'appel : marge de 6 à 8 px | data/review/arcis-avocats/captures/portfolio-01.webp |
| C4 | disposition | refuse | mosaïque et portraits à fond perdu voulus (texte avec marge intérieure) ; h2 masqué à l'écran, faux positif : 40 des 52 relevés | bords-portfolio.json |
| C5 (F3-a) | animation | refuse | le fondu précoce évite que les pavés en vol croisent le texte | REVUE-3 |
| C6 (F3-b) | disposition | refuse | h1 sous le premier écran à 844x390 : demanderait de recomposer le nom | REVUE-3 |
| C7 (F3-c) | lisibilite | corrige | coordonnées en aside étiqueté ; h1 effacé par opacity (reste dans l'arbre d'accessibilité) | build |

Scan brouillon : 1 libellé restant, faux positif (titre d'une publication : « l'absence d'examen approfondi »). Contrôle métier : 0 ALERTE ; les 3 lignes §9 sont justifiées (titre d'ouvrage, titre de spécialiste, diplôme).
