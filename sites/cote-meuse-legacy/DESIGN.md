**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full ; Before : site Wix cotemeuse.com (AUDIT.md) ; Keeps : 7 routes, tél., mailto, réseaux, menu 48 € ; Files : `src/styles/{tokens,base,page}.css`, `src/components/*`, `src/pages/*`
- Shape : Conversational FAQ (draw 63be0b), les questions du client portent l'accueil
- Theme : Solstice (dealt 3/3, seed restaurant-namur-boat-river-c9a4·1d4bbded·2026-11-30·r0) ; écartés : Spore, Vellum
- Chrome : bandeau nav, pied en lettre de clôture ; Hero : Poster ; Signature : chiffres des ponts en Yeseva, filet doré sous chaque question
- Material : photographies du client ; Comp : c1 (comp.md) ; Sweep : phase 3

# DESIGN · Côté Meuse, variante legacy

## Approche
Macrostructure d'origine : site Wix multipage, hero photo plein écran (Poster), carte en image. Gardé : sept routes, posture calme, hero photo. Dérogations : texte translucide sur photo remplacé par scrim brun (gates 8, 44) ; carte en image remplacée par du texte ; boutons Wix remplacés par la pilule vermillon + lien souligné.
Test miroir : un voisin avec le même site ne ferait pas de l'accueil une suite de questions-réponses avec numéro et filet doré collant ; décision changée : la FAQ remplace « hero, trois cartes, CTA ».

## Thème
Solstice : le papier crème et le brun de l'original en sont la matière. Écartés : Spore (sombre, contredit la palette claire d'origine) ; Vellum (blackletter, trop ecclésial pour un bateau). Tokens lus dans `src/styles/tokens.css` : papier oklch(94% .03 80), encre oklch(27% .05 50), vermillon oklch(54% .20 24) (primaire, focus, un prix), or oklch(74% .14 75) (filets seulement). Polices : Yeseva One, Archivo, Archivo Narrow (Google Fonts, display=swap).

## Composants
- Carte : Rows en 3 colonnes (entrées, plats, desserts), prix unique 48 € en `tabular-nums` ; plats sans prix (inconnus).
- Horaires : Schedule `<dl>`, jours fermés en `--color-muted` non barrés, dits une fois dans le pied ; une ligne `.fill` « heures à confirmer ».
- Ponts : liste ordonnée de trois lignes, chiffre en Yeseva.
- Pied : letter close, adresse, horaires, traiteur, réseaux, `data-credits`, puis KywFooter.
- Photo : `<figure data-slot data-alt>`, width/height, srcset 640/1280/1920, hero `fetchpriority=high`.
- Nav (retrait), bouton, formulaire (mailto, `data-endpoint=""`), reveal : phase 2.

## Sur-utilisation
- [x] 1. deal, draw, scaffold lancés · preuve : .hallmark/log.json, .logs/deal.log, draw.log, scaffold.log
- [x] 2. Stamp en tête de page.css · preuve : src/styles/page.css:1
- [x] 3. Gate 19, aucun tiret cadratin · preuve : contrôle Python sur src et dist
- [x] 4. Pied KYW, noindex, mention sur 8 pages · preuve : grep dist
- [ ] 5. Références Hallmark lues en entier (SKILL.md, redesign.md, gates.md, layout.md, anatomy.md) : non faites, budget ; seuls themes/solstice.md et les sorties de scripts lus. À faire en phase 2.
