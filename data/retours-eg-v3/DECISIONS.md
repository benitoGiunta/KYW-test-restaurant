# Décisions de Benito sur l'évaluation EG v3 (27/12/2026)

Source : votes Oui/Non dans l'artefact « Améliorations EG v3 » (copie dans votes.json), plus deux commentaires.

## Règles générales (pour l'agent v4)

Validées : G01, G02, G03, G04, G06, G07, G08, G09, G10, G11, G12, G13 (voir generales.json).
**Refusée : G05.** Un formulaire sur l'accueil reste permis ; on n'impose pas de bloc d'appel court à la place.

Nuances tirées des Non donnés aux améliorations liées :
- **G03** : d08-04 (noms de service à 20 px ou plus) et d10-08 (listes de 14 à 17 px) ont reçu un Non. On garde l'échelle franche entre niveaux (titre principal ≥ 1,5 × titre de section) et le logotype. Le seuil de 16 px vaut pour les paragraphes de lecture seulement : listes, libellés et légendes peuvent rester à 14–15 px s'ils sont lisibles et contrastés. Pas de taille minimale imposée aux noms de service.
- **G06** : Non à d11-01 (changer la photo du héros de d11). La règle s'applique aux nouveaux sites ; elle ne force pas à remplacer une photo de héros qui porte le concept.
- **G07** : Non à d10-06 (aplat décalé) et d15-09 (accent ocre). On garde l'interdiction des ornements systématiques sur toutes les vignettes et du motif répété sur plus de 3 blocs. On n'impose pas de tirer la couleur d'accent des photos.
- **G09** : Non à d10-13 (sous-titre et appels du héros de d10). Le héros de d10 est refait entièrement (voir plus bas).
- **G10** : Non à d08-12 (en-tête mobile de d08).
- **G13** : Non à d11-14 (horaires du pied de d11) et d12-04 (flèche des liens de d12) : ce sont des détails à ne pas corriger sur ces sites. La règle reste pour les nouveaux sites.

## Commentaires

1. **Déroulés (d08-09, sans vote)** : « le problème, c'est que les étapes ne sont pas générales et communes à tous les chantiers mais spécifiques à un cas d'usage ». Un déroulé d'étapes doit être propre au service ou au cas qu'il décrit (étapes tirées des données du service : ce qui se passe réellement pour une extension, une toiture, une salle de bain). Jamais un « Échange · Devis · Chantier » générique répété sur toutes les pages. Sans matière propre au service, pas de déroulé sur la page service : un bloc d'appel suffit.
2. **Héros de d10 « Dedans, dehors »** : « la première section sur laquelle on arrive est moche, très moche. Garder la palette, la DA et l'idée du trait (wireframe), mais changer la structure. » Règle générale : le jury juge explicitement la beauté et la structure du premier écran ; un héros jugé laid ou bancal est un F1 design, même si les règles sont respectées. La correction refait la composition, pas seulement des détails.

## Améliorations spécifiques

- d08 : oui 01, 02, 03, 05, 06, 07, 08, 10, 11 ; non 04, 12 ; 09 à refaire selon le commentaire 1.
- d10 : oui 01, 02, 03, 05, 09, 10, 11, 12, 14 ; non 06, 07, 08, 13 ; 04 sans réponse (non appliquée) ; héros refait selon le commentaire 2.
- d11 : oui 02, 03, 04, 05, 06, 07, 09, 10, 11, 12, 13 ; non 01, 08, 14.
- d12 : oui 01, 02, 03, 05, 06, 07, 08, 09, 10, 11, 12, 13 ; non 04.
- d15 : oui 02, 03, 04, 05, 06, 07, 08, 10, 11, 12 ; non 01, 09.

Les améliorations 404 (d11-13, d12-11, d15-11) se font sans toucher à vercel.json (interdit). Le gabarit garde sa 404.html, qui doit être soignée. Si Vercel sert la 404 générique du dépôt pour un sous-dossier, c'est à signaler, pas à contourner.
