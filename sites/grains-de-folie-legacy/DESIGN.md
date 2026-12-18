**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full : contenu et routes gardés, système et composition neufs
- **Before** · `.hallmark/before.txt` : 208 FAIL, 90 REFLEX, 21 WARN (voir AUDIT.md)
- **Keeps** · routes (accueil, à propos, formules, salles, concepts, contact, devis), signature « Créateur d'émotions culinaires », bouton Devis dans la nav, palette noir et orange (vermillon), photos du client, liens `tel:` et `mailto:`, lien vers le devis du site actuel
- **Files** · `src/styles/{tokens,base,page}.css`, `src/layouts/Base.astro`, `src/components/{Nav,Photo,Rows,Closing}.astro`, `src/pages/*.astro`, `src/data/site.ts`
- **Shape** · Catalogue des formules (le tirage `ded605` donnait Conversational FAQ : écarté, une FAQ n'a pas de matière ici ; le job est le devis, la forme est un index de cinq formules). Miroir : un voisin traiteur obtiendrait un tirage différent ; ici la forme vient de l'offre en cinq lignes.
- **Theme** · Broadside, dealt 3/3, seed `restaurant-namur-event-caterer-4012·0b9c05d0·2026-12-18·r0`, colourway `bill`. Écartés : Squeeze (vert forêt, tuiles arrondies, étranger au noir et orange d'origine), Ink (teal, étranger à l'orange). Broadside garde le vermillon et le noir d'encre de la marque, sans reprendre de couleur de mémoire.
- **Chrome** · nav : bandeau (nom en Bevan, cinq liens, bouton Devis), filet de 5 pt au-dessus ; la barre qui se rétracte (draw) arrive en phase 2 · pied : énoncé (une phrase ajustée, faits en rangées, bouton), puis KywFooter
- **Hero** · affiche imprimée : GRAINS / DE FOLIE ajustés à la colonne 1 à 7, plaque photo cadrée en colonnes 8 à 12. Dérogation au Poster plein cadre : le thème interdit le texte sur photo.
- **Signature** · GRAINS / DE FOLIE en Six Caps ajusté à la mesure, « DE FOLIE » en vermillon (une ligne, pas un mot dans une phrase)
- **Sections** · Hero · Index des cinq formules · Atouts (rangées sur bande) · Compte « 11 » salles · Concepts d'hiver (2 plaques) · Références (texte) · Clôture énoncé
- **Material** · real : nom, baseline, cinq formules, onze salles, deux concepts, deux contacts nommés, références du site, photos du client · pictures : 7 photos du client, imprimées en duotone encre · absent : prix, horaires, avis, réseaux, GPS
- **Comp** · c1 retenu (voir comp.md)
- **Sweep** · phase 3

# DESIGN.md · Grains de Folie (legacy)

## Approche
Macrostructure : multi-pages à index ; empreinte `Heading|Body|Divider|Button|Image|Reveal` = Six Caps ajusté | Archivo Narrow | filet 5 pt | bloc plein encre | plaque cadrée double filet | aucun reveal. Posture : calme, imprimée, aucune chorégraphie (l'original n'avait que des apparitions Divi : un seul reveal au plus, prévu phase 2 ou aucun, le thème étant fixe).
Dérogations : hero Poster → affiche (texte jamais sur photo) ; reveals Divi supprimés ; `data-endpoint=""` sur le formulaire de devis (70) ; menu burger remplacé par une seconde ligne de liens sous 60rem.
Test miroir : un autre traiteur obtiendrait Conversational FAQ ou un hero plein cadre ; ici la combinaison affiche + index + compte de salles vient du contenu (cinq formules, onze salles). Décision changée : la forme du tirage.

## Thème
Broadside, `bill` (3/3, seed ci-dessus). Papier crème grainé, encre quasi noire, un vermillon. Six Caps (titres ajustés), Bevan (têtes de section, noms), Archivo Narrow (lecture). Photos : duotone encre sur papier (`base.css`), carrées, cadre double filet. Texture : grain seul (`.grained`).

## Tokens (extraits de `tokens.css`)
paper `oklch(92% 0.028 88)` · paper-2 `88.5%` · ink `oklch(18% 0.01 50)` · muted `43%` · accent `oklch(53% 0.19 33)` · rules 1 / 3 / 5 pt · rayons 0 · conteneur 1440 px, gouttière 64 px, 12 colonnes, espacement en pas de 4 px.

## Composants
- **Nav** : bandeau de 72 px, filet de 5 pt, lien courant souligné, bouton plein « Devis » (un plein par page).
- **Index des formules** (remplace la Carte, sans prix) : rangées nom Bevan colonnes 1 à 5, description 6 à 10, « Le détail » à droite ; filet de 5 pt en tête, filets fins entre lignes. Prix : « sur devis » marqué `data-placeholder`.
- **Rangées** (`Rows`) : étiquette Bevan à gauche, fait à droite ; pas de carte dans une carte.
- **Horaires** : sans objet pour un traiteur (dossier.md) ; remplacé par la clôture : adresse, téléphone, e-mail, zone. Aucun horaire inventé.
- **Pied (clôture)** : énoncé ajusté « Parlez-nous de votre événement », faits en rangées, un bouton ; mention de crédits ; puis `KywFooter` (bandeau clair du paquet, non repeint).
- **Photo** : `<figure>` + `data-slot` + `data-alt`, `width`/`height`, `srcset` 640/960/plein, hero `fetchpriority=high` et lazy ailleurs ; légende = un fait.
- **Formulaire** (devis) : bande vermillon, champs crème à filet d'encre, bouton d'encre ; états complets en phase 2.

## Sur-utilisation
- [x] 1. Un fichier Hallmark par étape lu ou lancé · preuve : `theme.mjs deal/draw/scaffold`, `sloplint --before`, `capture.mjs` (journal `.logs/legacy-*.log`)
- [x] 2. Tout colour et toute police par token · preuve : `page.css` ne contient que `var(--…)` (grep)
- [x] 3. noindex et mention KYW sur chaque page · preuve : grep des 8 pages de `dist/` (`noindex=1 kyw=1`)
- [x] 4. Aucun tiret cadratin, apostrophes typographiques · preuve : grep `—` et `–` sur `src/` (voir ETAT.md)
- [x] 5. Rien d'inventé (prix, avis, horaires, réseaux absents) · preuve : `site.ts` ne contient que des faits de `dossier.md`/`donnees.json`
- [ ] 6. sloplint rendu sur les pages construites · raison : QA en navigateur = phase 2 ; les FAIL 26a/34 du lint sur le HTML statique viennent du CSS externe non lu (base.css porte `overflow-x: clip` et `:focus-visible`, vérifié dans `_astro/*.css`)
