# Révision 1 · Dumont Bouge · awwwards (ciblée F0/F1/F2)
- F1-1 corrigé : `.chap__titre` = `clamp(2.6rem, 7vw - 0.4rem, 6.8rem)` (site.css). Mesuré (Playwright, port 4823) à 1024/1280/1440/1920 : « À emporter » et « La pâtisserie » = largeur de boîte (307/387/437/501 px), débordement de lettre <= 3 px (interlettrage négatif) ; capture 1440 : « À / emporter » entier.
- F2-1 corrigé : bouton et ligne « Écrire un e-mail » retirés de reservation.astro ; description reformulée « par téléphone au 081 22 96 02 ou sur le site de la maison » (l'e-mail reste dans le pied).
- F2-2 corrigé : phrases « équipe pas présentée », « places non précisées », « Prix non publiés. » supprimées.
- F2-3 corrigé : histoire « pain, pâtisserie, sandwicherie et tea-room à la même adresse… » ; « servis à table » retiré (site.ts) ; « Deux adresses » -> « Les adresses de la maison ».
- F2-4 corrigé : `.paire` padding bas 120 px max, photo b alignée en bas (margin-top 0, align-self end) ; vide mesuré 120 px sous les photos (avant ~370), capture 1440 vérifiée.
- F3 non traités (hors périmètre). Grep dist : aucune occurrence des formulations retirées. Build via q.sh : exit 0. Serveur arrêté (kill PID).
- Hypothèse : le « à table » de la carte tea-room (histoire/carte) non touché, seule la ligne citée l'était.
