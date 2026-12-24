# ETAT · entreprise-generale-d12-maison-thermique

## Phase 1 (structure et contenu) : faite
Socle copié, 6 pages, DESIGN.md, données `src/data/site.ts`, coupe `components/Coupe.astro`, choix partagé `lib/postes.ts`.

## Phase 2 (signature, art direction, mouvement) : faite (22/12)
- Signature : tracé GSAP `src/motion/trace.ts` (un crayon par couche, tronçons au prorata, 0,6 s, effacement 0,3 s,
  interruptible), appelé par `lib/postes.ts` (premier rendu posé sans mouvement). Transitions CSS du tracé retirées.
- Enveloppe fermée (4 postes) : classe `html.enveloppe-fermee` + `--postes` sur `<html>` ; intérieur teinté
  (`.coupe__interieur`, nouveau chemin dans Coupe.astro), bouton « Envoyer » composé quart par quart puis allumé
  (`.envoyer::after`). Repli sans JS conservé (`html:not(.js) .outil:has(...)`).
- Hover/focus par rôle (base.css) : trait qui entoure `.btn`, `.ajouter`, `.case` (::before, survol sous `hover: hover`,
  même état au focus-visible, `:active` 0,98) ; nav et téléphone : trait tiré sous le mot ; « Ajouter » : marque tirée.
- Transition de page `motion/setup.ts` (papier bordé de minium, CustomEase `trait`) ; `--c-curtain` = fond.
- Entrées `motion/coupe.ts` : pastilles de l'accueil avec l'intro (cachées sous `.motion` avant), aplat repère des
  vignettes tiré au scroll ; `data-split="lines"` sur les h2 de poste de l'accueil. Curseur suiveur retiré.
- Mobile ≤ 34rem : cases de l'ouverture en 2 x 2 (coche masquée, le numéro passe au minium) : titre, coupe, 4 cases
  et haut du bouton tiennent dans 390 x 844.
- OG : `public/og.jpg` (accueil 1200x630, `?postes=toiture-plate,murs`) ; le bas de la coupe (pastille 03) est rogné.
- Vérifié par capture ciblée (port 4522) : 1440 et 390, états 0 / 2 / 4 postes, mi-tracé, survol devis et nav,
  transition, reduced motion ; 0 erreur console. Build OK.
- Étalon : la capture palaraiffeisen/desktop-haut ne montre que son loader (« 100 ») ; comparaison sur le principe
  (trait franc sur fond uni, typo technique sobre) : tenu. « Retire un accessoire » : tour des pastilles à la
  fermeture supprimé.

## Pièges
- Le tracé est posé en styles en ligne par GSAP : ne pas remettre de `transition` CSS sur `.trace path`.
- Traits : largeurs en unités du viewBox, doublées sous 64rem et sur les vignettes.
- Les vignettes suivent le choix (tracé + teinte) : l'aplat repère disparaît sous le trait quand le poste est choisi.
- Playwright : lancer Chromium via `.claude/skills/awwwards/scripts/browser.mjs` (`launch()`), pas `chromium.launch()`.

## Phase 3 (QA) : à faire
Shoot complet et audit (agent captures), clavier (cases, focus du trait), LCP mobile, CLS ; vérifier hover.colorOnly ;
puis FICHE.md, RAPPORT.md, apercu.png.

## Phase 3 (QA) : faite (22/12)
Audit 0 FAIL ; contrôle 6 pages x 2 largeurs propre ; survol/focus du nom ajouté ; FICHE.md, RAPPORT.md, apercu.png écrits.

## Révision 1 (jury 1) : faite (22/12)
10 corrections traitées (9 faites, 1 non nécessaire : étape 04 prouvée) ; détail et preuves dans `REVISION-1.md`.
- H1 « Que voulez-vous faire à votre maison ? », bande « Et aussi » (services 05-09, lien `/devis/?travaux=`), vitrine de 3 chantiers.
- `/realisations/` : 7 chantiers de donnees.json, 4 photos max, filtre par type (script inline, `.chantier[hidden]`).
- Tracé : contours fermés hors de l'élément (Coupe.astro `couches`), aplat repère = `formes`.
- BlocDevis : zone + garanties ; FormDevis : type de travaux, surface, budget, échéance, pièces jointes.
- Photos : 26 fichiers recadrés (logo vert, cadres blancs) ; dimensions de site.ts régénérées.
Reste : og.jpg et apercu.png à refaire (ancien titre) ; LCP mobile de /realisations/ à mesurer.
Piège : les photos client portent souvent un logo vert en bas à droite (pas seulement un cadre blanc).

## Révision 2 (jury 2) : faite (22/12)
8 corrections faites (5 F2, 3 F3) ; détail et preuves dans `REVISION-2.md`. DESIGN.md complété (section « Révision 2 »).
- Aperçu pointillé `.apercu` (survol/focus case, survol pastille ; pastille cliquable), formulaire en 3 pas (`FormDevis`, `--pas`),
  coupe du choix dans `BlocDevis`, garanties en bande, délai marqué d'exemple, `<Coupe cadre=…>` sur /postes/,
  étiquettes de poste (réalisations, TVA), srcset (`public/photos/v/`, `src/data/variantes.ts`).
Pièges : `.etapes` est déjà pris (méthode de /devis/) : le formulaire utilise `.parcours` et `.form__pas`. Les variantes
photo sont générées par `variantes.py` (scratchpad d12-rev2) : à relancer si une photo change. Le formulaire passe en
`noValidate` avec JS (validation pas à pas) : sinon un champ requis masqué bloque l'envoi.
Reste : og.jpg / apercu.png (ancien titre) ; LCP mobile bridé à mesurer.

## Révision finale (revue de collection) : faite (22/12)
Détail et preuves dans `REVISION-collection.md`. Ouverture sur aplat minium (`.aplat` redéfinit les jetons), coupe centrée,
pastilles-cases `.marque` posées sur le dessin (légende 2 × 2 sous 64rem), compte et devis en pied ; enveloppe unique à
4 postes (`[data-enveloppe]`) ; couches fixes `fixe=` (démarches, réalisations, têtes) ; têtes intérieures sur aplat ;
fiche large toutes les trois sur /realisations/.
Pièges : `.pastille` = compteur de l'en-tête (ne pas réutiliser) ; les vignettes de la fiche large suivent la hauteur
de la grande photo (`height: 0; min-height: 100%`).
Reste : og.jpg et apercu.png (ancienne ouverture) à refaire.
