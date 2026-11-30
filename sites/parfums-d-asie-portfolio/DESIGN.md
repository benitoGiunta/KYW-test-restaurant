# DESIGN — Parfums d'Asie · variante portfolio (gabarit « Ardoise »)

## Choix du gabarit
Notes sur 5 (positionnement / ambiance / matière dispo / type de carte / réservation / signature).

| Gabarit | Note | Raison |
| --- | --- | --- |
| ardoise | 4,5 | carte longue d'abord, onglets, lignes plat / prix tabulaires : 116 plats numérotés, midi et soir, sombre comme la salle |
| encre | 3,5 | asiatique, mais rouleau de 12 plats au plus ; 116 plats ne tiennent pas ; déjà 2 restaurants |
| affiche | 3 | direct et bruyant, ne convient pas à la salle feutrée ; utilisé par makimono |
| nocturne | 3 | sombre, mais halo et mosaïque de 12 photos : 8 photos de salle seulement |
| comptoir, velours, verger, cahier, maree | <= 2 | menu unique, gastronomie, saison ou produits : hors sujet |
| braise, forno, journee, guinguette, collage, quatre-mains | <= 2,5 | feu, four, 6 moments, terrasse, scène, duo : signatures sans sens ici |

Décision : **ardoise**. Il est déjà utilisé 3 fois (le-royal, partage, le-felicien) mais le fond du sujet (carte de 116 plats
numérotés, la première chose qu'on veut lire) l'emporte ; encre, seul concurrent, est limité à 12 plats. Hypothèse
notée : l'écart d'usage ne justifie pas un gabarit moins adapté. `gabarits/UTILISATION.md` non modifié (gabarits/ protégé).

## Direction artistique
- Tokens : fond brun-noir `#201715` (salle sombre du site actuel), ivoire chaud, accent rouge lanterne `#ff6b4f`
  (survol, onglet actif, numéros de plats, trait du loader) ; surfaces claires `#efe7db`. Typo du gabarit conservée
  (Cabinet Grotesk 800 en capitales, Schibsted Grotesk au texte).
- Le fuchsia des chaises et le bleu LED sont dans les photos, pas dans les tokens (accent unique).
- Favicon : pastille rouge « PA » ; OG image : recadrage 1200x630 de la photo de salle.

## Sections
- Conservées : barre d'état (calculée sur les horaires), ardoise (onglets), menus (formules), salle, la maison,
  horaires et accès, barre basse fixe (Réserver / Appeler / Menus), page 404.
- Adaptées : onglets midi / soir remplacés par trois temps du repas (Pour commencer, Les plats, Nouilles riz légumes)
  car la carte est la même midi et soir ; numéro du plat en rouge devant chaque ligne ; « Formules » devient
  « Menus et lunch » (5 cartes dont lunch 9 € / 8 € à emporter) ; réservation par téléphone et e-mail (formulaire qui
  prépare un mailto).
- Retirées (sans matière au dossier) : suggestion du jour, bon cadeau, privatisation du samedi, équipe, avis, portraits.
- Ajoutées : bloc « Les spécialités de la maison » (n° 40 canard laqué pékinois, 62A bœuf teppan, 22 ha kao, 15 rouleaux
  de printemps thaï ; prix lus dans la carte), page « La maison » faite des seuls faits prouvés.
- Composants modifiés : `Ardoise.astro` (groupes), `Lignes.astro` (numéro), `site.ts` + `carte.json` (tiré de
  donnees.json par script, 116 plats vérifiés).

## Adéquation estimée : 78 %
1. Carte longue numérotée lue en premier, comme le restaurant la vit.
2. Ambiance sombre et chaleureuse cohérente avec les photos de salle.
3. Horaires et état d'ouverture réels, téléphone en barre basse.
Limites : aucune photo de plat (l'aperçu flottant du gabarit reste inutilisé), photos de salle de 750 px, pas
d'histoire ni d'équipe, descriptions de plats absentes, tarifs à confirmer (sur place ou à emporter).
