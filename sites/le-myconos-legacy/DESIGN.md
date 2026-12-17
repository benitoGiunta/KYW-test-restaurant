**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 5 routes (/, /menu/, /presse/, /les-allergenes/, /plan/) plus 404
- **Before** · Floor 270 FAIL (dont 233 couleurs hors jetons du thème WordPress), Reflex 11 ; la photo de façade, la carte à jour et l'article de presse restent
- **Keeps** · les 30 liens (tel, Facebook, PDF de la carte, menus 40 et 55 €, carte anglaise) · les cinq routes · le texte de la presse mot pour mot · les 14 allergènes
- **Files** · création du paquet `sites/le-myconos-legacy/` · aucune modification ailleurs
- **Shape** · Photographic (08) · le tirage a5dee0 donnait Letter, écarté : le site d'origine est piloté par la photo et la carte, pas par une lettre personnelle ; deux autres propositions du tirage gardées (pied en colonnes d'index, horaires et adresse en section propre) ; « prochains créneaux en boutons » écarté : la réservation est téléphonique, aucun créneau réel
- **Theme** · Solstice, dealt 1/3, seed restaurant-namur-greek-seasonal-b334·ec28d917·2026-12-17·r0 (papier crème, encre brune, vermillon, or : « le généreux soleil de Grèce » de la page Presse ; les nappes bleues des photos font le contrepoint froid). Écartés : Vellum (lettre gothique et parchemin, lit l'Allemagne médiévale, déjà pris par Bossimé), Spore (noir café, trop sombre pour une terrasse au soleil)
- **Chrome** · nav : bandeau, nom en Yeseva, cinq routes, un bouton d'appel ; pied : colonnes d'index sur bloc brun puis KywFooter
- **Hero** · Poster conservé : façade en plein cadre, plaque crème à gauche en bas avec titre, une phrase, appeler et carte
- **Signature** · la façade aux nappes bleues sous une plaque crème dont l'unique action est le numéro de téléphone
- **Sections** · Hero · Carte en bref (six plats en lignes avec prix) · Salle (déclaration puis photo en bande) · Menus de groupes (deux puits) · Avis (bande brune, trois extraits) · Horaires et adresse · Réservation avec photo
- **Material** · réel : carte 2026 et prix, horaires, adresse, téléphone, presse, avis attribués, menus 40 et 55 € · images : 5 photos du client sur 10 (les trois horodatées 2005 et celle aux visages écartées, la salle de service écartée) · absent : note Google, e-mail, photos de plats
- **Comp** · 2 comps HTML, c1 retenue (voir `comp.md`)
- **Sweep** · phase 3

## Approche

- Macrostructure : 08 Photographic, empreinte `petit titre sur plaque | prose courte | filets, bord d'image | lien verbe | photo plein cadre | aucun reveal`.
- Posture : mêmes routes qu'avant ; hero Poster (photo plein écran), calme, aucun pattern de scroll.
- Dérogations : galerie de 14 vignettes ramenée à cinq photos réparties (83) ; iframe de plan remplacée par deux liens (33, tiers) ; faux envoi : sans objet, pas de formulaire ; `waive 8` (séquence gardée, compositions neuves).
- Test miroir : un voisin avec le même site aurait aussi une plaque crème sur la façade ; ce qui change ici : plaque posée à gauche en bas et carte en lignes en premier après le hero, sans bande de chiffres ; décision changée par rapport au défaut : la carte précède la salle.

## Thème

Solstice : `src/styles/tokens.css` fait foi. Papier `oklch(94% 0.03 80)`, encre `oklch(27% 0.05 50)`, signal vermillon `oklch(54% 0.20 24)` (primaire, focus, un filet), or en filets seulement. Yeseva One (titres), Archivo (texte), Archivo Narrow 600 (petits textes, boutons). Carrés partout sauf les boutons en pilule ; puits : bordure 2 px, filet or en retrait, ombre dure `--shadow-card`.

## Composants

- **Carte** : lignes (Rows), titre en Yeseva à gauche, prix `tabular-nums` à droite, description sous le nom ; filets, ni bordure ni ombre ; nom et prix restent visibles à 375 px. Page `/menu/` : index d'ancres puis une section par rubrique, titre collant en colonne, fonds alternés papier et papier-2. Liens vers les PDF complets en pied de page (conservés).
- **Horaires** : Schedule en `<dl>`, mercredi en `--color-muted` sans barré, pas d'icône, dits sur l'accueil (section propre) et sur le plan ; le pied les résume en mots. Jour courant : phase 2.
- **Pied** : colonnes d'index (adresse et téléphone, résumé des heures, plan du site) sur bloc brun, `data-credits`, aucune mention « Tous droits réservés », aucune lettre d'information ; puis `KywFooter`.
- **Photo** : `<figure>` avec `data-slot`, `data-alt`, `width`, `height`, `object-position`, hero `fetchpriority="high"`, autres `loading="lazy"` ; légende = un fait. Un seul fichier WebP par photo (800 à 1200 px de large, pas de `srcset` utile).
- **Puits** (menus de groupes), **bande brune** (avis, une seule), **plaque** du hero : même fabrique (bordure 2 px, filet or, ombre dure).

## Sur-utilisation

- [x] 1. Floor lu et appliqué (jetons, `overflow-x: clip`, focus) · preuve : `src/styles/page.css:14`, `base.css`
- [x] 2. Audit avant (`--before`) et lecture des captures · preuve : `.hallmark/before.txt`, `AUDIT.md`
- [x] 3. Deal, draw, scaffold, stamp · preuve : `page.css:1-3`, `.hallmark/log.json` (journal partagé)
- [x] 4. Comp avant build, choix écrit · preuve : `comp.md`
- [x] 5. Noindex, mention KYW, pied sur chaque route · preuve : grep des six HTML de `dist/le-myconos/legacy/` (1 `kyw-signature`, 1 noindex, 1 mention chacun)
- [x] 6. Aucun tiret cadratin, apostrophes et insécables · preuve : contrôle Python des six HTML (0 tiret)
- [x] 7. Rien d'inventé : données de `donnees.json` et du HTML d'origine, avis mot pour mot avec source · preuve : `src/data/carte.json`
- [ ] 8. Sweep sloplint `--render` et revues : phase 3 (`sloplint src` : 0 FAIL réel, le FAIL 34 vient de `base.css` importé)
