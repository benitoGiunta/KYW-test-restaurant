# Revue awwwards · Diabolo Events (enseigne publique La Piste Mettet) · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site : un « Grand Prix de la Raclette » encre, rouge course et jaune chrono, où chaque table devient une écurie, la carte se lit en manches et les secteurs 1 à 3 rythment la lecture (inchangé depuis la passe 1, non cassé par REVISION-1).

Scores /10
- Design 8 : titres de manches enfin tenus dans leur colonne à 1024 et 1440 (`planche-carte-1440.png`, `planche-carte-1024.png`), logo du pied lisible (`pied-1440.png`) ; retiré : rail des manches caché sur mobile (F2-1).
- Usabilité 7 : CTA et réservation vers `https://lapiste-bistro.be/#inscription` intacts ; retirés : rail masqué à 390 px, liens de la page Réserver à 21-22 px (F2-2).
- Créativité 8 : concept course tenu sur 5 pages, transition « Au stand » et 404 « Hors piste » intactes.
- Contenu 8,5 : les deux phrases douteuses ont disparu du dist (0 « sera confirmé », 0 « fenêtre ») ; « au 2e étage de la tour du circuit » et « Espace Diabolo en 2020 » sont dans `dossier.md`.
- Technique 8 : build du dist (13:25) postérieur à `src/` (13:22) et aux captures QA (13:31) ; 0 erreur console, 0 requête en échec, 0 violation axe sur 5 pages x 4 largeurs, 0 débordement de page ; CLS 0, LCP mobile CPU x4 + 4G lente 996 ms (accueil) et 2040-2048 ms (carte), identiques sur 2 passes.

Méthode : QA-revue2.md réutilisé (3 pages seulement) ; mesures maison sur 5 pages (accueil, carte, histoire, réservation, `404.html`) x 390/768/1024/1440 : axe-core complet, console, requêtes, débordement, cibles, tailles de texte, balises ; `Range` contre la boîte de chaque h1-h3 à 390/768/1024/1280/1440/1536/1920 sur 4 pages ; contraste canvas 1x1 du bandeau ; `elementFromPoint` sur le rail ; planches de fenêtres après défilement par pas de 300 px (`.shots-diabolo-events-awwwards-revue2/relect2/`). Faux positifs QA ignorés : « pas de robots/sitemap » (WARN sous base), « skipLinkFirst: non », « 404 » brute.

## Vérification des corrections annoncées (REVISION-1)
| id | verdict | preuve |
|---|---|---|
| F1-1 titres de manches | OK | 0 écart `Range` > boîte (+2 px) sur 7 largeurs x 4 pages ; 0 chevauchement titre/plats ; planches 1440 et 1024 : « LE TOUR DE CHAUFFE », « LA LIGNE D'ARRIVÉE » entiers |
| F1-2 contraste bandeau | OK | fond `rgb(200,40,26)`, ratio canvas 4,73 à 390, 768 et 1440 (`.petit` 4,73 avec opacité 0,97 en fin de reveal) ; axe : 0 violation. Marge faible (4,73 contre 4,5) mais conforme ; la revision annonçait ~5:1 |
| F2-1 double footer | OK | `footer` = 1 sur 20 cas ; axe `landmark-no-duplicate-contentinfo` et `region` : 0 |
| F2-2 logo du pied | OK | pastille crème, 112 x 46 px (fichier 224 px), lisible à 390 et 1440 (`pied-1440.png`, `planche-390.png`) |
| F2-3 phrase interne | OK | 0 occurrence de « sera confirmé » dans le dist |
| F2-4 « fenêtres » | OK | 0 occurrence ; « 2e étage de la tour du circuit » présent (index, 2 occurrences) |
| F2-5 texte 12 px | OK | `--t-xs` 0,875 rem ; seuls restent 2 nœuds à 12 px dans le composant KYW (`kyw-footer__note`, « Réalisé par »), paquet non modifiable |

## Findings (triés par gravité)
F0 : aucun. Build OK, mention « Maquette KYW, certaines données sont illustratives », logo KYW (1 par page), `noindex`, `lang="fr"`, 1 h1, 1 JSON-LD sur les 5 pages ; titres uniques ; 0 invention nouvelle (diff de la révision limité à 2 phrases).
F1 : aucun.

F2-1 · Rail des manches de la carte caché derrière l'en-tête à 390 px (nouveau, non vu en passe 1)
- Fichier : `src/styles/site.css:108` (`.carte-nav { position: sticky; top: 3.4rem }`).
- Preuve : à 390 px l'en-tête sticky fait 90 px (logo + navigation sur 2 lignes) mais le rail colle à `top: 54 px` ; après défilement `elementFromPoint` au centre du rail renvoie `lien-nav` (en-tête), `inNav: false` ; à 768 et 1440 (en-tête 64 px) `inNav: true`. La planche `planche-390.png` ne montre aucun rail sur les 3 fenêtres de la carte. Les 6 raccourcis de manches sont donc inutilisables sur mobile.
- Correction : `top` = hauteur réelle de l'en-tête (variable `--h-entete`, 90 px sous 40 rem, 64 px au-delà) ; remesurer `elementFromPoint` à 390 et 768.

F2-2 · Cibles de 21-22 px de haut sur la page Réserver (ex-F3-1, non traité)
- Fichier : `src/pages/reservation.astro:28`.
- Preuve : « Ouvrir le plan » 100 x 21, « Site de La Piste » 112 x 21, « Instagram » 75 x 21 à 390 ; + e-mail 170 x 21 à 768 ; 175 x 22, 108 x 22, 121 x 22, 80 x 22 à 1024 et 1440 : sous le minimum de 24 px (WCAG 2.5.8) à toutes les largeurs.
- Correction : `padding-block: .4rem` sur ces `.lien` (comme `.lien-nav`).

F3-1 · `aria-label` sur un `<span>` sans rôle (`index.astro:15`, `.hero__dates`) : axe « à vérifier » `aria-prohibited-attr` encore présent sur l'accueil (2 cas sur 4 largeurs). Correction : `role="text"` ou `sr-only`.
F3-2 · Vide de ~200 px sous la liste de la carte sur l'accueil desktop avant « Voir toute la carte » (non traité ; visible sur `d-04-scroll.png`).
F3-3 · Carte desktop : grands vides verticaux entre manches (colonne titre vide sous « LA COURSE », `planche-carte-1440.png`) ; acceptable, à resserrer en finition (`min-height` des `.manche`).
F3-4 · `og.png` en Helvetica de repli (inchangé, facultatif). F3 de la passe 1 « boutons collés à 390 px sur Réserver » non remesuré (non annoncé corrigé).

## Ce qui est bien (à ne pas casser)
1. Titres de manches et formules : colonnes 5/7, taille fluide, 0 coupure de 390 à 1920 px.
2. Fidélité des données et texte : carte, formules, horaires de saison, adresse de Mettet, réservation vers le vrai formulaire du client ; plus aucune note interne visible.
3. Technique : 0 violation axe, CLS 0, LCP mobile 1,0 s (accueil), reduced-motion sans texte masqué (0 nœud à opacité 0), un seul pied de page (landmarks propres).

## Mesures de contrôle
Findings : F0 0, F1 0, F2 2, F3 4. Liens internes servis en 200 (carte vérifiée, pages mesurées sans 404 ni requête en échec) ; liens externes non testés (réseau). Serveur du relecteur sur le port 4871 arrêté (PID 28162).
