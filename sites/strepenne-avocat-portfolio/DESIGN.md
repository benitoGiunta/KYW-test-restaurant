# DESIGN · strepenne-avocat · portfolio (gabarit avocats-d14 « La fourche »)

## Choix du gabarit
Matière disponible : un avocat, cinq noms de matières sans texte, quatre secteurs, coordonnées, logo. Ni FAQ, ni
honoraires, ni portrait, ni photo de lieu.

| Gabarit | Note /5 | Raison |
| --- | --- | --- |
| d01, d08, d15 (corpus de questions) | 1 | aucune question publiée |
| d02, d07, d11 (situations en « je ») | 1 | aucune situation publiée |
| d03, d06 (barème, honoraires) | 1 | aucun honoraire publié |
| d05 (carte des juridictions) | 1 | aucune juridiction publiée |
| d09 (deux publics) | 1 | publics non publiés |
| d10, d12 (scènes, documents, accueil) | 1 | dessins et personnel d'accueil propres à un autre cabinet |
| d13 (affiches par matière) | 2 | 5 matières possibles, mais situations absentes ; déjà très utilisé |
| d04 (accroche empilée) | 2 | accroche longue, questions exigées |
| **d14 (fourche)** | **3** | « impôts directs » et « impôts indirects » font deux voies exactes et courtes ; jamais utilisé |

Adéquation estimée : 70 %. Pour : les deux voies existent dans la fiche ; composition typographique sans photo ;
peu de pages. Contre : le détail de chaque voie est court (aucun texte du cabinet) ; les chemins à nœuds, FAQ et
portraits du gabarit n'ont pas de matière.

## Sections
- Conservées : fourche (accueil), route des pages intérieures, contact, mentions, 404, rideau de transition.
- Retirées : chemins à nœuds, cas, onglets des autres fils, mémos, honoraires (page), équipe, fiches par matière,
  horaires, aide juridique (non mentionnée par le cabinet ni l'annuaire).
- Ajoutées : bandeau adresse et téléphone sur toutes les pages, secteurs d'activité, page « Le cabinet », formulaire
  qui prépare un e-mail (rendez-vous sur la page Contact).

## Art direction
Accent tiré du logo : rouge orangé `#b03a15` (assombri pour le contraste), jalons orange `#f7941d`, gris `#e9e9e9`.
EB Garamond et Karla du gabarit. Monogramme LS recadré du logo (en-tête, favicon). OG composée (`public/og.jpg`).

## Mouvement et états (phase 2)
Verbe : jalonner. Intro de la fourche en CSS (tronc, deux voies, noms ; 1,2 s), titre jamais animé. Choix d'une voie :
l'autre passe en gris, son détail se replie, le nom choisi rejoint le titre du détail. Pages intérieures : sommaire à
jalons sur la route (Matières, Contact). Matières : la route descend avec le défilement et allume les jalons atteints.
Accueil : les traits des secteurs se dessinent à l'entrée. Transition : la route traverse l'écran. Aucun mouvement de
repos. Mouvement réduit ou sans JS : routes entières, jalons allumés, aucun contenu caché.

## Révision 1
- Fourche : tronc et voies ont la même largeur (58 unités du viewBox, comme `og.jpg`) ; la pièce de jonction est
  supprimée (elle formait un renflement). La consigne « Choisissez une voie » précède les bandes au téléphone.
- Matières : lien visible « Prendre rendez-vous » (intitulé complet en nom accessible), blocs sans texte resserrés.
- Cabinet : les cinq matières remplacent les coordonnées déjà données par le pied ; bouton « Voir les matières » retiré.
