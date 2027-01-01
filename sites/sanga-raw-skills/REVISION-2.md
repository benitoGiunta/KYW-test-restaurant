# Révision 2 · Sanga raw-skills (REVUE-2.md, passe 2)

Périmètre : F0 (aucun), F1, F2. F3 non traités (hors demande).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 bouillon « toujours » | corrigé | « Pour les ramen, le bouillon se choisit : miso, shio ou shoyu. » (`src/pages/esprit.astro`) | texte lu sur /esprit/ ; « toujours » absent de la page construite |
| F2-1 phrase en double | corrigé | région `aria-live` vide au chargement, hauteur réservée réduite à une ligne (`index.astro`, `global.css`) | vide au chargement à 7 largeurs ; après clic à 390 : « Bouillon shio : au choix pour les cinq ramen. » |
| F2-2 moitié droite vide | corrigé | dès 1000 px, titre et cases à gauche, liste des ramen (une colonne) à droite (`index.astro`, `global.css`) | captures de la section à 1280 et 1440 ; liste à x 777-1380 à 1440, cases à droite 720 ; pas de débordement à 1000 et 1024 |
| F2-3 libellé sur le bol | corrigé | gouttière de 72 px à droite de `.scene__bol` au-dessus de 800 px (`global.css`) | bord droit du bol / bord gauche du libellé : 721/751 (801), 944/969 (1024), 1200/1220 (1280), 1360/1378 (1440) |

Mesures prises avant le dernier ajustement de marge sous les cases (hauteur de `.bouillons__choix`) ; build relancé après (exit 0). `DESIGN.md` inchangé.
