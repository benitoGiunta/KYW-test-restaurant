# Direction · L'Atelier de Bossimé (raw-skills, phase 1, 01/01/2027)

Skill : `website-art-direction` (appliquée à la lettre, sans l'étape d'approbation : mode sans question, choix noté ici).

## Cadre et limites
- Pages : accueil, carte, la ferme (histoire), venir (infos), 404. Public : convives de Namur et de Bruxelles qui cherchent une table gastronomique durable.
- Faits : `donnees.json` seulement. Photos, `site-actuel/` et `dossier.md` : matière visuelle.
- Manques qui limitent : aucun plat nommé (livret remis à table), heure de fin des services non sûre, année de fondation contradictoire (2010/2011), nombre de producteurs contradictoire (40/70), aucune note publique.

## Audit
Observations (photos et captures du site actuel) :
- Logo serif aubergine « Bossimé » dont le E porte **trois accents corail** (26-logo.png) ; donnees.json : les trois accents valent les trois piliers de la durabilité.
- 25 photos professionnelles en bandeaux 2,5:1 (2000×800) ou 1140×641 : façade vitrée de nuit (09), salle sous briques et charpente (01, 15), cuisine ouverte (12, 13), assiettes crème vues du dessus (02, 08, 20-25), tabliers de lin brodés « Bossime » (11, 17, 19), étiquettes de ruban turquoise écrites à la main (04).
- Site actuel : crème, aubergine, corail ; titres sans empattement espacés ; bandeau cookies massif ; horaires noyés.

Hypothèses :
- Les photos en bandeau se recadrent mal en vertical : les cadrages hauts seront petits (R5).
- Le corail du logo, posé en fond plein, écraserait les photos : il reste un accent.

## Trois directions (chacune sur un objet réel du lieu)
1. **Les trois accents du E** (26-logo.png). Concept : « À Bossimé, la durabilité s'écrit sur la lettre : trois accents sur le E. » Les traits obliques deviennent repère, séparateur, compteur des Moments du menu (3, 4, 5, 7 traits), pente des cadres photo et des bords de section.
2. **Le tablier de lin brodé** (17-plateau-plats.jpg, 11, 19). Concept : le vêtement de travail de la brigade ; trame de lin en fond, bavette comme masque d'image, broderie serif. Risque : l'objet est beige sur beige, peu lisible en composant ; proche d'autres maisons « artisanales ».
3. **Le ruban d'étiquetage « GIN 19/02 »** (04-bouteilles-etiquetees.jpg). Concept : la cuisine qui date ses préparations ; étiquettes turquoise manuscrites pour prix et rubriques. Risque : demande une écriture manuscrite (police de plus), turquoise étranger au reste des photos, valable pour n'importe quelle cuisine de fermentation.

Éliminées : 2 et 3 pourraient servir à un autre restaurant (tablier et ruban sont génériques) ; 1 n'existe qu'ici.

## Choix motivé
| Critère | 1 Accents | 2 Tablier | 3 Ruban |
|---|---|---|---|
| Singularité | forte (logo unique) | moyenne | faible |
| Faisabilité avec les photos | forte (photos libres du motif) | moyenne | faible (une photo) |
| Lisibilité de la carte | forte : compteur de Moments = structure réelle des menus | moyenne | moyenne |
| Système de composants (R1) | 4 composants | 2 | 2 |

**Retenue : 1, les trois accents du E.** Objet directeur : le logo, fichier `photos/26-logo.png`, montré en entier dans l'en-tête de chaque page.

## Exécution (après le choix)
Refero installé (`~/.claude/skills/refero`, références embarquées) : principe retenu pour l'exécution, une seule forme graphique déclinée en échelle (du trait de 20 px au E de 320 px), pas de décor ajouté.
