# Révision 1 — entreprise-generale-v3-d12 (jury p1, verdict A_REVISER, note stricte 6.05)

Run repris après interruption : la plupart des corrections avaient déjà été écrites dans `src/` par l'essai précédent
(commentaires « révision 1 » dans le code), puis le build avait été lancé, mais le contrôle avait planté (serveur
arrêté). Cette reprise a vérifié chaque point par mesure ou capture, corrigé un écart de règle v3 (noms des bandes plus
grands que le h1), compensé une partie des mots perdus, refait le build, élagué le dist et relancé le contrôle.

## Arbitrages
- **Héros** : le critique propose « une photo nette de bâtiment ou trois vues ». Le cahier impose une « photo pleine de la
  terrasse à pergola » (signature d'ouverture, état tenu). L'état du cahier est gardé. La photo terrasse-03 prend plus de
  hauteur : 594 px à 1440×900 contre une bande basse avant, et 507 px à 1366×768. La pergola (à gauche) et la table
  entière sont dans le cadre. L'intérieur demandé entre par les réalisations de l'accueil (salle de bain, R10).
- **Voile bleu** : deux corrections convergent (F1 et F2) : on retire le voile uniforme et on ne garde qu'un dégradé local
  sous le texte. C'est appliqué. Le contraste reste au moins 4,5:1 sous le résumé et le lien (contrôle : 0 FAIL de contraste).
- **Agrandissement de la bande au centre** : il est supprimé (F1 usabilité, R4). Le résumé et le lien sont visibles en
  permanence et toute la bande est cliquable. Le geste de survol (filet ×2, photo ×1,03, lien inversé) n'est qu'un retour
  visuel du clic, il ne révèle rien.
- **Héros photo des combles** : le dossier n'a aucune photo nette d'au moins 1200 px pour cette fiche. Le cahier interdit
  d'agrandir une photo au-delà de sa `largeur_max`. L'aplat bleu est donc gardé, avec le titre et le service. Seule la
  galerie est retravaillée (vignettes éclaircies, légendes).
- **Envoi direct du formulaire** : le Formulaire est un composant du socle. Un envoi serveur sort du périmètre d'une
  maquette statique. La correction est non faite et notée pour la production.

## Corrections (fait / non fait, preuve)
| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F1 | R1 : six services dans les deux premiers écrans | fait | Index des six services sous le h1, groupés par catégorie et chacun lié à sa page. Mesure : 6/6 liens au premier écran à 1440×900, à 1366×768 et à 390×844 (`cap.mjs`). |
| 2 | F2 | Voile 54-83 % → dégradé local | fait | `BandesServices.astro` : dégradé de 0,8 à 0 limité à 54 rem, photo nette côté opposé (capture `bandes-1440.png`). |
| 3 | F2 | Héros : terrasse en bande basse, pergola hors cadre | fait | Vue de 594 px à 1440 et 507 px à 1366, recadrage à 55 %. |
| 4 | F2 | transformation-01 agrandie et floue | fait | Séquence : `max-width: var(--lmax)`, `max-height: 65svh`. Mesure : 500×585 en mouvement réduit à 1440, 374×564 à 768, contre 1259×1901 avant. |
| 5 | F1 | Voile sur bandes et grandes cartes | fait | Même traitement que le n° 2. |
| 6 | F1 | 4 services sur 6 hors des 2 écrans | fait | Voir n° 1. Intertitres réduits à de petits libellés. |
| 7 | F1 | Résumé et lien absents hors de la bande centrée | fait | Visibles en permanence, toute la bande cliquable (`::after` sur le lien), agrandissement supprimé. |
| 8 | F1 | Photo d'étape hors écran en mouvement réduit | fait | 65svh, texte à côté. Capture `pierre-reduit-1440-etape.png` et mesure à 768. |
| 9 | F2 | Héros voilé, terrasse meublée | partiel | Voile retiré du héros, photo agrandie. Sujet conservé (arbitrage cahier). Intérieur parmi les réalisations. |
| 10 | F2 | /services/ sans image, « Au programme : » | fait | Une photo par service (`service-carte__photo`), libellé retiré (grep : 0). |
| 11 | F2 | Intertitres géants | fait | Petit libellé sur filet bleu (`.intertitre`), plus petit que les noms. |
| 12 | F2 | « Sur vos travaux » générique | fait | Étapes Devis et Chantier de la méthode du dossier. |
| 13 | F2 | Blocs répétés d'une page à l'autre | fait | Conseils généraux retirés des fiches, chaque conseil sur une seule page (`textes.ts`). |
| 14 | F2 | Étapes : photo petite, grands vides | fait | Étapes resserrées (~45 vh), inactives grisées, photo à sa largeur_max. |
| 15 | F2 | Récit de chantier absent de l'accueil | fait | Séquence de la grange en trois vues (série de la fiche) avec le lien « Voir le chantier ». |
| 16 | F2 | Combles : héros sans photo, vignettes sombres | partiel | Vignettes éclaircies (`brightness 1.12`) et légendées. Héros photo non fait (arbitrage). |
| 17 | F2 | Formulaire = brouillon d'e-mail | non fait | Composant du socle, maquette statique (arbitrage). |
| 18 | F3 | « chaque fiche raconte un chantier », « Trier » | fait | Intro réécrite, « Filtrer par service ». |
| 19 | F3 | Autres F3 (aplat au-dessus du fil d'Ariane à 390, coordonnées du contact, corps de l'en-tête, libellés Extension/Extensions) | non vérifié | Hors budget (les F3 seulement s'ils coûtent une ligne). |
| R12 / R1 / R8 / R2 / R4 / R10 | F1-F2 | Lecture en 5 s, services, finition, hiérarchie, interaction, segment | fait | Index des six services au premier écran, plans alternés, interaction réduite au clic, intérieur parmi les réalisations. |

## Écart de règle v3 trouvé à la reprise
- Les noms des bandes (`clamp(…, 3.4vw, 4.25rem)`, 65 px) dépassaient le h1 de l'accueil (62 px à 1440). Ils passent à
  `clamp(2rem, 1rem + 2.9vw, 3.875rem)`. Mesure du plus grand texte non-h1 : 57,8 contre 62,1 px à 1440, 55,6 contre 59,7 à
  1366, 32 contre 36 à 390.

## Mots (après retrait des blocs répétés)
- Le retrait des conseils répétés a fait passer les fiches sous 250 mots (170 à 203, WARN). Compensation par une donnée
  réelle propre à chaque photo : la légende visible de la galerie reprend le `sujet` d'actifs.json. Résultat : de 203 à 248
  mots. Le bloc retiré n'est pas remis. Il reste 14 WARN page-pauvre, tous au-dessus du seuil FAIL de 100 mots :
  batiment-en-pierre (170, pas de galerie) et les services (195 à 235).

## Contrôle
- Build `scripts/build-site.mjs` OK, dist élagué (16 → 8 Mo).
- `qa/controle-revision.json` : **0 FAIL**, 29 WARN (cliche-metier 14, déjà justifiés ; page-pauvre 14 ; phrases-copiees-accueil 1, déjà justifié).
- `apercu.png` recopié (haut de l'accueil changé).
