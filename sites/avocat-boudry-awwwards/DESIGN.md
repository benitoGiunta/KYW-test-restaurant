# Jean Boudry Avocats, variante awwwards : « Le plan de situation »

## Brief
Cabinet généraliste à Bouge (Namur), un avocat (Me Jean Boudry), quatre matières de prédilection. Publics : particuliers, entreprises (urgences, immeuble en litige), personne convoquée au Tribunal de police, demandeur de séjour, confrère ou notaire. Actions : appeler, prendre rendez-vous, trouver sa matière, venir. Ressources : textes du site du cabinet, honoraires détaillés, logo basse définition (non repris) ; aucune photo réutilisable, donc composition typographique. Contraintes : statique, base `/avocat-boudry/awwwards/`, déontologie avocats.

## Trois concepts
| Concept | Territoire | Orig. | Adéq. | Fais. | Port. | Ancre et test de l'échange |
|---|---|---|---|---|---|---|
| Le plan de situation : les matières sont des parcelles bornées | métier et lieu (urbanisme) | 4 | 5 | 5 | 2 | D.E.S. en environnement, urbanisme, bornage, visite sur place : ne tient pas pour un cabinet sans droit immobilier |
| Le dossier suivi : une farde dont le client voit chaque pièce | métier | 3 | 4 | 4 | 4 | « le client suit son dossier » : presque tout cabinet peut le dire |
| Au 56 : la rue Georges Attout comme numéro structurant | lieu | 3 | 2 | 5 | 3 | l'adresse seule ne dit rien du travail |

Choisi : le plan, seul ancré dans la matière principale du cabinet. « Au 56 » donne le pied de page.

## Concept Card
Idée : un cabinet généraliste présenté comme un terrain dont chaque matière est une parcelle.
Métaphore : le plan de bornage.
Signature (et recette) : le plan de quatre parcelles dont les limites se tracent depuis les bornes (phase 2 : filets en scaleX/scaleY puis bornes, motion.md, tracé).
Émotion (3 premières secondes) : clarté, on sait où aller.
Verbe : borner (tracer une limite, poser un repère).
Capture : le nom en grand à côté du plan.
Ancre : droit immobilier et urbanisme, Me Boudry se rend sur l'immeuble en litige.
Théâtre : loader non (contenu léger, visiteur parfois pressé) ; GL non (aucune image, le trait suffit).

## Système
Palette par rôle : ground `#e9edea` (calque de géomètre), ink `#15211d` (encre de Chine), muted `#48564f`, line = ink (limite), accent `#a5380b` (peinture orange des bornes), curtain `#27333d` (pierre bleue). Ni crème et terracotta, ni marine et or.
Typo : Cabinet Grotesk 800 (display), Switzer 400 et 600 (corps, UI). Échelle unique `--t-mega` à `--t-xs`. Corps 17 à 19 px.
Grille : 12 colonnes, lignes fortes aux colonnes 5 et 7, gouttière fluide. Rayon 0. Un seul filet (la limite, 2 px) avec sa borne.
Mouvement (phase 2) : easing `ease` de l'engine. CTA : le fond passe à l'orange borne et le trait se trace ; parcelles : remplissage pierre bleue depuis la borne ; nav : limite soulignée qui se trace ; liens : couleur et soulignement. Repos : immobile, décision (site sobre, public en stress) ; la vie passe par survols et signature.

## Composition
```
accueil  [ NOM (1-6)        | PLAN 4 parcelles (7-12) ]   poster
         [ titre (1-5)      | suivi, convention (7-12) ]  paire
         [ titre (1-4)      | sur place + registre ]      données
         [ pierre bleue : téléphone géant, 2 actions ]    pied final
matières [ tête ] puis par matière [ mini-plan + nom | texte + registre ]
390 px   nom, texte, CTA, puis plan empilé (immobilier pleine largeur, 2 petites, 1 pleine)
```
404 : « Hors des limites » avec le plan. Pied : « Bouge, au 56. ».
Généricité : un modèle générique poserait une grille de quatre cartes à icônes ; remplacé par un plan à parcelles inégales, proportionnées à la place de l'immobilier.

## Sur-utilisation de la skill
1. [x] Trois concepts, trois territoires, notés : ci-dessus.
2. [x] Aucun exemple travaillé de concepts.md.
3. [x] Concept Card au format, verbe « borner ».
4. [x] Concept au pied (`components/Footer.astro`), matières (`pages/matieres.astro`, mini-plan), 404 (`pages/404.astro`) ; rendez-vous : limites seulement.
5. [ ] Moment signature : plan posé (`components/Plan.astro`), tracé à faire en phase 2.
6. [x] Palette à 6 rôles (`styles/tokens.css`).
7. [x] Aucun des « defaults to avoid ».
8. [x] Test de généricité noté.
9. [ ] Partiel : sélection et focus accent (`site.css`), favicon, OG composée (`public/og.png`), pied, 404 faits ; vérification en phase 3.
10. [x] Polices par font.mjs, 3 fichiers, 2 préchargés (`layouts/Base.astro`).
11. [x] Échelle fluide unique (`tokens.css`).
12. [x] Display : interlettrage négatif, interligne 0,9 à 0,98, balance.
13. [x] Corps 17 px minimum, UI 14 à 15 px.
14. [x] Français : apostrophes ’, insécables par `.nw`.
15. [x] Grille 12 colonnes, lignes aux colonnes 5 et 7.
16. [x] Familles de section non répétées sur l'accueil.
17. [x] Hero : nom, matières, téléphone visibles sans défiler à 1440, 1280, 1024 ; à 390 le plan suit les CTA.
18. [x] Mobile 390 recomposé, aucun débordement à 320 et 390 (mesure du 23/12).
