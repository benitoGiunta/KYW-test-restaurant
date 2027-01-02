# ETAT · brasserie-126-raw-skills (phase 2 sur 3 faite, construction-2)

## Fait en phase 1 (construction-1)
- `DIRECTION.md`, `DESIGN.md` (lint design.md 0 erreur), `PLAN-SECTIONS.md` ; objet directeur « La plaque du 126 » (Plaque, Imposte, Enfilade, Corniche).
- Pages accueil, maison, carte, infos, 404 ; `src/data.ts` (tout depuis donnees.json) ; polices woff2 29,8 Ko ; og.png, favicons ; `verifier-livraison.mjs` (R19).

## Fait en phase 2 (construction-2)
Skills Emil Kowalski téléchargées (@3ee2f06, `~/.claude/skills/`) : valeurs d'emil-design-eng appliquées (`--ease-out` 0.23,1,0.32,1 ; `--ease-in-out` 0.77,0,0.175,1 ; propriétés de transition nommées ; survols sous `(hover: hover) and (pointer: fine)` ; `:active` à scale .97 ; jamais de scale(0)).
- **Fichiers** : `src/styles/mouvement.css` (tout le mouvement), `src/scripts/mouvement.ts` (IntersectionObserver « une fois »), script inline dans `<head>` qui pose `html.motion` seulement hors reduced motion. `Imposte.astro` : `pathLength="1"` + `--i` sur les rayons.
- **Séquence d'entrée (accueil)** : le surtitre se pose, « Brasserie » monte (translate seul, pas d'opacité : LCP), la photo s'ouvre dans l'imposte (scale 1,12 → 1), le vantail se déplie, la plaque 126 s'accroche et oscille (rotate amorti), le seuil arrive. Pages intérieures : h1 qui monte + plaque de pièce qui s'accroche.
- **Révélation au défilement liée à l'objet** : les rayons de chaque imposte se tracent (stroke-dashoffset, décalage 55 ms par rayon), la corniche se pose depuis son axe (clip-path), la coupe de l'accueil se bâtit pièce par pièce, la pièce courante de l'enfilade de bas de page « s'allume » (un battement de lampe, une fois).
- **Interaction signature « l'enfilade s'allume »** : survol ou focus clavier d'une pièce de l'enfilade → lampe (dégradé radial) dans la pièce, ses deux passages s'ouvrent (38 % → 78 %), le chemin depuis la rue s'éclaire (`:has(~ …)`), retrait du texte. Sur la coupe de l'accueil : la pièce survolée s'allume et son numéro devient plaque.
- **Transition de page à élément partagé** : `@view-transition { navigation: auto }` ; noms `porte` (imposte de tête : accueil, maison, carte), `plaque-piece` (plaque de pièce des pages intérieures et 404, pas l'accueil), `entete` ; groupe 560 ms ; l'ancien instantané s'efface (0–220 ms) avant l'entrée du nouveau (260–560 ms) : capture à 120 ms et 300 ms sans superposition illisible. Aucun nom en double (mesuré sur les 5 pages).
- **Survols à 2 propriétés** sur tous les liens du site : boutons (fond + translate + écart de flèche), liens forts (écart + soulignement), liens du pied (épaisseur + décalage + couleur), nav (couleur + filet + translate), marque (plaque qui pivote + couleur du nom), numéro (couleur + décalage). Pied KYW intact (seul lien mesuré à 0, par règle).
- **Reduced motion** : aucune classe `motion`, rayons tracés, pièces visibles (mesuré : dashoffset 0, opacité 1), `@view-transition { navigation: none }`, règle globale existante qui coupe transitions et animations.
- **R16** : le CTA d'en-tête passe en `bouton--trait` rouge (un seul bouton plein par écran) ; numéro en très grand seulement sur infos ; pas de CTA collant mobile (restaurant à réservation, ni commande ni livraison).
- **Finitions** : pied du restaurant passé de `<footer>` à `<section aria-label>` (un seul contentinfo : KywFooter) ; maison à 1440 : imposte de tête ramenée à 800 px pour R18 (h1 bas à 484 px, était 574).
- **Mesures** (script Playwright hors dépôt, 1440/768/390/320 × 5 pages) : 0 débordement, scrollWidth = largeur ; h1 accueil 180 px à 1440 ; 390×844 accueil : h1 bas 214, CTA bas 567 (marque, image, CTA dans le premier écran).
- Build OK (`scripts/q.sh brasserie-126-raw-skills-build node scripts/build-site.mjs sites/brasserie-126-raw-skills`), `verifier-livraison.mjs` : R19 complète.

## Reste (phase 3)
- Captures complètes 1440/390 par l'agent « captures », puis relecture R20 composant par composant et `CONTROLE.md` (tableau R1–R22 avec preuves).
- À vérifier sur captures : rayons de l'imposte qui passent sous le h1 de la maison (lisibilité), carte à 390 (pas de bouton plein dans le premier écran : le CTA d'en-tête « Réserver » en tient lieu), contraste des rayons.
- og.png à recomposer avec les vraies polices (Playwright) ; Refero et web-typography non téléchargés.
- Commit : jamais `pnpm-lock.yaml`.

## Décisions et hypothèses
- Objet directeur non photographié (plaque et porte dessinées) ; une seule photo (851 × 315), héros de l'accueil seulement.
- La plaque « 126 » de l'accueil ne porte pas le nom partagé : elle volait au-dessus du h1 de la page d'arrivée et changeait de sens (126 → 3).
- Écartés de l'affichage (R14) : chalet et soirées, noms complets, cuisine non-stop contradictoire, statut ouvert/fermé.
