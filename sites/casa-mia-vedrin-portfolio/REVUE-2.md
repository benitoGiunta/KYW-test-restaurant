# Revue portfolio · Casa Mia (Vedrin) · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : pizzeria de village en guinguette ludique (crème, corail, bleu-gris, pictos au trait), titre serif « La pizza, en famille » et table de photos inclinées à déplacer ; inchangé depuis la passe 1.

Scores /10
- Design 7 : palette et hiérarchie tenues sur les 7 pages (planches d-/m-, pages Réserver, Traiteur, Sur place relues à 1440 et 390 px) ; héros sans photo et « À table ! » rogné au pied de page restent (F3 non traités).
- Usabilité 8 : 0 cible < 24 px sur 7 pages x 3 largeurs (1440, 390, 320), nav basse mobile, CTA « Appeler le +32 81 21 50 22 » sur Réserver et Traiteur.
- Créativité 8 : table de photos manipulable et légendes issues des `sujet` du dossier ; non modifiée.
- Contenu 8 (6 en passe 1) : plus aucun jargon de production dans le texte visible ; faits conformes à `donnees.json` (horaires dont vendredi midi, téléphone, adresse, tiramisu, Boucherie Originelle, paiements).
- Technique 8 : 0 erreur console, 0 réponse >= 400, 0 débordement (scrollWidth = fenêtre sur 21 cas), 0 violation axe serious/critical sur 21 cas à 4 positions de défilement, 189 liens internes résolus sur dist, 0 mort ; LCP mobile 2140 ms, CLS 0,006 (QA-revue2).

## Vérification des corrections annoncées (REVISION-1)
- **C-1 (F1) jargon : CONFIRMÉ.** Extraction du texte de `dist` (accueil, réservation, traiteur, sur-place, histoire) : 0 occurrence de « dossier », « la-carte.be », « documenté », « signalé ». Réservation : « Pour réserver, appelez la maison au +32 81 21 50 22. » ; Traiteur : « … appelez la maison au … » ; méta description du traiteur sans « à confirmer ». Bandeaux retirés sur traiteur et sur-place (captures rev2casa-traiteur-d/m, rev2casa-sur-place-d/m). Restent deux étiquettes discrètes « jours à confirmer » (terrasse, page Réserver et accueil) et « Carte du 10 octobre 2023 : prix et plats à confirmer » : voulues par la passe 1, honnêtes, sans citer la source.
- **C-2 (F2) vendredi midi : CONFIRMÉ.** Bandeau « Du mercredi au dimanche soir, et le vendredi midi » (original et copie), méta de l'accueil, de la réservation (« le vendredi midi aussi ») ; conforme à `donnees.json` (vendredi 12:00-13:30).
- **C-3 (F2) bandeau dupliqué : CONFIRMÉ (aucun changement requis).** La copie `marquee__groupe` porte `aria-hidden="true"` dans le dist.
- **C-4 (F2) contrastes : CONFIRMÉ.** axe `color-contrast` : 0 violation à 4 positions de défilement après 1,8 s de repos, 7 pages x 3 largeurs ; calcul : corail-ink #b8321e sur lin #efe8da 4,9:1, sur blanc 5,9:1, ink sur corail 4,8:1, lin sur canard 9,6:1. Les 18 à 21 « incomplete » restants sont des textes sur fonds mouvants non décidables par axe, sans violation.
- F3 (C-5 à C-8) : non traités, conformément à la liste (voir ci-dessous).

Conditions PUBLIABLE : build OK (QA-revue2 : 7 pages), 0 erreur console, 0 lien mort, 0 fait faux, 0 invention non marquée, 0 débordement, 0 axe critique, mention « Maquette KYW, certaines données sont illustratives », logo KYW (1 par page) et `noindex, nofollow` présents sur les 7 pages (dont `404.html`, titre « Page introuvable | Casa Mia »).

## Findings
Aucun F0, aucun F1.

### F2 mineur
- **N-1 · axe moderate sur toutes les pages** : `landmark-no-duplicate-contentinfo` (pied du site `.footer` + pied de `kyw-footer`, 2 `<footer>`) et `region` (`.marquee` hors landmark). Preuve : script axe complet, 21 cas, mêmes 2 règles partout. Non bloquant (pas critique) ; correction : faire du bandeau un `<aside aria-label="État du restaurant">` ou le placer dans le `header`, et passer le pied du site en `<div>`/section sans rôle contentinfo.

### F3 finition (reprises de la passe 1, toujours ouvertes)
- **C-5** « À table ! » rogné par le bandeau KYW en bas de toutes les pages (d-07-scroll accueil, d-07 carte, m-06). Ajouter `padding-bottom` au pied.
- **C-6** Section Avis : 4 cartes à 5 étoiles identiques (« Exemple d'avis », étoiles en rouge visibles sur m-03 de l'accueil) et cartes sous la nav basse sur mobile ; retirer les étoiles.
- **C-7** Typographie : 0 U+00A0 dans les textes du dist (« mot : mot », « 8 € »), 11 apostrophes droites restantes (« d'antipasti », « Ce qu'on », « d'accueil ») mêlées aux courbes. Sur la page Réserver à 390 px, « 12:00 à 13:30, 18:00 à / 22:00 » se coupe sur deux lignes (rev2casa-reservation-m-2) : `white-space: nowrap` ou U+00A0 dans les plages horaires.
- **C-8** Héros desktop et mobile sans photo (d-01-hero, m-01-hero).
- **N-2** « depuis plus de douze ans » (histoire, méta, accueil mobile m-05) : date relative recopiée du dossier, vieillira ; à garder entre guillemets avec source ou à neutraliser (« depuis plus de douze ans » est cité par la-carte.be 2026).
- **N-3** `404.html` : l'URL canonique pointe vers `/casa-mia-vedrin/portfolio/404/` (page noindex, sans effet).

## Preuves de contrôle (cette passe)
- Fraîcheur : `src/` 16:29:28, `dist/` 16:29:45, QA-revue2 et captures 16:30 : captures réutilisées (postérieures au build).
- Script maison via `scripts/q.sh` (`.logs/rev2casa-mesure.log`) : 7 pages dont `404.html` réel x 1440/390/320, axe-core de `node_modules` complet à 4 positions, console, réponses HTTP, débordement des éléments de `main`, cibles < 24 px, h1 unique, `lang="fr"`, noindex, mention, logo, JSON-LD. À 390 et 320 px l'accueil signale 22 éléments à droite de la fenêtre : ce sont les tirages du rail « table » (conteneur à défilement voulu), `scrollWidth` = largeur de fenêtre.
- Planches lues : `home`, `casa-mia-vedrin-item` (carte), `404` du QA ; la « 404 » de QA est la page racine générique du serveur (voir leçons), le vrai `404.html` est mesuré à part (0 débordement, 0 cible < 24 px, 0 erreur). Planches desktop et mobile maison des pages Réserver, Traiteur, Sur place : `/tmp/claude-0/s/327062855146/scratchpad/rev2casa-planche-d.png` et `rev2casa-planche-m.png`.
- Serveur : port 4871, PID 1750, arrêté par `kill`.

## Ce qui est bien (à ne pas casser)
1. La table de photos manipulable et ses légendes fidèles aux `sujet` du dossier.
2. Carte complète et exacte (150 lignes, pastilles de prix, note honnête sur la carte d'octobre 2023).
3. Réécriture client des pages Réserver et Traiteur : phrases courtes, un seul CTA téléphone, sans jargon ; mobile pensé (nav basse, boutons pleine largeur, 0 débordement jusqu'à 320 px).
