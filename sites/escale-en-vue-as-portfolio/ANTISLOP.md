# ANTISLOP : Escale en Vue ! portfolio (copie `-as`)

Skills : antislop 4.1.4 (cœur + ui, copywriting, human, layoutmobile), frontend-design (Anthropic, main du 22/12/2026), avoid-ai-writing-fr 1.0.0.
Mode antislop : `during`, choisi par la consigne de la session mère (R&D). Design Read et dials : `DESIGN.md`.

## Changements
1. Fond lin beige → nappe blanche `#f3f3ee` ; `--c-blanc` → `#ffffff` (cliché crème + serif + corail, frontend-design n° 1 ; Impeccable `cream-palette` ×6).
2. Titres en romain : plus de mot isolé en italique (`<em>` retirés d’une douzaine de titres) ; Impeccable `italic-serif-display` ×12.
3. Capitales espacées retirées partout (boutons, `.meta`, noms de plats, « fermé », titres du pied, pastille) ; surtitres « La maison », « La carte », « Horaires », « Ils en parlent », « Erreur 404 » supprimés (frontend-design, Impeccable `all-caps-body`, `wide-tracking`, `kicker-above-heading`, `hero-eyebrow-chip`).
4. Easing à rebond `cubic-bezier(.34,1.56,.64,1)` remplacé dans tout le CSS (6 transitions) ; `back.out` des tirages laissé au JS (motion d'entrée de la table, un seul moment).
5. Bandeau défilant infini → bandeau fixe réduit à l'état de saison ; pastille tournante → fixe ; mot géant « Avis » flou supprimé (R-39 : mouvement de plus de 5 s sans pause).
6. Avis : quatre cartes paille identiques, inclinées, avec la même étiquette « On y parle de » et un `<blockquote>` (alors que ce sont des paraphrases) → liste typographique sous un vrai titre « Ce qui revient dans les avis ».
7. Contrastes : bouton plein au survol (encre sur encre 1:1), bouton lin sur canard (lin sur corail 2,7:1), mot « Avis » (1,5:1) corrigés.
8. Interlignes des titres 0,95/0,98 → 1,02/1,06, slogan et légendes à 1,3/1,35.
9. Textes (avoid-ai-writing-fr) : triade « Fraîche, familiale et locale » → les quatre mots du restaurant « Fraîche, créative, familiale et locale » ; « Et au jardin, … » → « Au jardin poussent … » ; section « Ce qui compte » (puces nominales qui répétaient la prose) supprimée ; puces de la terrasse → une phrase ; 404, bouton « Toute la carte », titre de pied « Réseaux et contact », h2 de la page contact, texte de la pastille, chaîne « A · B » du hero remplacée par un retour à la ligne.

## Delivery Gate (rapport complet)

### Bloc 1 : Hard Gate
- R-02 PASS : 0 tiret cadratin dans le texte rendu (contrôle `innerText` des 3 variantes) et dans `src/` hors commentaires.
- R-03 PASS : 390 px, `scrollWidth` = 390 sur l'accueil ; bandeau de saison qui débordait corrigé (`flex: 0 1 auto`) ; boutons 48 px.
- R-17 PASS : aucun chiffre sans source (notes tierces déjà retirées dans l'original, aucune ajoutée).
- R-18 PASS : aucun témoignage ; les avis sont des thèmes paraphrasés, désormais présentés comme tels (plus de `<blockquote>`).
- R-23 PASS : aucun visuel créé ; logo, photos et dessins au trait viennent de l'original.
- R-24 PASS : 4 entrées de nav, toutes vers des pages existantes (vérifié : 12 liens internes, 0 erreur).
- R-25 PASS : les 3 contrastes signalés par Impeccable corrigés ; mesure après : 0 `low-contrast`.
- R-26 PASS : pas de contrôle mort ; objets et tirages déplaçables à la souris et aux flèches (code d'origine inchangé).
- R-27 PASS (sans objet) : aucune vue de données ; état « saison terminée » affiché.
- R-28 PASS : pas de FAQ.
- R-32 PASS : `:focus-visible` à 3 px conservé sur boutons, liens, objets, tirages.
- R-33 PASS : retouches faites dans les sources (CSS, Astro, données), aucun script de patch livré.
- R-34 PASS (sans objet) : un seul thème clair.
- R-35 PASS : build OK ; Chromium : 5 pages parcourues, 12 liens internes et ancres à 200, 0 erreur console ; captures 1440 et 390. Glisser-déposer des objets non rejoué (code inchangé).
- R-36 PASS : aucune revendication ajoutée.
- R-37 PASS : direction écrite dans `DESIGN.md`, reprise de l'original.
- R-38 PASS : rien d'inventé ; la carte d'exemple de l'original n'est pas affichée sur ces pages.
- R-39 PASS : boucles de plus de 5 s supprimées ; `lang`, `title`, landmarks, `alt` inchangés.
- R-40 PASS : images dimensionnées ; photo de la maison en `eager`. Performance non mesurée.

### Bloc 2 : Purpose-Gate
- R-01 PASS : aucun dégradé.
- R-04 PASS : pictos au trait = objets de la terrasse (parasol, verre, bouteille…), raison écrite dans `DESIGN.md`.
- R-06 PASS : plus de capitales espacées ; Zodiak/Satoshi justifiées dans `DESIGN.md`.
- R-07 PASS : pas de fond quadrillé.
- R-08 PASS : aucune flèche décorative.
- R-09 PASS : pastilles « fermé » = état réel ; pastille « attrapez une photo » = consigne de la table (desktop).
- R-10 PASS : flou sur l'en-tête seulement (lisibilité au-dessus du contenu) ; le flou des cartes d'avis a disparu avec elles.
- R-12 PASS : ombres sur les tirages (papier posé sur la table) et la carte du menu, pas ailleurs.
- R-13 PASS : aucun glow.
- R-14 PASS : cartes d'avis identiques retirées.
- R-19 PASS : un moment orchestré (chute des objets), survols sans rebond, boucles retirées.
- R-22 PASS : dessins au trait liés au lieu.

### Bloc 3 : Liveliness
- Dials déclarés (ENERGY 3 / RHYTHM 3 / MOTION 2) : PASS.
- Cohérence : sections variées (hero d'objets, split photo, table plein cadre canard, carte blanche, liste d'avis, manifeste corail, fiche horaires) : PASS.
- Point focal par écran : titre du hero, la table, le manifeste : PASS.
- Blanc structurel : PASS. Accent unique corail : PASS. Motif : objets au trait + tirages : PASS. Design Read déclaré : PASS.

### Bloc 4 : Craftsmanship et Quality Locks
- C-1 à C-5 PASS (section redondante « Ce qui compte » retirée pour C-3).
- R-05 PASS ; R-11 PASS (pilules pour nav et boutons, 24 px pour cartes et tirages, 0 ailleurs) ; R-15 PASS (« Contacter la maison », « Appeler le 0493… », « Toute la carte ») ; R-16 PASS ; R-20 PASS ; R-21 PASS (clair, terrasse en plein jour) ; R-29 PASS ; R-30 PASS ; R-31 PASS (raisons dans `DESIGN.md`).

**Gate : PASS.**

## Impeccable 4.13.20 (detect, sans config)
- Avant : 89 signalements (48 slop, 41 quality).
- Après : 9 (0 slop, 9 quality `cramped-padding`).
- Restes assumés : 6 × pied de page « collé en bas » = le mot géant « À bientôt ! » coupé par le bas, motif d'origine ; 3 × bandes canard pleine largeur (table de tirages, galeries) dont les photos touchent les bords à dessein.
