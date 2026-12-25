# JURY final2 · consultants-gestion-d11 (verdict calculé par le workflow, recopié tel quel)

```json
{
 "verdict": "A_REVISER",
 "motifs": [
  "note stricte 6.7 < 7.2",
  "6 F0/F1",
  "6 F2 design/usabilité > 2"
 ],
 "note_stricte": 6.7,
 "notes": {
  "design": 6.5,
  "usabilite": 7,
  "creativite": 6.5,
  "contenu": 7
 },
 "etalon": {
  "lecture": "en_dessous",
  "gabarit": {
   "design": 6.5,
   "creativite": 7
  },
  "etalon": {
   "design": 8,
   "creativite": 7
  }
 },
 "signature_image_fixe": "tenue",
 "corrections": [
  {
   "niveau": "F1",
   "nature": "design",
   "quoi": "Accueil : le chiffre « 23 » (FUSACQ) mesure 176 px à 1440 et 80 px à 390, contre 82 et 34 px pour le h1. La consigne 1 demande que le h1 soit le plus grand texte. Le défaut, relevé en p3, n'est pas corrigé. Ramener le « 23 » sous la taille du h1."
  },
  {
   "niveau": "F1",
   "nature": "contenu",
   "quoi": "Accueil : le h1 « Du premier contact au closing, une transmission en cinq temps » ne contient plus « Namur », qui n'est que dans la question fixe (consigne 1 non tenue). Ajouter Namur au h1 en gardant une formulation distincte de d06."
  },
  {
   "niveau": "F2",
   "nature": "contenu",
   "quoi": "Fiches /expertises/acquisition/ (213 mots) et /expertises/levee-de-fonds/ (207 mots) : sous les 350 mots prévus par le cahier (WARN page-pauvre). Compléter avec la seule matière des données, sans remplissage. Les cinq autres fiches courtes sont admises par le cahier."
  },
  {
   "niveau": "F3",
   "nature": "usabilite",
   "quoi": "/etudes-de-cas/ à 390 : neuf cas dépliés forment un long texte ; la liste d'ancres en tête atténue le défaut."
  },
  {
   "niveau": "F3",
   "nature": "contenu",
   "quoi": "« forte valeur ajoutée » (texte de résultat Solidfog repris des données) est un cliché listé ; « de vive voix » sur /proposition suggère un format d'échange."
  },
  {
   "niveau": "F3",
   "nature": "technique",
   "quoi": "FICHE.md décrit encore la signature des cinq atouts. Le cahier (consigne 17, pages_interieures.entreprise) place encore la méthode sur /cabinet alors qu'elle est passée sur l'accueil."
  },
  {
   "niveau": "F1",
   "nature": "contenu",
   "quoi": "planche-expertises-{evaluation,reporting,montage-financier,conseil-financier-strategique,transmission-familiale}-normal-pleine : le même bloc « Des transactions du cabinet » (Fidusud, R-Medic, SI-HBEL) sur cinq métiers, sans lien montré avec eux. Ne garder que les opérations du métier ; sinon remplacer le bloc par les livrables, le déroulé et la durée."
  },
  {
   "niveau": "F1",
   "nature": "contenu",
   "quoi": "controle.json, « page-pauvre » : sept pages d'expertise à 205-229 mots ; évaluation et reporting ne diffèrent presque que par le titre. Ajouter situation de départ, livrable et question fréquente propres à chaque métier, à partir de faits vérifiés."
  },
  {
   "niveau": "F1",
   "nature": "creativite",
   "quoi": "planche-expertises-*-normal-pleine, « Où cela s'inscrit » : les cinq temps sont tous allumés (cession, acquisition, levée) ou seul « Premier contact » l'est (évaluation, reporting, montage, conseil), donc le repère ne situe rien. Allumer les temps réellement concernés avec une phrase, et reprendre ce repère sur les études de cas."
  },
  {
   "niveau": "F1",
   "nature": "design",
   "quoi": "planche-accueil-normal-epingles : sur toute la course, seuls un titre, un paragraphe et un filet changent. Faire du rail des cinq temps la composition dominante (grande échelle, temps franchis lisibles, état final « closing » distinct), sans changer de concept."
  },
  {
   "niveau": "F2",
   "nature": "contenu",
   "quoi": "planche-etudes-de-cas-normal-pleine : neuf fiches au gabarit identique, sans difficulté ni chiffre, « Le mandat » souvent réduit à « Closing a accompagné X », page interminable à 390. Ajouter enjeu et solution quand la source le permet ; mettre deux ou trois cas en avant et résumer les autres."
  },
  {
   "niveau": "F2",
   "nature": "design",
   "quoi": "planche-proposition-normal-pleine (1440, 1024) : grand vide entre le chapeau et « Ce qui aide à vous lire », la colonne gauche suit les rangées du formulaire. Empiler la colonne gauche en un seul bloc."
  },
  {
   "niveau": "F2",
   "nature": "usabilite",
   "quoi": "planche-proposition-normal (390, 360) : aucun champ au premier écran (aide et bouton d'appel passent devant), environ quatorze champs. Placer le formulaire avant l'aide sous 900 px et replier les champs facultatifs."
  },
  {
   "niveau": "F2",
   "nature": "design",
   "quoi": "planche-accueil-normal-epingles : à 1024, trou entre le bouton d'ouverture et « Où en est votre projet » ; à 1440, la question colle au h1. Remonter le groupe question et rail à 1024, laisser au moins 48 px sous le h1 à 1440."
  },
  {
   "niveau": "F2",
   "nature": "design",
   "quoi": "planche-cabinet-normal-pleine (1440) : huit biographies au même gabarit, petits portraits, tiers droit vide. Associés en grand format, autres membres en grille de deux."
  },
  {
   "niveau": "F2",
   "nature": "design",
   "quoi": "planche-etudes-de-cas-normal-pleine (1440), « Opérations 2026 » : libellés rejetés au bord droit, loin des barres. Placer chaque libellé juste après sa barre."
  },
  {
   "niveau": "F2",
   "nature": "contenu",
   "quoi": "planche-cabinet-normal-pleine, « Cinq atouts » : fragments en minuscule terminés par « ; » avec un compteur « 1/5 ». Récrire en cinq intertitres avec majuscule et une preuve chacun."
  },
  {
   "niveau": "F2",
   "nature": "design",
   "quoi": "planche-expertises-{cession,acquisition,levee-de-fonds,transmission-familiale}-normal-pleine, « Deux temps » : « Action 2/2 » grisé paraît désactivé et le compteur « 1/2 » n'apporte rien. Donner la même intensité aux deux et retirer le grand compteur."
  },
  {
   "niveau": "F2",
   "nature": "contenu",
   "quoi": "planche-accueil-normal-pleine : « 23 transactions M&A réalisées » (FUSACQ 2025) suivi de « Opérations 2026 : voir les 28 » se lit comme une contradiction. Dater les deux chiffres dans la même phrase."
  },
  {
   "niveau": "F3",
   "nature": "design",
   "quoi": "planche-accueil-normal-epingles (1440) : « Bouclage (le « closing ») » passe sur deux lignes au cinquième temps. Élargir la colonne du titre."
  },
  {
   "niveau": "F3",
   "nature": "design",
   "quoi": "planche-accueil-normal-pleine (390, 360) : trois associés en grille 2 + 1. Passer en trois colonnes ou en liste."
  },
  {
   "niveau": "F3",
   "nature": "contenu",
   "quoi": "planche-expertises-montage-financier-normal : l'accroche « Vous souhaitez développer votre société ? » ne dit rien de la modélisation. Nommer le besoin."
  },
  {
   "niveau": "F3",
   "nature": "technique",
   "quoi": "planche-accueil-reduit-pleine (1440, 1024) : bande sombre sous le pied KYW, absente en mouvement normal. Vérifier la hauteur de page en mouvement réduit (peut-être un effet de capture)."
  }
 ]
}
```

Verdict : **A_REVISER** · note stricte 6.7 · motifs : note stricte 6.7 < 7.2 ; 6 F0/F1 ; 6 F2 design/usabilité > 2

Preuves : `jury/final/PREUVES.md` ; carte du critique : `jury/final/CRITIQUE.md` ; révision : `REVISION-final2.md`.

1. **F1 design** : Accueil : le chiffre « 23 » (FUSACQ) mesure 176 px à 1440 et 80 px à 390, contre 82 et 34 px pour le h1. La consigne 1 demande que le h1 soit le plus grand texte. Le défaut, relevé en p3, n'est pas corrigé. Ramener le « 23 » sous la taille du h1.
2. **F1 contenu** : Accueil : le h1 « Du premier contact au closing, une transmission en cinq temps » ne contient plus « Namur », qui n'est que dans la question fixe (consigne 1 non tenue). Ajouter Namur au h1 en gardant une formulation distincte de d06.
3. **F2 contenu** : Fiches /expertises/acquisition/ (213 mots) et /expertises/levee-de-fonds/ (207 mots) : sous les 350 mots prévus par le cahier (WARN page-pauvre). Compléter avec la seule matière des données, sans remplissage. Les cinq autres fiches courtes sont admises par le cahier.
4. **F3 usabilite** : /etudes-de-cas/ à 390 : neuf cas dépliés forment un long texte ; la liste d'ancres en tête atténue le défaut.
5. **F3 contenu** : « forte valeur ajoutée » (texte de résultat Solidfog repris des données) est un cliché listé ; « de vive voix » sur /proposition suggère un format d'échange.
6. **F3 technique** : FICHE.md décrit encore la signature des cinq atouts. Le cahier (consigne 17, pages_interieures.entreprise) place encore la méthode sur /cabinet alors qu'elle est passée sur l'accueil.
7. **F1 contenu** : planche-expertises-{evaluation,reporting,montage-financier,conseil-financier-strategique,transmission-familiale}-normal-pleine : le même bloc « Des transactions du cabinet » (Fidusud, R-Medic, SI-HBEL) sur cinq métiers, sans lien montré avec eux. Ne garder que les opérations du métier ; sinon remplacer le bloc par les livrables, le déroulé et la durée.
8. **F1 contenu** : controle.json, « page-pauvre » : sept pages d'expertise à 205-229 mots ; évaluation et reporting ne diffèrent presque que par le titre. Ajouter situation de départ, livrable et question fréquente propres à chaque métier, à partir de faits vérifiés.
9. **F1 creativite** : planche-expertises-*-normal-pleine, « Où cela s'inscrit » : les cinq temps sont tous allumés (cession, acquisition, levée) ou seul « Premier contact » l'est (évaluation, reporting, montage, conseil), donc le repère ne situe rien. Allumer les temps réellement concernés avec une phrase, et reprendre ce repère sur les études de cas.
10. **F1 design** : planche-accueil-normal-epingles : sur toute la course, seuls un titre, un paragraphe et un filet changent. Faire du rail des cinq temps la composition dominante (grande échelle, temps franchis lisibles, état final « closing » distinct), sans changer de concept.
11. **F2 contenu** : planche-etudes-de-cas-normal-pleine : neuf fiches au gabarit identique, sans difficulté ni chiffre, « Le mandat » souvent réduit à « Closing a accompagné X », page interminable à 390. Ajouter enjeu et solution quand la source le permet ; mettre deux ou trois cas en avant et résumer les autres.
12. **F2 design** : planche-proposition-normal-pleine (1440, 1024) : grand vide entre le chapeau et « Ce qui aide à vous lire », la colonne gauche suit les rangées du formulaire. Empiler la colonne gauche en un seul bloc.
13. **F2 usabilite** : planche-proposition-normal (390, 360) : aucun champ au premier écran (aide et bouton d'appel passent devant), environ quatorze champs. Placer le formulaire avant l'aide sous 900 px et replier les champs facultatifs.
14. **F2 design** : planche-accueil-normal-epingles : à 1024, trou entre le bouton d'ouverture et « Où en est votre projet » ; à 1440, la question colle au h1. Remonter le groupe question et rail à 1024, laisser au moins 48 px sous le h1 à 1440.
15. **F2 design** : planche-cabinet-normal-pleine (1440) : huit biographies au même gabarit, petits portraits, tiers droit vide. Associés en grand format, autres membres en grille de deux.
16. **F2 design** : planche-etudes-de-cas-normal-pleine (1440), « Opérations 2026 » : libellés rejetés au bord droit, loin des barres. Placer chaque libellé juste après sa barre.
17. **F2 contenu** : planche-cabinet-normal-pleine, « Cinq atouts » : fragments en minuscule terminés par « ; » avec un compteur « 1/5 ». Récrire en cinq intertitres avec majuscule et une preuve chacun.
18. **F2 design** : planche-expertises-{cession,acquisition,levee-de-fonds,transmission-familiale}-normal-pleine, « Deux temps » : « Action 2/2 » grisé paraît désactivé et le compteur « 1/2 » n'apporte rien. Donner la même intensité aux deux et retirer le grand compteur.
19. **F2 contenu** : planche-accueil-normal-pleine : « 23 transactions M&A réalisées » (FUSACQ 2025) suivi de « Opérations 2026 : voir les 28 » se lit comme une contradiction. Dater les deux chiffres dans la même phrase.
20. **F3 design** : planche-accueil-normal-epingles (1440) : « Bouclage (le « closing ») » passe sur deux lignes au cinquième temps. Élargir la colonne du titre.
21. **F3 design** : planche-accueil-normal-pleine (390, 360) : trois associés en grille 2 + 1. Passer en trois colonnes ou en liste.
22. **F3 contenu** : planche-expertises-montage-financier-normal : l'accroche « Vous souhaitez développer votre société ? » ne dit rien de la modélisation. Nommer le besoin.
23. **F3 technique** : planche-accueil-reduit-pleine (1440, 1024) : bande sombre sous le pied KYW, absente en mouvement normal. Vérifier la hauteur de page en mouvement réduit (peut-être un effet de capture).
