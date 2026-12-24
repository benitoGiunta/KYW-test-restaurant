# Le Brunchist · D3 · Direction artistique (skill `website-art-direction`)

Fait le 23/12/2026, avant toute recherche de références. Les références (Refero) n'interviennent qu'après, pour l'exécution de la direction retenue.

## 1. Cadre de la décision

- **Site** : vitrine de Le Brunchist, café-brunch et café de spécialité, Place d'Armes 8, 5000 Namur. 4 pages : accueil, carte, histoire, infos pratiques.
- **Public** : Namurois et visiteurs qui cherchent un brunch en journée (mer. à dim., 9:30-15:30), surtout sur téléphone, souvent la veille ou le matin même.
- **Décision à prendre** : le parti pris visuel (typographie, couleur, matière, image, hiérarchie) d'un site qui doit tenir **sans aucune photo**.
- **Contraintes** : faits limités à `donnees.json` ; pas de prix, pas de carte complète, pas de réservation en ligne (action principale : appeler) ; pas de banque d'images, pas d'image IA ; pied de page KYW, noindex ; Astro statique, sans dépendance.
- **Décideur** : en temps normal l'utilisateur (« stop for approval ») ; ici, par consigne, je choisis moi-même sur critères écrits (§ 5).

## 2. Inventaire des preuves et limites

| Preuve | Contenu réel | Limite |
|---|---|---|
| `data/restaurants/le-brunchist/photos/` | `index.json` = `[]`. **Vide.** | Aucune photo exploitable : ni lieu, ni assiette, ni équipe. |
| `site-actuel/desktop-*.png` (7 fichiers) | Tous identiques (même empreinte md5) : page anti-robot « Confirm you are human », fond blanc, Inter, case à cocher. | Zéro matière sur le restaurant. |
| `site-actuel/mobile-haut.png` = `mobile-pleine-page.png` (780 × 1688) | **Constat inattendu** : contrairement à `dossier.md` et `infos.json`, la capture mobile montre la vraie page d'accueil du site actuel. On y voit : fond beige clair ; logotype « LE BRUNCHIST » en capitales pinceau noires, surmonté d'un emblème au trait (une tasse vue de dessus avec une rosette de latte art) ; sous-titre « brunch & specialty coffee » ; bouton « Menu + » vert sauge ; icônes Facebook / Instagram ; une phrase d'accroche ; une mosaïque de 5 photos (façade de briques avec **une banne vert foncé lettrée « LE BRUNCHIST »** et une terrasse sur pavés ; mur de briques intérieur au nom peint en blanc ; une assiette de tartine garnie ; une salle claire ; un cappuccino à rosette sur une table verte) ; un bandeau « Acheter un chèque-cadeau ». | Capture basse définition d'un site tiers : photos **non réutilisables** (règle du cadre) et non datées. Rien n'indique si la façade est celle de la Place d'Armes ou de l'ancienne adresse rue des Brasseurs. Le texte (« Nous ne prenons pas de réservations », chèque-cadeau) n'est pas dans `donnees.json` : **non repris**. |
| `dossier.md` (usage visuel seulement) | Vaisselle vintage, lieu cosy (ELLE.be 2025) ; terrasse extérieure ; cafés de spécialité ; ambiance décontractée et conviviale. | Affirmations de tiers, non vérifiées : ambiance possible, jamais énoncée comme fait dans le texte du site. |
| `donnees.json` | Nom, adresse, téléphone, horaires, 2022, Mélisande et Arnaud, spécialités sans prix, valeurs « local, fait maison », 2 articles de presse, réseaux, ancienne adresse rue des Brasseurs 39. | Pas de carte, de prix, d'e-mail, de GPS, d'avis repris. |

Recherche externe : aucune (la skill ne l'autorise pas sans demande).

## 3. Audit de l'existant

**Observations** (d'après la seule capture mobile) :
- Typographie : un logotype manuscrit pinceau en capitales, chaleureux et irrégulier ; le reste en grotesque système gras, sans hiérarchie marquée (accroche et bandeau au même poids).
- Couleur : beige papier en fond, vert sauge pour le bouton, vert plus profond sur la banne de la façade et sur la table du cappuccino. Le vert est la seule couleur de marque répétée (bouton, banne, table).
- Image : la page repose entièrement sur la mosaïque de photos, en coins arrondis, toutes au même poids : aucune n'est héros.
- Hiérarchie : la phrase d'accroche est le plus gros texte après le logo ; horaires, adresse et téléphone ne sont pas visibles au premier écran.
- Interaction : un menu « Menu + » replié et un bandeau flottant qui masque les liens du pied de page.

**Hypothèses de design** (non vérifiées) :
- La banne verte et le vert de table suggèrent que le vert profond est la couleur « du lieu », pas seulement du site.
- Le logotype pinceau indique une marque qui veut paraître faite à la main ; un site trop lisse la trahirait.
- Sans photos, l'existant perdrait tout son intérêt : la force du nouveau site doit venir d'ailleurs (typographie, dessin, structure).

**Contraintes / opportunités** : rendre visibles dès le premier écran horaires, adresse et appel ; donner un héros à chaque page au lieu d'une mosaïque égale ; garder le vert comme fil, sans copier le logotype (qui ne nous appartient pas).

## 4. Trois directions

Règle d'élimination posée avant : une direction qui pourrait servir telle quelle à un autre restaurant est éliminée. Aucune photo n'atteste les objets ci-dessous, sauf mention de la capture basse définition.

### A. « La banne verte de la Place d'Armes »
- **Objet** : la banne vert foncé lettrée « LE BRUNCHIST » au-dessus de la terrasse. *Source* : 1re photo de la mosaïque dans `site-actuel/mobile-haut.png` (capture, pas une photo utilisable). Rien ne prouve qu'il s'agit de la façade actuelle.
- **Concept** : le site comme devanture. Lambrequin festonné en tête de page, lettrage sur la bande, ombre portée de la banne sur la terrasse comme fond de section.
- **Système** : vert banne plein en grands aplats, lettrage capitales larges, fond « pavé » clair ; héros = la banne vue de face, de profil, son ombre, la vitrine.
- **Public** : reconnaissance immédiate pour qui passe sur la place.
- **Risques** : banne = cliché universel de café ; quatre héros tirés d'une même toile s'épuisent vite ; si la photo montre l'ancienne adresse, la direction repose sur un objet peut-être disparu.
- **Implications** : typo d'enseigne, couleur très présente, carte en ardoise de vitrine (lisibilité moyenne).

### B. « L'assiette dépareillée »
- **Objet** : la vaisselle vintage du café. *Source* : `dossier.md` (« vaisselle vintage, lieu cosy », d'après ELLE.be 2025). Aucune photo ne l'atteste (l'assiette de la capture est trop floue pour en juger).
- **Concept** : chaque page est servie dans une assiette différente, comme un service dépareillé. Les marlis (bords) sont dessinés en SVG : double filet doré, bord festonné, frise, cadran. Le revers de l'assiette porte la **marque de fabrique** du lieu (« Le Brunchist · Namur · 2022 »), qui sert de sceau.
- **Système** : fond porcelaine, encre vert profond (repris de la banne et de la table, preuve de la capture), trois couleurs de filet décoratives (or passé, rose de faïence, bleu de faïence), chacune propre à une assiette ; titres en grotesque d'imprimerie de céramique (caps de marque de fabrique), texte en sérif de lecture.
- **Public** : dit « brunch, fait maison, cosy » sans photo ; parle aussi bien au passant qu'au lecteur d'ELLE.
- **Risques** : glisser vers le « vintage » de décor générique ; le cercle partout devient un tic ; les couleurs de filet doivent rester décoratives (contraste).
- **Implications** : héros distinct par page par construction (une assiette ≠ l'autre) ; carte lisible en registre ; un objet signature mémorable (la marque au revers).

### C. « La rosette du latte »
- **Objet** : la rosette de latte art. *Source* : emblème du logo et 5e photo de `site-actuel/mobile-haut.png` ; « café de spécialité » dans `donnees.json`.
- **Concept** : la tasse vue de dessus, les volutes de lait comme motif de section, une palette café-crème.
- **Risques** : la rosette est l'emblème de tous les cafés de spécialité du monde ; mettrait le brunch au second plan alors que c'est le cœur de l'offre ; reprend l'emblème du logo existant (propriété du client).
- **Verdict** : **éliminée d'office** par la règle : elle servirait telle quelle à n'importe quel coffee shop.

## 5. Comparaison et choix (motivé, en lieu et place de « stop for approval »)

| Critère (posé avant) | A. Banne verte | B. Assiette dépareillée | C. Rosette |
|---|---|---|---|
| Singularité (propre à ce lieu) | Moyenne : banne = tout café ; le lettrage est propre mais non vérifiable | Bonne : la vaisselle vintage est le seul objet que la presse attache à ce lieu ; la marque au revers « Namur · 2022 » est unique | Nulle (éliminée) |
| Faisabilité sans photo | Moyenne : 4 héros différents tirés d'une toile = répétition | Forte : une assiette différente par page, dessinable en SVG pur, sans faux photoréalisme | — |
| Lisibilité de la carte | Moyenne (ardoise de vitrine) | Forte (registre typographique, l'assiette n'encadre pas le texte) | — |
| Risque factuel | Objet peut-être celui de l'ancienne adresse | Objet cité par un tiers : présenté comme décor, jamais affirmé dans le texte | — |

**Recommandation retenue : B « L'assiette dépareillée »**, en lui empruntant une seule chose à A : le **vert profond** (banne, table) comme encre et couleur d'action, parce que c'est la seule couleur que la preuve visuelle répète. Les observations ci-dessus restent séparées de ce choix.

**Ce que les preuves manquantes empêchent de décider** : la vraie vaisselle (motifs, couleurs) ; la vraie façade actuelle ; la carte réelle (regroupements, nombre de plats) ; le ton éditorial du client.

## 6. Implementation principles (reportés en tête de DESIGN.md)

- **Typographie** : grotesque d'imprimerie à largeur variable pour les titres et les « marques » (capitales espacées, comme un tampon de revers d'assiette) ; sérif de lecture pour le texte courant et les descriptions de la carte. Pas de mot isolé changé de police, d'italique ou de couleur dans un titre.
- **Couleur** : fond porcelaine, encre vert profond (texte, liens, action « Appeler »). Trois couleurs de filet (or, rose, bleu de faïence) **décoratives seulement**, une par assiette, jamais pour du texte ni une action.
- **Espacement** : généreux autour des assiettes, serré dans les registres (carte, horaires) ; rythme par filets fins et non par boîtes.
- **Image** : aucune photo ; chaque héros est une assiette dessinée différente (voir DESIGN.md, « Direction d'image »). Le cercle est réservé aux héros et au sceau ; tout le reste est orthogonal (filets, registres).
- **Hiérarchie** : premier écran = nom, ce que c'est, quand c'est ouvert, où, et « Appeler ». La carte se lit comme un registre, pas comme des cartes.
