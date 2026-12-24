# Revue awwwards · Yvon Brion · passe 2

Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site : chez cet avocat, rien ne se fait sans votre accord, et des cases paraphées le montrent.

Scores /10 :
- Design : 7,5. Grande grotesque, un seul bleu, aucun cliché du métier ; les cases ne servent plus qu'à l'accord (planches accueil, matières).
- Usabilité : 8. Les 10 liens de matières arrivent à leur ligne à 1440 et 390 px, téléphone visible dès le premier écran.
- Créativité : 7. Le fil de cases du hero et la transition paraphée portent l'idée (`d-90-transition-a/b`).
- Contenu : 8. Faits sourcés, crédit photo exact, aucune prestation ajoutée.
- Technique : 8. 0 erreur console, 0 lien interne mort (21), 0 débordement (6 pages × 320, 390, 768, 1440) ; LCP mobile 2,14 s, CLS ≤ 0,003 (QA).

Comptes : F0 = 0, F1 = 0, F2 = 0, F3 = 8.

Contrôles faits : QA-revue2 et ses 3 planches (captures postérieures au dist, lui-même postérieur à la révision), grep déontologie § 9 (2 occurrences, `3%` et `63%` de l'URL Google Maps, faux positifs), texte des 6 pages du dist relu, axe-core 6 pages × 390 et 1440, clics réels sur les 10 ancres avec retour et avance, Tab sans défilement, sans JS (390, 320), mouvement réduit (aucun texte caché), menu mobile (320, 390), mention et noindex sur les 6 pages.

La « 404 » de QA-revue2 est la 404 racine servie par `serve.mjs`, pas celle du site : son contraste `serious` n'est pas un défaut de la variante. La vraie `404.html` du site n'a que la violation F3-1.

## Corrections annoncées par REVISION-1

| id | état | preuve |
|---|---|---|
| F0-1 | vérifié | « Source : site du cabinet, auteur non précisé. » sur l'accueil et les Mentions, plus aucun « photo : cabinet » |
| F0-2 | vérifié | famille : paragraphe seul, ni « Médiation familiale » ni « Conflits entre parents » |
| F1-1 | vérifié | 10 liens × 2 largeurs : cible à 16 px du haut, ligne visée en bleu (`brion-aw-planche-a`) ; retour et avance gardent la position |
| F1-2 | vérifié | Tab sans défilement : les 10 liens de matières sont atteints et visibles |
| F1-3 | vérifié | situations en liste à filet, sans case |
| F2-1 | vérifié | flèches dans l'index, case du pied cochée, plus de trait clignotant |
| F2-2 | vérifié | « Page introuvable » et phrase claire, deux actions |
| F2-3 | vérifié | « sauf de rares exceptions » présent ; « Un cabinet à taille humaine, proche de ses clients et de leurs besoins. » |
| F2-4 | vérifié, un reste | texte de page et pied du site ≥ 17 px ; reste le sous-titre d'en-tête (F3-5) |
| F2-5 | vérifié | aucune cible du site sous 44 px (seul le lien KYW du composant partagé fait 24 px) |
| F2-6 | vérifié | sans JS à 390 et 320 px : Matières, Le cabinet, Rendez-vous visibles (44 px), bouton Menu masqué |

## Findings

### F3

- **F3-1** (reste de la passe 1) : axe `landmark-no-duplicate-contentinfo` (modéré) sur les 6 pages (`footer.pied` et pied KYW). Passer `footer.pied` en `div`.
- **F3-2** (reste) : à 320 px le bouton « Menu » passe sous le nom (`brion-aw-home-320`).
- **F3-3** (reste) : Mentions et Le cabinet, le lien des règles professionnelles pointe la racine `https://avocats.be/` ; lier la page du code après vérification de son adresse.
- **F3-4** (reste) : `cabinet.astro`, « s'articulent, envers vous comme envers les tiers, autour de trois principes » ; la source dit « Les rapports des avocats avec les tiers s'articulent autour de trois principes fondamentaux » (`deontologie.txt:24`).
- **F3-5** : sous-titre d'en-tête « avocat à Namur » à 14 px sur toutes les pages (mesure `getComputedStyle`) ; le passer à `--t-body` ou l'accepter comme signature.
- **F3-6** (effet de F2-5) : Mentions à 390 px, le `min-height: 44px` des `.lien` placés dans une phrase écarte les lignes (« GSM : » / « 0475/28.62.78 », « consultable sur » / « avocats.be », `brion-aw-planche-b`). Mettre chaque coordonnée sur sa ligne, ou garder les liens en ligne avec `padding-block` sans hauteur minimale.
- **F3-7** : `/matieres/`, « Prendre rendez-vous à ce sujet » ouvre la page générale, champ « Objet de votre demande » vide. Écrire « Prendre rendez-vous », ou préremplir le nom de la matière.
- **F3-8** : après retour arrière sur l'accueil, la position dérive de 20 px (1440) à 37 px (390) par aller-retour. Sans gêne.

## À signaler à Benito (pas un défaut du site)
- Adresse : le site affiche celle de la BCE (Chaussée de Charleroi 63/002), le site actuel du cabinet en donne une autre. À confirmer avant tout envoi au cabinet.
- Photo de Namur : auteur et licence inconnus, à vérifier avant une mise en ligne réelle.

## Ce qui est bien (à ne pas casser)
1. Le hero « Les décisions se prennent avec vous. » face aux trois engagements sourcés, deux actions claires.
2. L'arrivée sur la matière visée, ligne soulignée, avec le téléphone juste dessous pour les sept autres matières.
3. Aucun chiffre, avis, « spécialiste » ni tarif ; formulaire `mailto` avec mise en garde au-dessus du bouton.
