# Révision 1 — entreprise-generale-v3-d04 (verdict A_REVISER, note stricte 6.35)

## Arbitrages
- **R5 contre F2 n° 16** (bouton « Demander un devis » dans l'étape « Échange ») : R5 exige l'appel sur l'étape de premier échange (`Deroule.astro`). Gardé, mais rendu en lien souligné (poids d'un lien, plus un second bouton principal) : la hiérarchie R2 est tenue sans enfreindre R5.
- **R2 contre F2 n° 13** (même en-tête partout) : l'en-tête complet (nom + « Demander un devis ») est rétabli sur l'accueil et le contact ; pour garder 1 appel primaire + 1 secondaire au premier écran, le bouton primaire du héros est retiré (« Nos services » reste en secondaire, l'appel primaire est celui de l'en-tête).
- **Véracité / largeur_max contre « photos en grand »** : aucune photo n'est agrandie au-delà de sa résolution ; une photo de tête de fiche sous 1000 px de `largeur_max` laisse la place à la bande bois `Enseigne` (bâtiment en pierre).
- **F2 n° 17 (déroulé écrit par métier, commune, durée, année)** : non appliqué pour les données absentes (méthode publiée commune aux six services ; ni commune, ni durée, ni année au dossier, cf. `client/a-demander-au-client.md`). Le déroulé reste celui de `site.methode`, sans invention.

## Corrections
| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F1 | Photos floues/sous-dimensionnées en grand | **fait** | `plafond()` (pages.ts) : largeur_max, 360 px si floue, 240 px si exclue ; fiche : grille pour les photos ≥ 600 px, vignettes à leur largeur réelle ensuite. Mesure combles 1440 : renovation-03 360, -01 360, -05 200, -02 200 px. Couverture bâtiment (transformation-03, 500 px) → bande bois. 0 image plus large que son srcset sur 10 pages mesurées. |
| 2 | F1 | Nom de service suivi du résumé sur la même ligne | **fait** (≥ 768) | Liste en une colonne, nom puis résumé dans la même rangée (`fit-content(62%) 1fr`) ; écart vertical nom/résumé 4 px (1440), 2 px (1024), 1 px (768). Sous 768 : empilé (impossible sur une ligne à 390). |
| 3 | F2 | Index réalisations en grille d'images | **fait** | Grille de cartes 3/2/1 colonnes, photo 4:3 (≈ 384 px à 1440), nom + service seuls, filtre par service gardé (R7). |
| 4 | F2 | R11 légendes descriptives | **fait** | annexe-08, annexe-01, renovation-02, neuf-02 réécrites (ce que le visiteur gagne), libellés « Finition du toit plat », « Une pièce gagnée ». |
| 5 | F3 | Phrases de mode d'emploi | **fait** | « Triez par métier… » retiré ; chapeau de /services/ et phrase du formulaire réécrits. |
| 6 | F3 | « Du bardage à la terrasse » ; « Avant de chiffrer » répété | **fait** | Titre → « L’annexe à toit plat » ; combles : conseil « À la fin du chantier » (exemples.json). |
| 7 | F3 | Héros : filet collé, suite loin, baie coupée | **fait** | Voir n° 10. |
| 8 | F3 | Devis absent sur mobile | **fait en partie** | En-tête complet partout : « Devis » visible à 390 sur l'accueil. Le panneau du menu reste celui du socle (`EnTete.astro`, garanties). |
| 9 | F3 | page-pauvre | **WARN restants** | 13 WARN (fiches 209-236 mots, 3 services 222-245, index 139) : pas de matière réelle de plus au dossier. 0 FAIL. |
| 10 | F1 | Enseigne plaquée sur la photo | **fait** | L'enseigne a sa plaque bois au-dessus de la façade (le concept : l'enseigne au-dessus de l'atelier), « entreprise générale à Malonne » juste dessous ; la photo ne porte plus de texte. Plaque 92→323 px puis photo 323→796 à 1440×900 ; 294/665 à 1366×768 ; 282/619 à 1280×720. |
| 11 | F1 | Photos sombres et floues ; voile des héros de fiche | **fait** | `ECLAT` : luminance mesurée 74-107/255 → `brightness` 1,1 à 1,4 + contraste 1,05 (renovation-01/03/05, transformation-02/03, neuf-08) ; voile du titre de fiche 0,82 → 0,62. |
| 12 | F1 | H1 contact « ENTREPRISE DEPASSE » | **fait** | H1 = « DEMANDER UN DEVIS » (capture contact-1440). |
| 13 | F2 | Même en-tête partout | **fait** | `data-sans-nom` et `action={null}` retirés : logo + action mesurés sur les 10 pages capturées. |
| 14 | F2 | Services coupés au pli | **fait** | Premier écran = hauteur utile (`min-height: 100svh - en-tête`) ; bande des services à 901 / 769 / 721 px pour un pli à 900 / 768 / 720. |
| 15 | F2 | Séquence : étapes de même poids | **fait** | Étapes inactives en gris discret, active à l'encre avec filet bois de 4 px ; hauteur d'étape 55 → 42 svh. |
| 16 | F2 | Bouton dans l'étape Échange | **fait autrement** | Voir arbitrage R5. |
| 17 | F2 | Déroulé identique, réponses génériques | **non fait** | Données absentes (arbitrage). |
| 18 | F2 | Photo toiture-façade hors sujet | **fait** | toiture-facade → annexe-05 (toit plat, bardage bois) ; extensions → annexe-02 (annexe en brique). |
| 19 | F2 | « Nos engagements » | **fait** | Remplacé par « L’entreprise » : Eric Depasse (rôle), l'équipe, sa présence sur chantier (méthode), l'inscription BCE (TVA depuis le 1er août 2010). |
| 20 | F2 | Liste en tableur | **fait** | Voir n° 3. |
| 21 | F3 | Menu 390 vide | **non fait** | Panneau du socle ; « Devis » est dans la rangée d'en-tête. |
| 22 | F3 | Fil d'Ariane collé | **fait** | Marges du fil en tête de fiche. |
| 23 | F3 | 404 : bande vide | **fait** | Bande bois étirée jusqu'au pied (capture 404 à 1024×1300). |
| 24 | F1 | R8 site cru | **fait** | Plaque bois veinée sur la façade, ombres portées sur le héros, les cartes et les galeries, pied ivoire filet bois ; sections ivoire/bois/gris alternées. |
| 25 | F2 | R2 trop de texte/titres | **fait** | Héros : 1 h1, 1 ligne, 1 bouton ; colonne « Travaux » et chapeaux de mode d'emploi retirés ; appel du déroulé en lien. |

## Contrôle
`qa/controle-revision.json` : **0 FAIL**, 20 WARN (page-pauvre 13, cliche-metier 6 = faits des données, phrases-copiees-accueil 1 = textes du `Formulaire.astro` du socle). Un FAIL page-pauvre (index à 95 mots après le retrait de la colonne « Travaux ») compensé par un chapeau tiré des titres de réalisations ; un FAIL typo-elision (« de Entreprise ») corrigé.
`apercu.png` recopié (nouveau haut d'accueil).
