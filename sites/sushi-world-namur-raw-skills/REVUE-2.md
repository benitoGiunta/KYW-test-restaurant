# Revue raw-skills · Sushi World Namur · passe 2

Verdict : PUBLIABLE (0 F0, 0 F1, 2 F2, 6 F3)

Idée du site : une carte d'enseigne en galets roses et soja, ancrée « rue de la Monnaie », qui mène à Réserver ou Appeler.

Scores /10
- design 7,5 : identité tenue sur les 5 pages ; les plateaux affichent désormais leur nombre de pièces (`home/d-02`, `m-02`).
- usabilité 8 : les 6 liens de spécialités ouvrent la bonne famille au clic (390 et 1440), nav entière à 360 et 390, carte filtrable.
- créativité 7 : galets et ombre portée cohérents, schéma d'accès dessiné.
- contenu 8 : 286 plats et prix identiques à `donnees.json`, allergènes rétablis ; restent quelques coquilles de noms de plats.
- technique 9 : axe 0 sur 5 pages (390 et 1440), 0 erreur console, 0 lien interne mort, 0 débordement de page, CLS 0, LCP mobile 1,0 s, 60 i/s (QA-revue2.md).

## Vérification de REVISION-1.md

| id | état | preuve |
|---|---|---|
| F0-1 | fait | comparaison des 286 descriptions à la source : résidus « menu », « grand sashimi world 24 » absents |
| F0-2 | fait | Tiger Roll saumon grillé, Salmon Burger : listes d'allergènes conformes ; avertissement en tête de carte (`m-04` carte) |
| F0-3 | fait | 26 / 44 / 80 / 96 pièces, conformes à la source ; 0 « pers. » |
| F1-1 | fait | « Tous les plateaux et leurs prix sont sur la carte… » |
| F1-2 | fait | clic réel : famille ouverte, plat à 240 px du haut |
| F1-3 | fait | pièces en grand, grille 2 x 2 à 390 |
| F1-4 | fait | nav 390/390 et 360/360 (à 320 px : voir F3-6) |
| F1-5 | fait | « Réserver et suivre » |
| F2-1 | **partiel** | voir F2-1 ci-dessous ; le « grep dist : 0 » annoncé est faux |
| F2-2 à F2-4 | fait | ombre fine (`m-01`) ; Tulipe en fin de « Nouveautés » avec mention ; livraison 15 km et lien de commande |
| F2-5 | fait | mention présente, formulation à revoir (F3-7) |
| F2-6 à F2-9 | fait | titre et `lang="en"` ; jeton « Famille » retiré ; aucune cible < 24 px ; 60 i/s |

## Findings

### F0 bloquant, F1 majeur
Aucun.

### F2 mineur
- **F2-1 Coquilles restantes dans les noms de plats** · `src/data/site.json:214` « Bao vegetarien » (végétarien) ; `:745,770` « tempura crevet » (crevette, visible sur la cible du lien Push-Pop en 390) ; `:1285` « Brochette Boeuf Fromage » (Bœuf) ; `:610,615` « Spring coriandre Crevette » (crevette). Correction : corriger les six noms.
- **F2-2 « 11 h 30 » coupé en mobile, accueil** · `src/pages/index.astro:76` : espaces ordinaires, « 11 h » en fin de ligne et « 30 » à la suivante (`home/m-05-scroll.png`) ; le paragraphe touche en plus le titre « Passez à table ». Correction : espaces insécables et une marge sous le titre.

### F3 finition
- **F3-1** (reste de la passe 1) `carte.astro` : « 286 plats » compte 31 boissons ; chapeau « Chaque famille s'ouvre d'un geste… par pièce ou par portion » creux et inexact ; prix « communs à l'enseigne » non précisé.
- **F3-2** (reste) Infos : « Venir jusqu'à la table » collé à l'adresse.
- **F3-3** (reste) Apostrophes droites mêlées aux typographiques.
- **F3-4** (reste) Note Google 4,1/5 (70 avis) issue d'un agrégateur : à valider avec le client, comme le lien de commande et les Tulipe.
- **F3-6** À 320 px, la nav fait 356 px pour 320 : « Infos et accès » rogné, sans débordement de page.
- **F3-7** `infos.astro:56` « Le dessin ci-contre » : en mobile le schéma est au-dessus. Écrire « Ce dessin est un schéma ».

La 404 racine partagée (`dist/404.html`, contraste 4,36:1 relevé par QA) est hors périmètre ; `404.html` du site : axe 0.

## Ce qui est bien
1. Hero : titre « rue de la Monnaie », photo sur rose, Réserver et Appeler visibles.
2. Carte : prix exacts, ancres qui ouvrent la famille, filtre insensible aux accents, avertissement allergènes.
3. Système galet + ombre tenu partout, horaires et façade clairs dans Infos.

Méthode : captures de l'agent « captures » (accueil, carte) ; maison, infos, 404, liens et axe contrôlés par scripts ciblés (build non relancé : QA exit 0).
