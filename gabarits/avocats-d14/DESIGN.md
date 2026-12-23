# DESIGN · avocats-d14 « Le fil à deux voies »

## Concept Card
- Idée : devant un divorce, la première question est « faut-il passer par le juge ? ». Le cabinet a publié une FAQ par voie ; le site trace la bifurcation et laisse choisir. Là où les FAQ décrivent une suite (créance) ou deux cas (bail), le fil change de forme. Ailleurs il est droit et porte les questions.
- Métaphore : bretelle d'autoroute vue d'en haut. Signature : la fourche. Verbe : jalonner. Émotion : savoir quel chemin on prend.
- Étalon : sidweberlaw (7,8) : grand serif à italique, un seul objet fort, calme. Ici la masse est la route verte, pas une photo.
- Test de généricité : sans le nom restent les deux voies que les FAQ du cabinet décrivent ; sans ses textes, la fourche n'a rien à dire.

## Système
- Palette : fond #FBFBF9 · encre #1C2321 · vert bouteille #2F6B4F (survol #23523C) · corail #EF7D61 (nœuds, jamais de texte) · brume #E8ECE9 (voie non choisie, cartes).
- Typo : EB Garamond 400/500 + italique (Google, auto-hébergée, titres, -0.01em) ; Karla 400/600 (texte, UI).
- Grille : fourche bord à bord ; titre 8/12 en haut à gauche ; nœuds en 2 à 3 colonnes ; texte 6/12.
- Radius : jalons ronds, cartes 8 px, boutons 999 px. Aucune texture, aucune photo à l'ouverture.
- Route : toujours 3 à 4vw (14 px à 390 px).

## Langage de mouvement (phase 2)
Tracé DrawSVG gauche → fourche → deux voies (1,2 s) ; choix d'une voie par Flip ; tracé au scrub des nœuds (150vh au plus) ; aucun idle. Reduced motion : route pleine, nœuds visibles, couleurs seules.

## Wireframes (1440)
Accueil
```
[HA Heger Association]        matières mémos avocats honoraires contact [Rendez-vous]
Comment
divorcer ?  (7,5vw, italique sur le second mot)
                              ▄▄▄▄▄▄ Par consentement mutuel ▄▄▄▄▄▄▄▶
═══════ tronc 3vw ═════╗▀▀▀▀▀
 deux voies principales ╚▄▄▄▄
 d'autres existent             ▀▀▀▀ Pour désunion irrémédiable ▀▀▀▀▀▶
[voie choisie] ───●──────────●──────────○  nœud, texte FAQ, « lire la réponse », RDV
[exposer ma situation]
[autres fils] onglets Divorce · Créance · Bail
[votre avocat sur ce chemin] portraits ronds
[matières] 9 voies · services (4)
[honoraires] tableau court · pied
```
Matière : titre + fil (fourche | suite | cas | jalons-questions) ; situations ; toutes les questions et réponses ; avocats ; RDV.
Avocats : route aux 5 jalons ; fiches ; équipe ; cabinet (valeurs, formation, réseau, juridictions).
Honoraires : route à 3 jalons (taux, résultat, frais) ; tableau ; protection juridique.
Rendez-vous : route à 2 sorties (V1 premier rendez-vous, V2 exposer) ; formulaire prérempli par ?matiere=&voie=.
Mémos : route aux jalons des 9 matières ; 111 titres. Contact : route qui arrive à l'adresse. 404 : route qui s'arrête net, « Étape inconnue ».
390 px : route verticale de 14 px à gauche, voies en deux bandes vertes de 56 px, nœuds empilés le long du trait, Rendez-vous en barre basse.

## Honnêteté
Nœuds = texte publié des FAQ, sans durée ni coût. Documents et déroulé du rendez-vous marqués « exemple ». La forme de chaque fil est à faire relire par le cabinet. Chiffres d'ancienneté du site (80 ou 90 ans) non affichés.
