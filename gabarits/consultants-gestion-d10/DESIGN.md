# Le rapport de gestion (consultants-gestion d10)

## Concept Card
- Idée : un feuillet ivoire posé sur du kraft porte le rapport : sommaire, quatre sections de conseil financier, les
  transactions, deux annexes (opérations par type, équipe), la proposition.
- Métaphore : le rapport relu et annoté par le conseiller. Verbe : annoter. Émotion : clarté.
- Signature (statique, M0) : entourages, soulignés et flèches à l'encre rouge (SVG, 3 px) qui relient un élément du
  rapport à un texte du dossier. Lisible à 0 % (titre du sommaire entouré, flèche vers la note), 50 % (section
  annotée), 100 % (annexe en grands chiffres, total entouré).
- Étalon : wearecollins (tenue éditoriale). Principes repris : lignes filetées question / réponse (collins), sections
  numérotées pleine largeur (quinn), sobriété d'un conseil financier de niche (ledger). Rien copié.

## Système
- Palette : kraft #CDB48A (fond), feuillet #FBF7EE, encre #1A1A1A, rouge #C1271D (annotations), filet #D9CFBD,
  secondaire #5E5A52. Texte courant toujours sur le feuillet.
- Typo : Source Serif 4 (google, opsz 60, 400-600, -0.01em) pour les titres ; Source Sans 3 (google, 400-600, chiffres
  tabulaires) pour le texte et les tableaux. Un fichier variable par famille.
- Échelle : h1 80 px à 1440, 32 px à 390 ; grands chiffres d'annexe ≤ 72 px (≤ 28 px à 390) ; h2 ≤ 40 px.
- Grille : feuillet de 9 colonnes sur 12 à partir de 1200 px (texte 6, notes 3) ; liseré kraft de 12 px à 390.
- Rayon 0, aucune ombre. Mouvement : M0 (aucun JS d'animation).
- Grain kraft : SVG feTurbulence à 4 % d'opacité (data URI).

## Phase 2 : art direction de l'encre (M0, statique)
- Décision de mouvement : aucun mouvement, ni entrée, ni mouvement au repos (M0 du cahier). Le rapport est déjà
  annoté quand on l'ouvre ; aucun script d'animation n'est chargé. Les survols changent d'état sans transition.
- Entourage (`Entoure`) : trait à la main qui dépasse son départ, légèrement incliné (-1,6° ; +2,4° pour un chiffre),
  `mix-blend-mode: multiply` (l'encre se pose sur le papier). Deux tracés : `mot` (allongé) et `chiffre` (presque rond).
- Souligné : un seul trait irrégulier étiré sous chaque fragment de ligne (plus de motif répété).
- 0 % : « Sommaire » entouré, flèche vers la note 1 (bureau) ; flèche verticale à 390.
- 50 % : section 3 annotée. Le souligné « dossier de (re)financement » finit sa ligne, la note 4 descend à sa hauteur
  dans la marge et une flèche les relie (ancrage CSS, `.section--annotee`) ; sans ancrage et sous 900 px, la note
  reste en tête et le renvoi numéroté remplace la flèche. Une seule flèche de section : les sections 1, 2 et 4 n'ont
  que leur souligné.
- 100 % : annexe A, comptes par type puis ligne de total (filet simple au-dessus, filet double au-dessous) avec le
  28 entouré ; le 23 FUSACQ relié par sa flèche à la note 7.
- États : survol des liens de texte (sommaire, titres de section, transactions, renvois, pied) = souligné d'encre
  rouge à la main, numéro du sommaire rouge ; focus = contour rouge de 3 px (jeton `--focus-clair`). Les renvois de fin
  de section sont soulignés en noir au repos : le rouge reste aux annotations.
- En-tête posé sur le kraft (grain compris) : la seule surface ivoire est le feuillet.

## Accueil (1440)
```
kraft | Closing      Accueil Expertises Cas Cabinet Contact  081…  [Proposition] | kraft
      | H1 SERIF 80 px sur 9 colonnes                                          |
      | sous-titre ............ [Demander une proposition de mission]          |
      | (Sommaire)~~~~~~~~~~~~~~~~~> | note : conseil financier (dossier)      |
      | 1 Conseil financier stratégique ................................ p.    |
      | 2 Évaluation / 3 Montage / 4 Reporting / 5 Transactions / A / B        |
      |------------------------------------------------------------------------|
      | 1  Titre          résumé souligné --> | note de marge                  |
      | 2 3 4 (idem)                                                            |
      | 5  Transactions : question (gauche) | réponse (droite), filets          |
      | Annexe A  5  15  4  1  3  = (28)  ; 23 --> note FUSACQ                  |
      | Annexe B  tableau d'équipe, vignettes N&B                               |
      | Proposition : encadré                                                   |
```
## Pages intérieures
- /expertises : sommaire des huit expertises en deux parties, notes de marge (texte de famille, approche).
- /expertises/[id] : « Section n », résumé, déroulé, note de marge (opérations du type).
- /etudes-de-cas : annexe des neuf cas en lignes dépliables, puis registre des 28 transactions.
- /cabinet : « Note sur le cabinet », affiliations, atouts, méthode, tableau de l'équipe.
- /contact : encadré V1 + tableau des bureaux.
- /proposition : formulaire V2 numéroté, avertissement en note de marge.
- /404 : « Section introuvable », renvoi au sommaire.

## Mobile 390
Feuillet pleine largeur, liseré kraft de 12 px, notes sous les paragraphes, flèche verticale au premier écran,
renvois numérotés ensuite, annexe à deux colonnes.

## Test de généricité
Le sommaire est le catalogue réel des quatre services financiers de Closing ; les chiffres sont ses 28 opérations
publiées. Déplacé chez un autre cabinet, le rapport n'a plus ni sommaire ni annexe.

## Consignes de construction : comment elles sont tenues
- h1 plus grand texte, métier + Namur, tel en tête : h1 80/32 px ; EnTete avec « Appeler ».
- Portraits : Photo du socle en vignettes de 96 px (accueil) et 160 px (cabinet), alt = sujet ou rôle.
- « sans engagement » seul ; aucun honoraire, délai, durée ; aucune citation ; atouts toujours avec leur phrase.
- Labellisation rattachée à Thierry Dehout seul (/proposition, /cabinet). FUSACQ avec libellé complet et « chiffre
  déclaré par le cabinet », statique.
- Transactions : titre, opération, secteur tels quels, rôle seulement s'il existe ; bureaux sans numéro propre sans
  numéro ; pas de route par cas ; méthode : cinq titres sur /cabinet ; aucun graphique ; logo non utilisé en bandeau.
- Fiches de conseil financier sans déroulé : repère rédigé sans fait, note de publication, rien d'inventé.
