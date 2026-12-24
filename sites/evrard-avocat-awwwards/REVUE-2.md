# Revue awwwards · Avocats Evrard · passe 2

Verdict : A_CORRIGER (F0 : 0, F1 : 1, F2 : 0, F3 : 5)

Lecture en une ligne de l'idée du site : la ligne de la route sépare deux publics (poursuivi ou victime) et mène à la matière puis à l'appel.

Scores /10 :
- Design : 7. Titres Overpass, deux voies sombres et plaques bleues cohérents ; l'aplat « OE » reste très grand (planche Le cabinet, 1440 et 390).
- Usabilité : 6. Les 12 liens de l'accueil arrivent sur la matière, mais les trois boutons de groupe de Matières ne font rien sur des écrans de bureau courants (F1-1).
- Créativité : 7. La ligne discontinue, les bornes du dossier et « Sortie de route » sont propres au métier, sans cliché.
- Contenu : 8. Aucun fait hors dossier trouvé sur les 7 pages ; droit énoncé avec ses conditions ; grep déontologie sans occurrence fautive.
- Technique : 8. 7 pages × 5 largeurs (320 à 1440) : 0 erreur console, 0 violation axe, 0 débordement ; LCP mobile ralenti 1892 ms, CLS 0,002.

Vérifications : QA-revue2.md et ses planches, plus des scripts ciblés sur les 7 pages (`.logs/ev-r2-*.log`), animations actives et réduites.

## Corrections annoncées par REVISION-1.md

| id | état | preuve |
|---|---|---|
| F0-1 droit des usagers faibles, accident mortel | tenu | texte de Matières : « Lorsqu'un véhicule automoteur soumis à l'obligation d'assurance… », « Selon les circonstances de l'accident… » |
| F0-2 convocation | tenu | titre informatif, texte neutre, lien vers la matière, aucun bouton d'appel |
| F1-3 ancres depuis l'accueil et retour | tenu | 12 liens à 1440 et 390 (et 1440 en mouvement réduit) : cible à 0 px, retour à 0 px d'écart ; 390 en mouvement réduit non mesuré |
| F1-4 crédit photo | tenu | « Photos : » absent du texte des 7 pages |
| F1-5 rue de Londres | tenu | plus aucune image sur l'accueil |
| F1-6, F1-7, F1-8 textes | tenu | nouvelles phrases présentes, anciennes absentes |
| F2-9 images au téléphone | tenu | fichiers 1280 px pour des boîtes 390×156 et 358×215 à DPR 3 : 1,09 et 1,19 |
| F2-10 lien de déontologie | tenu | https://avocats.be/fr/deontologie |
| F2-11 rideau | tenu | rideau visible jusqu'à 672 ms (1440), 654 ms (390) |
| F2-12 adresses répétées | tenu | pied compact sur accueil, Le cabinet, Rendez-vous |
| F2-13 deux `contentinfo` | tenu | 1 `<footer>` par page, 0 violation axe |

## Findings

### F0
Aucun.

### F1 (majeur)

**F1-1 · bug, boutons de groupe de Matières** · `src/pages/matieres.astro:17`, `src/engine/scroll.ts:22`
- Animations actives, clic sur « Vous êtes poursuivi », « Vous êtes victime », « Vous attendez un paiement » : l'URL prend l'ancre mais la page ne bouge pas (`scrollY=0`).
- Mesures : 1280×720 : 6 échecs sur 6 ; 1366×768 : 4 sur 6 (victime, paiement) ; 1920×1080 : 2 sur 6 (victime) ; 1440×900 : 2 sur 6 (poursuivi). À 390 et en mouvement réduit (1440) : 0 échec. Entrée au clavier et arrivée par le menu : même échec à 1280.
- Le défilement natif, la molette et le chargement direct de `/matieres/#victime` fonctionnent.
- Cause probable : `anchors: true` de Lenis et le `ClientRouter` d'Astro traitent le même clic. Essai fait dans le navigateur : avec `data-astro-reload` sur les trois liens, « victime » à 1280 arrive bien (y=1779).
- Correction : ajouter `data-astro-reload` à ces liens, puis mesurer les trois boutons à 1280×720, 1366×768, 1440×900, 1920×1080 et 390, et vérifier qu'il n'y a pas de rechargement visible. Le lien d'évitement (`Base.astro:57`, `href="#main"`) est à essayer au clavier après défilement (non mesuré).

### F2
Aucun.

### F3 (finitions, aucune ne bloque)

- **F3-2** `rendez-vous`, 390 : lien du portable de 132×26 px (le § 8 de la déontologie vise 44 px). Ancien F3-14.
- **F3-3** Le cabinet : « Lire le dossier avant de recevoir. » reste obscur ; proposer « Nous lisons votre dossier avant de vous recevoir. » Ancien F3-15.
- **F3-4** Accueil : le tiret jaune au bout des lignes de matière se lit comme « replier » ; préférer une flèche. Ancien F3-16.
- **F3-5** Le cabinet : l'aplat « OE » ressemble à une image manquante ; le réduire. Ancien F3-17.
- **F3-6** La phrase « Nous représentons nos clients devant les tribunaux… » est recopiée à l'identique sur l'accueil et Le cabinet ; les horaires sont donnés deux fois sur Rendez-vous.

Ancien F3-18 (contraste de la 404) : sans objet pour ce site. La page mesurée par QA (lien « la page d'accueil ») correspond à `dist/404.html`, à la racine ; la 404 du cabinet n'a aucune violation axe.

## Ce qui est bien
1. L'entrée « poursuivi / victime » : au premier écran à 390, titre, téléphone, rendez-vous et les deux adresses.
2. Déontologie tenue : aucun avis, chiffre de résultat ni montant ; titre de spécialiste conforme au dossier ; formulaire `mailto:` avec la mise en garde ; mention, logo KYW et `noindex` sur les 7 pages.
3. Solidité : 0 lien mort, menu mobile (Échap rend le focus au bouton), lien d'évitement en premier, retour arrière à la bonne position.

## Non mesuré
FPS non remesurés (QA : 60). Liens externes (OpenStreetMap, avocats.be, kyngroup.be) non appelés.
