# ETAT — incorrect-raw-skills (fin de phase 2 sur 3, 01/01/2027)

## Fait
- Skills du harnais copiées dans `~/.claude/skills/` (website-art-direction, section-layout-systems, design-imagery-photography, website-operating-rules) ; web-typography, design.md et Refero téléchargés aux commits fixés.
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels, choix motivé : **le R retourné de l'enseigne** (`06-logo.svg`, `11-facade-terrasse.jpg`).
- `DESIGN.md` : front matter lint OK (0 erreur, 1 avertissement : `colors.neutral` non référencé), export `css-vars` → `src/styles/tokens.css` ; principes, palette du lieu, deux voix (Big Shoulders Display 800 / IBM Plex Mono 400-600), 4 composants de l'objet (lettre retournée, jambe, plaque d'enseigne, marqueur Я), table photo → emplacement, R1–R22, « Outils raw-skills » (O2, O5, O7, O10, O12 retenus).
- `PLAN-SECTIONS.md` : plan des 4 pages + 404, formes exclusives (scène et grande citation à l'accueil, index collant à la carte, setlist à la maison, plan stylisé aux infos).
- Code : Astro statique, `src/data.js` lit `src/data/donnees.json` (copie) et normalise (fr-BE, apostrophes, €). Pages : `/`, `/carte/`, `/maison/`, `/infos/`, `404`. Composants : Logo (SVG réel recoloré), R, Puce, Photo (astro:assets WebP, srcset jusqu'à la largeur native, coupe « jambe »), Entete sticky, Pied restaurant complet, Reserver (Barestho), LienExterne, Fleche (SVG, R21).
- Public : polices woff2 auto-hébergées 43,6 Ko, favicon svg/ico, apple-touch-icon, og 1200×630 composées (4), JSON-LD Restaurant sans horaires.
- Build : `scripts/q.sh incorrect-raw-skills-build node scripts/build-site.mjs sites/incorrect-raw-skills` passe ; `verifier-livraison.mjs` : OK R19 (pages, og, canonical, JSON-LD, noindex, mention KYW unique, un h1, aucun glyphe R21, aucune mention de méthode, images AVIF/WebP). Les 60 prix de donnees.json sont tous dans `/carte/` (contrôle Python).

## Fait en phase 2 (mouvement, interactions, mobile, livraison)
- Skills Emil Kowalski (emilkowalski/skills @ 3ee2f06 : emil-design-eng, improve-animations, choreograph, fix-layout-shift) copiées dans `~/.claude/skills/` ; courbes `--ease-out` / `--ease-in-out` de emil-design-eng, jamais `ease-in`, jamais `transition: all`, survols sous `(hover: hover) and (pointer: fine)`, `:active` à `scale(0.97)`.
- `src/styles/mouvement.css` + `src/scripts/mouvement.js` (importés par `Base.astro`) ; `html.motion` posé dans `<head>` avant le premier rendu (seulement sans reduced motion), `html.vt` posé sur `pagereveal` quand la page arrive par une transition de vue.
  - **Entrée** (accueil et ouvertures intérieures, CSS seul) : la photo s'ouvre par la diagonale de la jambe (clip-path, 1 s), le h1 monte (650 ms, +120 ms), puis sa lettre R, d'abord à l'endroit (« pas correctes » se lit correct), se retourne en Я ambre (900 ms, +380 ms) ; CTA et adresse se posent (+420 ms). Délais décroissants (choreograph).
  - **Révélation au défilement liée à l'objet** : chaque lettre retournée des h2 et plaques arrive à l'endroit et se retourne 220 ms après l'entrée du titre (IntersectionObserver, une fois) ; les photos « jambe » non prioritaires sont balayées par la diagonale (observées par leur `figure`, la coupe de l'image faussait l'intersection).
  - **Interaction signature** : survoler la marque (en-tête ; logo du pied) la retourne en entier, le Я redevient un R ; survoler un titre remet sa lettre à l'endroit.
  - **Transition de page à élément partagé** : `@view-transition { navigation: auto }` (MPA natif, sans routeur), `view-transition-name: titre` sur chaque h1 et `marque` sur le logo ; groupe 500 ms ; images du titre en `object-fit: none` (pas d'étirement) ; l'ancien titre sort en 150 ms, le nouveau entre de 200 à 500 ms, la page de 300 à 600 ms : aucune superposition lisible (3 images vérifiées à 120/300/480 ms).
  - **Survols** : 2 propriétés mesurées (getComputedStyle, Playwright) sur nav, marque, CTA d'en-tête, boutons (coupe « jambe » du coin + fond), `.lien` (trait 1→3 px + décalage), liens du pied (trait + couleur), index carte (trait + décalage), numéro (inclinaison jambe + couleur), frise, lien plan. Focus visible : mêmes traits. Pied KYW non touché.
  - Reduced motion : aucune animation (`document.getAnimations()` = 0), aucune transition de vue, lettres déjà retournées, aucun texte à opacité 0 (les 11 de la carte sont les puces décoratives de l'index).
- Index collant de la carte : `aria-current` posé au défilement (IntersectionObserver), la barre mobile défile jusqu'à l'entrée active ; `top` calé sur la hauteur réelle de l'en-tête (113 px à 390, 91 px dès 768, 6,75 rem en bureau), `scroll-margin-top` 11 rem sous 64 rem.
- Corrections : débordement horizontal de la carte à 390/768 (grille `1fr` élargie par la barre d'index → `minmax(0, 1fr)`) ; lettre retournée seule à la ligne (« NAMU / Я ») : les mots porteurs sont enveloppés dans `<span class="mot">` insécable (U+2060 ne suffit pas sous Chromium autour d'un inline-block) ; h1 de la page infos ramené à `clamp(4rem, 11vw, 10rem)` (3 lignes à 390).
- Mesures (script ciblé, 390/768/1280/1440 × 5 pages) : `scrollWidth` = largeur partout (le seul « dépassement » est le tracé SVG du plan, rogné par `.plan { overflow: hidden }`) ; 390×844 accueil : logo, photo (y 113), h1 (bas 511) et CTA (bas 592) dans le premier écran ; h1 intérieurs à y 155–191 en 1440 (R18) ; h1 accueil 138 px en 1440 (R4) ; 0 erreur JS.
- R16 : pas de CTA collant mobile (restaurant à table, aucune vente à emporter dans donnees.json) ; l'en-tête sticky garde « Réserver » sur chaque écran. Numéro en très grand une seule fois (infos).
- Build : `scripts/q.sh incorrect-raw-skills-build node scripts/build-site.mjs sites/incorrect-raw-skills` passe ; `verifier-livraison.mjs` : OK R19.

## Reste (phase 3)
- Captures complètes (agent captures), puis `CONTROLE.md` (R1–R22 avec preuves) et relecture R20.
- À regarder sur captures : pastille d'adresse sous le CTA de l'accueil mobile (fond nuit sur la photo, un peu décalée) ; survol du logo du pied (le bloc n'est pas un lien, l'effet est décoratif).
- Pièges : les états « avant » du mouvement vivent sous `html.motion` ; si le module JS ne se charge pas, les lettres des h2 restent à l'endroit (contenu visible, concept amoindri). Toute nouvelle `<R />` doit être enveloppée dans `<span class="mot">…</span>` avec les lettres voisines.

## Reste noté en phase 1 (pour mémoire)
- Aucune capture faite (phase 1 sans QA navigateur) : vérifier R3 (premier écran 1440×900, titre en surimpression sur la photo 03), R4 (h1 ≥ 88 px : clamp 4,25–10,5 rem, à mesurer), R17 (héros mobile 390×844 : h1 sous la photo, CTA dans le premier écran ?), R18 (h1 intérieurs < 500 px), R22 (débordements 390/768/1280, `.jambe-haut` avec marge négative).
- R10 mouvement : séquence d'entrée, révélation au défilement liée à l'objet (la lettre qui se retourne), interaction signature (survol : le R repasse à l'endroit), view-transition du h1 ; survols à 2 propriétés sur tous les liens ; reduced-motion.
- Index collant de la carte : `aria-current` à poser en JS (IntersectionObserver) ; en mobile, barre horizontale collante sous l'en-tête (top 6,4 rem à vérifier contre la hauteur réelle de l'en-tête replié).
- Hauteur mobile de la carte (R11 : < 6 000 px n'est exigé qu'au-delà de 60 lignes ; 56 lignes ici).
- `CONTROLE.md` (tableau R1–R22 avec preuves) et relecture R20 : phase 3.
- Phase 1 commitée (4a4e5ad4b, chemins du site, de dist/incorrect/raw-skills et de la leçon proposée seulement).

## Décisions et hypothèses
- Horaires (R14) : donnees.json marque tous les jours « à confirmer » et `manques` signale une contradiction (communiqué : « mardi au samedi soir »). Seule la partie concordante est affichée en phrase (« Du mardi au samedi, le soir de 18 h à 21 h. Fermé le dimanche et le lundi. ») ; le midi renvoie à la réservation en ligne ; ni tableau, ni statut ouvert/fermé, ni horaires dans le JSON-LD.
- Téléphone : 081 13 85 61 (champ `telephone`), en très grand une seule fois (infos).
- Prix : ceux de donnees.json, tels quels (le doute sur leur fraîcheur n'est pas affiché). « Chescesake » gardé tel quel (nom de la donnée). La description du rouge au verre « 6 / 6,50 / 7,50 » est rendue « Au verre : 6,00 €, 6,50 € ou 7,50 € ».
- Nom : h1 et titres en texte HTML avec une lettre retournée par CSS (le subset de police n'a pas le cyrillique Я) ; `INCORЯECT` seulement dans `<title>`, og et JSON-LD ; logo réel SVG dans l'en-tête et le pied.
- Avis : citation anglaise de Yolann Sabaux (`lang="en"`), notes Google 4,8 (281) et Tripadvisor 4,7 (20), sélection HIP Gault&Millau.
- Photos écartées : 04, 05 (150 px), 07 (logo incrusté). Aucune photo en héros deux fois (03 accueil, 02 carte, 01 maison, 11 infos en petit format entier).
- Outils : O2, O5, O7, O10, O12 (raisons dans DESIGN.md).
