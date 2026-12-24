# d01 « Différentiel relevé » (Dyvelec, installation électrique)

## Concept Card
```
Idea:        le site commence dans le noir d'une panne, avec le numéro pour seul repère, et un geste rend la lumière
Metaphor:    le tableau de la cave, lampe de poche en main : un levier tombé, on le relève, la maison revient
Signature:   le levier du différentiel ; --courant 0 → 1 : fond blanc chaud en 600 ms, ruban LED allumé de gauche à droite
Emotion:     le soulagement d'un retour du courant
Motion verb: basculer
Screenshot:  à gauche le noir et le numéro en lumière, au centre le levier à mi-course, à droite le ruban LED qui s'allume
```
Étalon : basepowercompany.com/core (8.0) : une commande unique change toute la page ; un fond, un titre, un objet.
Apports : ren-el.dk (forfaits en cases), gridserve.com (bandeau « parlez à quelqu'un »).

## Système
- Palette : noir coupure #0E0F0C, lumière #F4F0E6, encre #1B1C18, témoin #E5483A (voyant du levier et focus seulement,
  ≤ 2 % de la surface du hero ; le numéro est en lumière sur noir, en encre sur lumière : revue de collection 23/12),
  témoin foncé #B0301F (texte sur lumière), halo ruban #FFD8A0, gris levier #8E8D86, texte doux #55564E.
- Typo : Switzer 400/500/700 (Fontshare), tracking -0.02em ; JetBrains Mono 500 (Google) pour numéro, prix, circuits.
- Grille 12 colonnes, gouttière 2vw (1.25rem mini). Radius 4 px (cases, boutons), 2 px (appareil).
- Rythme : premier écran plein, puis sections courtes ; après la bascule tout reste clair, seul le bandeau d'appel est noir.
- Motion : un seul geste ; courbe (0.6, 0, 0.2, 1) pour la lumière, léger dépassement pour la poignée ; voyant 2 s.
  Au repos, rien d'autre ne bouge (décision : la retenue de l'étalon).
- Reduced motion et sans JS : page servie allumée, le levier reste un bouton sans fondu.

## Wireframes
```
Accueil, coupé (desktop)                      Accueil, allumé
+--header noir------------------------+       +--header clair-----------------------+
| Plus de       |        | photo      |       | Chez vous, si |       |  ruban LED  |
| courant ?     |[LEVIER]| sous voile |       | ça retombe... |[levier|  allumé     |
| +32 468 ...   |   0    | 94 %       |       | +32 468 ...   |  I]   |  plein cadre|
| invite        |        |            |       | [Appeler][Devis]      |             |
+-------------------------------------+       +-------------------------------------+
  cols 1-5       6-7       6-12

Phrase     | UNE PANNE, UN TABLEAU, UNE PRISE, UN POINT LUMINEUX (texte seul, 6vw) + lien
Forfaits   | [dépannage][rénovation][installation][conformité]   2x2 < 1200, pile < 600
Parlez-lui | noir : « Parlez-lui. » / numéro mono géant cols 1-7 | horaires cols 8-12
Garanties  | garantie + certifications à confirmer (6 col) | 3 étapes RGIE + 18 mois (6 col)
Questions  | accordéon 6 questions

Page intérieure (la signature, circuit par circuit)    Mobile 390
| Circuit 0n      |        |  photo de la page |       titre / LEVIER 34svh / numéro / actions / photo 4:5
| h1, lead        |[levier]|  (allumée ; le    |       pages : titre / actions / photo 4:3 + petit levier
| [action][action]|        |   levier coupe)   |       barre basse Appeler | Devis (après bascule)

Dépannage   : symptôme | consigne (5/7) + encadré 112 ; compris | prix de départ
Services    : situation (4) | détail (5) | photo (3), 14 lignes ancrées ; méthode bornes ; marques
Réalisations: 3 colonnes de chantiers, puis l'avis publié
Zone        : bornier de communes (une borne par commune)
Conformité  : 3 étapes en colonnes ; documents | périodicité, forfait
```

## Test de généricité
Un modèle générique produirait un héros bleu et jaune avec éclair, « Devis gratuit » et une grille de services.
Changé : premier écran noir avec le numéro en témoin, geste de différentiel propre au dépannage, consigne de sécurité
du métier, ruban LED posé par le client, quatre forfaits réels, bornier de communes. Aucun éclair, aucun néon,
aucune promesse de délai.

## Révision de collection (23/12/2026)
- Scène d'accueil : levier à 62 % de la hauteur du hero en bureau (`min((100svh - header) × 0,62, 42vw)`, colonnes 5-9, à cheval sur la photo), 45 svh en mobile ; voile 0,86 (la cuisine éteinte se devine à ~12 % de luminance).
- Photo d'accueil : `cuisine-niche.webp` (recadrage net de `eclairage-cuisine.jpg`, 2000 px) ; `strip-led-cuisine` passe sur Tarifs.
- Boutons : au survol le plein gagne de gauche à droite (background-size, courbe de la lumière), comme le voile.
