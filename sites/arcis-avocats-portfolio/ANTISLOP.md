# Anti-slop (avocat v2) · arcis-avocats portfolio · 24/12/2026

## Mesure Impeccable 4.13.20 (dist/, --no-config)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 12 | 9 | 3 | 3 |
| après | 12 | 9 | 3 | 3 |

## Changements (texte et libellés ; palette, polices, mise en page et concept inchangés)
- Accueil : « Parlons de votre demande » devient « Appelez ou écrivez à l’une des deux associées ».
- Matières : « Une demande à nous confier » devient « Rendez-vous ».
- Rendez-vous : retrait de la chute « Posez la question à ce moment-là. »
- Avocates : « Avocate, associée fondatrice. Avocate au barreau… » ne répète plus « Avocate ».
- Tuiles de matière : le libellé « Matière », répété sous chaque titre, n'est plus visible (gardé pour les lecteurs d'écran).
- 404 : méta description propre.

## Signalements gardés
- `overused-font` (Plus Jakarta Sans, 9) : police protégée (DESIGN.md).
- `tight-leading` 1.06x (3, accueil) : au navigateur (1440 et 390), le seul texte sur plusieurs lignes sous 1,28 est
  le titre display des tuiles et pavés (`.memo__t`, 1,12), gardé ; aucun paragraphe concerné.
- Slogan « Efficacité, Écoute et Transparence », liste des valeurs, « à taille humaine » : mots du cabinet.

## Contrôles
- Boucles : `gsap.ticker` ne sert qu'à Lenis et au chargeur (retiré à 100 %) ; aucun repeat -1 ni setInterval. Rien au repos.
- Aucune flèche décorative ni capitale espacée ; aucune question adressée à un visiteur en difficulté ; aucun montant.
- Contrôle métier : 0 ALERTE. Captures 1440 et 390 (accueil, avocates) : reconnaissable, 0 débordement, 0 erreur JS.
