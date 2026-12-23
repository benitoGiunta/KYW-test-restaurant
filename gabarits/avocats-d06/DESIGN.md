# Gabarit avocats d06 · Le dossier annoté

## Concept Card
Idée : le site est le dossier du client (sommaire, paragraphes numérotés, notes de l'avocat, fiche d'ouverture).
Métaphore : chemise de dossier sur papier ministre, stylo bille bleu en marge. Signature : une annotation par §,
toujours sur une donnée publiée. Verbe de mouvement : annoter. Émotion : la certitude que le dossier sera tenu.
Étalon : cahnwilson (`captures/cahnwilson/desktop-frame-2.png`) : serif à italiques sur grège, filets fins.

## Système
- Palette : papier #F2EEE6, encre #1A1A1A, filet #BDB5A6, bleu stylo #2B59C3, surligneur #F2DF6B (pastilles « exemple »),
  texte doux #55504A, erreur #A32D1B.
- Typo : Boska 400 / 400 italique / 700 (titres), Switzer 400 / 400 italique / 500 (texte, notes) ; Fontshare, auto-hébergées.
- Grille « page à marge » : folio 3fr, texte 6fr, marge 3fr ; une colonne sous 900 px. Filet à chaque §. Radius 0.
- Imagerie : photos N/B petit format agrafées (`Agrafe.astro`). Textures : réglure 3,5 %, grain 5 %.
- Mouvement (phase 2, `src/motion/annot.ts`) : verbe « annoter ». Par section, une timeline : le trait (`stroke-dashoffset`
  1 → 0 sur `pathLength=1`, sans DrawSVG car l'attribut `pathLength` fausse ses mesures) en 0,9 s (entoure) ou 0,6 s
  (souligne), puis la note de marge s'écrit (clip-path de gauche à droite, 0,7 s). Premier écran : dans l'intro à 0,35 s ;
  sinon ScrollTrigger `top 78%` sur le mot annoté, une fois. Note `[data-note]` alignée par JS sur le mot annoté (> 900 px).
- Survol/focus, un seul traitement : le trait de stylo bleu 2 px se dessine sous le libellé (nav, liens, lignes de
  registre, sommaire) ; le bouton bleu devient papier, texte bleu, souligné au stylo ; `:active` 0,97. Flèches de registre
  +6 px. Champ actif : ligne bleue tracée ; erreur : annotation rouge « à compléter » qui s'écrit.
- Folio de l'en-tête : le numéro glisse (0,45 s) quand le § change. Transition : rideau papier réglé à filet noir.
- Au repos : rien ne bouge (décision) ; la vie tient aux traits d'entrée et aux survols, comme un dossier posé.
- Reduced motion : traits et notes déjà tracés (les états cachés n'existent que sous `.motion`), aucune transition CSS.

## Wireframes (bureau)
```
en-tête  Dossier HEGER | § 3 Honoraires        Matières Avocats … tél [Ouvrir un dossier]
§ 3   | sommaire §1-§7 | folio, H1 italique, § 3.1 (125 € HTVA) entouré, boutons | note de marge
§ 1   | § 1 folio      | registre 5 avocats + 2 assistantes                      | photo agrafée, note
§ 2   | § 2            | registre 9 matières                                    | note
§ 3b  | § 3            | barème | abonnement ; frais, débours, TVA              | note TVA
§ 4   | § 4            | registre des situations (sans client)                  | note
§ 5   | § 5            | volets Promesse / Méthode / Suivi, pièces              | note 50 €
§ 6   | § 6            | fiche d'ouverture sur 2 colonnes                       | note
§ 7   | § 7            | mentions                                               |
pied du cabinet, puis pied KYW
```
390 px : marge repliée sous chaque §, sommaire du premier écran après le texte, en-tête réduit à « HEGER § n » + bouton.

## Écarts au cahier
- Le forfait publié (dossiers à peu d'aléas) est rattaché au § 3.1 pour que « Trois façons » reste exact.
- Aucune vue « couverture » séparée : l'accueil ouvre sur le § 3, comme le demande `structure`.

## Test de généricité
Sans le nom restent le barème par tranches, les frais chiffrés, les 23 situations et les 111 mémos du cabinet.
