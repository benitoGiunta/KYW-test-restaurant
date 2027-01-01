---
name: O'Poké · l'anneau rouge
colors:
  riz: "#f5f1e8"
  beton: "#d8d6d0"
  nori: "#151515"
  rouge: "#c4121b"
  encre: "#151515"
typography:
  affiche:
    fontFamily: Dela Gothic One
    fontWeight: 400
  lecture:
    fontFamily: Newsreader
    fontWeight: 400
    fontSize: 18px
    lineHeight: 1.5
rounded:
  anneau: 9999px
  bouton: 9999px
spacing:
  gouttiere: 24px
  section: 120px
components:
  bouton-principal:
    backgroundColor: "{colors.rouge}"
    textColor: "{colors.riz}"
    rounded: "{rounded.bouton}"
  anneau:
    textColor: "{colors.rouge}"
---
# DESIGN.md · O'Poké (raw-skills)

## Implementation principles
- Concept : le O rouge du logo est un bol vu du dessus ; chaque page se compose comme une table de bols vus d'en haut.
- Astro statique, CSS vanilla, aucune dépendance ajoutée ; tout le contenu visible sans JS.
- Données : `src/data.js` lit `data/restaurants/o-poke/donnees.json` et normalise (fr-BE, œ, casse). Aucune donnée inventée.
- Images via `astro:assets` (AVIF/WebP, srcset) ; affichage ≤ largeur source / 1,5.
- Polices auto-hébergées woff2 (Dela Gothic One latin 13,8 Ko + Newsreader 400 latin 23,7 Ko = 37,5 Ko), préchargées.

## Palette (R9)
| Jeton | Valeur | Origine |
|---|---|---|
| riz (fond clair) | #f5f1e8 | blanc du disque du logo, réchauffé (`05-logo.png`) |
| béton (fond de bandeau) | #d8d6d0 | plan de travail du bandeau (`01-bowls-bandeau.jpg`) |
| nori (fond sombre) | #151515 | noir des baguettes et du « Poké » (`05-logo.png`) |
| rouge (accent unique) | #c4121b | anneau et O du logo (`05-logo.png`), bol rouge du bandeau |

Contrastes : nori sur riz 17:1 ; rouge sur riz 5,3:1 ; riz sur rouge 6:1 ; nori sur béton 12:1. Le rouge sur béton (4,1:1) est réservé aux ornements et aux textes de plus de 24 px.
Matière : grain béton (bruit SVG `feTurbulence` en fond des sections béton), tiré du plan de travail photographié.

## Typographie (R8)
- **Voix d'affiche : Dela Gothic One** — gothique lourde d'origine japonaise, qui répond aux lettres noires épaisses du « Poké » du logo et à la cuisine japonaise de la carte.
- **Voix de lecture : Newsreader 400** (et italique synthétique évitée) — serif à contraste, qui répond au O rouge à empattements du logo. Contraste net sans/serif, jamais deux sans voisines.
- Échelle (5 niveaux) : 15–18 px corps · 24 px intertitre · 40 px titre de section · 64 px titre de page · clamp(88 px, 11vw, 168 px) h1 d'accueil (seul effet > 100 px de l'accueil). Prix en Newsreader au corps du nom de plat, jamais plus grands.

## Composants de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Anneau** | cercle rouge épais (trait ≈ 11 % du diamètre), le O du logo ; encadre le bol vedette, un prix ou un repère | accueil (héros, tailles), carte (vedette), esprit (roue des sauces), infos (plan), 404 |
| **Bol** | masque rond d'une photo vue du dessus (recadrages du bandeau), posé sur béton | accueil, carte, esprit |
| **Baguettes** | deux traits noirs parallèles légèrement inclinés (les baguettes du logo) : séparateur de section et soulignement des liens | toutes les pages |
| **Tiret** | le tiret long du logotype « O–Poké » : guide entre nom de plat et prix, puce de liste | carte, accueil, infos, pied |

## Direction photo (R5, R6, R7)
Inventaire (script `sharp`, hors dépôt) :
| Rang | Fichier | Dimensions | Sujet | Point focal | Qualité |
|---|---|---|---|---|---|
| 1 | 01-bowls-bandeau.jpg | 1600×360 | trois bols vus du dessus, béton | bol central (55 %, 50 %) | 2 (générique plateforme, illustratif) |
| 2 | 05-logo.png | 465×320 | logo | centre | 3 |

Table photo → emplacement :
| Recadrage | Source | Emplacement | Affichage max |
|---|---|---|---|
| bandeau entier | 1600×360 | héros d'accueil, bande basse, anneau sur le bol central | 1067 px |
| bol-centre (360², x 700) | bandeau | héros mobile dans l'anneau ; vedette de la carte | 240 px |

Tablette (601 à 860 px, révision 2) : pas de bol isolé dans le héros, le bandeau et son anneau le portent déjà ; une seule occurrence du plat par écran.
| bol-rouge (360², x 1240) | bandeau | accueil, grand bol | 240 px |
| bol-gauche (360², x 100) | bandeau | esprit, centre de la roue | 240 px |
| logo | 465×320 | en-tête de chaque page (objet entier) | 310 px |

Ratios : 40:9 (bandeau), 1:1 rond (bols). Un seul héros photo (accueil). Traitement commun : légère saturation maîtrisée, aucun filet ; légende « Photo d'illustration ».
Stratégie R7 (photos insuffisantes) : **système typographique fort** + recadrages ronds du seul bandeau ; aucune icône en formes primitives.

## Do's and Don'ts (R1 à R22)
- R1 Do : anneau, bol, baguettes, tiret sur chaque page ; logo entier dans l'en-tête.
- R2 Don't : aucune charpente commune ; chaque page a son ouverture et une forme exclusive (accueil : scène table de bols ; carte : anneaux de tailles + grille à tirets ; esprit : roue des sauces ; infos : adresse en titre + grille horaires ; le « plan » en anneau a été retiré en révision 1, il se lisait comme une carte non chargée).
- R3 Do : premier écran 1440×900 plein ; titre et bandeau se chevauchent.
- R4 Do : h1 d'accueil ≥ 88 px, « quoi + où ».
- R5 Do : meilleure image au plus grand emplacement ; ≤ source/1,5 ; jamais de filet photo ; photo héros une seule fois.
- R6 Do : le premier écran montre des bols en couleur.
- R7 Do : stratégie typographique écrite ci-dessus ; ≤ 6 pictos.
- R8 Do : deux voix ; texte ≥ 15 px ; AA ; un effet > 100 px par page.
- R9 Do : riz / béton / nori, accent rouge ; fonds alternés ; grain béton.
- R10 Do (phase 2) : entrée, révélation liée à l'anneau, interaction signature (roue des sauces), view-transition sur le titre ; survols à 2 propriétés ; reduced-motion.
- R11 Do : 41 lignes → grille régulière, navigation collante ; 3 niveaux (vedette bowls, signatures, reste) ; rubriques insécables.
- R12 Do : chaque prix sur la ligne de son plat.
- R13 Do : l'accueil nomme bowls, bento, gyoza, karaage avec prix.
- R14 Don't : pas de statut ouvert/fermé, pas de réservation affirmée, pas de composition de bol inventée.
- R15 Do : tableau horaire sur infos seulement ; pied en une ligne ; fr-BE (11 h 30, 15,90 €).
- R16 Do : action principale « Commander » (Takeaway), pleine, rouge ; numéro en très grand une fois (infos) ; CTA collant mobile ; liens externes signalés.
- R17 Do : héros mobile composé à part (bol dans l'anneau).
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og, favicon, canonical, JSON-LD, 404 de marque ; `verifier-livraison.mjs`.
- R20 Do (phase 3) : relecture visuelle composant par composant.
- R21 Don't : aucun glyphe Unicode d'icône ; flèches SVG `Fleche.astro`.
- R22 Do : object-position explicite, aspect-ratio, pas d'overflow masqué sur html/body.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | retenu | « O'Poké » est court ; le O devient l'anneau. |
| O2 Héros photo à fond perdu | écarté | bandeau 1600 px trop bas (360 px) pour un fond perdu. |
| O3 Photo pleine largeur | écarté | même raison, et photo générique. |
| O4 Bandeau de chiffres | écarté | pas de chiffres sûrs (note, avis à null). |
| O5 Note et distinctions | écarté | note null. |
| O6 Grille complète des tarifs | retenu | prix fixes : petit 15,90, grand 19,90, bento 20,90. |
| O7 Plats signatures en affiche | retenu | spécialités nommées dans donnees.json (gyoza, takoyaki, karaage). |
| O8 Horaires en image | retenu | deux services, lundi et mardi fermés : grille jours × services. |
| O9 Contraste d'échelle | écarté | la direction est l'anneau, pas l'éditorial. |
| O10 Côte à côte | écarté | pas de photo de lieu. |
| O11 Une section par espace | écarté | aucun espace photographié. |
| O12 Index de carte enrichi | retenu | carte à 8 familles : index collant marqué d'un petit anneau. |

## Mouvement (phase 2, R10)
| Moment | Forme tirée de l'objet | Durée / courbe |
|---|---|---|
| Entrée accueil | nom qui monte, anneau tracé sur le bol central (masque conique) | 0,65 s + 0,7 s, ease-out / ease-in-out |
| Révélation au défilement | chaque anneau se trace en entrant | liée au défilement (`view()`), repli 0,8 s |
| Signature | la sauce choisie tombe dans le bol ; une goutte tourne sur l'anneau | 0,2 s écho, 0,45 s goutte |
| Transition de page | titre partagé (`view-transition-name: titre`), sortie puis entrée sans superposition | 550 ms |
| Survols | forme + couleur (rotate/scale, épaisseur/décalage, gap, translate) | 0,2–0,25 s |
Supprimés volontairement : stagger des listes de la carte (surface lue souvent), animation du bouton d'action (il doit rester immobile), boucles.
