**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full (contenu et wiring gardés, système et composition changent)
- **Before** · 204 FAIL, 55 REFLEX, 16 WARN (`.hallmark/before.txt`) ; carte en images, cookies plein écran, hero stock
- **Keeps** · une page, ancres (carte, horaires, accès, services, contact), `tel:` +32 81 22 16 31, `mailto:`, Facebook, Instagram, formulaire de contact, adresse et lien Google Maps
- **Files** · `src/pages/index.astro`, `404.astro`, `src/components/*`, `src/data/site.ts`, `carte.json`, `src/styles/{tokens,base,page}.css`
- **Shape** · Narrative Workflow (draw 4a4090), macrostructure one-page conservée ; Statement et Steps laissés de côté comme le draw le demande
- **Theme** · Darkroom, dealt 1/3, seed `restaurant-namur-belgian-brasserie-2a41·4eaaae86·2026-12-01·r0` ; colourway rouge (le rouge des boutons d'origine). Écartés : Vellum (parchemin clair et gothique, contredit la fumée et le noir), Midnight (bleu froid, étranger à la grillade)
- **Chrome** · nav slab (barre pleine largeur `paper-3`, nom, 5 ancres, un bouton Réserver) · footer letter close (mot de fin en condensé, adresse, contacts, crédits)
- **Hero** · Ledge : champ photo haut en noir et blanc, titre et phrase posés au socle ; réservation et carte en actions. Origine : photo plein écran
- **Signature** · le bifteck fumant imprimé noir et blanc profond au-dessus du nom en condensé 200
- **Sections** · Hero · Carte (Switcher en 6 chapitres, Rows) · Coin du boucher (Figures : trois prix) · Salle (Showcase pleine largeur sans titre) · Horaires et accès (Schedule + adresse) · Services et paiement (Split, Rows, photo) · Réservation (Band, téléphone en grand, formulaire) · Pied
- **Material** · réel : carte et prix, horaires, adresse, téléphone, e-mail, services, paiements, réseaux · images : hero banque d'images du site d'origine, deux photos libres Wikimedia, toutes marquées placeholder · absent : avis, histoire, équipe, baseline, presse
- **Comp** · 2 construites, c1 choisie (`comp.md`)
- **Sweep** · phase 3

## Approche
Macrostructure : Narrative Workflow en une page, empreinte `Heading|Body|Divider|Button|Image|Reveal`. Posture : hero Ledge (le plein écran photo d'origine devient champ haut + socle), calme (aucun scroll chorégraphié), routes inchangées (`/` et 404). Dérogations : `100vh` remplacé par `100dvh` (6a) ; carte Google sur clic remplacée par un lien d'itinéraire (aucune donnée envoyée) ; formulaire sans envoi réel, `data-endpoint=""` (70) ; bandeau cookies supprimé (aucun traceur, `dropped` : cookies) ; drapeaux de langue supprimés (`dropped` : site mono-langue en maquette). Test miroir : un voisin avec le même site aurait un hero plein cadre sur la viande ; ici le hero est un champ tenu au-dessus d'un socle et la carte est un Switcher, pas un téléchargement d'images.

## Thème
Darkroom : socle noir chaud, encre blanc fibre, rouge unique pour les contrôles, condensé 200 en capitales, rayon 0, photographies en noir et blanc par filtre (`grayscale(1) contrast(1.18)`).

## Composants
Carte : Switcher en tablist (premier panneau visible sans script, les autres masqués seulement quand le script a démarré), Rows : nom en colonnes 1 à 5, description 6 à 9, prix à droite en tabular (F6), filets 1 px, nom et prix visibles à 375 (F25). Une ligne sans prix lisible (tagliatelles pesto roquette) porte le slot `.fill` « prix à confirmer ». Horaires : Schedule en `<dl>` et `<time>`, dimanche en muted sans rayure, jour courant en étape de surface (phase 2), dits une fois. Pied : letter close, 200 à 400 px, adresse, téléphone, e-mail, réseaux, `data-credits`, puis KywFooter. Photos : `<figure data-slot data-alt data-placeholder>`, width et height, hero `fetchpriority="high"`, les autres lazy.

## Sur-utilisation
- [x] 1. Audit sloplint --before et AUDIT.md · preuve : `.hallmark/before.txt`
- [x] 2. Approche conservée, macrostructure et dérogations · preuve : § Approche
- [x] 3. Deal, draw, scaffold, stamp · preuve : `src/styles/page.css:1-7`, `.hallmark/log.json`
- [x] 4. Comp avant build, deux comps · preuve : `comp.md`, `.hallmark/comps/c1.png`
- [x] 5. Pages statiques et build · preuve : `dist/brasserie-entre-nous/legacy/index.html`, `404.html`
- [x] 6. sloplint src --render sans FAIL sauf faux positif 34 sur Base.astro (overflow-x: clip porté par base.css) · preuve : `.logs/legacy-sloplint3.log`
- [ ] 7. Nav (menu mobile), jour courant, reveal, formulaire, états : phase 2
