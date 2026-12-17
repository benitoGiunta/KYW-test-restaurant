**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 5 pages (/, /carte, /ecailler, /reservation, 404)
- **Before** · 1167 FAIL · 255 REFLEX sur le HTML Wix ; pop-up et cookies sur le hero ; la carte HTML avec prix et les photos restent
- **Keeps** · liens de réservation (aurorarestaurant.pro, seat-flex), `tel:`, `mailto:` (dont la commande de plateaux), deux PDF d'origine, la carte, le nom, la baseline
- **Files** · create: tout `sites/bord-o-wepion-legacy/` · edit: aucun autre dossier · delete: none
- **Shape** · Photographic (macrostructure 08, celle de l'original : photos en plein cadre, texte en annotation) ; le draw 97e479 donnait Conversational FAQ, écarté parce que la matière est photographique
- **Theme** · Solstice, dealt 2/3, seed restaurant-namur-brasserie-french-cc06·01e8588b·2026-12-17·r0. Écartés : Spore (sombre, bougies : la salle et la terrasse sont en lumière du jour), Vellum (gothique, trop de patrimoine pour une brasserie moderne). Brun et crème de Solstice proches du brun du bandeau d'origine (#6E5645 et crème #E3D1C0) ; le vermillon rappelle le liseré rouge des assiettes Bord'O
- **Chrome** · nav : pastille flottante (nom, deux liens, Réserver) · pied : colonnes d'index sur brun
- **Hero** · Poster : façade vitrée en plein cadre, plaque de papier au bas à gauche (titre, une phrase, réserver, téléphone)
- **Signature** · la façade vitrée du quai sous une plaque de papier qui porte le nom et la réservation
- **Sections** · Hero · Band (Écailler) · Split (à propos, salle) · Rows (six plats) · Showcase (terrasse) · Schedule (venir) · Close (réservation) · Footer
- **Material** · real: toute la carte, les prix, les horaires, les plateaux · pictures: 7 photos du client · absent: avis, chiffres, presse, Instagram
- **Comp** · 2 comps, c1 retenue (voir comp.md)
- **Sweep** · phase 3

## Approche (conservée)
Macrostructure 08 Photographic (empreinte : Heading petit sur plaque | Body bandes photo et Range | Divider bord d'image | Button lien verbe | Image plein cadre | Reveal aucun). Posture : Poster, calme, aucun pattern de scroll. Routes gardées : accueil, menu devient `/carte/`, réservation ; ajout de `/ecailler/` pour les annonces PDF d'origine. Dérogations : pop-up et bandeau cookies d'origine retirés (gate 18 et clarté), annonce Écailler en bande (waive 8, séquence gardée, composition neuve) ; hero `vh` devient `dvh`.
Test miroir : un voisin avec le même site aurait une brasserie en plaque centrée ; ici la plaque est ancrée à gauche sur une façade et le pied est brun en colonnes d'index : décision changée, la bande ink de l'annonce juste sous le hero.

## Thème et tokens
Lus dans `src/styles/tokens.css` : paper oklch(94% .03 80), ink oklch(27% .05 50), accent vermillon oklch(54% .20 24), or `--color-gold` pour les filets seulement. Polices : Yeseva One (titres), Archivo (texte), Archivo Narrow 600 (petits textes, boutons), auto-hébergées dans `public/fonts/`. Rayons : 0 sauf le couple de boutons et la nav en pastille.

## Composants
- **Carte** : Rows, titre colonnes 1 à 5, prix à droite en `tabular-nums` (F6) ; boissons en listes `dl` à deux colonnes de texte ; filets, pas de bordure ni d'ombre (F24).
- **Horaires** : Schedule en `dl` avec `<time>`, dits une fois par page, en fin de page ; pas d'icône ; jour courant marqué en phase 2.
- **Pied** : colonnes d'index (nom, plan du site, adresse, contact), crédits photo `data-credits`, puis `KywFooter`.
- **Photo** : `<figure>` + `data-slot` + `data-alt`, `width`/`height`, `srcset` 800w et pleine largeur, hero `fetchpriority="high"`, légende hors du slot.
- **Nav, bouton, reveal** : nav et boutons posés en statique ; menu mobile et états complets en phase 2.

## Sur-utilisation
- [x] 1. Hallmark SKILL.md et redesign.md lus · preuve : AUDIT.md, DESIGN.md
- [x] 2. Audit sloplint --before · preuve : .hallmark/before.txt (1441 lignes)
- [x] 3. deal/draw/scaffold, journal partagé · preuve : .hallmark/log.json (entrée bord-o-wepion-legacy)
- [x] 4. Stamp, critique et waivers dans les 40 premières lignes · preuve : src/styles/page.css:1-12
- [x] 5. Deux comps, choix écrit · preuve : comp.md, .hallmark/comps/c1.png c2.png
- [x] 6. Photos du client en priorité, pas de stock · preuve : public/photos (p01, p02, p05, p09, p12, p14)
- [x] 7. Pied KYW sur chaque page, noindex · preuve : grep des 4 routes dans dist/bord-o-wepion/legacy
- [ ] 8. sloplint --render sur le build : phase 3
- [ ] 9. Motion, états complets, nav mobile : phase 2
