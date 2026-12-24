# Revue portfolio · Heger Association · passe 3

Verdict : PUBLIABLE (0 F0, 0 F1, 1 F2, 11 F3)

Lecture en une ligne de l'idée du site : un cabinet namurois qui montre ses matières puis son barème dégressif en cinq disques, repris jusqu'à la phrase à compléter.

Scores /10 :
- Design 7,5 : `h1` dominant, barème lisible, titre replacé au-dessus du champ ; le disque « 6 % » reste coupé par le bord.
- Usabilité 8,5 : matières, téléphone et adresse au premier écran à 390 et 1280 ; report vers `dossier/` prérempli et e-mail préparé.
- Créativité 7 : tranche repérée sur le disque et phrase à compléter propres au site.
- Contenu 8 : rattachements des avocats conformes au dossier, barème et frais identiques à `honoraires.txt`.
- Technique 9 : 19 pages à 360, 390, 768, 1024, 1280 et 1440 px sans erreur console, requête en échec, débordement ni lien interne mort (32 liens) ; axe (390 et 1280) : un seul écart modéré.

Contrôles : build OK, 19 pages (`QA-revue3.md`). Grep du § 9 : seuls « expertise(s) » et des pourcentages du barème, des frais et du CSS. noindex, mention, logo KYW, un `h1`, `lang` et JSON-LD sur les 19 pages. Mise en garde sur les formulaires. `avocats.be/deontologie` et la page vie privée du cabinet : HTTP 200. CLS 0, LCP mobile 968 ms (accueil, honoraires, `QA-revue3.md`). La « 404 » de `QA-revue3.md` est la 404 générique à la racine de `dist/` (contraste, « restaurants ») : la 404 du site (`404.html`) a été ouverte à 390 et 1280, elle est correcte.

## Corrections annoncées (REVISION-2.md)

| id | constat |
|---|---|
| F0-1 responsabilité médicale | tenu : la page ne liste que Fauconval, Bayet, van Helleputte ; les fiches Colot et Pierard n'y renvoient plus ; les cinq autres pages de matière concordent avec les matières déclarées |
| F2-1 corps 17 px | tenu : `.pesee__condition` et `.pesee__annonce` à 17 px aux 6 largeurs, accueil et honoraires |
| F2-2 taux unique | tenu : 0 `.disque__grand` / `.pesee__repere` après saisie de 200 000 € ; la tranche est cerclée sur son disque et annoncée sans total |
| F2-3 titre du barème | tenu : titre aligné avec le libellé et au-dessus du champ aux 6 largeurs, sur une ligne à partir de 768 |

## Findings

### F2 (mineur)

**F2-1 · cohérence · `src/pages/avocats/[id].astro:35`, `src/lib/texte.ts`** : sur `avocats/fauconval/`, le disque « Droit des assurances et des responsabilités » mène à « Droit de la responsabilité médicale ». Le rattachement lit le libellé complet, dont la parenthèse contient « médicale », alors que le disque l'affiche sans parenthèse. Correction : rattacher sur le libellé sans parenthèse (le disque n'a alors plus de lien, comme sur les autres fiches).

### F3 (finitions)

- **F3-1** : `avocats/van-helleputte/` affiche « Collaboratrice » seul ; le dossier demande d'écrire « avocat » (`[id].astro:21` : « Avocate collaboratrice »).
- **F3-2** : `avocats/fauconval/` répète les cinq matières (disques puis liste complète) ; doublon signalé aussi par l'audit.
- **F3-3** : disque « 6 % » coupé à droite de 768 à 1440 px (planches QA) ; son texte reste entier (bord droit mesuré : 753 px sur 768, 1325 sur 1440).
- **F3-4** : `contact/` donne deux fois adresse, téléphone et e-mail (disques puis colonnes).
- **F3-5** : espaces sécables avant « ? », « : », « ; » et dans les guillemets (ex. « Un conseil ? ») : mettre U+00A0 ou U+202F.
- **F3-6** : `404.html` reprend la méta-description de l'accueil.
- **F3-7** : `landmark-no-duplicate-contentinfo` (axe, modéré) sur les 19 pages.
- **F3-8** : `dossier/` : message, nom et téléphone obligatoires sans indication visible.
- **F3-9** (reporté de la passe 2) : pastille « Rendez-vous » sur portrait en très petit corps.
- **F3-10** (reporté, non remesuré) : portrait de van Helleputte agrandi au-delà de ses 172 px, `alt` vide sur sa fiche.
- **F3-11** (reporté, non remesuré) : Honoraires, « notamment » de la source absent de la liste des majorations.

## Ce qui est bien
1. Barème avec sa condition complète, tranche repérée sans total ni montant calculé.
2. Premier écran : `h1`, six matières, téléphone et adresse, puis la signature.
3. Formulaires honnêtes : mise en garde, « rien n'est envoyé par ce site », préremplissage de la phrase vers le dossier.
