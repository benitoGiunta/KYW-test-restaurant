# DESIGN · Lunch Garden Jambes (variante legacy)

**Hallmark · v2.0.0 · variante legacy KYW**
- **Redesign** · full · 9 pages + 404 (/, la-carte, deals, kids, carte-client, groupes, jambes, a-propos, contact)
- **Before** · 138 FAIL, 58 REFLEX (voir AUDIT.md) · tout photo, cookies plein écran
- **Keeps** · vert profond de marque, photos client, noms de plats néerlandais, tous les liens externes (jobs, réseaux, formulaire groupes), tel et mailto
- **Files** · création complète de sites/lunch-garden-legacy/
- **Shape** · Marquee Hero (draw 8194fd), multipage conservé
- **Theme** · Squeeze, dealt 1/3 (vert forêt chromatique, Gabarito 800 sur Manrope, tuiles arrondies, contrôles pêche) · écartés : Hum (papier crème, ne porte pas le vert d'origine), Halftone (beige, sérif Ultra) · choix sur la matière vert, vues des vignettes non toutes ouvertes (budget)
- **Chrome** · nav : bandeau puis barre (rétraction en phase 2) · pied : lettre de clôture
- **Hero** · Ledge : champ photo de la salle, tête « Tout le monde à table, chaque jour. » posée au bas
- **Signature** · 9,99 € en statement (Dinsdag Deal), sur bande verte
- **Sections** · Hero · Carte en Switcher par moment · Figure 9,99 € · Photo plein cadre sans titre · Bons plans en Rows · Kids (tuile + photo) · Horaires (Schedule) et équipements
- **Material** · réel : adresse, tél 0490/47.59.25, horaires 8 h 30 à 21 h 30, prix de deals · photos : 39 images du CDN du site · absent : avis, métriques, prix des plats courants
- **Échanges au draw** · « action : barre de réservation » remplacée par une barre d'appel (aucune réservation en ligne ; groupes via formulaire externe)
- **Sweep** · phase 3

## Thème
Tokens dans src/styles/tokens.css (Squeeze, scaffold). Rows pour la carte, filets 1 px entre lignes, une seule carte blanche prévue (non utilisée en phase 1).

## Sur-utilisation
- [x] 1. Hallmark audit lancé · preuve : .hallmark/before.txt
- [x] 2. deal / draw / scaffold / stamp · preuve : src/styles/page.css:1
- [ ] 3. Comps c1/c2 · non faites (voir comp.md)
- [ ] 4. sloplint --render sur le build · à faire en phase 2/3
