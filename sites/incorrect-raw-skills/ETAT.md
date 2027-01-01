# ETAT — incorrect-raw-skills (fin de phase 1 sur 3, 01/01/2027)

## Fait
- Skills du harnais copiées dans `~/.claude/skills/` (website-art-direction, section-layout-systems, design-imagery-photography, website-operating-rules) ; web-typography, design.md et Refero téléchargés aux commits fixés.
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels, choix motivé : **le R retourné de l'enseigne** (`06-logo.svg`, `11-facade-terrasse.jpg`).
- `DESIGN.md` : front matter lint OK (0 erreur, 1 avertissement : `colors.neutral` non référencé), export `css-vars` → `src/styles/tokens.css` ; principes, palette du lieu, deux voix (Big Shoulders Display 800 / IBM Plex Mono 400-600), 4 composants de l'objet (lettre retournée, jambe, plaque d'enseigne, marqueur Я), table photo → emplacement, R1–R22, « Outils raw-skills » (O2, O5, O7, O10, O12 retenus).
- `PLAN-SECTIONS.md` : plan des 4 pages + 404, formes exclusives (scène et grande citation à l'accueil, index collant à la carte, setlist à la maison, plan stylisé aux infos).
- Code : Astro statique, `src/data.js` lit `src/data/donnees.json` (copie) et normalise (fr-BE, apostrophes, €). Pages : `/`, `/carte/`, `/maison/`, `/infos/`, `404`. Composants : Logo (SVG réel recoloré), R, Puce, Photo (astro:assets WebP, srcset jusqu'à la largeur native, coupe « jambe »), Entete sticky, Pied restaurant complet, Reserver (Barestho), LienExterne, Fleche (SVG, R21).
- Public : polices woff2 auto-hébergées 43,6 Ko, favicon svg/ico, apple-touch-icon, og 1200×630 composées (4), JSON-LD Restaurant sans horaires.
- Build : `scripts/q.sh incorrect-raw-skills-build node scripts/build-site.mjs sites/incorrect-raw-skills` passe ; `verifier-livraison.mjs` : OK R19 (pages, og, canonical, JSON-LD, noindex, mention KYW unique, un h1, aucun glyphe R21, aucune mention de méthode, images AVIF/WebP). Les 60 prix de donnees.json sont tous dans `/carte/` (contrôle Python).

## Reste (phases 2 et 3)
- Aucune capture faite (phase 1 sans QA navigateur) : vérifier R3 (premier écran 1440×900, titre en surimpression sur la photo 03), R4 (h1 ≥ 88 px : clamp 4,25–10,5 rem, à mesurer), R17 (héros mobile 390×844 : h1 sous la photo, CTA dans le premier écran ?), R18 (h1 intérieurs < 500 px), R22 (débordements 390/768/1280, `.jambe-haut` avec marge négative).
- R10 mouvement : séquence d'entrée, révélation au défilement liée à l'objet (la lettre qui se retourne), interaction signature (survol : le R repasse à l'endroit), view-transition du h1 ; survols à 2 propriétés sur tous les liens ; reduced-motion.
- Index collant de la carte : `aria-current` à poser en JS (IntersectionObserver) ; en mobile, barre horizontale collante sous l'en-tête (top 6,4 rem à vérifier contre la hauteur réelle de l'en-tête replié).
- Hauteur mobile de la carte (R11 : < 6 000 px n'est exigé qu'au-delà de 60 lignes ; 56 lignes ici).
- `CONTROLE.md` (tableau R1–R22 avec preuves) et relecture R20 : phase 3.
- Commit non fait dans cette phase (mode test) : à faire avec les seuls chemins `sites/incorrect-raw-skills` et `dist/incorrect/raw-skills` (jamais pnpm-lock.yaml).

## Décisions et hypothèses
- Horaires (R14) : donnees.json marque tous les jours « à confirmer » et `manques` signale une contradiction (communiqué : « mardi au samedi soir »). Seule la partie concordante est affichée en phrase (« Du mardi au samedi, le soir de 18 h à 21 h. Fermé le dimanche et le lundi. ») ; le midi renvoie à la réservation en ligne ; ni tableau, ni statut ouvert/fermé, ni horaires dans le JSON-LD.
- Téléphone : 081 13 85 61 (champ `telephone`), en très grand une seule fois (infos).
- Prix : ceux de donnees.json, tels quels (le doute sur leur fraîcheur n'est pas affiché). « Chescesake » gardé tel quel (nom de la donnée). La description du rouge au verre « 6 / 6,50 / 7,50 » est rendue « Au verre : 6,00 €, 6,50 € ou 7,50 € ».
- Nom : h1 et titres en texte HTML avec une lettre retournée par CSS (le subset de police n'a pas le cyrillique Я) ; `INCORЯECT` seulement dans `<title>`, og et JSON-LD ; logo réel SVG dans l'en-tête et le pied.
- Avis : citation anglaise de Yolann Sabaux (`lang="en"`), notes Google 4,8 (281) et Tripadvisor 4,7 (20), sélection HIP Gault&Millau.
- Photos écartées : 04, 05 (150 px), 07 (logo incrusté). Aucune photo en héros deux fois (03 accueil, 02 carte, 01 maison, 11 infos en petit format entier).
- Outils : O2, O5, O7, O10, O12 (raisons dans DESIGN.md).
