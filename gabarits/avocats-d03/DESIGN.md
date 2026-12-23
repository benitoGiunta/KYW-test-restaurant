# d03 « Barème en disques » (HEGER, Namur)

## Concept Card
- Idée : le barème des honoraires, publié par le cabinet, devient l'ouverture. On voit ce qu'on paiera avant de voir qui on paie.
- Métaphore : des poids de balance posés à plat, vus du dessus (la balance n'apparaît jamais).
- Signature « La pesée » : cinq disques pleins, un aplat par tranche ; la saisie du montant fait passer devant le disque de la tranche, le cerne d'un anneau et répète son taux en grand. Aucun total, aucune méthode de calcul.
- Verbe : peser. Émotion : la confiance d'un chiffre écrit. Étalon : kuemmerlein frame-1 (aplat net, bord franc, sans ombre ni dégradé).

## Système
- Palette : `ground` #E4E1DA (béton), `ink` #1F2328, `muted` #474C52, `minium` #F2694E, `rose` #F3B9A7, `vert` #2E6B5E, `blanc` #FFFFFF ; lavis de chapitre `rose-pale` #F6DED6 (honoraires), `vert-pale` #D3E2DC (matières), béton (cabinet). Encre sur minium, rose, blanc ; blanc sur vert et encre (tous ≥ 4,5:1).
- Typo : Newsreader (Google, 400, 500, 500 italique) titres et taux, interlettrage -0,015em ; Hanken Grotesk (Google, 400, 600) texte, chiffres tabulaires. Polices auto-hébergées.
- Grille 12 colonnes, marges 6vw ; textes en 4-8 colonnes ; un seul objet par écran.
- Radius : cercles purs ; photos 24 px à encoche de 96 px ; boutons 999 px. Aucune texture, aucune ombre.
- Images : portraits du cabinet en niveaux de gris, coins arrondis, entaillés par une pastille. Aucun visuel de stock. Première photo en 2e section, jamais au premier écran.

## Lois de taille (écrites sous la rangée)
Diamètre ∝ √(largeur de tranche) ; plus grand = min(30vw, 54svh) ; première tranche : plancher 12vw ; dernière, sans borne : taille de la précédente. Écart au cahier : 30vw au lieu de 32 (chevauchement ~6vw au lieu de 8) pour que taux et tranche restent lisibles sur les disques partiellement recouverts. Au repos le plus petit disque est devant ; le disque repéré passe devant tous.

## Motion language
Courbe unique `expo.out` / cubic-bezier(.16,1,.3,1). Entrée : disques 0,6 → 1, décalés de 0,08 s ; saisie : le disque passe devant et se tasse, l'anneau se resserre, le taux monte. États : anneau qui cerne (disques), disque qui s'étend (boutons), trait qui se dessine (nav). Aucun mouvement au repos (décision : une balance immobile), hormis le curseur de la phrase. Reduced motion : tout posé d'emblée.

## Wireframes
```
Accueil 1440
[Heger Association]        Honoraires Matières Avocats Contact (Rendez-vous)
 Montant en jeu : [ 18 000 ] €           h1 Avocats à Namur. Le barème est public.
                          12 %
   (15)(  12  )(   10    )(     8      )(     6      )
 note des deux conventions · convention d'honoraires      [Demander le calcul]

 [ portrait 7/12, encoche + pastille ] [ accroche « Un conseil ?… » 5/12 ]
 Trois façons de compter : | taux horaire | proportionnel | abonnement |
 Ce qui s'ajoute : liste à filets
 9 matières (disques) · 7 personnes (disques portraits)
 Votre dossier porte sur [matière] pour [montant] €.  [Continuer]
 pied cabinet + pied KYW
390 : champ collant, disques en colonne chevauchés d'un quart, tranche à droite.

Honoraires : pesée · trois façons · frais, débours, TVA, forfaits, protection juridique · phrase
Matières   : titre + 9 disques-liens · 4 services et leurs questions · phrase
Matière    : titre · disques des sous-matières (un passe devant, son texte s'ouvre) · situations · FAQ · avocats · phrase
Avocats    : disques portraits · équipe · valeurs, formation, réseau · publications · phrase
Avocat     : portrait à encoche · disques de ses matières · parcours · publications · phrase
Dossier    : formulaire en phrase complet, mini pesée liée au montant · étapes et documents (exemple)
Contact    : trois disques (appeler, écrire, venir) · heures · juridictions
404        : disque vide cerné « Ce montant ne pèse rien »
```
Signature sur chaque page : composant `Disques` (matières, avocats, fiches) et mini pesée dans la phrase de fin de page (`Phrase`).

## Test de généricité
Sans le nom restent les tranches, les taux et les frais réels de Heger : un cabinet sans barème publié ne peut pas reprendre ce site tel quel.
