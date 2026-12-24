# Avocats Evrard, variante awwwards : DESIGN

## Brief
- Sujet : cabinet de Maître Olivier Evrard, Assesse et Namur ; droit de la circulation routière et indemnisation des victimes, plus créances (famille seulement nommée).
- Publics : personne convoquée au tribunal de police (pressée par une audience), victime ou proche, assuré en litige, entreprise avec des impayés, confrère qui oriente.
- Métier : appeler, écrire, prendre rendez-vous, trouver sa matière, venir au cabinet.
- Ressources : textes des trois sites du cabinet, aucune photo du cabinet ni portrait ; Namur de nuit et deux images de circulation tirées du site.
- Contraintes : statique, base, déontologie avocat (aucun contenu inventé, aucun résultat, formulaire avec mise en garde).

## Trois concepts, trois territoires
| Concept | Territoire | Phrase | Règle | Verbe | Typo / palette | Signature | Ancre | Orig. Adéq. Fais. Port. |
|---|---|---|---|---|---|---|---|---|
| A. La ligne médiane | métier : la route | De chaque côté de la ligne : poursuivi ou victime | un marquage axial sépare deux voies | se placer | Overpass, asphalte et bleu de signalisation | le marquage qui avance avec la lecture | le cabinet défend les auteurs d'infraction et les victimes | 4 5 5 2 |
| B. Vitesse corrigée | matière : la mesure | Ce qui est mesuré se vérifie | chaque énoncé est annoté | corriger | mono, papier de procès-verbal | ratures animées | le site explique la vitesse corrigée | 4 2 3 2 |
| C. Deux portes | lieu : Mianoye et rue de Bruxelles | Assesse, Namur, même dossier | itinéraire entre deux adresses | rejoindre | serif de plaque émaillée | carte dessinée | deux cabinets | 2 3 4 4 |

Choix : A. Test de l'échange : la phrase ne tient que pour un cabinet de roulage qui défend les deux côtés. B est écarté (il faudrait des chiffres, interdits) ; C prête son détail : les deux adresses en panneaux de direction au pied.

## Concept Card
- Idée : De chaque côté de la ligne.
- Métaphore : la chaussée et son marquage axial.
- Signature (et recette) : ligne médiane en tirets entre les deux voies, tirets défilant avec la lecture (variable CSS pilotée par ScrollTrigger scrub, motion.md).
- Émotion (3 premières secondes) : je sais de quel côté je suis et qui appeler.
- Verbe : se placer.
- Capture : le hero, titre, deux voies, ligne en pointillés, téléphone.
- Ancre : défense devant le tribunal de police et indemnisation des victimes ; titre de spécialiste en droit de la circulation routière et réparation du dommage (site du cabinet).
- Théâtre : loader non (public pressé, le téléphone d'abord) ; GL non (rien à simuler).

Concept tenu : pied (panneaux de direction Assesse / Namur), matières (deux voies et voie de dépassement pour créances), rendez-vous (la borne « appeler » avant tout, parcours en bornes), 404 (sortie de route).

## Palette
| Rôle | Hex | Référence |
|---|---|---|
| ground | #eef0ee | béton clair d'accotement |
| ink, curtain | #17191c | asphalte |
| muted | #484e54 | bordure mouillée |
| line | #c3c8c5 | glissière |
| accent | #0b4f8a | bleu des panneaux d'obligation et de direction |
| mark | #f2a900 | marquage temporaire de chantier, sur asphalte seulement |

## Typographie
Une famille : Overpass variable (dérivée de la signalisation routière Highway Gothic), auto-hébergée, un fichier préchargé. Display 800, interlettrage -0,02 à -0,03 em, interligne 0,95. Corps 17 à 19 px, interligne 1,55, mesure 66 caractères.

## Grille et composition
12 colonnes (4 au téléphone). Ligne forte : l'axe central (50 %). Rayon unique 4 px (panneau).

```
Accueil      [titre pleine largeur]
             [ voie poursuivi | ligne | voie victime ]
             [image route plein cadre]
             [titre de spécialiste : statement]
             [bornes du parcours victime : séquence]
             [pied panneaux]
Matières     [sommaire] puis registre : titre à gauche, texte à droite
Cabinet      [fiche avocat asymétrique] [deux adresses] [image Namur]
Rendez-vous  [numéro géant] [voies contact | formulaire] [horaires données]
Honoraires   [statement] [trois cas]
```
Au téléphone : voies empilées, la ligne devient horizontale entre elles ; barre fixe absente, appel dans l'en-tête.

## Mouvement (phase 2)
Easing de l'engine (ease.out pour les entrées, ease.inOut pour le rideau). Hover, trois rôles : CTA (la flèche avance, verbe « se placer »), liens et nav (soulignement qui se peint comme un marquage), lignes de matières (tiret jaune ou bleu qui s'allonge). Repos : immobile, décision motivée (public en situation de stress).

## Test de généricité
Un modèle générique mettrait bleu marine, or et balance : remplacé par asphalte, signalisation et une structure à deux voies. Il mettrait une grille d'icônes de matières : remplacé par deux listes de part et d'autre de la ligne. Il mettrait un eyebrow sur chaque titre et 01/02/03 : aucun ; le parcours victime seul est numéroté (vraie séquence publiée).

## Sur-utilisation de la skill
1. [x] Trois concepts, trois territoires, notés, ancre, échange : § Trois concepts.
2. [x] Aucun exemple travaillé de concepts.md : § Trois concepts.
3. [x] Concept Card au format exact, verbe compris : § Concept Card.
4. [x] Concept au pied, matières, rendez-vous, 404 : Base.astro, matieres.astro, rendez-vous.astro, 404.astro.
5. [x] Un moment signature et sa recette : § Concept Card (réalisation phase 2).
6. [x] Palette 4 à 6 rôles, références réelles : § Palette, tokens.css.
7. [x] Aucun des défauts à éviter : § Test de généricité, § Palette.
8. [x] Test de généricité : ci-dessus.
9. [ ] Détails 7 à 8 : sélection, focus, favicon, 404, pied (faits : site.css, favicon.svg) ; image OG composée à faire en phase 2.
10. [x] Polices : public/fonts, Base.astro préchargement.
11. [x] Échelle fluide unique : tokens.css.
12. [x] Display réglé : site.css `.display`.
13. [x] Corps et UI : tokens.css `--t-body`, `--t-s`.
14. [x] Typographie française : insécables dans site.ts.
15. [x] Grille et ligne forte (axe médian) : site.css `.voies`.
16. [x] Une famille de section au plus une fois par page : § Grille.
17. [ ] Hero en 3 s : à prouver par capture (phase 3).
18. [ ] Mobile 390 recomposé : règles écrites (site.css), à prouver par capture.
