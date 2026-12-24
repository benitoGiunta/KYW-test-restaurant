# Rapport : d07 Pierre du pays

Concept : une maison se juge au détail, la façade puis le détail réel de la même matière.

## Contrôles (phase 3)
- Build : 13 pages. Audit sur l'URL servie : 0 FAIL, 4 WARN (deux phrases répétées voulues, robots.txt et sitemap sans objet sous `base`).
- QA build (accueil, réalisations) : 0 erreur console, pas de débordement, axe 0 violation sérieuse, CLS 0, LCP mobile accueil 2,0 s.
- /realisations/ après correction : LCP mobile 1,66 s (avant : 3,75 s). `404.html` du gabarit : axe 0 violation, LCP mobile 0,9 s.
- Clavier : lien d'évitement en premier (le « non » de la capture vient d'un motif anglais dans `shoot.mjs`), focus visible partout.
- Corrigé : nom accessible des liens-photos (7), variantes 960 px et `srcset`, `fetchpriority` sur l'image critique, descriptions des fiches.

## Placeholders (à confirmer par le client)
- Titres et descriptifs de réalisations, `matieresVues` (lecture des photos), visite sur place : marqués « exemple ».
- La case Pierre bleue montre une façade en brique à encadrement en pierre bleue et renvoie à la réalisation des abords : matériau à confirmer.

## Ce qui manque
- Droits sur les photos (filigrane de l'entreprise sur certaines vues) à demander avant mise en ligne réelle.
- Envoi réel du formulaire.

## Leçons structurelles
- La 404 capturée sur une URL inexistante est celle de la racine `dist/` : contrôler `<gabarit>/404.html`.
- Le composant `Photo` du socle sert une seule taille : sans `srcset`, une liste de photos dépasse 2,5 s de LCP mobile.
