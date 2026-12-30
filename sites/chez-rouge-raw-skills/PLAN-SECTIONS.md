# Plan de sections · Chez Rouge raw-skills

Méthode : `section-layout-systems` (forme du contenu → motif, jamais de cartes par défaut). Motifs codés : S scène, F feuille, P photo/texte, L liste, B bande, T trait, G grille, C citation/coupures.

## Accueil (`/`)
| # | Section | Forme du contenu | Motif | Fond |
|---|---|---|---|---|
| 1 | Scène « la table rouge » (pleine page, R2) | h1 « Un bistrot de quartier, rue Saint-Jean » chevauchant la photo de façade 07, adresse, CTA plein « Réserver une table » | S | rouge |
| 2 | « Le menu du moment » | 4 plats réels + prix (R13, O7) écrits sur une feuille inclinée, assiette ronde (12) qui déborde de la feuille | F | papier |
| 3 | « Le bar ne ferme pas le lundi » | phrase boissons (kombucha, bières en canette, cocktails) + photo 21 pleine hauteur | P | encre |
| 4 | « Ce qu'en dit la presse » | 2 distinctions (Vif 4/5, H!P of the Year 2027) en clair (O5), 2 autres titres en liste | L | papier |
| 5 | Fin de page « On vous garde une table » | façade au trait + CTA propre à la page | T | rouge |
Alternance : rouge → papier → encre → papier → rouge (4 changements). Aucun motif 3 fois de suite.

## Carte (`/carte/`) · forme exclusive : la feuille-carte
R11 : 14 lignes → une seule composition, sans sous-navigation.
| # | Section | Forme | Motif | Fond |
|---|---|---|---|---|
| 1 | Ouverture : h1 « Le menu du moment » (< 500 px, R18), photo 16 (la feuille réelle) | S | rouge |
| 2 | La feuille-carte : 4 rubriques insécables (grille 2 colonnes à 1440, 1 à 390), double filet entre rubriques, vedette en tête (Saucisse - purée en assiette 11), prix sur la ligne | F | papier sur rouge |
| 3 | « À boire » : phrase boissons + photo 22 ; 14 en vignette | P | papier |
| 4 | Fin : « La carte suit le marché » + CTA réserver | B | encre |
Niveaux : vedette (saucisse, photo), signatures (croquette, affogato : marquées « maison » seulement si le nom le dit), reste.

## Maison (`/maison/`) · forme exclusive : coupures de presse épinglées
| # | Section | Forme | Motif | Fond |
|---|---|---|---|---|
| 1 | Ouverture O10 : h1 « Une cuisine ouverte sur la salle » à gauche, photo 09 jusqu'au bord droit | P | papier |
| 2 | « La salle » : banquette, bardage, chaises d'écolier + photo 10 | L (inventaire) | rouge |
| 3 | « Qui est aux fourneaux » : chef et restaurateur (donnees.equipe) + photo 08 sans légende nominative | P | papier |
| 4 | « Les fromages viennent de chez KAAS » : valeurs (fait maison, carte courte) + 18 | B | encre |
| 5 | Coupures de presse : 4 feuilles de journal inclinées, scan 06 | C | papier |
| 6 | Fin : trait de façade + CTA | T | rouge |
Photo/texte : sections 1 et 3 seulement, jamais de suite.

## Infos (`/infos/`) · forme exclusive : grille horaire jours × services (O8)
| # | Section | Forme | Motif | Fond |
|---|---|---|---|---|
| 1 | Ouverture : h1 « Rue Saint-Jean 7, Namur », photo 13 | S | papier |
| 2 | Grille 7 jours × 3 lignes (midi, soir, bar) sur feuille | G | rouge (table) |
| 3 | Venir : façade au trait (plan stylisé), adresse, lien itinéraire | T | papier |
| 4 | Réserver : Zenchef (lien du site), numéro géant (seule fois du site, R16), e-mail, Instagram, plus de 14 personnes : téléphone | B | encre |

## 404
Table rouge, assiette (23) et h1 « Cette page n'est pas au menu », lien retour.

## Pied (toutes pages, R16)
Section `aria-label` (pas de second `<footer>`) : logo, adresse, horaires en une ligne, téléphone, réserver, Instagram, pages ; puis `KywFooter`.
R15 : horaires complets seulement sur infos ; presse développée seulement sur maison (accueil : 2 distinctions en une ligne chacune).
