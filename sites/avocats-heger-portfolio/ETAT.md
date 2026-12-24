# État, phase 2 sur 3 (24/12/2026)

## Fait
- Gabarit avocats-d03 copié et adapté ; contenu réécrit dans src/data/site.ts depuis data/avocats/avocats-heger/.
- Toutes les pages (19), build OK vers dist/avocats-heger/portfolio/ ; favicon, og.jpg, bleu du logo.
- Grep déontologique sur dist : rien à corriger (« garanti » reformulé ; les « nan » viennent de « financier »).
- Coup d'oeil à l'accueil en 1440 et 390 seulement.

## Fait en phase 2
- Motion et signature du gabarit conservés et vérifiés : saisie, repérage de tranche, report vers /dossier/ (pesée et phrase), mouvement réduit (aucune animation, curseur fixe).
- Cibles de 44 px, corps de texte 17 px, états des champs, message après « Préparer l’e-mail », repli mailto sans JS.
- Mise en garde de la phrase en texte courant, virgule solidaire du sélecteur, mini pesée tenant à 320 px, fiches en portrait carré, façons de compter en quatre colonnes, colonnes de lecture alignées.
- Build OK ; aucun débordement ni erreur JS à 320, 360, 390, 768, 1024, 1440 ; liens internes, clics d’en-tête et pied KYW OK ; grep déontologique : seuls « expertise(s) » (terme juridique).

## Reste (phase 3)
- Captures complètes et audit (agent « captures »), RAPPORT.md, pnpm index, push.
- Après un clic d’en-tête, l’URL change en 850 ms environ (rideau du gabarit) : un test doit attendre au moins 1,5 s.

## Décisions et hypothèses
- Nom affiché : Heger Association (logo écrit « Héger », le texte du cabinet « Heger »).
- Six matières du cabinet ; rattachement des avocats par mots de leurs matières préférentielles.
- Femmes : « collaboratrice » (biographies du cabinet) ; Me van Helleputte sans barreau (serment à Bruxelles 2007).
- TVA affichée = numéro BCE de la société (assujettie selon la BCE).
- Aide juridique, horaires, premier rendez-vous : non publiés, donc absents.
- Photos des assistantes absentes du dossier : initiales.
