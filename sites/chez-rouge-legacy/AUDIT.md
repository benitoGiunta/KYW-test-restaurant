# Audit Hallmark · Chez Rouge · 2026-12-01

**Source** : https://www.chezrouge.be (Squarespace), captures et HTML dans `data/restaurants/chez-rouge/site-actuel/`. **Genre inféré** : editorial (bistrot de quartier, carte courte, presse comme preuve).

**Lecture en quatre lignes**
1. Pour quoi : réserver une table et lire la carte du moment (action unique : réserver via Zenchef).
2. Ce qui reste : logo manuscrit rouge, typo mono, dessin au trait de la façade, trois routes, carte avec prix.
3. Ce qui se lit généré : blanc quasi vide, titres mono en capitales énormes centrés sans hiérarchie (gates 58, 78) ; accueil sans description (gate 69 non, mais aucun contenu).
4. Ce qui est cassé : widget Zenchef flottant qui recouvre le contenu, pas de meta description, aucune photo de salle ou de plat, plats sans description.

**Structure d'origine** : 3 pages (accueil, /menu avec onglets À partager, Entrées, Plats, Desserts, /presse avec scan Le Vif) ; nav à gauche, logo centré, Instagram à droite ; hero = adresse en capitales + dessin de façade ; horaires « Boire / Manger » en deux lignes ; pied réduit au téléphone et à l'e-mail ; peu d'animation (transitions Barba) ; mobile : même colonne ; copie minimale.

**Findings par tier (lus sur les captures, rendu non jugé par sloplint)** : Floor : pas de meta description, bouton réservation flottant. Reflex : titres de même poids partout (78), tout centré. Finish : pas d'alt vérifiable sur le dessin, absence de photo.

**Axes d'amélioration** : peu cher, meta et descriptions, détail des plats ; moyen, hiérarchie type et rangées de carte ; seul full règle : composition d'accueil et système typographique.
