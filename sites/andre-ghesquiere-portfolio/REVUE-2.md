# Revue portfolio · Julie André et Blaise Ghesquiere · passe 2

Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : les trois mots du cabinet (Respect, Écoute, Transparence) empilés en très grand, dont les interlignes s'ouvrent au défilement pour laisser entrer des faits du cabinet.

Bilan : F0 = 0, F1 = 0, F2 = 0, F3 = 12. Les 5 corrections annoncées par REVISION-1 sont vérifiées sur le `dist/`.

## Vérification de REVISION-1

| id | état | preuve |
|---|---|---|
| R1-1 (F1) focus sous l'en-tête | tenue | Tab puis Maj+Tab sur les 6 pages à 1440 et 390 px : 0 focus masqué. Ancres après clic réel depuis une autre page (7 cas, 2 largeurs) : `top` = 72 pour un en-tête de 72 px. |
| R1-2 droit patrimonial | tenue | « Famille, jeunesse, droit pénal, droit patrimonial, internement et circulation routière. » |
| R1-3 « elle » sans antécédent | tenue | « cette aide est gratuite ou partiellement gratuite selon les revenus. » |
| R1-4 répétition du hero | tenue, avec un effet de bord (R2-1) | La troisième phrase est « Julie André et Blaise Ghesquiere, barreau de Namur-Dinant. » |
| R1-5 TVA | tenue | « TVA : BE 0817.612.901 » sur la ligne de Julie André (pied du site actuel). |

## Contrôles
- Contrôle métier (`QA-revue2.md`) : aucune ligne ALERTE, « à juger » ni montant. Les 3 liens avocats.be répondent 200.
- Grep § 9 sur `dist/` : aucune occurrence à retenir (seuls « selon le contrat », « selon les revenus » et la mention du pied).
- Couples avocat / matière (accueil, page matières, fiches) conformes à `donnees.json`. Agrément de médiation limité à la matière familiale. Aucun formulaire, montant, avis, chiffre, promesse, « spécialiste » ni cas client.
- Mentions : 2 avocats, barreau, 2 BCE, adresse, 3 `tel:`, `mailto:`, ordres, lien du code. Aucun `sessionStorage` ni cookie dans le `dist/`.
- 6 pages à 9 largeurs (320 à 1440 px) : 0 débordement, 0 erreur console, 0 requête en échec, aucun texte sous 17 px hors pied KYW, aucune cible sous 44 px à 390 px hors prose et pied KYW.
- axe complet sur les 6 pages à 390 et 1440 px : 0 violation. 164 liens internes et ancres : 0 mort.
- 1 `h1`, noindex, mention et logo KYW sur les 6 pages. `og.jpg` à jour avec le premier écran.
- Pages hors crawl (`/avocats/`, `/contact/`, `/mentions/`), menu mobile, accueil sans JavaScript et en mouvement réduit : rien de cassé (`.shots-andre-ghesquiere-portfolio-revue2/cible/`).
- L'audit signale l'absence de `robots.txt` et de sitemap : faux positifs, les fichiers sont dans le `dist/`.

## Scores /10
- Design : 7,5. Hero typographique net, palette brune et rose cohérente, photos réelles (`home/planche.png`, `cible/p-bureau.png`).
- Usabilité : 8. Téléphone au premier écran à 9 largeurs sur les 6 pages, clavier et ancres justes. L'adresse manque en haut de 3 pages (R2-4).
- Créativité : 6,5. La pile qui s'espace est propre au cabinet ; les pages intérieures répètent le motif avec moins d'effet.
- Contenu : 7,5. Tout se rattache aux sources ; quelques redites.
- Technique : 8,5. 0 violation axe, LCP mobile inférieur à 1 s, CLS 0 (QA) ; une image de 346 Ko sans `srcset`.

## Findings (tous F3, aucun ne bloque la publication)

- **R2-1 · F3** · `src/pages/index.astro:13`. Les deux noms se lisent deux fois sur le même écran : `h1` « Julie André et Blaise Ghesquiere, avocats à Namur », puis « Julie André et Blaise Ghesquiere, barreau de Namur-Dinant. » (`home/planche.png`, `m-01-hero`). Correction : « Avocats au barreau de Namur-Dinant. »
- **R2-2 · F3** (R1-6) · `src/pages/mentions.astro:16`. Le GSM, sans libellé, suit le numéro de TVA : « TVA : BE 0817.612.901. 0485 74 05 37 » (`cible/p-bureau.png`). Le titre professionnel manque aussi. Correction : « Julie André, avocate au barreau de… », puis « GSM : … ».
- **R2-3 · F3** (R1-7) · `src/pages/contact.astro:17`. « et ont lieu au cabinet » figure dans `donnees.json` (`rendez_vous.lieux`) mais pas dans le texte du site actuel. « Par téléphone ou par e-mail » se lit deux fois. Correction : « Vous pouvez aussi appeler chaque avocat sur son GSM. »
- **R2-4 · F3** (R1-8) · `src/pages/avocats.astro:9`. « Tous deux exercent à Namur. » est du remplissage. L'adresse manque au premier écran de `/avocats/`, `/matieres/` et de la 404, à toutes les largeurs. Correction : mettre l'adresse à la place de cette phrase.
- **R2-5 · F3** (R1-9) · « Médiation » et « Droit collaboratif » restent sous « Matières » (accueil, fiches, page). Titre proposé : « Matières et modes amiables ».
- **R2-6 · F3** (R1-10) · `src/data/site.ts`, présentation et dénomination : apostrophes droites (« d'assurer », « l'écoute », « d'avocats ») à côté de « ’ » ailleurs.
- **R2-7 · F3** (R1-11) · La trame de points grise et granule les portraits, surtout celui de Blaise Ghesquiere (`cible/p-mobile.png`).
- **R2-8 · F3** (R1-12) · `photos/porte-pierre.webp` pèse 346 Ko, sans `srcset` (accueil et contact). Viser 200 Ko au plus.
- **R2-9 · F3** (R1-13) · `src/motion/empile.ts`. À 700 px de défilement en 1440x900, « Famille, jeunesse et droit pénal, notamment. » reste coupée à mi-hauteur par « TRANSPARENCE » (`cible/sig-700.png`).
- **R2-10 · F3** · `src/components/Avocats.astro:11`. « À Namur depuis 2001 » se lit comme une domiciliation. La source dit « avocate à Namur depuis 2001 ». Correction : « Avocate à Namur depuis 2001 », « Avocat à Namur depuis 1997 ».
- **R2-11 · F3** · `src/pages/avocats.astro:21`, `.chapo` (`base.css:88`). Les biographies entières sont composées dans la police de titre, étroite : lecture plus lente que dans la police de texte (`cible/p-mobile.png`). Passer les biographies en `--f-body`.
- **R2-12 · F3** (R1-14) · Pied KYW en 12 px. Paquet partagé `packages/kyw-footer` : à traiter par la session mère.

## Ce qui est bien (à ne pas casser)
1. Contenu strictement factuel : couples avocat / matière exacts, médiation limitée à l'agrément prouvé, aucun remplissage inventé sur les matières.
2. `scroll-padding-top` unique : clavier et ancres sont justes sur toutes les pages.
3. Premier écran de l'accueil (nom, adresse, téléphone) à toutes les largeurs, et tout reste lisible sans JavaScript.

## À confirmer avec le cabinet avant toute mise en ligne (hors site)
Adresse 343 boîte 4 (BCE, annuaire) contre 317 (site actuel) ; GSM de Me Ghesquiere (0475 sur le site, 0495 à la BCE) ; numéro de TVA de Me Ghesquiere non publié.
