# ANTISLOP : Le D’Arville, variante awwwards (copie `-as-`)

antislop active: during (session override). Skills appliquées : antislop 4.1.4 (cœur + ui, copywriting, human, layoutmobile), frontend-design (anthropics/skills c82f95b), avoid-ai-writing-fr 1.0.0 (jurigis 1dac06d). Direction : `DESIGN.md` (reprise de `DESIGN-origine.md`).

Design Read : site vitrine de restaurant gastronomique pour couples, familles et clients de la villa, langage de signalétique de sentier, dial ENERGY 3 / RHYTHM 3 / MOTION 2.

## Ce qui a changé
1. Surtitres supprimés au-dessus des titres (accueil ×2, domaine, réservation, 404, carte) ; la date des menus de la carte passe dans la phrase d’introduction.
2. `.etiquette` : capitales espacées en Borne → italique de texte en casse normale ; seules les bornes du sentier gardent la voix de panneau (`.etiquette--borne`). Titres de bloc (pied, réservation, annexes) → `.titre-bloc` à `--t-m` (palier net, corrige `flat-type-hierarchy`).
3. Flèche `→` retirée de tous les boutons (R-08, frontend-design) ; le remplissage qui avance porte seul le verbe.
4. Tracé du sentier : rayures en `repeating-linear-gradient` → trait plein à 30 % (la partie parcourue reste en accent plein).
5. Survol des boutons : le fond prend la couleur de remplissage après le balayage (corrige un faux contraste 1:1 relevé par Impeccable sur la section voile) ; `cursor: pointer` déclaré une fois ; polices servies sous la bonne base (`/le-d-arville-as/awwwards/fonts/`, la copie chargeait celles de l’original).

## Réécriture (avoid-ai-writing-fr, mode réécriture)
Problèmes trouvés et réécrits (11 textes) :
- Trilogie nominale (P2, #25) : « Une ferme du 19e siècle, une cuisine de saison, un étang. Table ouverte… » → « Une cuisine de saison dans une ferme du 19e siècle, au bord de l’étang. Ouvert du jeudi soir au dimanche midi. »
- Méta-chaîne à point médian (frontend-design) : « Restaurant gastronomique · Wierde, Namur » → « Restaurant gastronomique à Wierde, près de Namur ».
- Métaphore vague (P1) : « Ici, le repas se suit comme une balade, d’une halte à l’autre. » supprimée ; « Un cadre contemporain dans les briques… » → « Les briques sont celles de la ferme, le cadre est contemporain : … ».
- Sujet inanimé à verbe humain (copywriting) : « Plus de 5 hectares réunissent… » → « Le domaine compte plus de 5 hectares, du restaurant à la villa d’hôtes. Autour de la ferme : une terrasse, un jardin et un point d’eau. » ; idem page domaine (« entourent la ferme »).
- Formule vague (P1) : « une carte pour choisir à votre rythme » → « Deux menus à prix fixe, servis jusqu’au 20 décembre 2026, et la carte : entrées, plats, fromages, desserts. »
- Question rhétorique (P1, #24) : « Une table pour la balade ? » → « Une table pour la balade. »
- CTA flous : « Voir la carte et le second menu » → « La carte et le menu Tendance de saison » ; « Venir y dîner » → « Réserver une table ».
- « la carte suit les saisons » → « la carte change avec les saisons » ; 404 : « Erreur 404 : cette page n’existe pas… » (surtitre fondu dans la phrase).
Second passage : aucune formule de transition, aucun Tier-1 (crucial, essentiel, au cœur de…), aucune clôture générique. Résiduel assumé : titre « Une ferme, une prairie, une villa » (trois lieux réels, pas un tic) et « Arrivée. À table. » (signature du concept).

## Delivery Gate (rapport complet)

### Bloc 1 : Hard Gate
- R-02 PASS : `grep —` vide sur `dist/le-d-arville-as/awwwards/**/*.html` et `src/` (hors commentaires de code).
- R-03 PASS : Playwright 390×844 et 1440×900 sur les 5 pages, `scrollWidth - innerWidth = 0` partout ; capture mobile : titre sur deux lignes, photo avant le texte, CTA 44 px.
- R-17 PASS : seuls nombres affichés = prix, 200 m, 5 ha, 20 ans, téléphone, dates de congés, tous sourcés dans `site.ts` (dossier).
- R-18 PASS : aucun avis ni témoignage.
- R-23 PASS : aucun nouvel asset ; favicon et OG hérités, documentés dans `DESIGN-origine.md`.
- R-24 PASS : nav = La carte, Le domaine, Réserver, toutes des pages construites (liens vérifiés dans le HTML).
- R-25 PASS : script `contrast-check.py` : sauge #A3AE9F/#141C16 7,55:1 ; #4A574C/#DEDACB 5,44:1 ; accent #FF4A1F/#141C16 5,18:1 ; encre sur accent 5,18:1 ; pierre #EEEADC/#141C16 14,4:1 ; accent pierre #B32A0B/#DEDACB 4,61:1 ; texte du domaine sur voile sombre à 88 %.
- R-26 PASS : chaque bouton est un lien réel (pages, `tel:`, `mailto:`, réservation en ligne du client) ; le formulaire ouvre un e-mail (`mailto`, libellé « Ouvrir mon e-mail »).
- R-27 PASS (sans objet) : aucune vue de données chargée ; la 404 est l’état d’erreur de navigation.
- R-28 PASS : pas de FAQ.
- R-32 PASS : `:focus-visible` anneau accent 2 px (`engine.css:33`), noir sur la section voile ; skip link ; menu mobile : Échap ferme et rend le focus (mesuré : `aria-expanded` true puis false).
- R-33 PASS : modifications faites dans les sources ; le script Python de session n’a servi qu’à remplacer du texte dans les fichiers source, pas à patcher du CSS construit.
- R-34 PASS (sans objet) : un seul thème, pas de bascule.
- R-35 PASS : build `pnpm build:site` OK ; clic-parcours Playwright : accueil, carte, domaine, réservation chargés sans erreur console ; URL inconnue → 404 « Sentier perdu » (seule erreur console = la réponse 404 attendue) ; menu mobile ouvre et se ferme à Échap. Liens `tel:`/`mailto:`/externes vérifiés par inspection du HTML.
- R-36 PASS : aucune revendication de qualité, de label ou de performance.
- R-37 PASS : direction `DESIGN.md`.
- R-38 PASS : aucun contenu fabriqué ; hypothèses en tête de `site.ts`.
- R-39 PASS : `cursor: pointer` sur `a[href], button, summary, label[for]` ; menu = `<button>` avec `aria-expanded`/`aria-controls` ; `alt` portés par `Photo.astro` (décoratives `alt=""`) ; label visible sur le champ ; états survol, actif (`scale .97`), focus distincts et pas seulement colorés (remplissage) ; reduced motion coupe sentier, rideau et reveals ; `lang="fr"`, `<title>` unique par page, landmarks, un seul h1, viewport sans blocage du zoom.
- R-40 PASS : images via astro:assets avec `width`/`height` ; image du hero `loading="eager"` + `fetchpriority="high"` ; aucun script tiers en `<head>`. Aucune mesure Web Vitals rapportée (non mesuré).

### Bloc 2 : Purpose-Gate
- R-01 PASS : un seul dégradé, voile sombre sous le texte du domaine (lisibilité).
- R-04 PASS : une seule icône, le D du monogramme ; les points de la route marquent les haltes réelles du menu.
- R-06 PASS : capitales réservées à la police de panneau (Borne) pour titres et bornes du sentier (raison : signalétique de balisage) ; étiquettes en capitales espacées supprimées.
- R-07 PASS : aucun fond grille ni motif ; le sentier rayé est devenu un trait plein.
- R-08 PASS : plus aucune flèche sur les boutons.
- R-09 PASS : aucun badge, aucune pastille au-dessus du h1.
- R-10 PASS : aucun verre dépoli.
- R-12 PASS : aucune ombre portée.
- R-13 PASS : aucune lueur.
- R-14 PASS : aucune grille de cartes ; plats en index, desserts en paires décalées.
- R-19 PASS : motion = une signature (borne 0 → 200 m), reveals par lignes, glissement court des haltes ; dial MOTION 2 respecté ; respiration de la borne coupée en mouvement réduit.
- R-22 PASS : aucune illustration, photos du client.

### Bloc 3 : Liveliness
- Dials déclarés : PASS (ENERGY 3 / RHYTHM 3 / MOTION 2, `DESIGN.md`).
- Cohérence : PASS (familles de section toutes différentes sur l’accueil).
- Point focal : PASS (nom géant au hero, route du menu, phrase de l’étang, appel voile rouge).
- Blanc structurel : PASS (sections 8 à 9 vw, hero serré).
- Un accent : PASS (rouge voile : CTA, sentier, borne ; pas sur le texte courant).
- Motif d’identité : PASS (le sentier et ses bornes, la route des menus).
- Design Read déclaré : PASS (en tête de ce fichier).

### Bloc 4 : Craftsmanship et Quality Locks
- C-1 à C-5 PASS ; R-05 PASS (pas de gabarit hero + cartes) ; R-11 PASS (rayon 0 voulu, pastilles rondes seulement pour les points du sentier) ; R-15 PASS (CTA : Réserver une table, Appeler le 081 46 23 65, Ouvrir mon e-mail) ; R-16 PASS ; R-20 PASS (échange du nom : la balade de 200 m ne tient qu’ici) ; R-21 PASS (thème sombre fixe justifié par la marque : haie la nuit et voile rouge, sections pierre en clair) ; R-29 PASS (4 couleurs + neutres) ; R-30 PASS ; R-31 PASS (raisons écrites dans `DESIGN.md`).

### Checklists des skills
- UI, human, layoutmobile, copywriting : tous les points applicables à « oui » (contraste mesuré, focus, 44 px, nav mobile en menu plein écran, pas de débordement, pas d’emoji, CTA précis, pas de rythme IA). Sans objet : écrans d’app, tableaux, états de données.

## Impeccable 4.13.20
Avant : 13 signalements (slop 11, quality 2 : kicker-above-heading 5, repeating-stripes-gradient 5, low-contrast 2, flat-type-hierarchy 1). Après : 0.

**Gate : PASS**
