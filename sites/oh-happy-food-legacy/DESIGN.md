**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full, contenu et wiring gardés, système et composition neufs
- **Before** · sloplint 79 FAIL / 62 REFLEX / 63 WARN ; captures desktop et mobile ; voir AUDIT.md
- **Keeps** · routes /, /about-us, /our-services, /ateliers, /teambuilding, /ateliers-extrascolaires, /stages-pour-enfants, /agenda, /contactus ; philosophie en 4 phrases ; téléphone, mail, adresse ; lien Facebook Les Epicurieux ; posture calme ; formulaire de contact
- **Files** · `src/styles/{tokens,base,page}.css`, `src/data/site.ts`, `src/layouts/Base.astro`, `src/components/*`, `src/pages/*`
- **Shape** · Split Studio (draw 19d956), macrostructure 08 Photographic d'origine gardée (empreinte `Heading|Body|Divider|Button|Image|none`)
- **Theme** · Hum, dealt 1/3, seed `family-cooking-workshops-healthy-eb94·0cf1ca34·2026-11-30·r0`. Écartés : Halftone (trame et vermillon, trop imprimerie pour une cuisine douce), Werkstatt (atelier industriel, ardoise et primaires, trop dur). Hum garde le jaune-vert d'origine (poire) et la douceur ronde.
- **Chrome** · nav : pastille flottante (logo, quatre liens, « Contactez-moi ») · footer : colonnes d'index (services, site, contact)
- **Hero** · Ledge : titre « Cuisine douce, saine et gourmande » (baseline du logo, à confirmer), une phrase, deux actions ; assiette en feuille déchirée sur feuille poire
- **Signature** · l'assiette de légumes de Gwen sur une feuille poire inclinée, écho de la forme ondulée d'origine
- **Sections** · Hero · Index des services · Bande d'encre (philosophie) · Trois recettes · Agenda en schedule · Champ poire (tarifs réels) · Contact + photo
- **Material** · real : tout le dossier, 20 photos du client · pictures : photos du client seulement · absent : horaires, avis, réseaux, carte, métriques. Aucune donnée fictive hors un slot `.fill` (contact).
- **Comp** · 2 built, no key · c1 chosen (comp.md)
- **Draw swaps** · l'action « créneaux de réservation » devient « Contactez-moi » et le devis (pas de réservation en ligne) ; « la salle en plein cadre » et « la carte en Switcher midi/soir » n'existent pas : remplacés par les trois recettes et les formules en Rows ; Band et Split évités sauf bande d'encre.
- **Sweep** · phase 3

## Tokens (extrait de `src/styles/tokens.css`)
Papier `--color-paper` crème, encre bleu-noir `--color-ink`, accent poire `--color-accent`, bleu `--color-accent-2` (liens, focus), menthe `--color-mint-deep` (numéros), kraft/sable réservés. Chillax 500/600 partout, titres 600 sans italique. Rayons 24/16/14, bouton carton avec tranche de 5 px.

## Composants
- **Carte** → **Formules** en Rows : titre col. 1 à 5, note, prix à droite `tabular-nums` (`.rowlist`, F6), pas de tuiles icône ni carte dans carte.
- **Horaires** → **Agenda** en Schedule : `<dl>`, date en `dt`, titre lien et détail en `dd`, pas d'icône horloge ; horaires d'ouverture inconnus, dits une seule fois (slot `.fill` du contact).
- **Pied** : colonnes d'index, adresse, téléphone, mail, `data-credits`, puis KywFooter ; pas de newsletter.
- **Photo** : `<figure data-slot data-alt>`, `width`/`height`, `loading`, hero `fetchpriority="high"`, légende = un fait.
- Nav, bouton, formulaire, reveal : base posée, motion en phase 2.

## Sur-utilisation
- [x] 1. Hallmark lu et lancé : audit, deal, draw, scaffold · preuve : `.hallmark/before.txt`, `.logs/legacy-deal.log`, `.logs/legacy-draw.log`
- [x] 2. Stamp en ligne 1 de page.css · preuve : `src/styles/page.css:1`
- [x] 3. Comp avant build · preuve : `.hallmark/comps/planche.png`, comp.md
- [x] 4. Aucun tiret cadratin, apostrophes typographiques · preuve : balayage Python de `src/` (0 occurrence)
- [x] 5. noindex + KywFooter sur les 10 pages · preuve : grep de `dist/oh-happy-food/legacy`
- [x] 6. Données du dossier seulement · preuve : `src/data/site.ts` (tarifs 75 €, 65 €, 25 € du site d'origine)
- [ ] 7. sloplint --render propre · phase 3 (le lint statique sur `dist` ne voit pas le CSS externe : FAIL 26a/34/20/48 sont des faux positifs de méthode et du paquet KYW)
