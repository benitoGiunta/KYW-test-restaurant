# DESIGN, Chez Rouge, variante portfolio (gabarit « Cahier »)

## Choix du gabarit

Notes sur 5 (positionnement, ambiance, contenu disponible, type de carte, réservation, signature). Les 15 FICHE.md n'ont pas
tous été relus en détail (sobriété) : seuls les 5 candidats plausibles l'ont été.

| Gabarit | Adéq. | Raison |
| --- | --- | --- |
| cahier | 4,5 | néo-bistro à carte courte et changeante, mono tapé proche de la typo du site actuel, signature « menu du moment tracé à la main » |
| comptoir | 3 | assiette comme seul sujet : impossible sans photo de plat |
| journee | 2,5 | cadran sur 6 moments : le dossier ne donne que midi et soir |
| encre | 2 | asiatique, rouleau de 12 plats |
| verger | 2 | calendrier des saisons : aucun producteur connu sauf KAAS |

Décision : **cahier**, jamais attribué (UTILISATION.md ne le liste pas). `gabarits/` est protégé : mise à jour de
UTILISATION.md à faire par la session mère (cahier → chez-rouge).

## Sections

- Conservées : couverture (étiquette), menu du moment tracé + tampon, sommaire, carte postale, en marge (presse), pratique, dos du cahier.
- Retirées : fournisseurs (mur de 6 timbres) et page producteurs (un seul fournisseur connu), équipe de 4 (un seul nom), page Commander (aucune donnée), plan au trait (pas de GPS).
- Ajoutées : « Au bar » (boissons citées par la presse), page Presse, page La maison, bloc d'adresse remplaçant le plan.
- Composants modifiés : `Sommaire` (`sansPrix`), `Plan` (bloc d'adresse + lien OSM), `MenuDuJour`, en-tête sans « Commander ».

## Art direction

- Palette : papier `#F5F0E4` conservé ; le bleu bille devient le **rouge du logo assombri** `#A61B0D` (rouge du logo `#F91603` = 3,6:1 sur le papier, réservé au favicon) ; tampon `#C8230F`.
- Typo : celle du gabarit (Bespoke Slab, Sometype Mono, Caveat), cohérente avec le mono condensé du site actuel.
- Images : seulement 3 sources réelles (dessin de façade, logo, scan Le Vif) en polaroids ; aucune photo de salle ni de plat, aucune photo libre (non cohérentes avec le lieu).
- Copy : tout vient de donnees.json / dossier.md ; aucun `placeholder: true`. Pas de numéro de cahier, pas d'avis, pas de producteur inventés.

## Adéquation estimée : 65 %

1. Concept (cahier, mono, carte courte, menu du moment) fidèle à l'esprit bistrot de quartier.
2. Données exactes (14 plats et prix, horaires, adresse, presse citée).
3. Identité rouge reprise du logo.
Limites : aucune photo de salle ni de plat, pas de GPS, pas d'avis clients, descriptions de plats absentes.
