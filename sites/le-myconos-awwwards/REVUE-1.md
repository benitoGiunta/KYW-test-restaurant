# Revue awwwards · Le Myconos · passe 1

Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (avant DESIGN.md) : une carte-affiche de restaurant grec de ruelle, bleu des nappes sur fond blanc bleuté, gros titres condensés façon enseigne, quatre fonds (clair, nappe bleue, brique sombre, bleu nuit) qui se succèdent comme les zones d'une terrasse, et un rideau bleu entre les pages.

Hypothèses : captures et audit de `QA-revue1.md` repris tels quels (postérieurs au build : PNG 16:26 contre `dist/` 16:20). Compléments faits par moi sur mon propre serveur (port 4743, PID 27376, arrêté) : texte extrait des 5 pages du `dist/` confronté à `donnees.json` et `dossier.md`, 82 lignes de carte comparées nom et prix, liens (27, tous 200), JSON-LD, méta, alt, axe complet et débordement sur 5 pages x 2 largeurs (1440 et 390), contraste des jetons, menu mobile, captures de `/histoire/`, `/reservation/` et de la vraie `/404.html` (non couvertes par le shoot). LCP, CLS, FPS et clavier : chiffres du QA, non remesurés.

## Scores /10
- Design 8 : direction nette et cohérente (Big Shoulders sur bleu des nappes, `d-01-hero`, `d-05-scroll`, `m-04-scroll`), contrastes tenus (jetons 6,3:1 à 16:1 ; axe 0 violation sur 5 pages x 2 largeurs) ; la carte reste une liste sobre sans photo de plat (limite du dossier : aucune photo de plat).
- Usabilité 8 : appel à un tap (CTA 44 px), horaires lisibles, menu plein écran avec `aria-expanded` et Échap qui ferme (`menu-m.png`) ; la barre d'ancres de la carte est coupée sans indice (F3-2).
- Créativité 7 : rideau bleu de transition (`d-90-transition-a/b/c`), vent sur les nappes, sections colorées ; mais l'ossature reste proche d'un gabarit titre géant + liste.
- Contenu 8 : prix, noms, horaires et téléphone exacts, aucune invention, vouvoiement et typographie françaises propres, 0 tiret cadratin ; une source d'avis fausse (F1-1) et deux notes internes ou approximatives (F2-2, F2-3).
- Technique 9 : build OK, 0 erreur console, 0 requête en échec, 0 débordement, 0 cible < 24 px, JSON-LD `Restaurant` complet (adresse, 11 plages horaires, mercredi fermé, `hasMenu`), `lang="fr"`, un `h1` par page, LCP mobile 1,28 s, CLS 0 (QA).

## Findings

### F1 (majeur)
**F1-1 · T-faux · source d'un avis inexacte.** `src/data/site.ts:70` attribue « Toujours été satisfaite, ambiance familiale. » à « Sluurpy, avis d'une cliente ». `donnees.json` (l. 66-67) la donne à Trouve Ton Resto (Stéphanie L.) ; seul l'avis précédent est de Sluurpy. Rendu sur `/histoire/` (« Ce que disent les tables »). Correction : « Trouve Ton Resto, avis d'une cliente (sans date) ».

### F2 (mineur)
**F2-1 · photo horodatée 2005 visible sur `/histoire/`.** `histoire.astro:15` (`cle="fleurie"`, `src/lib/photos.ts:10`, fichier 10) montre en bas à droite « 26 5 2005 » en orange (`h10-m.png`, crop dans `cibles/photo10.png`) ; le dossier range ces photos parmi les points faibles du site actuel. Correction : recadrer sous la ligne de date (rapport d'image plus large avec `object-position` haut) ou remplacer par 05, 06 ou 04, sans horodatage ; ne jamais afficher 08 et 09.
**F2-2 · note éditoriale visible.** `site.ts:64` : « Le mois varie selon les sources : il reste à confirmer. » est du jargon de dossier sur une page publique. Correction : supprimer la phrase (l'année 1986 suffit), l'incertitude reste dans le commentaire de `site.ts:4`.
**F2-3 · consigne non fondée.** `reservation.astro:27` : « Plats à emporter : une mention en vitrine, à demander sur place. » Le dossier ne donne que la mention en vitrine (photo 01) ; « à demander sur place » est une procédure inventée. Correction : « Une mention « Plats à emporter » figure en vitrine. », ou retirer la phrase.

### F3 (finition)
**F3-1 · `site.ts:66` « La maison se décrit en trois mots : cuisine grecque simple et fraîche, cadre familial et authentique »** : ce sont deux groupes de mots, pas trois (et « authentique » est du vocabulaire du site actuel). Correction : « La maison se décrit ainsi : … ».
**F3-2 · barre d'ancres de la carte** (`carte-mid-d.png`, 1440 px) : 12 entrées dont la dernière visible est coupée (« SPÉCIALITÉS DU CHEF : POISSONS E »), sans dégradé ni flèche pour signaler le défilement. Correction : fondu de bord ou deux rangées.
**F3-3 · avis de fermeture daté en dur** (« Fermé les 23, 24, 25, 30 et 31 décembre et le 1er janvier 2027 ») : périmé dès le 2 janvier 2027 et répété deux fois par page (WARN audit, accueil et réservation : bloc horaires puis pied de page). Correction : un seul emplacement (pied de page) et date de fin de validité côté données, ou accepter comme maquette datée du 17/12/2026.
**F3-4 · à vérifier** : `index.astro` (section « Le soir, la brique ») cite « son bois et ses appliques » ; les `sujet` des photos 02 à 04 ne mentionnent que brique, tables dressées, lumière chaude et décor grec. Je n'ai pas ouvert les photos une à une : à confirmer, sinon retirer « appliques ».

### Faux positifs écartés (ne pas corriger)
- QA : violation axe `color-contrast` « 404 » (#6b787d sur #fbfaf8) : c'est la réponse brute de `serve.mjs`. La vraie `/404.html` (h1, `lang`, noindex, pied KYW) a 0 violation axe à 1440 et 390 (`d-404html.png`, `m-404html.png`).
- Audit : « pas de robots.txt » (variante noindex, conforme au prompt) ; « pas de sitemap » (`sitemap-index.xml` servi en 200) ; cible de 128 x 20 px sur la 404 brute.
- 224 contrastes « à vérifier » sur la carte : axe n'en tire aucune valeur (lignes superposées par l'effet de survol) ; les jetons donnent 6,3:1 minimum.
- `/reservation/` et `/histoire/` non capturées par shoot : captures faites ici, 0 débordement, 0 erreur, 0 axe.

## Ce qui est bien (à ne pas casser)
1. Carte de 82 lignes exacte au centime face à `donnees.json` (2 faux écarts de mon script, vérifiés à la main), menus de groupe à 40 € et 55 € repris mot pour mot, horaires et mercredi fermé corrects partout (page, JSON-LD).
2. Palette et rythme des fonds (nappe bleue, brique, bleu nuit) : identité propre à ce restaurant, contrastes mesurés, menu mobile plein écran soigné et accessible.
3. Honnêteté du contenu : téléphone seul comme mode de réservation (pas de faux formulaire), citation de presse avec « média et date non précisés », e-mail et note Google absents plutôt qu'inventés.

## Décompte
F0 : 0 · F1 : 1 · F2 : 3 · F3 : 4. Publiable après correction de F1-1 et des trois F2.
