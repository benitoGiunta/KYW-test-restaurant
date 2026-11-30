# Revue legacy · La Dolce Vita (Boninne) · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : one-page sombre, noir et ambre, titre en fines capitales sur trois lignes et index de la carte (rubrique + prix « dès ») dans le hero, carte complète en lignes à filet, histoire, horaires et formulaire, avec une barre fixe de réservation par téléphone qui apparaît après le hero.

Méthode : dist (21:44) postérieur à `src/` (`find -newer` vide) et captures de `QA-revue2.md` (21:48) postérieures au dist, donc réutilisées (planche `home/planche.png`, `d-01-hero.png`). QA limité à l'accueil et à une « 404 » brute (réponse de serve.mjs, sans valeur). Mesures propres sur le port 4761 : axe-core complet (accueil et vrai `404.html` à 1440, 1024, 390, 320 px), position du hero sur 6 fenêtres, débordement à 320/360/390, nom et logo de l'en-tête sur 10 largeurs, JSON-LD parsé, grep du texte servi, 10 liens internes (0 mort), reduced-motion, CLS/LCP sous CDP (CPU x4, 200 ko/s, 2 passes), formulaire à 320 px. Journaux : `.logs/relsite2-pdb-*`.

Scores /10
- Design 7,5 : hero désormais tenu à l'écran (titre sur 3 lignes, `d-01-hero.png`), identité noir/ambre cohérente ; l'en-tête reste faible sous 1200 px (logo en tache).
- Usabilité 8 : boutons du hero au-dessus du pli (615 px à 1280x720, bar à 659), aucun bouton débordant à 320 px (bord droit 304), menu et barre fixe corrects.
- Créativité 6,5 : l'index-prix du hero reste la seule vraie idée, le reste est une pile de sections classique.
- Contenu 7 : « dès 0,00 € » disparu (9 rubriques : 11,50 / 18,00 / 16,50 / 17,00 / 25,00 / 17,50 / 1,50 / 3,50 / 4,00), ancienneté neutralisée ; reste une phrase d'aide non sourcée et du texte client générique.
- Technique 8 : CLS 0, LCP mobile 788 et 808 ms (2 passes bridées), 0 erreur console, 0 requête en échec, 0 débordement, axe : 1 violation moderate seulement, JSON-LD présent.

## Vérification de REVISION-1 (7 corrections annoncées)
| Finding | Verdict | Preuve |
|---|---|---|
| F1-1 hero trop haut | corrigé | bas des boutons 615 (1280x720), 639 (1366x768), 813 (1440x900), 903 (1920x1080), tous au-dessus de la barre fixe (659, 707, 839, 1019) ; h1 sur 3 lignes ; mobile 390x844 et 360x640 : boutons à 549 et 602 px, barre `visibility: hidden` au chargement (elle n'apparaît qu'après les actions) |
| F1-2 « dès 0,00 € » | corrigé | texte servi : aucun « dès 0,00 », « dès 1,50 € » pour Enfants/suppléments, cohérent avec `donnees.json` (5 prix de 1,50 à 14 €) |
| F2-1 bouton à 320 px | corrigé | `getBoundingClientRect` des 7 `.btn` : bord droit max 304 px à 320, 344 à 360, 374 à 390 ; aucun élément hors fenêtre ; « Envoyer le message » 264 px à 320 (`m320-form.png`) |
| F2-2 JSON-LD | corrigé | 1 bloc `Restaurant` valide : nom, `+3281211113`, Route d'Hannut 242, 5021 Boninne, mardi-samedi 12:00-14:00 et 18:00-22:00 (conforme à `donnees.json`), aucune note ni avis |
| F2-3 « Depuis 12 ans » | corrigé | « À Boninne depuis plus de dix ans » ; « 12 ans » absent du dist (le dossier cite 12 ans sans date : formulation prudente, acceptable) |
| F2-4 numéros 01/02/03 | corrigé | `valeurs__n` : 0 occurrence dans le dist ; capture `m-05-scroll.png` sans chiffres |
| F2-5 logo illisible | **partiel** | voir F2-1 ci-dessous : correct de 1200 px à 1920 px, inchangé en dessous |

## Findings (triés par gravité)
**F2-1 · Logo toujours illisible sous 1200 px, nom masqué** · `Nav.astro` / `page.css` (`.nav__nom` masqué sous 75 rem).
Preuve : `.nav__nom` mesure 185 x 25 px à 1280, 1440, 1920 mais 1 x 1 px à 1200, 1100, 1024, 820, 768, 390 et 320 ; le logo reste 64 x 50 px ; crops x2 `.logs/relsite2-pdb-m390-header.png` et `t1100-header.png` : « LA DOLCE VITA » du logo est une tache, aucun nom visible. Sous 60 rem (menu burger) la barre a la place (le bouton MENU occupe 80 px sur 390), la justification « garder la nav sur une ligne » ne vaut que de 60 à 75 rem.
Correction : afficher le nom en texte dès que la nav passe en burger (sous 60 rem), et de 60 à 75 rem soit réduire les liens, soit agrandir le logo à 96 px de haut ; mobile surtout (c'est l'écran principal d'un restaurant de quartier).

**F3-1 · Phrase d'aide non sourcée (non traitée, hors périmètre de REVISION-1)** · `Contact.astro:25`, visible sur `m320-form.png` : « le plus rapide reste le téléphone ». Absente du dossier ; remplacer par « Appelez le 081 21 11 13 ou écrivez-nous ici ».

**F3-2 · Texte client générique (non traité)** · « Notre passion », « cuisine généreuse » 2 fois (grep : 2 occurrences visibles, 1 « passion »). Réduire à une occurrence. « Crée ta pizza » (tutoiement) est le nom du client, à signaler seulement.

**F3-3 · Méta incomplètes (non traité)** · aucune `canonical` ni `og:image` dans le HTML ; faible enjeu en noindex.

**F3-4 · Horaires et appels répétés (non traité)** · audit : phrase « 12 h 00 à 14 h 00 18 h 00 à 22 h 00 » 5 fois ; trois appels au téléphone au-dessus du pli (nav, hero, barre fixe quand elle apparaît). Regrouper « Mardi à samedi : … » une fois.

**F3-5 · `landmark-no-duplicate-contentinfo` (moderate, non traité)** · 2 `<footer>` (pied du site et `kyw-footer`), accueil et 404, à 1440, 1024, 390, 320. Passer le pied du site en `<div>` ou fusionner.

## Non retenu (faux positifs vérifiés)
- QA « 404 : contraste serious de `.kyw-footer__note` » (4,36:1) : non reproduit ; couleur mesurée rgb(85, 100, 106) sur fond clair, ratio > 5, axe sur le vrai `404.html` à 4 largeurs : moderate seulement ; le résultat du QA vient d'un instant de reveal.
- QA « 404 : cible 128 x 20 px » et 404 brute sans h1 : réponse de serve.mjs ; le vrai `404.html` a lang, noindex et mention.
- QA « 2 textes masqués en reduced-motion » : 0 texte à opacité < 0,05 mesuré sur l'accueil à 390 px en reduced-motion.
- QA « `h-07 a "La Dolce Vita"` sans changement au survol » : lien-logo, sans enjeu.
- `grep '0,00'` « 1 occurrence » : c'est « 10,00 € » ; aucun « dès 0,00 ».

## Contrôles passés
Build OK (QA exit 0), 0 erreur console, 0 requête en échec, 0 lien mort (10 liens internes, PDF et itinéraire conformes), 0 débordement (scrollWidth = fenêtre à 1440, 1024, 390, 320 ; aucun élément hors fenêtre à 320/360/390), 0 violation axe grave ou critique, mention « Maquette KYW, certaines données sont illustratives » présente, un seul logo KYW, `noindex` sur l'accueil et le `404.html`, `lang="fr"`, avis non affichés, adresse, téléphone, horaires et Facebook conformes à `donnees.json`, formulaire honnête (« Rien n'a été envoyé »).

## Ce qui est bien (à ne pas casser)
1. L'index de carte du hero (rubrique + « dès » à filets) : désormais complet à l'écran avec les deux boutons, c'est la signature du site.
2. La carte en lignes à filet, lisible à 390 px (`m-02` à `m-04`), 86 plats exacts.
3. Performance et honnêteté : CLS 0, LCP ~0,8 s sous bridage, JSON-LD sans note inventée, formulaire qui annonce qu'il n'envoie rien.

Bilan : 0 F0, 0 F1, 1 F2, 5 F3 (les F3 n'étaient pas dans REVISION-1). Serveur arrêté (PID 8574).
