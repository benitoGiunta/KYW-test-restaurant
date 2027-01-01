# Sanga · raw-skills · ETAT (fin de phase 2 sur 3)

## Fait en phase 1
- Direction (`DIRECTION.md`), objet directeur : le **bol à damier bleu cobalt** (`photos/01-udon-tempura.jpg`). Système `DESIGN.md` (Damier, Bol, Case, Colonne), `PLAN-SECTIONS.md`, 5 pages (accueil, carte, esprit, infos, 404), livraison R19, polices 33,6 Ko.

## Fait en phase 2
- **Socle D** : Emil Kowalski installé dans `~/.claude/skills/` (emil-design-eng, improve-animations, choreograph, fix-layout-shift, commit 3ee2f06). `npx @google/design.md lint DESIGN.md` : 0 erreur, 0 avertissement (composant `bandeau-soja` ajouté pour référencer `neutral`) ; `export --format css-vars` → `src/styles/design-tokens.css`, importé en tête de `global.css` (les alias `--cobalt`, `--porcelaine`, `--soja`, `--bouillon` pointent dessus).
- **R10, mouvement** (détail dans DESIGN.md § Motion) :
  - entrée de l'accueil : anneau du bol qui tourne en place, photo qui s'ouvre dans l'anneau (clip-path, pas d'opacité pour le LCP), puis étiquette, h1, texte, actions, note ;
  - révélation au défilement : bandes Damier posées case par case (`steps(16)` sur le `::before`), anneaux des bols qui tournent ; une seule fois ;
  - interaction signature : les trois bouillons sont des boutons `aria-pressed` ; survol, la case devient bol ; choix, bol ambre + phrase `aria-live` ;
  - transition de page à élément partagé : `@view-transition` CSS + `view-transition-name: titre` sur le h1 (560 ms, ancien titre sorti avant l'entrée du nouveau) ; vérifié : `pageswap.viewTransition` présent au clic Accueil → Carte ;
  - survols à 2 propriétés sur tous les liens (nav, boutons, liens texte, logo, numéro, index de carte, pied restaurant) ; appui `scale(.97)` ;
  - reduced motion : aucune classe `motion`, aucune animation (`getAnimations().length = 0`), damier et h1 visibles.
- **R16** : le « Commander » de l'en-tête s'efface tant qu'un bouton principal de la page est visible (un seul CTA principal par écran) ; en mobile, l'en-tête collant garde le CTA de commande (CTA collant du restaurant de commande).
- **R11** : l'index collant de la carte suit la lecture (`aria-current` + défilement horizontal de la barre en mobile).
- **R17** : héros mobile recomposé (bol 96vw, h1 sans `max-width` en mobile, 3 lignes) : à 390×844, logo, bol, h1 (420-564), CTA (695-747) et lien carte (jusqu'à ~830) dans le premier écran, l'étiquette ne passe plus sur l'anneau.
- **Accueil 1440** : h1 ramené à 109 px (≥ 88, toujours le plus gros), la note Google tient dans les 900 px ; la colonne « rue saint-loup » a un fond cobalt (elle passait sur l'anneau, illisible).
- **Reliquats phase 1** : horaires mobiles regroupés par jour (liste de 7 jours, tableau caché sous 800 px, « Lundi · Fermé » une fois) ; carte : la ligne Chashu ramen de la rubrique Ramen renvoie à la vedette au lieu de répéter la description (R15).
- Build OK (`scripts/q.sh sanga-raw-skills-build node scripts/build-site.mjs sites/sanga-raw-skills`) ; `node sites/sanga-raw-skills/verifier-livraison.mjs` (depuis la racine du dépôt) : OK R19. Contrôle Playwright ciblé : scrollWidth = largeur sur les 5 pages à 390 et 1440, 0 erreur console, tous les damiers et bols révélés après défilement.

## Reste (phase 3)
- `CONTROLE.md` (tableau R1 à R22 avec preuves) et relecture R20 sur les captures de l'agent « captures » (1440 et 390, R22 à 768 et 1280).
- Vérifier sur capture le survol des liens par `shoot.mjs` (`hover.noHoverChange`, `colorOnly`) et la 404 ouverte directement (`/sanga/raw-skills/404.html`).
- Infos : h1 à 86 px (le numéro domine, voulu) ; R4 ne vise que l'accueil.
- Optionnel : Refero, web-typography et Modern Web Guidance du socle D non consultés (non bloquants pour la phase 2).

## Décisions et hypothèses
- Action principale « Commander en ligne » (sanganamur.be) : `reservation` est null. Takeaway.com second canal. Téléphone en grand sur infos seulement.
- Pas de ClientRouter Astro : la transition de page est la view transition native entre documents (Chromium), sans JS ; les autres navigateurs naviguent normalement.
- Phrase du choix de bouillon : dit seulement ce que donnees.json établit (bouillon au choix pour tous les ramen), pas de panier ni de commande simulée.
- Aucun fichier d'une autre variante de Sanga n'a été lu.
