# d02 « Phrase et réponse » (HEGER Association d'avocats, Namur)

## Concept Card
- Idée : on ne cherche pas un avocat, on cherche quelqu'un qui comprend sa phrase. Chaque page commence par la situation telle que le client la dirait et y répond avec un visage et trois étapes.
- Métaphore : le premier rendez-vous ; la phrase dite en s'asseyant, la personne en face qui la reprend.
- Signature : phrase écartée (mots en condensé 800 de part et d'autre d'une arche portrait ; au scrub les mots s'écartent, l'arche monte, la réponse se pose en 5/7).
- Émotion : être compris avant d'avoir expliqué. Verbe de mouvement : répondre.
- Étalon : leandra-isler (8,03) : un sujet unique, mots géants espacés, fond chaud uni, aucune interface autour.

## Système
- Palette : lin #ECE3D1 (fond), blé #CBB384 (aplat phrase), encre #1E1B18 (texte), bouteille #2F5D50 (phrase, actions), craie #F8F4EC (champs, boutons). Texte doux #4A443B (≥ 4,5:1 sur lin et blé).
- Typo (auto-hébergée, Google Fonts) : Sofia Sans Extra Condensed 700/800 capitales, -0,01em (phrases, titres) ; Literata 400, 400 italique, 600 (réponse, texte).
- Grille : hero plein écran (colonne / arche / colonne), dessous 12 colonnes, réponse 5/7. Une phrase par écran puis réponse dense ; alternance lin / blé.
- Rayons : arche (50% 50% 0 0) pour les portraits (34vw max), pilules et boutons 999px. Aucune texture, aucun cadre.
- Motion language (phase 2) : les mots s'ouvrent comme on laisse passer quelqu'un ; courbe expo.out, 0,9 s ; l'arche monte par clip-path ; la pilule se change en réponse (Flip) ; reduced motion : phrase déjà écartée.

## Wireframes
```
Accueil / Matière / Fiche (composant Phrase)        Réponse en regard (5/7)
[HEGER]        Matières Avocats ... (Rendez-vous)   | phrase reprise   | 1 étape (exemple)
                                                    | (italique)       | 2 étape (exemple)
  JE SUIS VICTIME     .-"-.     OU RESPONSABLE      | matière          | 3 étape (exemple)
      D'UN (ACCIDENT) |ARCHE|   DE LA               |                  | Me X  [Prendre rendez-vous] tél.
          CIRCULATION |_____|

Liste des phrases (6vw, une par ligne, lien)        Qui vous répond : rangée d'arches (5 avocats, 2 assistantes)
Services (4) : titre + questions                    Honoraires en clair : 7 colonnes sur lin
Rendez-vous : 3 étapes numérotées (matière, lieu et disponibilités, protection juridique) + avertissement secret
390 px : phrase en 3 à 5 lignes 12,5vw, arche 70vw dessous, réponse empilée, barre basse « Rendez-vous ».
```
Routes : /, /matieres/, /matieres/[id]/ (9), /avocats/, /avocats/[id]/ (5), /honoraires/, /rendez-vous/, /contact/, /mentions/, 404.

## Test de généricité
Sans le nom, il reste les phrases réelles des clients et les visages de ceux qui y répondent ; le gabarit ne tient qu'avec des situations à la première personne. Clichés évités : bibliothèque floutée, marine et or, accroches interchangeables.
