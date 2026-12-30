# ETAT · ne5t · raw-skills · fin de phase 2 (30/12/2026)

## Fait en phase 1 (rappel)
- Direction « pierres numérotées » (`DIRECTION.md`), système `DESIGN.md` (lint 0 erreur), `PLAN-SECTIONS.md`, contenu depuis `donnees.json` (`src/site.ts`), pages accueil, carte, maison, infos, 404 de marque ; livraison R19 complète.

## Fait en phase 2
- **R10 mouvement** (`src/styles/mouvement.css`, `src/scripts/pose.ts`, branchés dans `src/layouts/Base.astro`) :
  - script de tête : `html.motion` seulement hors reduced motion ; `pagereveal` pose `html.vt` à l'arrivée par transition (le h1 partagé ne rejoue pas son entrée) ;
  - entrée : photo de tête dégagée de bas en haut + léger tassement, lignes du bloc titre posées en cascade (0,05 à 0,46 s), sur les 5 pages ;
  - révélation au défilement : `.mur__appareil, .appareil, .pose__assises, .chantier__appareil, .pied__appareil` → enfants posés un à un (IntersectionObserver, dévers redressé, 70 ms d'écart, plafond 9) ;
  - signature : bouton « Démonter le mur » dans la pierre-texte du mur (accueil), `aria-pressed`, `hidden` sans JS ; joints élargis, jeu par pierre, marques N° 01…N° 12 (`content: attr(data-n) / ""`, muettes pour les lecteurs d'écran) ; « Reposer les pierres » ;
  - transition de page : `@view-transition { navigation: auto }` (Chromium), h1 `view-transition-name: ne5t-tete` (groupe 550 ms ; ancien titre effacé en 180 ms, nouveau à partir de 250 ms : pas de superposition, vérifié à 260 ms), en-tête `ne5t-entete` immobile, racine en fondu séquencé ;
  - survols (hover: hover) : bouton plein = clip-path taille-1→taille-2 + translateY + fond ; `.lien` et liens de `main` = soulignement décalé/épaissi + couleur ; nav = élévation + filet + couleur ; logo = rotation/échelle + luminosité ; pied = soulignement + couleur ambre ; titres de presse = glissement + soulignement. Mesuré par getComputedStyle : ≥ 2 propriétés partout. Pied KYW non visé.
  - reduced motion : aucune classe `motion`, mur opacité 1, h1 sans animation, VT désactivée (mesuré).
- **R18** : héros de la carte ramené à 16/6 → h1 à 458 px en 1440×900 (530 avant). Linteau de la carte décalé de 1,25 rem pour que la taille (clip-path) ne rogne plus la première lettre des lignes.
- **R17** (390×844, mesuré) : accueil h1 452–594, CTA 689–738 ; carte/maison/infos/404 : h1 entier dans l'écran, CTA « Réserver » de l'en-tête sticky visible partout ; aucun débordement horizontal (scrollWidth 390 / 1440 sur les 5 pages) ; 0 erreur JS.
- **R16** : numéro en très grand une seule fois (infos, `.numero__tel`) ; en-tête sticky avec logo réel ; restaurant sur réservation (pas de commande) : pas de CTA collant mobile ajouté, le CTA d'en-tête suffit.
- Build OK + `verifier-livraison.mjs` OK (polices 44,2 Ko).

## Reste (phase 3)
- `CONTROLE.md` (tableau R1 à R20 avec preuves) et relecture R20 — non commencé.
- QA complète par l'agent captures : vérifier en particulier la transition image par image sur toutes les paires de pages, le mur démonté en 390 (pierres masquées en mobile : 1, 3, 4), l'en-tête mobile à 2 rangées (117 px).
- Contraste : `--c-terre` sur `--c-pierre` (prix de la 2e formule, gros texte ≈ 3,4:1, passe AA grand texte seulement) ; texte crème sur la photo du héros d'accueil (le « N, » du h1 chevauche la photo, ombre portée seulement).
- Export DESIGN.md → variables CSS toujours manuel (`design-tokens.css`).
- Firefox/Safari anciens : pas de transition inter-documents (repli = navigation normale, sans défaut).

## Décisions et hypothèses
- Phase 1 inchangée (réservation par téléphone, horaires sans heure, menu des fêtes masqué après le 19/12, prénoms seuls, photo 04 écartée).
- Transition en CSS natif (pas d'Astro ClientRouter) : zéro JS de routeur, et le partage du h1 suffit pour R10.
- Les marques N° du mur démonté sont décoratives (ordre des pierres à l'écran), pas des numéros historiques.
- Skills Emil Kowalski non téléchargées (budget de réponses) : principes appliqués de mémoire (ease-out, < 300 ms pour l'interface, `:active` à 0,97, transform/opacity seulement, hover sous `(hover: hover)`).
