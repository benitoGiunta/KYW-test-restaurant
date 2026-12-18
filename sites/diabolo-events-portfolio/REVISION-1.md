# Révision 1 · diabolo-events portfolio (revue REVUE-1.md)

Aucun F0 dans la revue. Tous les points F1 (7) et F2 (7) sont corrigés ; F3 non traités (hors périmètre). Vérifications par script de mesure (largeur du texte contre boîte, 390/768/1024/1440/1920 sur accueil, carte, entreprises, la-piste, reservation) et captures ciblées.

## F1
- F1-1 héros : `.hero__nom` plafonné à 8vw, sans coupure ; « METTET » sur une ligne (2 lignes de titre mesurées aux 5 largeurs).
- F1-2 / F1-3 formules : prix `clamp(3.2rem, 6.2vw, 7rem)` insécable, titres en `clamp()` avec retour à la ligne, `min-width: 0` ; 0 débordement mesuré, « Arrêt au stand » entier à 1440, 3 cartes lisibles à 1024 (captures).
- F1-4 : classe `display--demi` (4,6vw dès 768) sur « Une tablée, un classement » et « Votre demande », plus `padding-inline-end` sur `.display` ; plus de texte plus large que sa boîte à 768, 1024, 1440, 1920.
- F1-5 : classe `display--long` sur « Les fournisseurs » (8,2vw), 0 coupure de mot.
- F1-6 horaires : `container-type: inline-size` et corps `min(var(--t-xl), 11cqi)` ; « dès 18h00 » reste dans sa carte à toutes les largeurs.
- F1-7 scène : liste en `clamp(1.4rem, 2.7vw, 3rem)`, plat 22 rem, prix réduit, sous-titres collés à leur titre ; capture 1440 × 780 sans recouvrement, colonnes disjointes à 1440 et 1024. Limite : la progression de la scène épinglée n'est pas rejouée.

## F2
- F2-1 : chapeau rouge en 700 et au moins 1,5 rem (texte « grand », seuil 3:1 ; calculé, axe non relancé).
- F2-2 : `ol.definition { list-style: none }` (le sélecteur était `.definition ol`).
- F2-3 : méta « La carte de La Piste Mettet, à Mettet : … » (vérifié dans `dist`) ; autres méta contrôlées, aucune autre contraction.
- F2-4 : étiquette Qualifs de 44 px de haut, case de 24 px.
- F2-5 : aide « Format jj/mm/aaaa, du 19/11/2026 au 07/02/2027 » reliée par `aria-describedby` ; `min`/`max` déjà présents. Le contrôle natif reste « mm/dd/yyyy » sous Chromium en-US.
- F2-6 : tuiles fournisseurs en 5/2 (plus carrées), colonne unique sous 481 px, `overflow-wrap` : « CALLEBAUT » ne touche plus le bord.
- F2-7 : « le chrono compte pour le classement de la soirée » (phrase du site client).

## Hypothèses et limites
- Faux positif ignoré : `dt` des horaires (étiquette « Aujourd'hui » masquée, positionnée en absolu).
- « Morbier 29 € » se coupe avant « € » dans le libellé du prix de la scène (donnée, non signalé par la revue).
- Pas de QA complète ni d'axe relancé, conformément à la consigne. Rebuild et `pnpm index` faits via `scripts/q.sh`, commit sur la branche de travail, aucune publication.
