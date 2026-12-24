# Revue awwwards · Jean Boudry Avocats · passe 2

Verdict : **A_CORRIGER** (0 F0, 1 F1, 1 F2, 5 F3)

Lecture de l'idée : un cabinet présenté comme un plan de bornage (quatre parcelles pour les matières, bornes orange, limites tracées, « Bouge, au 56 » en pied).

## Scores /10
- **Design : 7.** Système typographique et plan cohérents sur les 7 pages à 1440 et 390 ; un bloc sort de sa grille sur Honoraires (F1-1).
- **Usabilité : 8.** Téléphone et adresse dans le premier écran à 390 × 844, 18 liens et ancres testés sans mort ; liens de Mentions invisibles (F2-2), Honoraires longue sans sommaire.
- **Créativité : 7.** Le plan sert de navigation sur l'accueil, les Matières et la 404 ; les autres pages n'en gardent que les limites.
- **Contenu : 8.** Barème, article 13 et accueil corrigés, textes rattachés au cabinet ; restent deux phrases faibles (F3).
- **Technique : 8.** Axe 0 violation, 0 débordement et 0 erreur console (7 pages × 1440, 1024, 768, 390, 320), CLS ≤ 0,001 et LCP mobile 828 à 852 ms (QA-revue2).

## Corrections annoncées par REVISION-1.md
| id | contrôle | résultat |
|---|---|---|
| F1-bareme | lignes « Total cumulé » = `conditions-generales-et-tarifs.txt:68-85`, phrase sur les tranches | fait (voir F3-3) |
| F1-aide-juridique | deux phrases de l'art. 13 avant la clause | texte fait, **mise en page cassée** (F1-1) |
| F1-adresse-mobile | premier écran 390 × 844 | fait |
| F2-barreau-accueil | hero, `<title>`, description | fait |
| F2-insecables | aucune espace sécable avant `: ; ? ! % € »` dans le texte rendu | fait |
| F2-doublon | accueil : une phrase et un lien, tableau retiré | fait |
| F2-tarif-rdv | phrase et lien vers Honoraires | fait |
| F2-petits-textes | seul le pied KYW (paquet commun, 12 px) reste sous 17 px | fait |
| F2-cibles | liens des registres et du pied à 44 px | fait ; effet de bord sur Mentions (F2-2) |

## Déontologie
Grep du § 9 sur `dist/` : « garantie(s) » (locative, décennale), « expertise(s) » (acte de procédure), « succès » (honoraire complémentaire, en plus de la base), « gagner du temps » (phrase du cabinet). Aucun avis, chiffre d'activité, superlatif, « spécialiste », cas client ni cliché. Formulaire avec mise en garde au-dessus du bouton, page Mentions présente, mention KYW, logo et `noindex` sur les 7 pages. **Aucun F0.**

## Findings

### F1
1. **F1-aide-grille (régression de la révision)** · `src/pages/honoraires.astro:55`, `src/styles/site.css:116`. Le `li` en grille à deux colonnes contient `h3`, `p`, `p` : le second paragraphe (renonciation de l'art. 13) tombe dans la colonne des libellés, sous « Aide juridique ». Mesure : à 1440, premier `p` x=834 et 562 px de large, second x=509 et 281 px ; même défaut à 1920, 1024, 768 et 721 ; correct à 390. La clause la plus sensible de la page se lit détachée, comme une note de titre. **Correction** : envelopper les deux `p` dans un `div`.

### F2
2. **F2-liens-mentions** · `src/pages/mentions.astro:11,16,24`, `src/styles/site.css:4,145`. Cinq liens (e-mail deux fois, téléphone, « Code de déontologie sur avocats.be », « barreau de Namur ») ont la couleur du texte et aucun soulignement (`textDecorationLine: none`, couleur identique au parent) : on ne voit pas qu'ils sont cliquables (WCAG 1.4.1). À 390, le `inline-flex` de 44 px coupe aussi « avocats.be et / barreau de Namur » avec un grand blanc. **Correction** : classe `lien` (soulignement) sur ces liens ; pour les deux liens de « Règles professionnelles », les séparer en deux lignes propres ou retirer l'`inline-flex` dans la phrase.

### F3
3. `src/pages/honoraires.astro` (honoraire complémentaire) : « Chaque pourcentage s'applique à la tranche indiquée » voisine un maximum cumulé publié de 4.050 € à 30.000 €, alors que 600 € + 15 % de 27.000 € font 4.650 €. Erreur dans la source, signalée dans REVISION-1.md : à confirmer avec le cabinet avant envoi, sans corriger les montants.
4. `src/data/site.ts:54` : « Familles recomposées / Les questions propres aux familles recomposées » reste tautologique (passe 1).
5. `src/pages/index.astro:23` : « Votre dossier reste le vôtre. » reste un slogan absent des sources (passe 1).
6. `src/pages/mentions.astro` (Données personnelles) : « Cette maquette n'envoie ni n'enregistre rien » reste une étiquette maquette hors pied (passe 1). Écrire « Le formulaire n'enregistre rien : il ouvre votre logiciel de messagerie. »
7. Honoraires : 6 271 px à 1440 et 6 998 px à 390, sans sommaire ; quatre ancres en tête aideraient (passe 1). Le grand numéro de l'appel fait 43 px de haut à 390 (44 visés).

## Ce qui est bien (à ne pas casser)
1. Le plan de bornage, lisible et cliquable, propre à ce cabinet, repris sur la 404.
2. Premier écran mobile complet : nom, barreau, adresse, deux actions.
3. Socle propre : axe, clavier, mouvement réduit, formulaire `mailto:` avec mise en garde.

## Preuves et limites
- `QA-revue2.md` et planches accueil et Matières (postérieures au `dist/`). Sa « 404 » est la réponse brute du serveur : la violation de contraste qu'elle annonce n'existe pas sur `404.html` (axe 0 aux cinq largeurs). Ses WARN sitemap et robots sont sans objet (`sitemap-index.xml` présent).
- Pages non couvertes mesurées et capturées par script : `.logs/rv2-boudry-aww-mesure.log`, `.logs/rv2-boudry-aww-cible.log`.
