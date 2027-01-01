# Revue raw-skills · De Vous à Nous · passe 3

Verdict : **PUBLIABLE** (0 F0 · 0 F1 · 1 F2 · 10 F3). À faire avant diffusion du lien : F2-1 (image de partage périmée).

Idée du site : la couverture noire et or du menu devient un cartouche posé de biais sur les photos des plats et de la maison ; la maison se raconte par sa carte.

## Scores /10

- **Design : 7,5.** La laque est de nouveau noire, l'or ressort ; restent l'alignement de la galerie et le titre « Desserts et fromages » sur trois lignes.
- **Usabilité : 8.** Aucun débordement de 320 à 1920 sur 5 pages, aucun lien interne mort, premier Tab sur « Aller au contenu ».
- **Créativité : 7,5.** L'objet « couverture » se lit de nouveau comme la carte noire photographiée sur La maison.
- **Contenu : 8,5.** « Véranda » retiré ; texte et carte inchangés depuis la passe 2 (conformes au dossier).
- **Technique : 8,5.** Build OK, 0 erreur console, 0 requête en échec, CLS 0, LCP mobile 920 à 948 ms (QA).

## Corrections de REVISION-2 vérifiées (3 sur 3 confirmées)

| id | annonce | constat passe 3 |
|---|---|---|
| F1-1 | grain `.5` vers `.06` | 190 textes de `.laque` et `.pied` (5 pages, 1440 et 390), contraste sur pixels : 0 sous 4,5:1 ; minimum médian 6,82:1 (or « Réserver par téléphone »), prix des bulles 7,21:1 ; fond mesuré (25 à 30, 27 à 32, 27 à 32) |
| F2-1 | `scroll-padding-inline` sur `.enfilade` | `scrollLeft` = 0 au chargement à 390, 768, 1024, 1440, 1920 ; première photo à x = 20, 38, 51, 72, 72 |
| F2-2 | « Salle et terrasse » | aucun texte visible ne contient « véranda » (seuls les noms de fichiers d'image de `maison/index.html`) |

## Findings

### F2

**F2-1 · L'image de partage montre l'ancienne version** (`sites/de-vous-a-nous-raw-skills/public/og.png`, citée par `og:image` des pages)
- Preuve : `og.png` date de 21:11, avant les révisions 1 et 2. Pixels du fond (79, 81, 81) et (81, 82, 82), soit la laque grise corrigée depuis ; titre sur quatre lignes et étiquette verticale « Restaurant · De Vous à Nous » de l'ancienne mise en page.
- Correction : recapturer l'accueil actuel en 1200 × 630 (après la fin de l'entrée animée), remplacer `public/og.png`, rebuild.

### F3

- **F3-1** axe `landmark-no-duplicate-contentinfo` (modéré) sur les 5 pages à toutes les largeurs (`.pied` + `kyw-footer`) : faire de `.pied` un `div`.
- **F3-2** JSON-LD sans `openingHoursSpecification` ; réservation RestoBookings et carte des vins absentes : à confirmer avec le client.
- **F3-3** Carte à 1440 : « DESSERTS / ET / FROMAGES » sur trois lignes (planche carte du QA, `d-04`, `d-05`).
- **F3-4** Galerie de la maison sans boutons précédent/suivant (0 bouton) : à 1440, la troisième photo est coupée et les autres hors champ.
- **F3-5** « Une maison de chef depuis 2005 » : la source date l'installation du chef. Proposer « Un chef à Montigny depuis 2005 ».
- **F3-6** Accueil à 320, 390 et 768 : « RESTAURANT » flotte seul entre le cartouche et le bouton (`src/pages/index.astro`, `fil="Restaurant"`).
- **F3-8** Espaces sécables avant « € » (8 sur l'accueil, 24 sur la carte) et quelques « : » : U+00A0.
- **F3-9** La phrase « Les produits frais … Des changements peuvent survenir … » reste presque identique sur l'accueil et La maison.
- **F3-10** (nouveau, signalé par la révision) Galerie non alignée sur son titre (`src/styles/site.css:221-222`) : titre à x = 152 contre photos à x = 72 à 1440, x = 392 contre 72 à 1920. Correction : `padding-inline` et `scroll-padding-inline` à `max(var(--g), (100% - 1280px) / 2)`.
- **F3-11** Accueil à 1024 et 1440 : l'étiquette « Menu Dégustation dès 45 € » est à cheval sur le bord de la photo (lisible, fond plein). La ramener dans la colonne noire ou la passer sous le bouton.

Abandonné : F3-7 de la passe 2 (index de la carte resté sur « Bulles » après la touche Début) : « 01 Menu » actif à 390 et 1440, non reproduit.

## Ce qui est bien (à ne pas casser)

1. Le grain à 0,06 : noir franc, or lisible partout.
2. Carte, prix, adresse, téléphone et jours d'ouverture conformes ; mention, logo KYW et `noindex` sur les 5 pages.
3. Responsive solide, mouvement réduit sans élément caché (4 pages à 390), pages lisibles sans JavaScript (accueil, carte, maison, infos à 390, après l'entrée CSS).

## Preuves et hypothèses

- QA : `QA-revue3.md` et planches `.shots-de-vous-a-nous-raw-skills-revue3/{home,de-vous-a-nous-item}/planche.png`, captures postérieures au dist (21:41).
- Contrôle ciblé sur `dist/` servi en local (5 pages, 11 largeurs de 320 à 1920, axe complet) : `.logs/dvan-r3-{check,d,cr,f}.log` ; captures dans `/tmp/claude-0/s/503090168505/scratchpad/dvan-r3/caps/`.
- Signalés par le QA et non retenus : violation de contraste de la 404 (404 générique de la racine, hors préfixe du site), lien d'évitement « non premier » (premier Tab vérifié), robots.txt et sitemap « absents » (présents dans le dist).
- LCP et CLS repris du QA, non remesurés.
- Hypothèse : PUBLIABLE car tous les critères du prompt sont remplis ; F2-1 ne se voit que dans les aperçus de lien.
