# Revue awwwards · Avocats Evrard · passe 3

Verdict : PUBLIABLE (F0 : 0, F1 : 0, F2 : 0, F3 : 8)

Lecture en une ligne de l'idée du site : la ligne de la route sépare deux publics (poursuivi ou victime) et mène à la matière puis à l'appel.

Scores /10 :
- Design : 7. Titres Overpass, deux voies sombres et plaques bleues cohérents ; l'aplat « OE » et le casque coupé à 1440 restent faibles.
- Usabilité : 8. Les trois boutons de Matières et les 12 liens de l'accueil arrivent sur leur cible à toutes les tailles mesurées.
- Créativité : 7. Ligne discontinue, deux voies et chemin du dossier propres au métier, sans cliché.
- Contenu : 8. Aucun fait hors dossier relevé ; grep déontologie sans occurrence fautive.
- Technique : 8. 7 pages à 1440, 390 et 320 : 0 erreur console, 0 violation axe, 0 débordement, 0 lien interne mort ; LCP mobile 1860 ms, CLS 0,002 (QA-revue3).

Vérifications : QA-revue3.md et ses trois planches, plus des scripts ciblés (`.logs/ev-r3*.log`). Build OK (QA, exit 0) ; aucun fichier de `src/` plus récent que le `dist/` mesuré.

## Corrections annoncées par REVISION-2.md

| annonce | état | preuve |
|---|---|---|
| F1-1 boutons de groupe de Matières | tenu | 320, 390 (avec et sans mouvement réduit), 1024, 1280, 1366, 1440 (avec et sans), 1920 ; clic et Entrée : 54/54 à 0 px, sans rechargement, 0 erreur |
| Clic pendant l'inertie de la molette | tenu | 1280×720, « victime » : 0 px |
| Lien d'évitement après défilement | tenu | `#main` à 0 px aux 9 formats ; premier Tab = « Aller au contenu » |
| 12 liens de l'accueil vers Matières | tenu | 1280, 1440, 390, 390 mouvement réduit : 12/12, retour à 5 px près au plus ; 1920 non remesuré |
| Aucun texte ni style modifié | tenu | seul `src/engine/scroll.ts` est modifié dans `src/` (`git status`) |

Non-régression du retrait de `anchors` : la molette repart de la cible après le saut (+300 px), le retour arrière et l'avance rendent la position quittée (1280 et 390), le chargement direct de `/matieres/#victime` arrive à 0 px, et menu mobile puis bouton de groupe fonctionnent.

## Findings

### F0, F1, F2
Aucun.

### F3 (finitions, aucune ne bloque)

- **F3-2** `rendez-vous`, 390 : lien du portable de 132×26 px (le § 8 de la déontologie vise 44 px). Non traité (REVUE-2).
- **F3-3** Le cabinet : « Lire le dossier avant de recevoir. » reste obscur ; proposer « Nous lisons votre dossier avant de vous recevoir. » Non traité.
- **F3-4** Accueil : le tiret jaune au bout des lignes de matière se lit comme « replier » (planche accueil, m-02) ; préférer une flèche. Non traité.
- **F3-5** Le cabinet : l'aplat « OE » ressemble à une image manquante ; le réduire. Non traité.
- **F3-6** La phrase « Nous représentons nos clients devant les tribunaux… » est identique sur l'accueil et Le cabinet ; horaires donnés deux fois sur Rendez-vous. Non traité.
- **F3-7** Matières, 1440 : le casque est coupé à mi-hauteur par le cadrage en bandeau (capture après clic sur « victime », planche d-04). Descendre `object-position` (environ `center 70%`).
- **F3-8** Matières : après un saut d'ancre, le titre du groupe touche le bord haut de la fenêtre (0 px, accent compris). Ajouter un `scroll-margin-top` d'environ 1,5 rem.
- **F3-9** Matières : le lien « contactez-nous » (droit de la famille) ne change pas au survol (`h-02` de QA-revue3).

## Hors site (pour la session mère)

- La « 404 » capturée par QA-revue3 est `dist/404.html` (index des restaurants) : ses deux remarques (contraste 4,36:1, cible de 20 px) ne concernent pas le cabinet. `dist/evrard-avocat/awwwards/404.html` : 0 violation axe.
- La correction de la révision 2 (`scroll.ts` et `dist/`) n'est pas commitée ; l'arbre partagé contient 2 fichiers en conflit d'autres travaux. À commiter avant publication.

## Ce qui est bien
1. L'entrée « poursuivi / victime » : au premier écran à 390, titre, téléphone, rendez-vous et les deux adresses.
2. Déontologie tenue : aucun avis, chiffre de résultat ni montant ; titre de spécialiste conforme au dossier ; formulaire `mailto:` avec la mise en garde ; mention, logo KYW et `noindex` sur les 7 pages.
3. Les ancres sont fiables à toutes les tailles, sans rechargement : ne pas remettre `anchors` dans Lenis.

## Non mesuré
FPS non remesurés (QA : 60). Liens externes (OpenStreetMap, avocats.be, kyngroup.be) non appelés.
