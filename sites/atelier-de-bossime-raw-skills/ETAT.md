# ETAT · atelier-de-bossime-raw-skills (fin de phase 3 sur 3, 01/01/2027)

## Fait
### Phase 1
- Harnais et socle D (refero, design.md, web-typography) ; `DIRECTION.md` (objet directeur : les trois accents du E, 26-logo.png), `DESIGN.md`, `PLAN-SECTIONS.md`.
- Contenu depuis donnees.json (`src/data.js`) ; 5 pages (accueil, carte, la-ferme, infos « Venir », 404) ; en-tête collant avec logo réel ; pied restaurant complet ; pied KYW non surchargé ; noindex ; og 1200×630 ×4 ; favicon svg/ico ; apple-touch-icon ; JSON-LD sûr ; polices 55,7 Ko.

### Phase 2 (cette passe)
- **R19 débloqué** : les 15 JPG originaux ne sont plus copiés dans `_astro/`. Cause : `Photo.astro` lisait `src.width`, et tout accès direct au proxy ImageMetadata marque l'original comme référencé. Correctif : lire sur `src.clone`. `verifier-livraison.mjs` : OK (0 image hors AVIF/WebP).
- **Mouvement signé R10** dans `src/styles/mouvement.css` (Emil Kowalski : emil-design-eng, choreograph, improve-animations, téléchargés @ 3ee2f06 dans `~/.claude/skills/`). Jetons : `--ease-out` cubic-bezier(0.23,1,0.32,1), `--ease-in-out` cubic-bezier(0.77,0,0.175,1).
  - Entrée (accueil, en CSS seul) : la façade s'ouvre depuis une fente oblique (clip-path, 900 ms). Puis le h1 monte (180 ms), les trois accents se posent sur « gastronomique » (620 ms), le chapeau et le CTA suivent. Les photos de tête des pages intérieures s'ouvrent de la même façon.
  - Révélation au défilement, liée à l'objet : chaque groupe d'accents se trace trait par trait, avec des délais décroissants et non uniformes ; les Fenêtres-accents s'ouvrent depuis la fente ; sur le E géant, les trois accents tombent sur la lettre. La classe `.vu` est posée une fois par IntersectionObserver (script en ligne à la fin de `Base.astro`).
  - Signature « compter les moments » : au survol ou au focus d'une formule, ses accents se retracent un à un (70 ms par temps). Les formules de l'accueil sont devenues des liens vers `carte/#menus` ou `carte/#lunch`. Sur la carte, c'est le survol des lignes de la partition.
  - Transition de page inter-documents (`@view-transition { navigation: auto }`) : élément partagé `view-transition-name: titre` sur le h1, groupe de 560 ms ; l'ancien titre s'efface (200 ms) avant l'arrivée du nouveau (240 ms de délai), donc aucune superposition. L'en-tête est nommé et reste fixe.
  - Survols : 10 types de liens sur 10 changent au moins 2 propriétés (mesuré par getComputedStyle à 1440), pied compris. Les formes reprennent la pente des accents (skew −7° sur la nav, clip-path inversé sur les boutons, flèche qui avance). Les déplacements sont limités à `(hover: hover) and (pointer: fine)`. Retour de pression `scale(.97)`.
  - Mouvement réduit : `html.motion` n'est pas posé, aucune animation, aucun trait ni photo masqués (contrôlé sur les 5 pages) ; la navigation `@view-transition` est coupée.
- **R17** : la carte n'avait aucune image au premier écran à 390×844. Ajout en tête de la carte de la photo 08 (tartelette, `index.json`), en Fenêtre-accent prioritaire, à côté du h1 en 1440. Premiers écrans à 390 contrôlés : marque, image, CTA et h1 non coupé sur accueil, carte, la-ferme et infos. La 404 n'a pas de photo (le E de marque en tient lieu), choix assumé.
- R16 : numéro en grand une seule fois (Venir) ; CTA collant mobile sans objet (pas un restaurant de commande) ; le CTA « Réserver » de l'en-tête reste visible.
- `npx @google/design.md lint DESIGN.md` : 0 erreur ; l'avertissement « pas de primary » est corrigé (`primary` = corail). L'export en variables n'a pas été fait : les jetons de `global.css` correspondent déjà au YAML.
- Build OK, aucune erreur console, h1 de l'accueil à 92 px en 1440.

## Phase 3 (QA, terminée le 01/01/2027)
Corrections vérifiées par capture : devise écrasée en colonne étroite ; surtitre posé sur la façade à 390 ; accents du h1 ; formules et horaires cassés à 390 ; tableau des horaires sur un tiers de la largeur ; deux sections photo/texte de suite (accueil, La ferme) ; h1 de La ferme et Venir sous 500 px ; guillemets et apostrophes ; survol de la page courante. Détail : `CONTROLE.md`, `RAPPORT.md`.

## Reste
Rien de bloquant. Seul écart : le lien du pied KYW ne change qu'une propriété au survol (paquet non surchargeable).

## Décisions et hypothèses
- Horaires : seule l'heure d'ouverture (12 h, 19 h) est affichée, l'heure de fin étant incertaine ; pas d'horaires dans le JSON-LD.
- Omis (R14) : année de fondation, nombre de producteurs, années des distinctions, soirée NeZ ZeN (passée), note E-net, groupes et PMR.
- Portrait 18 non utilisé ; aucune assiette nommée ; alts d'après `photos/index.json`.
- Transition de page en CSS natif plutôt qu'avec ClientRouter d'Astro : pas de JS, et le site reste multipage. Sans support navigateur, la navigation est normale.
- Aucune boucle infinie ; aucune dépendance ajoutée.

## Publication (agent publication, test)
- Fait : build raw-skills (REVUE-3 PUBLIABLE, 0 F0/F1/F2), index régénéré, commit 36e79cdfa poussé sur claude/laughing-wozniak-vxc1fo (pull --rebase puis push).
- Vérifié en local (serveur dist 4620, arrêté) : kyw-footer présent, lien dans l'index.
- Non fait : aucune publication sur la branche publication (réservée à la session de correction, scripts/publier.sh non lancé).
- Pièges : stash automatique restauré avec conflit sur dist/portfolio/cdm.json (stash@{0} conservé, non supprimé).
