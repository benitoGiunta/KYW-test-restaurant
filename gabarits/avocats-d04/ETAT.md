# ETAT · gabarit avocats-d04 « Prenons le temps »

Phase 1 (structure et contenu) puis phase 2 (signature, mouvement) terminées le 23/12/2026. Build OK (19 pages, `dist/gabarits/avocats-d04/`, liens et
images internes vérifiés, un h1 et une mention KYW par page). Seule l'ouverture de l'accueil, la transition et un hover
ont été vus à l'écran (phase 2) : les pages intérieures ne sont pas encore capturées. Rien n'est commité.

## Fait

- `DESIGN.md` (concept, système, wireframes, généricité).
- Signature statique : `src/components/Empile.astro` sur toutes les pages (accueil, intérieures, 9 matières, 404).
- Pages : accueil, entreprises, particuliers, matieres/[id], memos (23 titres, 14 réponses), avocats, honoraires,
  exposer (formulaire `mailto:`, prérempli par `?profil=&matiere=&question=`), contact, mentions, 404.
- En-tête fixe (Exposer votre dossier, Appeler, menu `<details>` sous 1180 px), pied du cabinet puis KywFooter.
- Données : `src/data/site.ts` (ajouts `memos`, `mots`, `textes` en fin de fichier). Photos virées trois tons par
  `scripts/prep-photos.mjs`. Polices auto-hébergées (Instrument Serif, Public Sans). Favicon garance.
- Exemples marqués « exemple » : langues des avocats, étapes et documents à apporter.

## Phase 2 (signature et mouvement) terminée le 23/12/2026

Build OK. Captures ciblées (port 4506, script maison) à 1440 x 900, 1280 x 720, 390, mouvement réduit, navigation
aller-retour : 0 erreur console, aucun débordement horizontal, signature reconstruite au retour (1 pin), aucune en
mouvement réduit. Détail du langage dans `DESIGN.md` (Motion language).

- `src/motion/empile.ts` : entrée des mots (`--monte`, sans opacité) sur toutes les pages ; pin 160 % et scrub de
  l'interligne sur l'accueil (≥ 1024 x 600). État fermé peint par `base.css` (bloc « Phase 2 · mouvement », même
  requête que `ECRAN_SCRUB`). Décalage de la pile par `--decal` (centrée, puis pied en bas, jamais au-delà de LE).
- `src/motion/setup.ts` : transition rideau trois bandes (`Base.astro` : trois `.curtain__panel`).
- `base.css` : hovers en `@media (hover: hover)` doublés en `:focus-visible` ; nav soulignement tracé ; lignes de
  matières et de registre qui s'espacent ; `:active` des boutons ; réglages mouvement réduit.
- Planche à côté de l'étalon harbottle faite : composition tenue (phrase seule en capitales serif sur aplat franc) ;
  différence assumée : ferrée à gauche, petit texte à droite, comme le cahier.

## Points à surveiller en phase 3

- À 1440 x 900, état fermé : la pile déborde de 0 à 3 px (corps calculé en `13rem` de réserve) : vérifier `--decal`
  au chargement sur d'autres hauteurs (768, 1080).
- Fin du pin : l'intro « HEGER Association… » est coupée en bas de l'écran ; elle arrive au défilement libre (voulu).
- Les écrans de 768 à 1023 px et les hauteurs < 600 gardent l'état ouvert statique (pas de scrub).
- Vérifier LCP (le mot PRENONS) et CLS (le `translate` d'entrée n'est pas un décalage de mise en page).

## Reste (phase 3)

- `public/og.jpg` est encore l'image neutre du socle : à remplacer (capture de l'ouverture, 1200 x 630).
- Captures, audit, `apercu.png`, `FICHE.md`, `RAPPORT.md`.

## Pièges

- Contraste rose sur garance 4,6:1 : pas de texte en opacité réduite sur garance.
- Sur garance clair, texte encre seulement.
- Portrait de Me van Helleputte : 172 px, jamais agrandi. Photo de groupe non utilisée (composition non actuelle).
- `scripts/build-site.mjs` se lance depuis la racine avec `gabarits/avocats-d04`.

## Phase 3 (QA) terminée le 23/12/2026
Contraste corrigé (garance #B02E27), og.jpg, apercu.png, FICHE.md, RAPPORT.md, build refait. Rien n'est commité.

## Révision de collection terminée le 23/12/2026
Voir `REVISION-collection.md` : mobile à titre groupé, aparté sur la ligne de base de TEMPS et « Un conseil ? » rattaché
au bouton, preuve du hero = convention d'honoraires, aplats d'ouverture variés (`fond` d'`Empile`), FICHE corrigée
(urbanisme : structure prête). `apercu.png` refait (1440 x 900 au repos). Build OK (19 pages). Rien n'est commité.
Reste facultatif : JURY-1 n° 3, 4, 6 à 9.
