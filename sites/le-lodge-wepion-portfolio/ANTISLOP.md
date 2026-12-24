# Anti-slop : le-lodge-wepion, portfolio (23/12/2026)

## Mesure (Impeccable 4.13.20)
| | total | slop | défauts distincts |
| --- | --- | --- | --- |
| avant | 99 | 63 | 30 |
| après | 47 | 22 | 23 |

## Changements
- UI : capitales espacées retirées des libellés (boutons, bandeau, pied de page) ; eyebrows « Erreur 404 », « Où nous trouver », « En ce moment », « À Wépion » retirés (statut Wépion passé dans le titre).
- Mouvement : rebonds (CSS et GSAP) remplacés par des sorties douces ; bandeau d'état rendu fixe (2 éléments masqués à 390 px) ; objets flottants, vague et pastille limités à un passage (≤ 5 s).
- Texte : chutes à deux-points, « une table, une addition » répété en prose, CTA vagues (« En savoir plus », « Toute la carte »), manifeste.
- Qualité : `--c-corail-ink` #c9432d → #b83a26 (même famille, AA sur lin) ; interlignage des avis 1,3.

## Fait corrigé
- Bandeau « Réouverture à Wépion : date non communiquée » contredisait la carte du lieu : « envisagée fin 2026 ou début 2027 » (La DH, 26/05/2026, propos du gérant).

## Signalements gardés
- `cream-palette` : fond lin, palette protégée.
- `italic-serif-display` : italique d'accent des titres (signature).
- `cramped-padding` : sections et pied de page pleine largeur, mot final rogné (voulu).
- `low-contrast` survol et 2,7:1 : remplissage `::before` masqué au repos (contrôle navigateur sur accueil, carte, réservation : 0 défaut).
- `low-contrast` 1,5:1 : mot géant « Avis » décoratif, `aria-hidden` (signature).
- Capitales des noms de plats (hiérarchie de la carte) et mention « Attrapez » (concept de la table) gardées.
- Section « Votre demande », qui répète les boutons de réservation : gardée (mise en page protégée).
