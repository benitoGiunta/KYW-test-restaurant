# d13 · Lamelles des matières

## Concept Card
- Idée : neuf matières d'un même cabinet, une à la fois, l'écran entier change d'affiche.
- Métaphore : panneau publicitaire à lamelles prismatiques (trivision).
- Verbe : basculer. Signature : 24 lamelles verticales (8 à 390 px), prismes CSS à trois faces, bascule de 120 degrés de gauche à droite (25 ms de décalage) à chaque cran.
- Étalon : ario frame-2 (un seul objet, un changement d'état franc). Ni volume au centre, ni faces numérotées en perspective, ni fiches chiffres, ni portraits N/B en bandes.
- Références : momentolegal (sommaire en pied), elliot (rendez-vous en coin).

## Système
- Palette : noir #0B0B0B, chartreuse #C3DB3C, blanc os #F3F0EA (texte courant sur noir), gris #6F6F6A (désactivé seulement). Aplats francs, aucun gris de transition. Affiches impaires : chartreuse à texte noir ; paires : noir à texte chartreuse.
- Typo : Cabinet Grotesk (Fontshare, `public/fonts/`) 900/800 titres (-0.04em), 500/400 texte.
- Grille : 12 colonnes ; panneau pleine largeur. Radius 0, pastille 999 px. Aucune texture.
- Images : portraits détourés (GrabCut sur les photos client) posés en noir (multiply) sur chartreuse, initiales pour les deux avocates sans photo.
- Mouvement (phase 2, fait) : vue collante + aimant (pas de pin ScrollTrigger), bascule de 120° par cran (0,7 s, 25 ms de décalage) ; entrée CSS face vide de chaque affiche de tête (~1,4 s, texte peint dessous) ; rideau de transition en lamelles noires ; vitrine d'équipe en 6 lamelles ; boutons remplis par paliers de gauche à droite ; aucun idle (un trivision est immobile entre deux crans) ; reduced motion : affiches en aplats à la suite.

## Wireframes

Accueil (affiche 01 ; 02 à 09 identiques, tons alternés)
```
HEGER            Matières Avocats Honoraires Mémos Contact
+------------------------+---------------------------------+
|  ###   #               |  Obligations professionnelles : |
| #   # ##    (≈40vh)    |  créances et contrats           |
| #   #  #               |  « Certains clients ne paient…» |
|  ###  ###              |  Me Marie-Luce Bayet            |
|                        |  [RDV pour cette matière]       |
+------------------------+---------------------------------+
| 01 Créances | 02 Construction | … | 09 Famille   (Rendez-vous) |
```
Puis : Situations publiées (chartreuse, 2 colonnes) · Équipe (noir, noms géants + vitrine chartreuse) · Honoraires (chartreuse) · Pied cabinet + pied KYW.

Matière : affiche (h1) puis l'affiche dépliée : résumé, situations, sous-matières, questions, mémos, publications, « Exposer un dossier », précédente/suivante.
Avocats, Honoraires, Mémos, Rendez-vous, Contact, Mentions, 404 : la même affiche en tête (marque géante propre à la page), puis le contenu.

390 px : affiche = numéro, matière, situation empilés sur un écran ; sommaire en barre horizontale défilante ; « Rendez-vous » en barre basse.

## Test de généricité
Sans le nom : les neuf matières du cabinet, une situation publiée et les avocats de chacune ; aucun compteur d'années ou de dossiers.

## Contrat DOM pour la phase 2
- `[data-panneau]` contient les `section.affiche[data-affiche="01..09"]` (contenu réel, lu par les lecteurs d'écran) et `[data-sommaire]` (liens `a[href="#a-0N"]`, actif `aria-current="true"`).
- La phase 2 ajoute la couche de lamelles en `aria-hidden` (clones des affiches) et garde les sections réelles pour le clavier et le lecteur d'écran.
- Pages intérieures : une `.affiche` en tête (même composant `Affiche.astro`) : elle doit basculer aussi.
