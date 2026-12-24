# Revue awwwards · Jean Boudry Avocats · passe 3

Verdict : **PUBLIABLE** (0 F0, 0 F1, 0 F2, 5 F3)

Lecture de l'idée : un cabinet présenté comme un plan de bornage (quatre parcelles pour les matières, bornes orange, limites tracées, « Bouge, au 56 » en pied).

## Scores /10
- **Design : 7,5.** Grille et typographie tenues sur les 7 pages à 1440 et 390 ; le second paragraphe d'aide juridique est revenu dans sa colonne.
- **Usabilité : 8.** 0 lien interne ni ancre mort (24 liens collectés), liens de Mentions soulignés ; Honoraires reste longue sans sommaire.
- **Créativité : 7.** Le plan sert de navigation sur l'accueil, les Matières et la 404 ; les autres pages n'en gardent que les limites.
- **Contenu : 8.** Tous les montants, numéros et dates affichés (89 occurrences) se retrouvent dans `data/avocats/avocat-boudry/` ; restent des phrases faibles (F3).
- **Technique : 8,5.** 7 pages × 7 largeurs (1920 à 320) : 0 erreur console, 0 requête en 4xx, 0 débordement ; axe 0 violation à 1440 et 390 ; LCP mobile 852 à 876 ms et CLS ≤ 0,001 (QA-revue3).

## Corrections annoncées par REVISION-2.md
| id | contrôle | résultat |
|---|---|---|
| F1-aide-grille | x et largeur des deux paragraphes « Aide juridique » à 1920, 1440, 1024, 768, 721, 390, 320 | **fait** : identiques partout (1440 : x=834, 562 px pour les deux) ; capture 1440 |
| F2-liens-mentions | soulignement, hauteur, nombre de boîtes des cinq liens aux mêmes largeurs | **fait** : 5 liens `underline`, une boîte chacun, 46 à 49 px ; « Règles professionnelles » sur deux lignes propres ; captures 1440 et 390 |

Le diff de la révision se limite à `honoraires.astro`, `mentions.astro` et une règle de `site.css` : aucune régression vue. Mouvement réduit et clavier non remesurés au-delà de QA-revue3 (aucun script modifié).

## Déontologie
Grep du § 9 sur `dist/` : « garantie(s) » (locative, décennale), « expertise(s) » (acte de procédure), « succès » (honoraire complémentaire), « gagner du temps » (phrase du cabinet), « à titre d'exemple » (barème). Aucun avis, chiffre d'activité, superlatif, « spécialiste », cas client ni cliché. Formulaire avec mise en garde au-dessus du bouton, page Mentions présente, mention KYW, un logo KYW et `noindex` sur les 7 pages. **Aucun F0.**

## Findings

### F3 (hérités, hors périmètre de la révision ciblée, ne bloquent pas)
3. `src/pages/honoraires.astro:35` : « Chaque pourcentage s'applique à la tranche indiquée » voisine un maximum cumulé publié de 4.050 € à 30.000 €, alors que 600 € + 15 % de 27.000 € font 4.650 €. Erreur de la source (voir REVISION-1.md) : **à confirmer avec le cabinet avant envoi**, sans corriger les montants.
4. `src/data/site.ts:54` : « Familles recomposées / Les questions propres aux familles recomposées » est tautologique.
5. `src/pages/index.astro:23` : « Votre dossier reste le vôtre. » est un slogan absent des sources.
6. `src/pages/mentions.astro:25` : « Cette maquette n'envoie ni n'enregistre rien » est une étiquette maquette hors pied. Écrire « Le formulaire n'enregistre rien : il ouvre votre logiciel de messagerie. »
7. Honoraires : 6 220 px à 1440 et 7 006 px à 390, sans sommaire ; quatre ancres en tête aideraient.

## Ce qui est bien (à ne pas casser)
1. Le plan de bornage, lisible et cliquable, propre à ce cabinet, repris sur la 404.
2. Premier écran mobile complet : nom, barreau, adresse, deux actions.
3. Socle propre : axe, débordement, console, formulaire `mailto:` avec mise en garde.

## Preuves et limites
- `QA-revue3.md` et planches accueil et Matières (postérieures au `dist/`). Sa « 404 » est la réponse brute du serveur : la violation de contraste annoncée n'existe pas sur `404.html` (axe 0). Ses WARN sitemap et robots sont sans objet (`sitemap-index.xml` présent).
- Mesures propres : `.logs/rv3-boudry-aww-m1.log` à `m3.log`, `.logs/rv3-boudry-aww-skip.log`.
- « Aller au contenu » visible au milieu de certaines captures pleine page : artefact de capture (en fenêtre, le lien est entièrement hors écran avant et après défilement, de 320 à 3440 px).
- Liens externes (avocats.be, barreau de Namur, OpenStreetMap, KYN) non testés.
