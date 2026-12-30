# Anti-slop : mon-epi, raw-skills (30/12/2026)

## Mesure Impeccable 4.13.20
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 34 | 32 | 2 | 26 |
| après | 28 | 27 | 1 | 20 |

## Changements
- UI : 5 surtitres retirés au-dessus des titres (accueil, carte, four et moulin, infos, 404) et celui du moulin ; leurs faits
  sont repris dans les chapôs. Capitales espacées retirées (libellés, signatures d'avis, métadonnées de presse).
- UI : « ← Namur » (caractère Unicode) remplacé par un SVG ; lueur colorée au survol du logo retirée.
- Texte : « Rien d’autre. » et la phrase tautologique sur la levure réécrits ; « Une fournée à réserver ? » devient
  « Réserver votre pain » ; « Avant de passer, la carte » devient « La carte avant de passer » ; deux-points retirés de deux
  méta-descriptions ; « Ouverture connue » devient « Ouverture du magasin » ; « Liste à confirmer » devient une consigne au visiteur.
- Qualité : navigation, bouton d'appel et liens d'action à 44 px ; interlignage 1,3 (citation, titres de presse) ;
  marge mobile du héros recalée après le retrait du surtitre (titre à la même place).
- Faux contenu : aucun trouvé. Faits : aucun modifié ni ajouté.

## Signalements gardés
- italic-serif-display (16) : signature déclarée au DESIGN.md (Bodoni italique pour un mot par titre).
- cream-palette : palette protégée (farine, blanc cassé du logo).
- repeating-stripes-gradient : joints des rangs de briques et voûte (R1), signatures déclarées.
- border-accent-on-rounded : filet de la frise « Quatre dates sous la voûte », composition protégée.
- cramped-padding sur le plan d'accès : faux positif (éléments positionnés dans le plan, vérifié en capture).

## Contrôles
Rebuild ; captures 1440 et 390 des 5 pages ; aucun texte sous 13 px ; 390 → 800 → 390 px (journal .logs/rz-mon-epi-raw-skills.log) ;
noindex, pied KYW et mention de maquette inchangés. Non commité.
