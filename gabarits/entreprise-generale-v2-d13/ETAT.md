# ETAT d13 « Une question à la fois » (phase 3 build faite, 24/12/2026)

## Fait
- `DESIGN.md`, copie du socle, polices `src/styles/fonts/` (DM Serif Display 400, Manrope variable), palette nuit.
- 21 pages (accueil, réalisations + 9 fiches, 6 services, devis, entreprise, zone, 404). Build OK.
- `controle-gabarit` : 0 FAIL, 19 WARN (`controle.json`) : 16 page-pauvre (fiches et services peu documentés, voulu),
  3 cliche-metier (« devis gratuit », « 25 ans d'expérience » : faits du dossier).
- Parcours vérifié à 1440 et 390 : 6 questions, récapitulatif, erreurs en français, succès, aucune erreur console.

## Où sont les choses
- `src/components/Demande.astro` : pas à pas au-dessus de `Formulaire.astro` (validation et succès du socle) ; segments,
  encart, localStorage `eg2-d13-demande`, repli `mailto:`. Prop `reponse` (ouvre à la question 2), `plein`.
- `src/data/demande.ts` : questions, choix, photo d'encart par type, capacité BCE par service, textes de la page devis.
- `src/styles/d13.css`, `tokens.css` ; `Base.astro` : fond sombre, `appeler` en en-tête ; `action={null}` sur accueil et devis.

## Fait en phase 2 (signature et mouvement, détail dans DESIGN.md › Mouvement)
- `Demande.astro` : `ecrireQuestion`, `glisser`, `choregraphie(avant)`, `enVue()` (ramène la question en vue après
  une réponse), entrée de l'encart dans `encart()` ; tout passe par `anime()` = `html.motion`.
- CSS : segments `::after` en scaleX, lettres `.ecriture .lettre`, survol des blocs, encart au-dessus à 390, chapô
  masqué au récapitulatif, récapitulatif en grille (bureau), questions 2 à 6 centrées dans la hauteur.
- `src/components/Cascade.astro` (inclus par `Base.astro` en M1) + `data-motion="cascade"` sur 4 sections de l'accueil.
- Images fixes vérifiées à 1440 et 390, mouvement et reduced motion : repos (Q1, 7 blocs, 1 segment), 50 % (Q3,
  3 segments, encart), 100 % (récapitulatif, 6 segments, bouton dans l'écran à 1440×900 ; à 390 il se défile, voulu).
  Aucune erreur de console. Planche avec l'étalon loamhouse : compteur passé en ambre.

## Fait en phase 2b (pages intérieures, cahier › pages_interieures)
- Réalisations : filtre en HTML d'abord (radios masqués dans 7 blocs 4 + 3, une règle `:has(#type-x:checked)` par
  service posée par `<style is:inline set:html>` dans le slot ; script = compte annoncé seulement) ; chaque bloc porte
  son nombre de réalisations ; cartes et filtre sous un même `[data-filtrable]`. Vérifié : « Intérieurs » → 2 cartes.
- Service : rangée « Quels travaux ? » des six services en petits blocs (`nav.rang`, service courant en ambre,
  `aria-current`) au-dessus du duo résumé / compris / capacité BCE | photo ; demande ouverte à la question 2.
- Fiche : type en pastille ambre, texte en chapô, nombre de photos ; section « Les travaux concernés » (blocs `.lies` :
  nom lié, résumé, inclus de chaque service lié) avant la demande pré-remplie.
- Devis : prop `etapes` de `Demande` = nom de chaque question sous les six segments (≥ 640 px ; passé en clair, courant
  en ambre, synchronisé dans `montrer()`).
- Zone : note sous les 4 blocs (la commune exacte se donne à la question 2). 404, entreprise : inchangés (conformes).
- Hauteur du premier bloc (1440 / 390) : accueil 828 / 767 ; réalisations (section) ≠ ; fiche 708 / 822 ; service
  736-827 / 970-1176 ; devis 828 / 603 (même hauteur que l'accueil à 1440 : les deux demandes pleine page remplissent
  l'écran, exigé par le cahier ; tête, étapes nommées et absence de chapô les distinguent) ; entreprise 353 / 338 ;
  zone 625 / 530 ; 404 674 / 502.
- Mots visibles (controle) : fiches 156-220, services 178-238, zone 145 ; réalisations, devis, entreprise, 404 au-dessus
  du seuil ou hors règle. Cibles du cahier sans seuil : rien n'a été gonflé.
- `controle-gabarit` : 0 FAIL, 19 WARN (16 page-pauvre, 3 cliche-metier) ; `controle.json` à jour. Aucune erreur console.

## Fait en phase 3 (QA, build)
- capture-gabarit (`qa/captures/`), controle-gabarit : 0 FAIL, 19 WARN (`qa/controle-build.json`).
- Marges du filtre des réalisations et des cartes corrigées (`d13.css`) ; les captures de `qa/captures` datent d'avant.
- `apercu.png`, `FICHE.md`, `RAPPORT.md` écrits.

## Reste
- Rien pour le build ; revue par le rôle suivant.

## Pièges
- La légende de la question 1 est flottée (sinon le navigateur la pose hors de la mise en page du fieldset).
- Le socle écoute `submit` sur le formulaire ; `Demande` écoute sur le conteneur (passe après) pour rouvrir l'étape fautive.
- Page sans Demande pleine : `.demande--plein` n'est posé que sur accueil et devis.
- Mouvement : la question en cours est découpée en `span.lettre` le temps de l'écriture (≤ 1 s) puis rendue en texte ;
  un appel à `montrer()` pendant l'écriture la termine (`finirEcriture`). Ne pas styler `legend` par `:first-child`.
- `Demande` : `segments` (barres) et `nomsEtapes` (libellés) sont deux listes distinctes ; ne pas les fusionner dans
  un même `querySelectorAll` (les index se décalent).
- Un texte avec « ? » dans un composant (rang des services) doit passer par `fr()` (FAIL typo-espace-ponctuation).
- `[data-motion='cascade']` : le masquage M1 du socle est neutralisé par `:not(.est-visible)` (spécificité 0,3,1).
