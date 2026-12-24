# État, phase 1 sur 3 (24/12/2026)

## Fait
- Gabarit avocats-d03 copié et adapté ; contenu réécrit dans src/data/site.ts depuis data/avocats/avocats-heger/.
- Toutes les pages (19), build OK vers dist/avocats-heger/portfolio/ ; favicon, og.jpg, bleu du logo.
- Grep déontologique sur dist : rien à corriger (« garanti » reformulé ; les « nan » viennent de « financier »).
- Coup d'oeil à l'accueil en 1440 et 390 seulement.

## Reste (phases 2 et 3)
- QA navigateur complète (shoot, audit, clics d'en-tête, pied KYW visible), pages intérieures non regardées.
- Vérifier : repérage de tranche à la saisie, préremplissage de /dossier/ depuis la phrase, disques « Quatre façons de compter » et 6 matières (couleurs en boucle de 5), fiches sans portrait, portrait 172 px, texte long des cartes en 3 colonnes (Comptes).
- Motion : revoir motion/setup.ts seulement si un défaut apparaît.
- RAPPORT.md, pnpm index, push.

## Décisions et hypothèses
- Nom affiché : Heger Association (logo écrit « Héger », le texte du cabinet « Heger »).
- Six matières du cabinet ; rattachement des avocats par mots de leurs matières préférentielles.
- Femmes : « collaboratrice » (biographies du cabinet) ; Me van Helleputte sans barreau (serment à Bruxelles 2007).
- TVA affichée = numéro BCE de la société (assujettie selon la BCE).
- Aide juridique, horaires, premier rendez-vous : non publiés, donc absents.
- Photos des assistantes absentes du dossier : initiales.
