# Revue legacy · Englebert · passe 1

Verdict : BLOQUANT (1 F0, 2 F1, 6 F2, 8 F3)

Lecture en une ligne de l'idée du site (avant DESIGN.md) : le site d'un avocat de la liberté d'expression, clair et posé, porté par l'orange de sa carte et par ses écrits.

Scores /10
- Design : 7. Identité tenue (carte orange, une seule grotesque, `home/planche.png`) ; pages intérieures plus plates, photos recadrées en bandeau.
- Usabilité : 7. Téléphone visible partout, menu mobile qui ouvre et se ferme à Échap ; les textes de doctrine ne sont pas cliquables un à un.
- Créativité : 5. Signature limitée à la carte et aux traits orange ; le reste est une suite de listes et de colonnes.
- Contenu : 7. Propre à ce cabinet, aucun chiffre ni promesse inventés ; répétitions et mentions à corriger.
- Technique : 8. 0 erreur console, 0 lien interne mort, 0 débordement (14 pages à 390 et 1440 px, accueil à 320, 768, 1024, 1180, 1280), LCP mobile 644 ms, CLS 0 (`QA-revue1.md`).

## Contrôles passés
- Build : 14 pages, exit 0.
- Grep § 9 : « spécialisé » et « spécialisation » prouvés (site du cabinet et CV 2020 : médias 2007, droit d'auteur 2012) ; les « 10% » viennent du code, pas du texte.
- Aucun avis, résultat, client nommé, tarif inventé, formulaire ; ni Élodie De Backer ni Audrey Adam ; « Mes causes » absent.
- `noindex`, mention maquette et logo KYW sur les 14 pages ; un seul `h1` ; `lang="fr"` ; lien d'évitement au premier Tab ; JSON-LD `LegalService` avec l'adresse.

## Findings

### F0 bloquant
- **F0-1 · deontologie · Mentions incomplètes** (`src/pages/mentions-legales.astro:8-11`, capture `mentions-legales-1440`). La page ne nomme aucun avocat ni son barreau d'inscription (déontologie § 7). Elle dit seulement « Les avocats du cabinet ». Correction : ajouter dans Identification « Avocat : Jacques Englebert, avocat au barreau de Namur. »

### F1 majeur
- **F1-1 · Voix extérieure dans les mentions du cabinet** (`mentions-legales.astro:11` et `:14`). « Le cabinet indique disposer d'une assurance » : on lit une note de relecteur, pas le cabinet. « Hébergement du site actuel : Glucône » : faux pour le site présenté. Correction : « La responsabilité professionnelle est couverte par une police d'assurance spécifique. » ; retirer le bloc Hébergement.
- **F1-2 · Liste répétée deux fois** (`/droit-de-l-information/`, captures `droit-de-l-information-1440` et `-390`). Huit termes sous le `h1`, puis un paragraphe qui les redonne avec cinq autres. L'audit signale aussi la phrase répétée. Correction : une seule liste, complète (avec blasphème, apologie du terrorisme, chiens de garde de la démocratie), et supprimer le paragraphe.

### F2 mineur
- **F2-1 · Publications illisibles** (`src/components/Liste.astro:10` ; Doctrine, Opinions, Actualité). Aucun titre n'est cliquable ; un seul lien renvoie à englebert.info, l'adresse que ce site doit remplacer. Correction : lier chaque titre à l'URL de son article quand `site-actuel/` la donne ; sinon libeller le lien « sur le site actuel » et le signaler au cabinet.
- **F2-2 · Charte RGPD perdue** (`src/pages/vie-privee.astro:12-13`). Le site d'origine la propose ; son URL est dans `donnees.json:179` (`RAPPORT.md:30` la dit inconnue). La durée de conservation de 10 ans manque aussi. Correction : ajouter le lien et la durée, pour les pièces du dossier client, comme dans la charte.
- **F2-3 · Opinion la plus récente retirée** (`/nos-opinions/`). Le texte du 23 mars 2026 (blasphème, Havelange) est écarté sans motif écrit (`RAPPORT.md:30`) ; la page s'arrête en septembre 2023. Rien dans la source n'indique un dossier du cabinet. Correction : le rétablir, ou écrire le motif.
- **F2-4 · Inscription attribuée au cabinet** (`src/components/Pied.astro:6`). « Cabinet d'avocats à Namur, inscrit au barreau de Namur » : les sources prouvent l'inscription de Jacques Englebert, pas celle de la société. Correction : « Jacques Englebert, avocat au barreau de Namur. »
- **F2-5 · Accueil : trois matières deux fois de suite** (capture `home/d-02-scroll`, `m-01` à `m-03`). La liste du héros est reprise juste après sous « Trois matières » : au mobile, deux écrans redisent la même chose. Correction : garder les liens du héros et réduire la section (sans le titre répété), ou l'inverse.
- **F2-6 · Police chargée chez Google** (`src/layouts/Base.astro:28-30`). L'IP du visiteur part chez un tiers que la page vie privée ne cite pas ; l'audit compte 2 TTF et 184 Ko. Correction : héberger Schibsted Grotesk en woff2 dans le site.

### F3 finition
- **F3-1** « Cabinet d'avocat » (`index.astro:7` et `:11`) contre « Cabinet d'avocats » (description, pied) : choisir une forme.
- **F3-2** Citation d'accueil à la première personne sans auteur : ajouter « Jacques Englebert ».
- **F3-3** `Liste.astro:6` : titre masqué « Publications et dates » aussi sur la page des colloques ; l'adapter par page.
- **F3-4** Pied et liens du pied à 16 px, sous les 17 px de la déontologie § 8 (mesure `getComputedStyle`).
- **F3-5** Recadrages : titres de livres coupés sur Doctrine et Opinions (bandeau à 1440), robe réduite à une bande sur Procédure civile.
- **F3-6** axe (modéré) : `landmark-no-duplicate-contentinfo` sur les 14 pages (`.pied` et pied KYW) ; `region` sur `.reperes` au mobile.
- **F3-7** Ni canonical ni `twitter:card` ; titre de 73 caractères sur droit de l'information.
- **F3-8** Mentions : le lien mène à l'accueil d'avocats.be, pas au code de déontologie.

## Ce qui est bien (à ne pas casser)
1. La carte orange en ouverture et les traits orange sur les matières : la marque du cabinet, sans cliché juridique.
2. Honoraires : cinq lignes claires tirées des conditions générales, sans honoraire de résultat ni montant inventé.
3. Coordonnées et mise en garde de confidentialité sur chaque page utile ; bandeau téléphone et adresse au mobile.

## Notes de contrôle
- `sloplint --url` (13 routes) : 9 FAIL (règle 58, mots par écran, pages de texte), 44 REFLEX, 13 WARN ; `RAPPORT.md:17` annonce 0 FAIL, non reproduit (les waivers du CSS ne semblent pas lus dans ce mode). Sur fichiers `dist/`, les FAIL sont faux (chemins `base`).
- Captures complémentaires (11 pages non couvertes par le QA) : faites hors dépôt, dans le scratchpad de la session.
- Hors site : le lien entre l'entrée « De Backer » de `data/avocats.json` et ce cabinet reste à vérifier avant tout démarchage.
