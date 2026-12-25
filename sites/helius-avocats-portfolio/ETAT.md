# ETAT (construction terminée, 3 phases sur 3)

## Fait
- Phase 1 : gabarit avocats-d08 adapté (DESIGN.md), 14 pages, contenu dans `src/data/site.ts`, pied KYW à 17 px, favicon, OG.
- Phase 2 : signature et chapitres vérifiés (320 à 1440, reduced motion), épinglage à 60 %, navigation (ancres, retour, menu), états, formulaire avec et sans JS, adresse au premier écran de chaque page.
- Mesuré au navigateur : aucun débordement ni texte sous 17 px (320, 360, 390, 844x390, 950, 1100) ; Tab et Maj+Tab à 390, 900, 1440 sur 4 pages ; repos immobile après 5 s ; audit 0 FAIL ; contrôle métier et grep § 9 jugés.

## Fait (phase 3, QA)
- 11 pages restantes capturées (1440, 390) ; titres de chapitre `.duo > h2` corrigés ; build et contrôle métier rejoués ; `RAPPORT.md` écrit.

## Reste
- `pnpm index` et publication : agent publication.

## Décisions et hypothèses
- Alertes jugées conformes : « préférentielles » (terme de l'annuaire, Me Vandermeeren seul) ; « expert », « expertise » (débours d'expert, expertises judiciaires).
- « Plus de vingt-cinq ans », « expertise », « publie régulièrement » (adverbe), « nos relations », phrase datée sur le livre 3 du Code civil : non repris.
- Textes Urbanisme et Environnement : phrase source scindée ou sujet explicité, sens inchangé.
- Aide juridique : Me Ramaekers seule (annuaire).
- Photo `05-contact.jpg` non utilisée (pile de dossiers).
- Mentions : responsable du traitement cité tel que dans la politique (numéro écrit BE1035.286.146 comme la source).
- WARN d'audit laissés : « Me Gilles Vandermeeren, droit de l'urbanisme et de l'environnement » (deux chapitres) ; robots et sitemap (faux positifs sous base).
- Textarea du formulaire : au Tab, 5 px sous la fenêtre à 390x844 (défilement natif du navigateur), non corrigé.

## Pièges
- L'index git peut porter des conflits (UU) d'une autre session : commit par index temporaire.
- `ScrollTrigger.refresh()` après navigation restaure l'ancienne position sans `clearScrollMemory()` (engine/index.ts).
