# comp.md · The Royal Snail legacy

- Chemins : `.hallmark/comps/c1.html` (image-led : terrasse en plein cadre, carte de papier en bas à gauche), `.hallmark/comps/c2.html` (type-led : titre à gauche sur 5 colonnes, photo à droite sur 7). Capture : `.hallmark/comps/screen-home-desktop.png` (celle de c2 ; la capture de c1 a été écrasée, même nom de sortie : à refaire avec un `--out` distinct).
- Axe : poids image (plein cadre) contre poids type (colonne).
- Choix : **c1**, parce que la terrasse sur la piscine est la seule photo qui dit le lieu et que l'original ouvrait déjà sur elle (posture Poster gardée).
- Inventaire des médiums : hero `raster` (01-terrasse-piscine, source réelle) ; carte de papier `code` ; sommaire de la table `code` ; chambres `raster` (07, 08) ; wellness `raster` (09, 10) ; séminaire `raster` (11) ; plats `neither` (aucune photo de plat, rien montré).
- Reproduction (phase 2, capture 1280x800 côte à côte `.hallmark/shots/rs-p2-cmp.png`, auto-notation `self`, pas de sous-agent disponible) :
  - Masse : même répartition, photo pleine largeur et carte de papier en bas à gauche ; la carte du build est plus haute (titre sur trois lignes contre deux dans la comp).
  - Intervalle : le build garde un intervalle titre/phrase plus large et ajoute le lien « Réserver une chambre » à côté du bouton ; la comp n'avait que le bouton.
  - Entrée : la carte arrive par un fondu de 500 ms et 10 px de montée, une fois ; la comp était statique.
  - Plus grand écart : la masthead et la barre collante (absentes de la comp) rognent la photo (800 px moins 110 px de nav et 64 px de barre). Gardé : c'est le job du site (réserver). Stamp : `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)`.
