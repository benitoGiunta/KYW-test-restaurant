# Anti-slop : escale-en-vue, portfolio (23/12/2026)

Mesure Impeccable 4.13.20 (--no-config, dist/) : avant total 89, slop 48, distincts 28 ; après total 38, slop 18, quality 20, distincts 19.

## Changements
- Texte : « se veut », chutes à deux-points, triade et « bières d'ici » réécrits ; CTA précis (« Voir la carte », « Contacter la maison »).
- UI : surtitres retirés (La maison, La carte, Ils en parlent, Horaires, Erreur 404) ; capitales espacées en casse de phrase.
- Mouvement : bandeau d'état fixe (plus de défilement ni de texte doublé), rebonds remplacés par power3.out, objets flottants joués une fois, pastille « attrapez-moi » sans rotation.
- Faux contenu : les thèmes d'avis ne sont plus des citations (blockquote retiré), annoncés par « Dans les avis en ligne, on parle de ».
- Qualité : interlignage des légendes et thèmes 1,3, textes d'interface à 13 px ; mobile : « Faites défiler les photos » au lieu d'« Attrapez un tirage », pastille masquée.

## Signalements gardés
- italic-serif-display : titres Zodiak italique, typo déclarée dans DESIGN.md.
- cream-palette : fond lin, palette protégée.
- cramped-padding : sections pleine largeur, contenu retenu par .wrap ; mot final rogné (gabarit).
- low-contrast au survol (1,0:1) : remplissage ::before des boutons, masqué au repos.
- low-contrast 1,5:1 : mot géant « Avis » décoratif (aria-hidden, signature).
- low-contrast 2,7:1 (lin sur corail, carte) : aucun texte de ce couple trouvé au navigateur à 390 ni 1440 px.
- tight-leading restants : titres et accroche display.
- Pied KYW (12 px) : paquet partagé, non modifié.
- Voix du client gardée : « Faites escale, et une vue ! », « respectable, variée et imparfaite », « Softs de qualité » (donnees.json).

## Faits corrigés
Aucun.
