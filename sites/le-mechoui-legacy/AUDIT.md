# Audit Hallmark · Le Méchoui · 17/12/2026

**Source** : https://www.le-mechoui.be, page de commande Takeaway.com (HTML sauvegardé, captures du dossier). Genre inféré : editorial (consommation locale, carte, commande).

**Lecture en quatre lignes**
1. Pour commander un repas : l'action unique est « Commander ».
2. Reste : le menu en accueil, les catégories, les prix, les avis, le logo serif, le vert foncé.
3. Se lit généré : #fff pur partout (7a), 5 familles de police (37), boutons hors 44 à 52 px (39b), hero de 182 px sur 900 (44c, 79), sections minces (77).
4. Cassé : horaires « Fermé » 7 jours sur 7, aucun téléphone, bandeau cookies qui couvre un quart de l'écran, mobile lent (4,1 s).

**Structure d'origine** : 4 pages (Menu, Avis, Contact, Mentions légales), nav centrée, onglets de catégories sticky, panier à droite, bandeau photo générique, aucune animation de scroll, aucune photo de plat, carte sans descriptions.

**Findings** : 176 FAIL (surtout 7a, blanc pur), 27 REFLEX (37, 39b, 44c, 77, 79), WARN 40 (contraste 3,05:1 sur les puces), F1 (14 apostrophes droites), F26 (titre à orphelin au 375). Détail : `.hallmark/before.txt`. Rendu en repli de polices (WARN render), tells lus aussi sur `desktop-haut.png`.

**Axes** : coût faible, teinte du papier et une seule famille ; moyen, hero qui montre les prix ; seul full règle la composition en filets et le retrait du panier.
