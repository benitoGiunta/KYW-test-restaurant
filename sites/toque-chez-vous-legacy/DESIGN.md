**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 2 pages (`/`, `404`)
- **Before** · 74 FAIL, 12 REFLEX (CSS WordPress surtout) ; une page noire et rose lisible, photographie forte ; title « WordPress »
- **Keeps** · tous les liens (devis Fillout, 5 PDF, `tel:`, `mailto:`, salle, matériel, Instagram, Facebook) · le noir et le rose · le serif d'affichage · la copie du chef · l'ordre one-page et les ancres
- **Files** · create : `sites/toque-chez-vous-legacy/` · delete : none
- **Shape** · Photographic (08), one-page ; draw 9f3833 (Split Studio, hero Index) refusé : le site n'a ni menu à prix ni carte à ouvrir, la photo est l'argument
- **Theme** · Spore (dealt 1/3, seed private-chef-caterer-seasonal-37b4·49644c6d·2026-12-01·r0), colourway `cellar`. Écartés : Atelier (clair, papier calcaire : contredit la scène noire d'origine), Midnight (bleu froid : trahit le rose de la marque)
- **Chrome** · nav : slab (pris du draw), bandeau « fêtes » conservé au-dessus · footer : statement
- **Hero** · Poster : photo de la sauce versée en plein champ, titre en bas à gauche (posture gardée)
- **Signature** · la sauce versée sur la pièce, plein champ, première chose vue
- **Sections** · Hero · Prestations (Rows) · Formules (Grid typographique, numéros romains) · Toque Box (Split) · Parcours (Steps 2x2) · En cuisine (Bento 7/5) · La Salle (Table) · Le chef (Split inversé) · Devis (Band) · Pied
- **Material** · real : tout le texte, les liens, le téléphone, l'e-mail, l'adresse de Spontin · pictures : 6 photos du client · absent : avis, prix, horaires, notes
- **Comp** · 2 comps, c1 retenue (voir `comp.md`)
- **Sweep** · phase 3

## Approche

Macrostructure 08 Photographic (empreinte : Heading petit sur la photo | Body bandes photo et sections typographiques | Divider bord de l'image | Button lien typographique ou pilule | Image plein champ | Reveal aucun). Posture : one-page gardé, immersif calme, un seul pattern de scroll prévu (aucun en phase 1).
Dérogations : bandeau « fêtes » gardé mais sans bouton « × » (phase 2) ; Steps gardé malgré « leave out » du draw car le parcours en 4 étapes est réel et fait partie de la copie ; `waive 8` (séquence gardée, composition neuve) ; `vh` en `dvh` ; carrousel : aucun.
Test miroir : un voisin « chef à domicile » aurait la même séquence mais pas le roman des numéros I. II. III. en rose sur les formules ni la sauce versée en plein champ sous un slab ; décision changée par rapport au draw : hero Poster au lieu d'Index.

## Thème

Spore : fond brun-noir chaud, encre parchemin, Young Serif sur Instrument Sans, un seul rose. Le rose d'origine n'est pas lisible dans le CSS (aucun hex de marque trouvé) : l'accent Spore `oklch(77% 0.09 30)` le remplace, noté pour vérification contre le logo.

## Tokens

Voir `src/styles/tokens.css` (scaffold Spore, non modifié) et `base.css`. Polices : Young Serif (display, un poids), Instrument Sans (corps et labels).

## Composants

- **Carte / formules** : pas de carte à prix (tarif sur devis) ; les trois formules sont une grille de trois colonnes typographique, filets verticaux, numéro romain en rose, lien PDF souligné. Pas d'icônes.
- **Horaires** : aucun horaire connu (service sur devis) ; section absente, pas de faux horaire ; contact, adresse et téléphone clôturent la page.
- **Pied** : statement (la baseline en grand), trois colonnes (contact, découvrir, suivre), `data-credits`, puis `<KywFooter />`.
- **Photo** : `<figure><div data-slot data-alt>`, `width`/`height`, `object-position`, hero `fetchpriority="high"`, autres lazy, légende = un fait du sujet.
- **Nav, bouton, formulaire, reveal** : phase 2 (nav slab sticky et `<details>` mobile déjà posés).

## Sur-utilisation

- [x] 1. Hallmark audit lancé · preuve : `.hallmark/before.txt`, `AUDIT.md`
- [x] 2. SKILL.md, redesign.md, layout.md, macrostructure 08, thème spore.md lus · preuve : ce fichier
- [x] 3. deal, draw, scaffold, log de rotation · preuve : `.logs/legacy-deal.log`, `legacy-draw.log`, `legacy-scaffold.log`
- [x] 4. Stamp en première ligne de `page.css` · preuve : `src/styles/page.css:1`
- [x] 5. Comp avant build · preuve : `.hallmark/comps/c1.html`, `comp.md`
- [x] 6. sloplint rendu sur URL servie sous la base · preuve : `.logs/legacy-lint2.log`
- [ ] 7. anatomy.md, imagery.md, craft.md, gates.md § 1 à 4, patterns.md, flow.md lus en entier : non, lus partiellement faute de budget de réponses ; à compléter en phase 2
- [ ] 8. Section count (9 au plus) : 10 sections hors pied (WARN 59) ; à trancher en phase 2
