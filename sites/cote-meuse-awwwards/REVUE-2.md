# Revue awwwards · Côté Meuse · passe 2
Verdict : A_CORRIGER (0 F0, 0 F1, 3 F2, 6 F3)

Lecture de l'idée sans DESIGN.md : un restaurant sur un bateau dont le site se lit comme les ponts du navire (pont supérieur clair, restaurant brun, salle privée noire), avec une jauge verticale qui suit le défilement. Idée claire, propre à ce lieu, inchangée depuis la passe 1.

Méthode : `QA-revue2.md` absent et `.shots/` antérieur à la révision (18:14 contre dist 18:38) ; `src/` plus ancien que `dist/` (`find -newer` vide), donc mesures refaites sur le `dist/` à jour, serveur port 4871 (PID 5072, arrêté). Scripts maison via q.sh (`.logs/cm-rev2-*.mjs`) : 5 pages (dont `404.html` réelle) x 1440, 390 et 320 px (console, requêtes, débordement, cibles < 24 px, balises, axe-core complet 4.x après défilement), LCP/CLS CDP CPU x4 + 4G lente en 2 passes sur 4 pages, capture de chaque `main img` à 1440 px, texte extrait du dist confronté à `donnees.json` et `dossier.md`. Captures dans `.shots/cm-rev2/` (non commitées).

Scores /10
- Design 7 : hiérarchie et ponts toujours forts, bloc de chiffres retiré (accueil plus sobre) ; restent deux photos avec logo incrusté sur l'accueil (`img-2.png`, `img-4.png`) et des vides h1/texte sur histoire et réservation.
- Usabilité 8 : 0 débordement (scrollWidth = clientWidth sur 15 cas), liens du pied à 37 px (1440) et 47 px (390), nav sans burger, CTA partout.
- Créativité 7 : jauge et fonds par pont spécifiques ; hero 1440 px toujours à moitié vide à gauche (F3-4 non traité).
- Contenu 8 : un seul chiffre de couverts (« plus de 44 »), plus d'image qui le contredit, faits égaux au dossier ; quelques redites et une procédure d'e-mail déduite (F3).
- Technique 8 : 0 erreur console, 0 requête échouée, 0 débordement, axe serious/critical à 0 sur les 4 pages de contenu à 3 largeurs, LCP mobile 0,86 à 0,98 s, CLS ≤ 0,003 ; reste 1 serious sur la 404.

## Vérification des corrections annoncées (REVISION-1)
- F1-1 corrigé : `carte` image du seau à champagne sans bandeau ni logo (`img` rendue 661x441 depuis 720x480, nette) ; « 45 couverts » absent des 5 pages (grep texte et html) ; « 44 » une seule fois (accueil).
- F1-2 corrigé : `.pied__titre` est un `h2` ; `aria-prohibited-attr` absent sur 4 pages x 3 largeurs.
- F2-1 PARTIEL : hero (`vue-meuse`) et histoire (`belrive-quai`, 7/2) propres ; mais voir F2-1b ci-dessous (la révision l'admet pour la salle privée, pas pour le cocktail).
- F2-2 corrigé : alt « Le bateau BelRive à quai, sur la Meuse. », 0 « Citadelle » dans le dist.
- F2-3 corrigé : note « Prix TTC. Pas de prix à l'unité : le menu à 48 € se compose d'une entrée, d'un plat et d'un dessert. » et « voici celle de l'été 2026 » ; 0 « Option bio ».
- F2-4 corrigé en partie : parking et 670 uniquement sur réservation (1 occurrence) ; « Enjambée » : histoire 1, carte 0, réservation 1, mais accueil 3 (hero, terrasse « passerelle de l'Enjambée », titre de pied « À quai, au pied de l'Enjambée ») ; titre de pied « Embarquez. » hors accueil confirmé. Résiduel F3-5.
- F2-5 corrigé : plus de bandeau 24 / 44+ / 670 (`accueil-1440-03.png`).
- F2-6 corrigé : liens de contact du pied 37 px (1440), 47 px (390 et 320) ; liens de navigation du pied 31 px ; aucun élément interactif < 24 px sur 15 cas.
- F3 non traités (annoncé) : F3-1 vides, F3-2 JSON-LD, F3-3 poids, F3-4 hero : toujours présents (voir plus bas).

## Findings

**F2-1b · Images · logo et URL du client encore incrustés sur 2 photos de l'accueil**
`accueil` : la photo `cocktail-pont` (pont supérieur, 430 x 537) porte en grand le logo « Côté Meuse BRASSERIE » en haut, « www.cotemeuse.com » en bas et un filigrane « CM » (`.shots/cm-rev2/img-2.png`, `accueil-1440-01.png`, `accueil-1440-02.png`) ; la photo `salle-privee` porte le logo « Meuse … » en haut à gauche et une URL coupée « …emeuse.com » en bas (`img-4.png`, `accueil-390-04.png`). Même défaut que F2-1 (URL de l'ancien site en filigrane sur une maquette « refaite »), traité sur 2 photos sur 4. Correction : recadrer à la source (`src/assets/photos/cocktail-pont.jpg` : couper le bandeau haut et le bas, le cocktail et le pont restent ; `salle-privee.jpg` : couper le coin haut gauche et le bas) puis rebuild, ou `object-position` + cadre plus serré.

**F2-7 · Accessibilité · 404 : contraste insuffisant**
`404.html` : `<p class="etiquette">Erreur 404 · Cale</p>`, 12 px, #b3a099 sur #e6edef = 2,1:1, axe `color-contrast` serious aux 3 largeurs (1440, 390, 320). Absent des 4 pages de contenu. Correction : couleur d'étiquette de ton clair du fond « jour » (comme sur les autres pages), au moins 4,5:1.

**F2-8 · Accessibilité · contrastes « à vérifier » non tranchés**
axe laisse 5 à 8 nœuds `color-contrast` en `incomplete` par page (texte sur photo ou en cours de fondu) ; non mesurés ici nœud par nœud (pas de passe canvas faute de budget). Correction attendue à la prochaine passe : mesure par `getComputedStyle` + opacité cumulée, ou échantillonnage de pixels pour le texte sur photo (hero accueil, légendes).

**F3-1 · Respiration (non traité)** : écart de 100 à 150 px entre le h1 et le texte sur `histoire-1440-00.png`, et entre « Réserver votre table à bord. » et « Réserver » sur `reservation-1440-00.png` ; environ 80 px sur `reservation-390-00.png`. Réduire la hauteur minimale de la section ou y placer le contenu.

**F3-2 · JSON-LD (non traité)** : `openingHoursSpecification` reprend les heures illustratives (jeudi à samedi 18 h à 22 h, dimanche 12 h à 15 h) sans marque machine ; à retirer tant que le client ne confirme pas.

**F3-3 · Poids (non traité)** : `og.png` 945 Ko ; 5 JPG d'`_astro` non référencés par les pages (`terrasse-pont` 363 Ko, `terrasse-clients` 238 Ko, `salle-reunion` 223 Ko, `spritz` 148 Ko, `table-dressee` 112 Ko, soit ~1,1 Mo) livrés dans `dist/` ; à ne pas importer ou à supprimer.

**F3-4 · Hero 1440 (non traité)** : image du hero à moitié droite basse, grand vide à gauche entre le titre et le texte (`accueil-1440-00.png`).

**F3-5 · Redites sur l'accueil** : « au pied de l'Enjambée » dans le hero et dans le titre de pied, plus « la passerelle de l'Enjambée » dans la section terrasse. Garder le hero et changer le titre de pied de l'accueil (« Embarquez. » comme ailleurs). Sur la carte, « Prix TTC » apparaît deux fois (encadré du menu et note) et la note répète « entrée, plat, dessert » de l'encadré : supprimer la note ou l'encadré.

**F3-6 · Texte · deux affirmations déduites** : « La carte change : voici celle de l'été 2026 » (la fréquence de renouvellement ne vient que de Paris Match 2024, marquée « ancien, à confirmer » : écrire « Voici la carte de l'été 2026 ») ; section réservation « Ou par e-mail » + méta description « par téléphone ou par e-mail » : le dossier ne décrit que le module en ligne et le téléphone, l'e-mail du client existe mais pas de réservation par e-mail (écrire « Écrire au restaurant » ou retirer « réserver par e-mail »).

Conformes (vérifiés cette passe) : build du `dist/` servi sans erreur ; faits (nom, adresse Quai des Chasseurs Ardennais 3, 5000 Namur, 081/61 57 95, info@cotemeuse.com, 48 €, 68 € réveillon, menus, plats, 24 personnes, 100 à 150, parking 670, 2023, chef cité d'après le site) égaux au dossier ; horaires marqués « * Heures illustratives, à confirmer » ; `noindex, nofollow`, `lang="fr"`, un seul h1, mention « Maquette KYW, certaines données sont illustratives. » et logo KYW sur les 5 pages ; titres et descriptions uniques ; aucun lien mort (aucun 4xx, `requestfailed` 0) ; reduced-motion non remesuré (inchangé depuis la passe 1).

## Ce qui est bien
1. La structure par ponts (jauge, fonds bleu pâle, brun, noir) et la sobriété du texte : rien d'inventé, aucun chiffre vedette hors sujet depuis le retrait du bandeau.
2. Mobile pensé et stable à 390 et 320 px (0 débordement, pied en une colonne, cibles de 47 px) ; LCP 0,86 à 0,98 s et CLS ≤ 0,003 sous CPU x4 + 4G.
3. Les corrections de F1-1 (photo du réveillon propre), F1-2 (`h2` du pied) et F2-6 (zones de toucher) tiennent sur toutes les pages : ne pas les défaire en retouchant le pied de page.

Pour PUBLIABLE : traiter F2-1b et F2-7 (2 corrections courtes), puis remesurer axe sur la 404 ; F2-8 et F3 sont à planifier.
