# Anti-slop (avocat v2) : THALES Namur, awwwards (24/12/2026)

## Mesure Impeccable 4.13.20 (dist/davreux-avocats/awwwards/)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 8 | 1 | 7 | 5 |
| après | 8 | 1 | 7 | 5 |
Aucun changement attendu : les signalements restants sont gardés (voir plus bas).

## Texte (tics retirés, faits inchangés ; sources : thales.be, voir donnees.json)
- Honoraires : « offre sur mesure et réponses adaptées » retiré ; « THALES veut pratiquer des tarifs raisonnables et transparents. »
- Matières du cabinet : « outil incontournable » (médiation), « Que vous soyez… à chaque étape de votre parcours » (sport), « élément essentiel » (propriété intellectuelle), « évolue constamment… quotidiennement » (data), « domaines très diversifiés » (droit social).
- « Voici les matières que le cabinet présente » devient « Voici ses matières ».
- Méta-description de l'accueil : chute « un numéro : … » retirée.

## Mouvement (invisible au détecteur)
- Le premier balayage de la parallèle partait à 2,6 s et finissait vers 6,2 s. Il part à 0,9 s ; dernier mouvement mesuré à 4,8 s après la navigation (WCAG 2.2.2).
- Après une interaction, le balayage (3,6 s, sous 5 s) reprend après 4 s d'inactivité : gardé.
- Aucun `repeat: -1`, `setInterval` ni animation CSS en boucle ; `gsap.ticker` n'écrit rien au repos.

## Signalements gardés
- `low-contrast` au survol (1,0:1) : faux positif, la bande or monte sous le texte bleu nuit (capture du bouton survolé).
- `side-tab` sur `.numero::after` : filet or déclaré (DESIGN.md, concept au rendez-vous).
- `cramped-padding` sur `.firme__liste` : filet de 1 px qui ferme la liste dépliante.

## Contrôles
- Contrôle métier : aucune ALERTE ; « Expertise immobilière » est l'intitulé publié par le cabinet.
- Captures 1440 et 390 (accueil, matières) : débordement 0, erreurs de page 0. Palette, polices, mise en page et concept inchangés.
- `og.png` non refait : le texte du premier écran n'a pas changé. Rien n'est commité.
