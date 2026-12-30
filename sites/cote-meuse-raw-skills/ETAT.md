# ETAT · cote-meuse-raw-skills · fin de phase 2 (30/12/2026)

## Fait en phase 1
- Direction (`DIRECTION.md`) : « la coque du BelRive » (hublots + ligne de flottaison, photos 17 et 15).
- Système (`DESIGN.md`), plan (`PLAN-SECTIONS.md`), 4 pages + 404, photos AVIF/WebP, favicon, apple-touch-icon, 4 OG 1200×630.

## Fait en phase 2
- **R10, mouvement** : `src/styles/mouvement.css` et `src/scripts/bord.js` (vanilla, aucune dépendance).
  - Entrée : la coque remonte à quai (transform seul, LCP peint), la flottaison s'allume hublot par hublot, le hublot de la terrasse se visse. Les hublots de tête des pages intérieures et la photo du quai suivent le même principe.
  - Révélation au défilement : chaque hublot se visse et se met au point (zoom 1,3 → 1, cerclage −75° → 0), les rangées de flottaison s'allument, les trois services du menu pivotent. L'état de départ ne cache rien.
  - Signature « regarder par le hublot » : la vue suit le pointeur derrière la vitre et le cerclage tourne (pointeur fin seulement).
  - Transition de page : `@view-transition` inter-documents, h1 partagé (`titre-page`, 560 ms, ancien effacé avant le nouveau), en-tête nommé `entete` (reste à quai). Contrôle image par image accueil → carte : aucune superposition illisible une fois la racine enchaînée.
  - Survols : 2 propriétés au moins sur tous les liens (en-tête, contenu, pied). Mesure à 1440 : 0 écart. Logo : rotation, échelle et opacité. Numéro géant : couleur, montée et soulignement (le `letter-spacing` a été retiré).
  - Reduced motion : classe `calme`, plus aucune animation ni transform, VT `navigation: none` (mesuré).
- **R16** : en-tête sticky avec le logo réel, « Réserver » plein roux, numéro géant une seule fois (infos). Pas de CTA collant mobile : ce n'est pas un restaurant de commande.
- **R17** : héros mobile recadré en 2:1 (object-position 40 % 72 %, srcset `190vw`, net en DPR 2). Adresse rétrécie : le hublot ne la masque plus. À 390×844 : logo, h1 entier (169-365), CTA (390-438) et coque dans le premier écran.
- **Finitions** : le pied du restaurant est passé de `<footer>` à `<section aria-label>` (un seul contentinfo, celui de KYW). `--i` posé sur les hublots de flottaison pour l'allumage.
- OG vérifiée : texte serif lisible, rien à recomposer.
- Build : `scripts/q.sh … node scripts/build-site.mjs sites/cote-meuse-raw-skills` OK ; `verifier-livraison.mjs` OK. Mesures 390, 768, 1280, 1440 : `scrollWidth` égal à la largeur partout, 0 erreur console, h1 intérieurs entre 141 et 165 px du haut à 1440 (R18), h1 de l'accueil à 120 px (R4).

## Reste (phase 3)
- Captures complètes (agent « captures »), puis `CONTROLE.md` (tableau R1–R22) et relecture R20.
- Fausses alertes connues : le contrôle « élément hors bord » signale des images de hublot tournées ou zoomées (boîte tournée, coupée par `clip-path`) sans débordement réel.
- À vérifier sur capture : fond de la page bateau à 390 (le panneau chevauche la photo du quai, voulu) ; R3 sur les zones vides à 1440.
- `pnpm index` et publication en fin de construction (jamais par cet agent).

## Décisions
- Pas d'heures (inconnues) ni de statut ouvert/fermé ; grille jours × midi/soir.
- Carte d'été 2026 = « dernier menu publié » ; réveillon à deux états selon la date de build.
- Transition sans Astro ClientRouter : `@view-transition` CSS suffit (Chromium), et le site reste sans JS pour le contenu.
- Le mouvement d'entrée est en CSS pur sous `prefers-reduced-motion: no-preference` : il finit visible même sans JS.
