# DESIGN · avocats-d11 « Panneau de roulage »

## Concept Card
- Idée : celui qui a reçu un pro justitia ou une citation veut savoir de quoi il s'agit et qui appeler. Le site parle comme un panneau d'autoroute : trois lignes, un message à la fois, capitales condensées.
- Métaphore : panneau à messages variables, matrice de points jaunes.
- Moment mémorable : « CITÉ DEVANT / LE TRIBUNAL / DE POLICE ? » en points jaunes dans un panneau noir de 88vw cadré de gris.
- Émotion : reprendre la main après la peur. Verbe de mouvement : scander.
- Étalon : jaszczuk (condensée géante sur fond sombre, un accent, appel toujours visible). On reprend la force, pas ses lignes, sa pilule pervenche ni ses gommettes. joinmidi : deux ou trois lignes courtes en condensé géant. kingsleynapley : la matière pénale lue en trois temps (situation, question, qui appeler).
- Conversion : appeler (V3, numéro dans l'en-tête et barre basse mobile), puis rendez-vous (V1). Chaque volet et chaque page message finit par les deux boutons.

## Système
- Palette : asphalte #161616 (fond), blanc #F2F2EE (encre, lignes claires), jaune signal #FFD200 (points, aplats, action), gris asphalte #3A3A3A (cadre, filets), rouge feu #F25A48 (404, rares repères). Texte doux #BDBDB6 (≥ 4,5:1 sur asphalte).
- Typo : Big Shoulders Display 800/900 (Google, auto-hébergée), capitales, -0.01em, lignes et titres. Barlow 400/600 (Google), texte.
- Grille : lignes bord à bord (0 marge), contenus en 3 colonnes 4/4/4. Accueil = 12 lignes.
- Radius : 0 partout ; voyants ronds ; pilule d'appel 999 px.
- Imagerie : portraits N/B contrasté, cadrés droit. Aucune voiture, aucune menotte, aucun pictogramme routier officiel.
- Texture : trame de points (masque CSS radial), points éteints en fond d'écran, cadre gris de 6 px, ombre portée 2 px.
- Motion language : allumage ligne à ligne, balayage de haut en bas 0,6 s, cadence 5 s, coupes franches. Pause au survol, au focus, sur bouton et en mouvement réduit.

## Wireframes (accueil, 12 lignes)
```
[en-tête : HEGER | nav | (Appeler 081 23 08 13)]
L1  [ ################ PANNEAU 88vw x 34vw ############ ]   voyants ●○○○○○○○○  < || >   (Appeler) (Rendez-vous)
    [ mouvement réduit / sans JS : liste des 9 messages ]
L2  volet : | situation publiée | question de FAQ et réponse | (ouvert au clic)
L3  Roulage, qui vous défend | titre | texte Me de Fauconval | portrait N/B cadré droit |
L4  Pénal | titre | 4 situations | le cabinet + appel |
L5  [ aplat jaune ] Victime ? | accident | constitution de partie civile | indemnisation |
L6  Indemnisation : les avocats du dommage corporel
L7  Assurances | refus incendie / RC pro / faute pro / enfant |
L8  Les autres matières (5, noms géants)
L9  Honoraires (aplat clair) | méthode | forfait | taux et frais |
L10 Le cabinet | accroche | valeurs |
L11 Le premier rendez-vous (étapes, marquées exemple)
L12 081 23 08 13 géant
[pied cabinet] [pied KYW clair]
```
Mobile 390 : panneau 92vw x 60vw, lignes de 9vw, glisser horizontal, voyants 12 px dans des zones de 44 px, barre d'appel fixe en bas.

Page message : H1 = les trois lignes en petit panneau (même composant de points) ; 3 colonnes : la situation | la question et sa réponse | qui appeler.
Pages intérieures : titre énorme en capitales, lignes bord à bord, texte court. Chaque page porte un bandeau de points (mini-panneau) : la signature se lit partout.
404 : panneau « SENS / INTERDIT ».

## Mouvement réalisé (phase 2)
- Allumage (CSS, `base.css`) : chaque ligne d'un `.points` passe de 0,14 à 1 d'opacité en 4 paliers, décalage 0,16 s par ligne. Peint au premier rendu (jamais 0, jamais de clip fermé), rejoué à chaque message puisque `[hidden]` relance l'animation. Vaut pour le panneau, les mini-panneaux et la 404.
- Changement de message : coupe franche (panneau éteint 0,12 s), puis balayage des rangées de haut en bas (`clip-path` en `steps(7)`, 0,2 s par ligne, 0,6 s au total).
- Volet : se déroule sous le panneau par rangées (`steps(10)`, 0,6 s).
- Transition de page : rideau = écran de points éteints qui descend par rangées (`steps(9)`, 0,45 s) puis se retire vers le bas ; le mini-panneau de la page suivante s'allume. Mouvement réduit : fondu du moteur.
- Survols : boutons remplis par colonnes (`steps(6)`, 0,3 s), trait jaune de la nav allumé par pas, cadre du panneau gris → jaune au survol et au focus, lien souligné qui s'épaissit, rangs qui glissent en jaune.
- Repos : la rotation du panneau (5 s) est le mouvement au repos ; pause visible, arrêt au survol, au focus, au clic et hors écran (IntersectionObserver). Rien d'autre ne bouge seul.
- Halo des diodes : `drop-shadow` jaune léger sur la trame ; pas de trame en `em` (0,038 em) pour que É ne se lise pas Ë.
- Mouvement réduit : aucune animation CSS (tout est sous `html.motion`), panneau fixe + liste des 9 messages, pas de bouton Pause.

## Écarts au cahier (assumés)
- Pilule « permanente » : dans l'en-tête collant en desktop (ne recouvre jamais le texte), barre basse en mobile.
- Page « Matières » ajoutée : la leçon « tous les services visibles » impose les 5 matières hors panneau.
- Détention préventive : aucune question publiée sur ce point, le volet ne montre que la situation.

## Test de généricité
Sans le nom, il reste les situations de roulage, pénal, dommage corporel et assurances publiées par le cabinet ; le panneau n'a rien à afficher sans elles.
