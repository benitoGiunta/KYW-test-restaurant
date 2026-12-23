# d02 · Tas de chantiers · gabarit installation électrique

## Concept Card
- Idée : Dyvelec fait quatorze métiers. On montre d'abord la preuve en vrac, puis on la range par situation.
- Métaphore : le fond d'une camionnette d'électricien vidé sur l'établi, puis rangé tiroir par tiroir.
- Verbe de mouvement : rassembler. Émotion : étonnement devant l'étendue, puis calme de trouver sa ligne.
- Signature : 16 photos réelles du client en tas sur aplat cuivre, qui se rangent dans la liste des 14 situations.
- Étalon : breakthroughenergy (aplat saturé, photos nettes de tailles variées, titre à cheval sur l'image).
  Emprunts : heimdallpower (lignes filetées), kensa (choix du public en liste). Jamais la phrase centrée ni l'orbite.

## Système
- Palette : cuivre #9A4322 (fond), cuivre profond #5C2611 (survol, chapitres), blanc chaud #FFF4EC (texte sur cuivre,
  aplat devis), cuivre clair #E8A884 (filets et décor, jamais de petit texte sur cuivre), encre #1E120C (pied, texte clair).
  Le cuivre est celui du conducteur des câbles : aplat pur, sans texture ni dégradé.
- Typo : Archivo variable (Google, auto-hébergée, axes wdth 100-125 et wght 400-800). Titres en capitales, largeur 125,
  800, -0.01em. Liste et texte largeur 100, 400/500.
- Grille : 12 colonnes, mesure 80rem, gouttière --gutter. Phrase colonnes 1-11, boutons 1-5, tas 6-12, liste 2-11.
- Rythme : premier écran ample, liste dense (lignes 88 px, 72 px mobile), respiration claire au devis.
- Radius : 0 sur les images et champs, 999 px sur les boutons.
- Motion (phase 2, faite) : phrase par lignes (0,08 s, de 22 % d'opacité, jamais masquée), tirages posés un à un en CSS
  (0,04 s, visibles dès le premier rendu), rangement au défilement (chaque tirage vole vers sa vignette, se pose quand
  sa ligne atteint 70 % de l'écran et au plus tard quand la liste passe sous l'en-tête), petit tas des pages intérieures
  rassemblé en pile nette au défilement, dépliage 300 ms (`::details-content`), mot de chapitre glissant de 8vw
  (alterné droite/gauche). États : bouton rempli par le bas (inset), filet de nav dessiné, tirage redressé + légende,
  vignettes d'une ligne soulevées au survol. Pas de mouvement au repos : un tas posé ne bouge pas, la vie vient du
  survol et du rangement. Reduced motion : pas de tas d'accueil, vignettes rangées, aucune transition.
## Wireframes
```
ACCUEIL · Tas (100svh - en-tête)                 Rangement
┌──────────────────────────────────────┐        ┌──────────────────────────────────────┐
│ DYVELEC   nav          [Devis][Appel]│        │ Trouvez votre situation              │
│ UNE PANNE, UN TABLEAU, UNE BORNE,    │        │ particulier  entreprise  copropriété │
│ UN RÉSEAU : UN SEUL ÉLECTRICIEN,     │        ├──────────────────────────────────────┤
│ À BONINNE.                           │        │ Une panne ?        Dépannage       + │
│ [Devis] [Trouver ma    ▗▖▗▄▖▗▖▗▖     │        ├──────────────────────────────────────┤
│         situation]     ▝▙▟▌▐▙▟▌▐▙    │        │ Vous rénovez      Réno.   [▮][▮]   + │
└──────────────────────────────────────┘        └──────────────────────────────────────┘
Ligne ouverte : résumé | compris (liste) | forfait | [Demander un devis pour ça] [Appeler] · Voir la page
Chapitres     : photo 16:9 pleine mesure, mot géant à cheval sur le bord haut, texte + lien dessous (x4)
Garanties     : deux colonnes filetées (garantie câblage, certifications à confirmer | RGIE 1-2-3, 18 mois)
Questions     : 6 <details>. Devis : aplat blanc chaud, 8 champs en deux colonnes. Pied : coordonnées, horaires, zone.
PAGE INTÉRIEURE : titre à gauche (col 1-7) + petit tas des photos propres à la page (col 8-12), puis contenu fileté.
MOBILE 390 : phrase, boutons, tas de 8 tirages, liste (lignes 72 px, vignette 64 px à droite), public en rangée.
```

## Test de généricité
Sans le nom, il reste les seize chantiers réels, les quatorze situations formulées comme le client les dirait, les
forfaits HTVA publiés et la commune. Rien de cela ne se transpose sans réécrire les données.

## Choix et limites
- Le classement par public (particulier, entreprise, copropriété) est composé par KYW : marqué « indicatif ».
- Situations sans photo : ligne sans vignette ; leur page montre un autre chantier réel, nommé comme tel.
- Sécuriser (chapitre) : aucune photo de caméra au dossier, on montre le tableau et ses protections, nommé comme tel.
