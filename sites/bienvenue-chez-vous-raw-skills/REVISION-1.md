# Révision 1 · Bienvenue chez vous (raw-skills)

Portée : F0, F1, F2 de REVUE-1.md. Les F3 (R11 à R17) ne sont pas traités. Aucune QA complète.
Preuves mesurées sur le build, mouvement réduit.

| Finding | Décision | Changement | Vérification |
|---|---|---|---|
| R1 F0 | corrigé | "Quatre escales, midi et soir" ; grignotages et douceurs sans numéro (`index.astro`, `carte.astro`, `Volute.astro`) | numéros 1 à 4 sur accueil et carte dans `dist/` |
| R2 F1 | corrigé | logo retiré de la photo d'enseigne, retracé depuis la carte de visite redressée (`public/logo-bienvenue.webp`) | rendu 1440x650 sur fond rouge : ni coin blanc, ni traînée, ni tache |
| R3 F1 | corrigé | "De Bruxelles à la rue Pépin" (`maison.astro`) | grep `dist/` |
| R4 F1 | corrigé | `.acces__plan > svg` (`site.css`) | lien : scrollWidth = clientWidth = 131, hauteur 37 à 390 et 1440 |
| R5 F1 | corrigé | `scroll-margin-top: 6rem` sous 48 rem, en plus du scroll-padding | 390 et 360 : h2 à 256-292 px, bas de sous-navigation à 178-192 px, sur les 5 ancres |
| R6 F2 | corrigé | tablette portrait : texte sous la plaque, photo haute ; écran bas : tailles liées à `svh` | bas du bouton : 539 (1280x650), 547 (1024x700), 704 (768x1024), 868 (1440x900) |
| R7 F2 | corrigé | chiffre de 1,5 rem au centre d'une boucle ouverte | capture de `#repas` à 390 |
| R8 F2 | corrigé | rues transversales retirées, mention "Plan illustratif", libellé déplacé hors du trait et passé en crème, lien "Voir l'itinéraire" | capture du plan |
| R9 F2 | corrigé | invitation : "Réservez votre table / Le chef compose le voyage du jour." | source et build |
| R10 F2 | corrigé | `og.jpg` 1200x630 en recadrage couvrant, nouveau logo ; `og.png` supprimé, `Base.astro` mis à jour | 95 Ko |

Contrôles : build exit 0, 0 erreur console, pas de débordement horizontal aux largeurs mesurées (360 à 1440).

Hypothèse : le lettrage de la carte de visite est le logo officiel (même dessin que l'enseigne). Le logo en haute définition reste à demander au client.
