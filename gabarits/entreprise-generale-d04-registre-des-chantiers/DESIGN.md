# d04 · Registre des chantiers

## Concept Card
- Idée : montrer tout ce qu'on a fait, rien de plus. Sept réalisations réelles, des colonnes toutes remplies.
- Métaphore : le registre des chantiers tenu au bureau. Verbe de mouvement : trier.
- Signature : ligne -> fiche. Le titre propre du chantier en grand (le type en petit), en bloc serré ; la photo de la
  ligne active (survol, sinon défilement) chevauche la fin des titres, qui passent dessus en différence ; au clic la
  photo, le numéro, le titre et le type rejoignent la fiche (noms `photo-`, `num-`, `titre-`, `type-<slug>` posés au clic).
- Émotion : voir l'ensemble d'un coup d'oeil et choisir sa ligne.
- Étalon : builtenvirons (liste en grands caractères qui pilote la photo qu'elle chevauche). Aussi zzdp (cartouche),
  bcgbuildingdesign (numérotation, ligne active), bellevarde (barre de tri fine), tier-ii (titre descriptif).

## Système
- Palette : papier #FAFAF8, encre #141414, muted #6E6E6A, filet #E2E1DC, bleu pierre #3E5C76 (tri actif, focus, exemple).
- Typo : Switzer (Fontshare, auto-hébergée) 400/500/600 ; titres -0.03em, 44 à 120 px ; registre 17 px, type 24 à 44 px ;
  chiffres tabulaires.
- Grille : 12 colonnes, gouttière fluide. Registre : n° 1, type 2-4, titre 5-7, métiers 8-9, phases 10-11, photos 12.
  Fiche 7+5. Sections : titre 1-4, corps 5-12. Rayon 0, filets 1 px, aucune texture.
- Imagerie : 4:3 au registre, 3:2 en fiche (les portraits gardent leur ratio), jamais plein cadre.
- Mouvement : lignes posées l'une après l'autre (bureau) ou au défilement (mobile) ; aperçu en clip-path inset qui
  suit le pointeur en x ; tri en Flip ; morph View Transitions vignette -> en-tête et type -> cartouche (bureau et
  mobile), retour qui repose la photo dans sa ligne. Reduced motion : vignette fixe, navigation sans animation.
  Pas de loader, pas de rideau, rien au repos (assumé : un registre est un instrument).

## Wireframes
Accueil
    [Entreprise Depasse      Registre Services Entreprise                [Devis]]
    7 réalisations                                  texte 4 col.
    [Trier par  Numéro  Type  Phase]
    N°  Type              Ce qu'on voit   Métiers       Phases        Photos
    01  Extension         Annexe ...      ...           GO -> finit.     3
    02  Extension         ...   [photo derrière la ligne active]
    ... 07
    Zone | Entreprise en 4 lignes | Devis court | pied entreprise | pied KYW
Fiche
    [ photo 3:2, 7 col ][ n°, type, titre, texte, tableau, CTA ]
    Ce qu'on voit sur les photos : une photo par écran + légende ; CTA ; réalisation suivante
Services     01..06 : nom et résumé | inclus | lignes du registre + devis ; aides (exemple)
Entreprise   En 4 lignes, équipe, méthode (exemples marqués), engagements, inscription, zone
Devis        appel / e-mail ; formulaire ; coordonnées + FAQ
404          « Ligne vide » : N° ·· Réalisation introuvable
Mobile 390   registre en cartes à vignette 3:2 ; tri collé en bas de l'écran

## Test de généricité
Le registre ne vit que des réalisations du client et de colonnes qu'il peut remplir ; un modèle générique
afficherait une grille de cartes.
