# DESIGN · avocats-d01 « Fardes tirées »

## Concept Card
- Idea: les 111 questions publiées par le cabinet rangées comme les dossiers d'un greffe ; on soulève celui qui ressemble à sa situation.
- Metaphor: tiroir de dossiers suspendus vu en plongée de biais (cotes de couleur, onglets à étiquette).
- Signature: le Tiroir (une matière, 20 dossiers au plus, 7 onglets entiers devant, cotes au fond, 9 cotes en façade). Clic sur un dossier à réponse : transition partagée vers la page du mémo.
- Emotion: soulagement de trouver sa question déjà posée.
- Motion verb: tirer.
- Screenshot: tiroir sombre Bail et voisinage, onglets kraft en quinconce, un onglet jaune soulevé avec sa pastille « réponse ».
- Ancre: les titres réels du cabinet et ses 43 réponses.

## Système
- Palette: fond #121212, caisse #1C1B19, texte #EDE9E1, doux #ABA597, kraft #B9A27A, vert classeur #4F6B58, cote rouge #A9473C, étiquette #E6D25A. Neuf cotes (une par matière) : voir `src/data/dossiers.ts`, encre choisie pour AA.
- Typo: Zodiak 400/700 (titres, onglets ; tracking -0.01em), Supreme 400/500 (interface ; capitales 0.04em). Fontshare, FFL, auto-hébergées.
- Grille: 12 colonnes, gouttière 1.5vw ; tiroir pleine largeur. Rythme: accueil dense, sections à 16vh, une page claire sur kraft (Honoraires).
- Radius: 0 (carton coupé), 2 px sur les étiquettes. Textures: grain SVG feTurbulence 6 % sur les fardes, filets 1 px.
- Motion language: `ease` du moteur ; tiroir qui glisse de 120 px (0,8 s) à l'entrée ; dossier soulevé de 24 px au survol/focus (0,35 s) ; transition de vue `dossier-<slug>` entre onglet et titre du mémo. Repos: immobile (brief calme, la matière vit au survol).
- Reduced motion et <= 767 px: tiroir à plat, liste verticale d'onglets à titre entier, aucune transition animée.

## Wireframes
```
ACCUEIL (1440x900)
[HEGER]  Matières Avocats Honoraires Contact        081 23 08 13 [Exposer ma situation]
 h1 « Votre question est peut-être déjà au classement. »     (lead + compte)
      ___________________________________________
     / [BV20]        [BV19]        [BV18]        \   fond : dossiers cotés (13 au plus)
    /      [BV17]        [BV16]        [BV15]      \
   /  [ onglet 1 ]  [ onglet 2 ]  [ onglet 3 ] [ 4 ]\  devant : titres entiers
  /        [ onglet 5 ]  [ onglet 6 ]  [ onglet 7 ]   \
 |  CR | DC | RM | AR | CO |[BV]| FA | PE | OC          |  façade : 9 cotes nommées
AUTRES TITRES   registre à filets de la matière tirée, « Lire sur avocatsheger.be »
LE CABINET      texte 7 col / valeurs en filets
QUI RÉPOND      rangée de 7 onglets-portraits
HONORAIRES      aplat kraft, taux en grand
PIED            coordonnées, horaires, mentions, KYW

MEMO            fond teinté cote / farde centrée 8 col : cote, question h1, réponse, avocats, CTA, retour au tiroir
MATIÈRE         tiroir filtré / situations en fiches / FAQ / sous-matières / avocats / registre
AVOCATS         7 onglets-portraits puis fiches ; fiche = portrait N/B 5 col + farde 7 col
HONORAIRES      page kraft : mode de calcul, barème en tableau, frais
EXPOSER         formulaire en une farde, avertissement secret professionnel
CONTACT         coordonnées en trois colonnes à filets, juridictions
MENTIONS        registre ; 404 : tiroir vide « Ce dossier n'est pas au classement »
```

## Test de généricité
Un modèle générique aurait mis une bibliothèque floutée et trois cartes d'expertise : ici la première vue est la liste exacte des questions du cabinet, et rien n'est illustré par une image d'emprunt.
