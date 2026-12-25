# JURY final3 · consultants-gestion-d11 (verdict calculé par le workflow, recopié tel quel)

```json
{
 "verdict": "A_REVISER",
 "motifs": [
  "note stricte 6.5 < 7.2",
  "6 F0/F1",
  "7 F2 design/usabilité > 2"
 ],
 "note_stricte": 6.5,
 "notes": {
  "design": 6,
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
   "creativite": 7.5
  }
 },
 "signature_image_fixe": "tenue",
 "corrections": [
  {
   "niveau": "F1",
   "nature": "contenu",
   "quoi": "Frise « Où cela s'inscrit » (fiches expertises) et repère des trois cas développés (src/data/temps.ts) : « 5/5 Bouclage » (et « Premier contact ») n'est allumé pour aucune expertise. Cela contredit cabinet.approche (« jusqu'à son bouclage (le « closing ») ») et le cas Omega Group (« l'ensemble du processus » d'une transaction conclue), affiché juste à côté."
  },
  {
   "niveau": "F2",
   "nature": "design",
   "quoi": "/etudes-de-cas/ à 1024 : dans le repère compact des trois cas, des mots sont coupés au milieu (« Réflexio/n », « Préparat/ion », « Bouclag/e »)."
  },
  {
   "niveau": "F2",
   "nature": "design",
   "quoi": "/expertises/cession/ : « Notre intervention » reprend en entier les six cas (mêmes textes que /etudes-de-cas/) en un long mur de paragraphes peu hiérarchisé ; ne garder qu'un résumé par cas avec un lien."
  },
  {
   "niveau": "F3",
   "nature": "design",
   "quoi": "/cabinet/ à 1440 et 1024 : la biographie de Rémy Templier commence plus bas que celles des deux autres associés."
  },
  {
   "niveau": "F3",
   "nature": "contenu",
   "quoi": "/cabinet/ : l'atout « relais en Flandre et dans les pays limitrophes » est illustré par Devea (France) et sept bureaux dont aucun n'est en Flandre."
  },
  {
   "niveau": "F3",
   "nature": "contenu",
   "quoi": "/contact répète « Premier entretien sans engagement » sous une phrase qui le dit déjà ; « Les 9 mandats racontés » (/cabinet/) parle du site plutôt que du cabinet."
  },
  {
   "niveau": "F3",
   "nature": "technique",
   "quoi": "WARN du contrôle : cinq fiches de 152 à 189 mots et /proposition à 188 mots (données absentes, à ne pas remplir), repère à 12 px sur /etudes-de-cas/ à 390."
  },
  {
   "niveau": "F0",
   "nature": "design",
   "quoi": "planche-etudes-de-cas-normal-pleine.jpg, 1024 : la mini-frise des trois études coupe les mots (« Réflexio / n », « Préparat / ion », « Boucla / ge (le « closing / ») »). Passer la frise en liste verticale (comme à 390) ou sur toute la largeur jusqu'à 1280, et interdire la coupure au milieu d'un mot."
  },
  {
   "niveau": "F1",
   "nature": "contenu",
   "quoi": "planche-etudes-de-cas-normal-pleine.jpg, planche-expertises-cession-normal-pleine.jpg et planche-expertises-acquisition-normal-pleine.jpg : des opérations conclues montrent une frise dont l'étape 5 (bouclage) reste éteinte, sans légende du vert ; le visiteur lit « jamais bouclé ». Légender (« Étapes où nous sommes intervenus ») et allumer le bouclage pour les opérations conclues, ou dire pourquoi il ne l'est pas."
  },
  {
   "niveau": "F1",
   "nature": "design",
   "quoi": "planche-cabinet-normal-pleine.jpg, 1440 et 1024 : la bio de Rémy Templier commence nettement plus bas que celles des deux autres associés, avec un trou sous son nom. Aligner les trois bios en haut."
  },
  {
   "niveau": "F1",
   "nature": "creativite",
   "quoi": "planche-accueil-normal-pleine.jpg, 768, 390 et 360 : la frise, seule signature du site, devient une liste numérotée ordinaire. Garder un repère de progression (rail vertical qui se remplit, pavé final au cinquième temps)."
  },
  {
   "niveau": "F1",
   "nature": "design",
   "quoi": "planche-accueil-normal-pleine.jpg : après l'ouverture, les listes à filets s'enchaînent (8 expertises, 9 dossiers, 11 personnes) et l'accueil se lit comme un annuaire. Composer un dossier en grand (départ, rôle, suite), réduire l'équipe aux trois associés et un lien, varier l'échelle et la densité."
  },
  {
   "niveau": "F2",
   "nature": "design",
   "quoi": "planche-etudes-de-cas-normal-pleine.jpg : murs de petit texte sans fait saillant ni image, puis 28 lignes de registre d'affilée. Sortir par dossier une phrase ou un chiffre en grand, replier le registre (par type, ou 8 lignes puis « tout voir »)."
  },
  {
   "niveau": "F2",
   "nature": "contenu",
   "quoi": "planche-expertises-cession-normal-pleine.jpg (idem acquisition, levee-de-fonds, transmission-familiale) : « Deux temps » puis « Où cela s'inscrit » redisent presque le même texte, avec « Action » d'un côté et « Mise en œuvre » de l'autre. Fondre les deux blocs, un seul vocabulaire."
  },
  {
   "niveau": "F2",
   "nature": "contenu",
   "quoi": "controle.json (page-pauvre, 152 à 189 mots) et planche-expertises-evaluation-normal-pleine.jpg (idem reporting, montage-financier) : « Ce que recouvre le métier » découpe en puces la phrase du chapeau. Ajouter de la matière : livrables, déroulé, un cas, qui s'en charge, questions fréquentes."
  },
  {
   "niveau": "F2",
   "nature": "design",
   "quoi": "planche-expertises-reporting-reduit-pleine.jpg : une frise de cinq étapes toutes éteintes, suivie d'un texte expliquant qu'aucune ne s'applique. Retirer la frise de cette page et garder la phrase."
  },
  {
   "niveau": "F2",
   "nature": "usabilite",
   "quoi": "planche-expertises-acquisition-normal-pleine.jpg, 390 et 360 : le trait vert posé au-dessus de l'étape active paraît souligner la précédente (« Réflexion » au lieu de « Préparation »). Mettre un filet latéral ou un fond sur la ligne active."
  },
  {
   "niveau": "F2",
   "nature": "contenu",
   "quoi": "planche-accueil-normal-pleine.jpg : « 23 transactions M&A réalisées » (FUSACQ 2025) est répété aussitôt dessous puis mêlé aux 28 opérations du registre 2026, et le 23 est calé au pied d'un bloc de quatre lignes à 390. Une seule phrase, le chiffre aligné sur la première ligne."
  },
  {
   "niveau": "F2",
   "nature": "contenu",
   "quoi": "planche-cabinet-normal-pleine.jpg, « Cinq atouts » : « Les 9 mandats racontés vont du recouvrement… » parle du site et non du cabinet, et l'exemple Omega Group ne prouve pas des « valeurs humaines » ; planche-etudes-de-cas-normal-pleine.jpg, Brasserie Houppe : « accompagné… au cours de cette opération » ne dit rien. Écrire ce que le cabinet a fait, avec un fait vérifiable."
  },
  {
   "niveau": "F2",
   "nature": "usabilite",
   "quoi": "planche-cabinet-normal-pleine.jpg, 390 : portraits en vignette et bios dans une colonne de quatre ou cinq mots par ligne, très longue. Photo et nom en tête, texte pleine largeur, parcours replié."
  },
  {
   "niveau": "F2",
   "nature": "usabilite",
   "quoi": "planche-cabinet-normal.jpg et planche-etudes-de-cas-normal.jpg : libellés gris, fil d'Ariane, métadonnées et pied de page très petits sur fond noir ; 15 textes entre 12 et 13 px à 390 (controle.json). Monter à 14 px au moins et éclaircir le gris."
  },
  {
   "niveau": "F3",
   "nature": "design",
   "quoi": "planche-accueil-normal-pleine.jpg et planche-expertises-normal-pleine.jpg, 390 et 360 : quand « Montage financier et modélisation » passe à deux lignes, la flèche part seule au bord droit. La lier au dernier mot."
  },
  {
   "niveau": "F3",
   "nature": "design",
   "quoi": "planche-accueil-normal.jpg, 1440 : le paragraphe et le bouton de droite flottent en petit corps, sans ligne commune avec le titre. Les aligner sur sa dernière ligne ou les passer dessous."
  },
  {
   "niveau": "F3",
   "nature": "design",
   "quoi": "planche-accueil-reduit-pleine.jpg, 1440 et 1024 : les cinq titres d'étape en grand et en vert, tous « actifs », écrasent la hiérarchie. En mouvement réduit, titres blancs et plus petits."
  },
  {
   "niveau": "F3",
   "nature": "design",
   "quoi": "planche-contact-normal-pleine.jpg : les noms des bureaux sont en vert comme des liens sans être cliquables. Réserver le vert aux actions et à la frise."
  },
  {
   "niveau": "F3",
   "nature": "creativite",
   "quoi": "planche-404-normal.jpg : page correcte mais sans rien de l'idée du site. Y reprendre la frise (« étape introuvable »)."
  }
 ]
}
```
