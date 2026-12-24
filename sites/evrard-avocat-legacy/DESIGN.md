# DESIGN · Avocats Evrard · legacy

**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full. Before : AUDIT.md. Keeps : faits, liens tel et mailto, les deux portes, bleu du logo, PT Sans. Files : src/.
- Shape : accueil à deux portes puis pages par parcours (kept). Empreinte : Overpass | PT Sans | filets | bouton plein bleu | photo en bandeau | un reveal (phase 2).
- Theme : brand (bleu du logo #0d539b). Deal road-traffic-law-firm-0ee8 r0 écarté : Coral (matière papeterie), Console (fond sombre, public en stress), Dose (vert pharmacie) ; le logo impose la marque.
- Chrome : barre à logo à gauche et bouton téléphone ; pied en colophon puis pied KYW.
- Hero : Index, titre à gauche, deux panneaux à droite.
- Signature : les portes d'origine deviennent des panneaux de direction sur un poteau.
- Sections (accueil) : cabinet, tribunal de police (rangées), cinq étapes (route numérotée), autres matières, lieux et horaires, appel.
- Material : photos du site du cabinet (route, casque et vélo, Namur de nuit) ; véhicule accidenté et portrait de banque écartés.
- Comp : 2, c2 (comp.md). Draw fe156c, refusés : Conversational FAQ, search-led bar, mast, sticky booking bar, Switcher de menu (shape et nav conservées, pas de réservation en ligne).

## Approche
Macrostructure conservée (hub à deux parcours), posture calme. Trois domaines fusionnés en un : /, infractions/, victimes/, autres-matieres/, contact/, mentions/ (avec vie privée).
Test miroir : les panneaux et les étapes en route ne conviennent qu'à un cabinet de roulage.
Dérogations : cookies supprimés ; formulaire data-endpoint="" sans envoi.

## Tokens (depuis src/styles/tokens.css)
```css
--color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);
--color-paper: oklch(98.6% 0.004 250); --color-paper-2: oklch(95.6% 0.012 250); --color-paper-3: oklch(92% 0.02 250);
--color-ink: oklch(23% 0.035 255); --color-ink-2: oklch(34% 0.035 255); --color-muted: oklch(46% 0.03 255);
--color-rule: oklch(86% 0.018 250);
--color-accent: oklch(44% 0.135 254); --color-accent-ink: oklch(99% 0.004 250); --color-focus: oklch(56% 0.17 254);
--font-display: "Overpass", ui-sans-serif, sans-serif; --font-body: "PT Sans", ui-sans-serif, system-ui, sans-serif; --font-outlier: var(--font-body);
```
Corps 18 px (texte secondaire 17 px), conteneur 1280 px, rayon 10 px.

## Composants
Matières en rangées (nom, phrase) ; parcours en liste numérotée reliée ; horaires en dl, jour fermé atténué ; lieux en trois colonnes ; photos en bandeau ; cibles 44 px.

## Sur-utilisation
- [x] 1. Audit avant refonte · preuve : AUDIT.md, .hallmark/before.txt
- [x] 2. Deal et draw journalisés · preuve : .hallmark/log.json, draw fe156c
- [x] 3. Deux comps · preuve : comp.md, .hallmark/comps/planche.png
- [x] 4. Stamp en première ligne · preuve : src/styles/page.css:1
- [x] 5. sloplint sur src sans FAIL ni REFLEX (3 WARN) · preuve : .logs/evrard-sloplint-src.log ; rendu à confirmer en phase 2
