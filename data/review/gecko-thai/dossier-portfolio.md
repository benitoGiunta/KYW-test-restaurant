# Dossier de correction · gecko-thai / portfolio

Site local : http://127.0.0.1:9733/gecko-thai/portfolio/ · en ligne : https://kyw-test-restaurant.vercel.app/gecko-thai/portfolio/

## 1. À lire avec Read, dans un seul message
- `.shots-a4-gecko-thai-portfolio/accueil/planche.png`
- `.shots-a4-gecko-thai-portfolio/carte/planche.png`
- `.shots-a4-gecko-thai-portfolio/a-emporter/planche.png`
- `.shots-a4-gecko-thai-portfolio/commander/planche.png`
- `.shots-a4-gecko-thai-portfolio/maison/planche.png`

## 2. Parcours visiteur (iPhone, iPad portrait et paysage, PC 1440 et 1280 ; mouvement réduit et 4G lente sur iPhone)
1 défaut(s) regroupé(s). Confirme ou écarte chacun ; capture d'un défaut mineur seulement si le doute demande de la voir.
- **P01** disposition · mineur · ipad-portrait · pages (accueil), carte/, maison/, a-emporter/ … : libellé(s) de l'en-tête coupé(s) sur deux lignes. Preuve : LA CARTE | LA MAISON | À EMPORTER. Capture : `.shots-pv-gecko-thai-portfolio/ipad-portrait/d01.png`
- mesures 4G lente (accueil, iPhone) : {'lcp_ms': 1052, 'cls': 0, 'chargement_ms': 4669, 'poids_ko': 289}

## 3. Contrôle des bords (390, 834, 1194, 1440 px) : 15 élément(s)
Chacun demande une décision dans la revue (`bords`: corrige / faux_positif / refuse + raison). Faux positif courant : carte d'un carrousel ou d'une piste qui défile (rognée par construction), photo plein cadre.
- **B01** carte « Curry au lait de coco, basilic thaï et piments rouges » bord gauche (colle 6.8 px) · 1440, 834x1194, 1194x834 · accueil
- **B02** carte « Brochettes de poulet sauce cacahuète, carotte sculptée » bord droit (colle 0 px) · 1440, 834x1194, 1194x834 · accueil
- **B03** image « Brochettes de poulet sauce cacahuète, carotte sculptée » bord droit (colle 0 px) · 1440, 834x1194, 1194x834 · accueil
- **B04** texte « Brochettes de poulet sauce cacahuète, carotte sculptée » bord droit (colle 0 px) · 1440, 834x1194, 1194x834 · accueil
- **B05** image « Curry au lait de coco, basilic thaï et piments rouges » bord gauche (colle 0 px) · 1440, 834x1194, 1194x834 · accueil
- **B06** texte « Curry au lait de coco, basilic thaï et piments rouges » bord gauche (colle 0 px) · 1440, 834x1194, 1194x834 · accueil
- **B07** lien « Commander COMMANDER · COMMANDER · COMMANDER · → » bord droit (colle 0 px) · 1440, 834x1194, 1194x834 · accueil
- **B08** texte « Commander » bord droit (colle 0 px) · 1440, 390, 834x1194, 1194x834 · accueil
- **B09** piste « premier élément de la piste épinglée » bord gauche (deborde -181 px) · 1440, 390, 834x1194, 1194x834 · accueil
- **B10** piste « dernier élément de la piste épinglée » bord droit (deborde -4281 px) · 1440, 390, 834x1194, 1194x834 · accueil
- **B11** lien « COMMANDER » bord droit (colle 0 px) · 834x1194 · accueil, carte, a-emporter
- **B12** carte « CHOISISSEZ Toute la carte, en boîte avec riz et accompagneme » bord droit (colle 0 px) · 834x1194 · accueil, a-emporter
- **B13** texte « COMMANDEZ » bord droit (colle 0.4 px) · 834x1194 · accueil, a-emporter
- **B14** texte « En ligne, en choisissant la date et l’heure de collecte, ou  » bord droit (colle 3.5 px) · 834x1194 · accueil, a-emporter
- **B15** texte « → » bord droit (colle 0 px) · 834x1194, 1194x834 · accueil

## 4. Libellés de brouillon (scan) : 0

## 5. Anti-slop avant (Impeccable 4.13.20) : 142/8 (total/distincts)
- cramped-padding : `<div> "marquee": children flush against bg on right/left (no`
- cream-palette : `cream/beige page background rgb(244, 238, 223)`
- hard-offset-shadow : `box-shadow: 8px 8px 0 0 #15110f: hard offset with no blur; c`
- low-contrast : `:hover state 1.0:1 (need 4.5:1) — text #15110f on #15110f`
- low-contrast : `:hover state 1.0:1 (need 4.5:1) — text #15110f on #15110f (a`
- low-contrast : `:hover state 1.0:1 (need 4.5:1) — text #f4eedf on #f4eedf`
- low-contrast : `:hover state 1.0:1 (need 4.5:1) — text #f4eedf on #f4eedf (a`
- low-contrast : `:hover state 2.8:1 (need 4.5:1) — text #f4eedf on #f2601c`

### ANTISLOP.md (ce qui est gardé est protégé, ce qui est retiré ne revient pas)
# Anti-slop : gecko-thai portfolio (23/12/2026)

Impeccable 4.13.20 : total 158 → 142, slop 6 → 6 (fond crème protégé), défauts distincts 21 → 8.

## Changements
- Texte (15 passages) : « au cœur de », « La promesse est la même », chute à deux-points de La maison, titres-questions, « Plat renversé » (corps), CTA « Écrire » / « Appeler » précisés.
- UI : descriptions et petits libellés en casse de phrase ; numéros 01-08 de la galerie retirés ; flèche des horaires remplacée par « à ».
- Boucles : bandeau mû par le seul défilement, disque tournant au survol/focus seulement, lévitation limitée à 3,6 s.
- Qualité : encre (au lieu de crème/jaune) sur orange (CTA nav, disque, heures) ; interlignage 1,3 ; numéros de couches sans opacité.
- Pied de page : parenthèse « marquées exemple/illustratif » retirée (rien n'est marqué) ; mention obligatoire conservée.

## Faits corrigés
- Namur fermé les jours fériés (dossier.md : « dim, lundi et fériés fermé ») : texte d'accueil, pied de page, pastille d'en-tête (calcul des fériés belges). Grez-Doiceau reste « fériés inclus ».

## Signalements gardés
- hard-offset-shadow : langage d'affiche du gabarit. cream-palette : palette protégée.
- low-contrast « :hover » : faux positifs (fond en ::before), survols CTA vérifiés au navigateur.
- cramped-padding marquee : bandeau volontairement rogné.
- Capitales des titres, boutons et navigation ; numéros 01-05 des couches et des étapes (séquences réelles) ; flèche du disque (affordance du lien) ; compteur du rideau d'entrée.

## 6. Dates, saisons et offres peut-être périmées (2027-01-02) : 0
Indices seulement : une saison sans date ou une année passée affichée comme actuelle est un problème `contenu` ; une date historique (fondation, avis daté) ne l'est pas.

## 7. Horaires affichés contre donnees.json
donnees.json : {"lundi": "fermé", "mardi": "17:00-21:30", "mercredi": "11:00-14:00, 17:00-21:30", "jeudi": "11:00-14:00, 17:00-21:30", "vendredi": "11:00-14:00, 17:00-21:30", "samedi": "11:00-14:00, 17:00-21:30", "dimanche": "11:00-14:00, 17:00-21:30"}
Écarts probables (3) :
- accueil : heure 11:30 absente de donnees.json dans « : 11:30 à 14:30, 17:30 à 21:30 »
- accueil : heure 14:30 absente de donnees.json dans « : 11:30 à 14:30, 17:30 à 21:30 »
- accueil : heure 17:30 absente de donnees.json dans « : 11:30 à 14:30, 17:30 à 21:30 »
Lignes affichées avec un jour ou une heure :
- accueil : Namur · mardi au samedi
- accueil : Grez-Doiceau · mardi au dimanche
- accueil : lundi
- accueil : mardi
- accueil : mercredi
- accueil : jeudi
- accueil : vendredi
- accueil : samedi
- accueil : dimanche
- accueil : : 11:30 à 14:30, 17:30 à 21:30
- accueil : : 17:00 à 21:30
- accueil : : 11:00 à 14:00, 17:00 à 21:30

## 8. Texte visible des pages cibles (lignes communes à toutes les pages retirées)
### accueil
Gecko Thai Kitchen | Thaï à emporter, Namur et Grez-Doiceau Aller au contenu ¶ Gecko ¶ Thai Kitchen ¶ Cuisine thaïlandaise à emporter, pas de précuit, pas de réchauffé. À Namur et à Grez-Doiceau. ¶ Tom Yam ¶ Pad Thai ¶ Curry vert ¶ Gecko’s Mix ¶ Pad Kapow ¶ Tom Ka ¶ Kai Saté ¶ Roti ¶ Tom Yam ¶ Pad Thai ¶ Curry vert ¶ Gecko’s Mix ¶ Pad Kapow ¶ Tom Ka ¶ Kai Saté ¶ Roti ¶ Home made by Geckos ¶ depuis 2013 à Namur ¶ Une cuisine thaïlandaise rapide, saine et authentique, ou en version fusion, préparée avec des ingrédients frais et de qualité. ¶ Pas de précuit, pas de réchauffé : chaque plat est cuisiné pour votre commande, plus ou moins épicé sur demande. ¶ Une boîte, cinq couches ¶ 01 ¶ La boîte ¶ à emporter, avec le riz ¶ 02 ¶ Les nouilles de riz ¶ sautées à la minute ¶ 03 ¶ La garniture ¶ végétarien, poulet, boeuf, canard, scampis ou calamar ¶ 04 ¶ Soja et cacahuètes ¶ les pousses, les cacahuètes ¶ 05 ¶ Le piment ¶ plus ou moins, sur demande ¶ dès 8,50 € le Pad Thai végétarien en cornet à Namur ; 14,50 € en boîte, à Namur comme à Grez-Doiceau ¶ n° 62 ¶ Pad Thai ¶ Nouilles de riz sautées avec des pousses de soja et des cacahuètes. ¶ Namur Cornet / boîte : végétarien 8,50 / 14,50 €, poulet 9 / 15,50 €, boeuf 9,50 / 16,50 €, canard 9,50 / 17,50 €, scampis et calamars 10 / 17,50 € ¶ Grez-Doiceau végétarien 14,50 €, poulet/porc 15,50 €, boeuf 16,50 €, scampis 17 €, canard 17,50 €, calamar 18 €, gambas/poisson 18,50 € ¶ dès 8,50 € ¶ n° 11 ¶ Tom Yam ¶ Soupe épicée parfumée à la citronnelle. ¶ Namur végétarien 9,50 €, poulet 10 €, boeuf 10,50 €, canard/scampis 12 € ¶ Grez-Doiceau végétarien 10 €, poulet 11,50 €, boeuf 12 €, scampis 12,50 € ¶ dès 9,50 € ¶ piquant ¶ n° 52 ¶ Keng Deng ¶ Curry rouge au lait de coco. ¶ Namur Cornet / boîte : végétarien 8,50 / 14,50 €, poulet 9 / 15,50
### carte
La carte | Gecko Thai Kitchen Aller au contenu ¶ Cuisinée à la commande, sans précuit ni réchauffé. Chaque plat peut être préparé plus (ou moins) épicé sur demande. Prix TVA incluse ; Namur et Grez-Doiceau n’ont pas tout à fait les mêmes tarifs, ils sont détaillés sur chaque carte. ¶ Allergènes : pictogrammes sur la carte papier, demandez sur place. ¶ Les plats ¶ Prix selon l’accompagnement ¶ Pour les plats « dès … € » ci-dessous, le prix final dépend de l’accompagnement choisi. ¶ Namur Cornet / boîte : végétarien 8,50 / 14,50 €, poulet 9 / 15,50 €, boeuf 9,50 / 16,50 €, canard 9,50 / 17,50 €, scampis et calamars 10 / 17,50 € ¶ Grez-Doiceau végétarien 14,50 €, poulet/porc 15,50 €, boeuf 16,50 €, scampis 17 €, canard 17,50 €, calamar 18 €, gambas/poisson 18,50 € ¶ Soupes ¶ n° 11 ¶ Tom Yam ¶ Soupe épicée parfumée à la citronnelle. ¶ Namur végétarien 9,50 €, poulet 10 €, boeuf 10,50 €, canard/scampis 12 € ¶ Grez-Doiceau végétarien 10 €, poulet 11,50 €, boeuf 12 €, scampis 12,50 € ¶ dès 9,50 € ¶ piquant ¶ n° 12 ¶ Tom Ka ¶ Soupe au lait de coco parfumée à la citronnelle. ¶ Namur végétarien 9,50 €, poulet 10 €, boeuf 10,50 €, canard/scampis 12 € ¶ Grez-Doiceau végétarien 10 €, poulet 11,50 €, boeuf 12 €, scampis 12,50 € ¶ dès 9,50 € ¶ n° 13 ¶ Tom Woonsen ¶ Soupes aux légumes avec des vermicelles de soja. ¶ Namur végétarien 9,50 €, poulet 10 €, boeuf 10,50 €, canard/scampis 12 € ¶ Grez-Doiceau végétarien 10 €, poulet 11,50 €, boeuf 12 €, scampis 12,50 € ¶ dès 9,50 € ¶ n° 14 ¶ Guay Tiew Nam ¶ Bouillon de nouilles de riz avec des boulettes (Boat Noodles) ¶ Namur 12,50 € ¶ Grez-Doiceau 10 € ¶ 10 € ¶ n° 15 ¶ Kiew Nam ¶ Potage de raviolis farcis aux scampis. ¶ 13,50 € ¶ Salades ¶ n° 21 ¶ Yam Woonsen ¶ Salade de vermicelles de soja avec du poulet et des scampis. ¶ 15,50 € ¶ piquant 
### a-emporter
À emporter | Gecko Thai Kitchen Aller au contenu ¶ Au Gecko, on commande, on retire et on mange où l’on veut. La commande est normalement prête dans la demi-heure. ¶ En trois étapes ¶ Namur ¶ Choisissez Cornet, boîte ou assiette sur place : le prix suit le format et l’accompagnement. ¶ Commandez Par téléphone ou directement au comptoir, rue de la Halle. ¶ Mangez ou emportez Quelques tables dans la rue piétonne, en terrasse en été, ou le tout dans votre sac. ¶ Grez-Doiceau ¶ Choisissez Toute la carte, en boîte avec riz et accompagnement au choix. ¶ Commandez En ligne, en choisissant la date et l’heure de collecte, ou par téléphone. ¶ Retirez Chaussée de Wavre, en face du Colruyt. La commande est normalement prête dans la demi-heure. ¶ Les formats ¶ Le cornet ¶ Un plat à la main, à Namur uniquement. ¶ Namur ¶ dès 8,50 € ¶ La boîte ¶ Le plat choisi avec son accompagnement et du riz, à emporter. ¶ Namur et Grez-Doiceau ¶ dès 14,50 € ¶ L’assiette ¶ Le plat avec son accompagnement et du riz, servi sur place à Namur, à l’une des quelques tables ou en terrasse en été. ¶ Namur ¶ dès 14,50 € ¶ Le prix dépend du plat et de l’accompagnement choisi (végétarien, poulet, boeuf, canard, scampis, calamar…) : voir la carte. ¶ Traiteur ¶ Des repas festifs sur mesure, à Namur et dans le Brabant wallon. Pour en parler, appelez l’un des deux Gecko ou écrivez-nous. ¶ Namur 081 / 41 48 88 ¶ Grez-Doiceau 010 / 68 07 02 ¶ Envoyer un e-mail
### commander
Commander | Gecko Thai Kitchen Aller au contenu ¶ Par téléphone aux deux adresses, en ligne à Grez-Doiceau, sur place à Namur. Prêt normalement dans la demi-heure. ¶ Commander en ligne (Grez-Doiceau) ¶ Namur 081 / 41 48 88 ¶ Grez-Doiceau 010 / 68 07 02 ¶ Deux adresses ¶ Namur ¶ dans la vieille ville, rue piétonne ¶ Par téléphone ou sur place. ¶ 081 / 41 48 88 ¶ · Itinéraire ¶ Grez-Doiceau ¶ le long de la chaussée de Wavre, en face du Colruyt ¶ Par téléphone ou en ligne, avec la date et l’heure de collecte au choix. ¶ 010 / 68 07 02 ¶ · Itinéraire ¶ Horaires ¶ Namur ¶ Lun ¶ Aujourd'hui ¶ fermé ¶ Mar ¶ Aujourd'hui ¶ 11h30 à ¶ 14h30 ¶ 17h30 à ¶ 21h30 ¶ Mer ¶ Aujourd'hui ¶ 11h30 à ¶ 14h30 ¶ 17h30 à ¶ 21h30 ¶ Jeu ¶ Aujourd'hui ¶ 11h30 à ¶ 14h30 ¶ 17h30 à ¶ 21h30 ¶ Ven ¶ Aujourd'hui ¶ 11h30 à ¶ 14h30 ¶ 17h30 à ¶ 21h30 ¶ Sam ¶ Aujourd'hui ¶ 11h30 à ¶ 14h30 ¶ 17h30 à ¶ 21h30 ¶ Dim ¶ Aujourd'hui ¶ fermé ¶ Grez-Doiceau ¶ Lun ¶ Aujourd'hui ¶ fermé ¶ Mar ¶ Aujourd'hui ¶ 17h00 à ¶ 21h30 ¶ Mer ¶ Aujourd'hui ¶ 11h00 à ¶ 14h00 ¶ 17h00 à ¶ 21h30 ¶ Jeu ¶ Aujourd'hui ¶ 11h00 à ¶ 14h00 ¶ 17h00 à ¶ 21h30 ¶ Ven ¶ Aujourd'hui ¶ 11h00 à ¶ 14h00 ¶ 17h00 à ¶ 21h30 ¶ Sam ¶ Aujourd'hui ¶ 11h00 à ¶ 14h00 ¶ 17h00 à ¶ 21h30 ¶ Dim ¶ Aujourd'hui ¶ 11h00 à ¶ 14h00 ¶ 17h00 à ¶ 21h30 ¶ Nous contacter ¶ Allergènes, plat plus ou moins épicé, repas de traiteur : appelez ou écrivez.
### maison
La maison | Gecko Thai Kitchen Aller au contenu ¶ À Namur comme à Grez-Doiceau, la cuisine thaïlandaise du Gecko est faite maison. ¶ L’histoire ¶ Gecko Namur existe depuis 2013, rue de la Halle, dans la vieille ville. Grez-Doiceau en est le « frère cadet », chaussée de Wavre, en face du Colruyt. ¶ Aux deux adresses, la cuisine est thaïlandaise, parfois en version fusion, préparée avec des ingrédients frais, sans précuit ni réchauffé. ¶ Les plats sont cuisinés à la commande et peuvent être préparés plus (ou moins) épicés sur demande. Les pictogrammes de la carte signalent les plats piquants ; pour les allergènes, demandez sur place. ¶ Pas de précuit, pas de réchauffé ¶ Ingrédients frais et de qualité ¶ Plus ou moins épicé sur demande ¶ Fait maison ¶ L’accueil ¶ Gecko Namur Noï, Sirikate, Yunaing ¶ Gecko Grez-Doiceau Hall, Nadee ¶ Traiteur ¶ Des repas festifs sur mesure, à Namur et dans le Brabant wallon. Pour en parler, appelez l’un des deux Gecko ou écrivez-nous. ¶ Envoyer un e-mail ¶ Voir les numéros ¶ À table ¶ Cuisiné à la commande, prêt dans la demi-heure.
Lignes communes (en-tête, menu, pied) : 000 ¶ : 11:00 à 14:00, 17:00 à 21:30 ¶ : 11:30 à 14:30, 17:30 à 21:30 ¶ : 17:00 à 21:30 ¶ : fermé ¶ Accueil ¶ Bon appétit ! ¶ Chaussée de Wavre 331, 1390 Grez-Doiceau ¶ Commander ¶ Contact ¶ Gecko Thai Kitchen ¶ Gecko Thai Kitchen, Grez-Doiceau ¶ Gecko Thai Kitchen, Namur ¶ Grez-Doiceau · mardi au dimanche ¶ Jours fériés : fermé ¶ La carte ¶ La maison ¶ Menu ¶ Namur · mardi au samedi ¶ Rue de la Halle 1, 5000 Namur ¶ Site actuel ¶ dans la vieille ville, rue piétonne 081 / 41 48 88 ¶ dimanche ¶ info@geckothai.be ¶ jeudi ¶ le long de la chaussée de Wavre, en face du Colruyt 010 / 68 07 02 ¶ lundi ¶ mardi ¶ mercredi ¶ samedi ¶ vendredi ¶ À emporter ¶ À emporter et traiteur

## 9. Fichiers sources
src/components/Affiche.astro(0k) src/components/Bento.astro(2k) src/components/Disque.astro(0k) src/components/Footer.astro(1k) src/components/Header.astro(1k) src/components/Horaires.astro(1k) src/components/Loader.astro(0k) src/components/Plat.astro(2k) src/data/carte.ts(15k) src/data/site.ts(10k) src/data/types.ts(0k) src/engine/astro.ts(1k) src/engine/env.ts(0k) src/engine/index.ts(3k) src/engine/interactions.ts(1k) src/engine/loader.ts(3k) src/engine/reveal.ts(4k) src/engine/scroll.ts(2k) src/engine/transition.ts(1k) src/layouts/Base.astro(4k) src/lib/url.ts(0k) src/motion/drivers.ts(11k) src/motion/setup.ts(1k) src/pages/404.astro(0k) src/pages/a-emporter.astro(2k) src/pages/carte.astro(3k) src/pages/commander.astro(3k) src/pages/index.astro(6k) src/pages/maison.astro(3k) src/styles/base.css(30k) src/styles/engine.css(5k) src/styles/tokens.css(2k)

## 10. Leçons de correction (agents/lecons/revision.md)
- 15/11/2026 (correcteur-site) : un « à confirmer » vient souvent d'un drapeau de données (aConfirmer, placeholder) lu à plusieurs endroits (ligne de temps, badge JS, schéma) ; retirer le drapeau à la source, puis grepper le script de badge et le scan dist.
- 2026-11-15 · atelier-de-bossime legacy : le scan des brouillons ne rend que les clés non vides (`{}` = 0) ; un formulaire sans backend se relie par mailto: généré en JS plutôt que d'afficher « pas encore relié ».
- 2026-11-15 · atelier-de-bossime awwwards : un guillemet suspendu (text-indent négatif) dans un titre découpé en lignes (data-split) est rogné par le masque de la ligne ; préférer un padding-left court sans retrait négatif.
- 2026-11-15 · atelier-de-bossime portfolio (correcteur) : retirer un portrait non prouvé de `equipe` retire aussi le doublon de photo ; le gabarit de loader garde MIN/MAX du moteur, les ramener à 0,35/0,9 s pour que is-loaded arrive sous 1,5 s.
- 2026-11-15 · partage legacy : les panneaux d'onglets sont masqués (display:none), donc getBoundingClientRect y vaut 0 ; activer l'onglet avant de mesurer une grille de la carte.
- 2026-11-15 · partage portfolio (correcteur) : un widget « suggestion du jour » dont l'attribution aux jours est inventée se retire en le rendant sans date ; vérifier data-jour dans dist.
- 2026-11-15 : serve.mjs prend `--port N` (pas d'argument positionnel) ; Chromium Playwright : chercher `chrome` sous /opt/pw-browsers/chromium-*/chrome-linux64/.
- 2026-11-15 : correcteur-site, un brouillon « (attribution illustrative) » s'élimine à la source (champs `voix*`, `platsFetiches*`), pas en retirant le texte ; l'apostrophe typographique se règle une fois dans la fonction `nbsp` des données.
- 2026-11-15 · chez-guillaume portfolio : shoot --crawl dépasse 120 s (passe en fond) ; attendre la fin avant de lancer autre chose ; le scan brouillon rendait 0 car les drapeaux placeholder étaient tous à false.
- 2026-11-15 · incorrect legacy (correcteur-site) : un texte d'adresse vectorisé dans le logo client ne se réduit pas par CSS ; recadrer le viewBox d'une copie (ex. logo-tete.svg, sans la ligne basse) et la passer par une prop du composant Logo, sans toucher au logo complet.
- 2026-11-15 : le scan brouillon ne voit pas les alt ; grep aussi photos.json et les taglines générées (site.ts).
- 2026-11-15 · le-royal legacy (correction) : `node scripts/build-site.mjs sites/le-royal-legacy` a aussi réécrit `dist/le-royal/portfolio/` (et le log montre `sites/le-royal-portfolio`) alors que le portfolio était en cours de correction par un autre agent ; vérifier `git status -- dist/` après chaque build et ne pas committer les dist d'un autre site.
- 2026-11-15 · le-royal awwwards (correction) : scan-brouillon ne voit pas les méta-textes « relevé », « extrait », « agrégateur » ; avant de déclarer 0 libellé, grep élargi de ces mots sur dist/ (une note « Note relevée » a échappé au scan).
- 2026-12-22 · entreprise-generale d04 (révision 1) : un `transition:name` posé dans le balisage sur chaque ligne d'une liste fait morpher (ou fondre à part) ces éléments à TOUTE navigation, même vers une page sans pendant (jury : « registre à demi effacé, bandeau de photo coupé » en allant vers Services). Poser les noms à la demande : `data-vt` dans le balisage, nom posé en `astro:before-preparation` sur les seuls éléments du lien cliqué (`e.sourceElement.closest('a')`), puis en `astro:before-swap` sur les éléments de `e.newDocument` qui portent un nom posé au départ. Et une règle `li:nth-child(n + k) .x { clip-path… }` l'emporte sur `.ligne:hover .x` (spécificité) : répéter `li` dans la règle d'ouverture.
- 2026-12-22 · portfolio-revision d02 : rogner les bords blancs d'une photo par ligne ENTIÈRE claire (moyenne de luminance ≥ 238 par colonne/ligne depuis le bord) ; le critère « min des canaux ≥ 238 sur 97 % des pixels » ne retirait que 14 px sur une bande de 75 px (transformation-01/03). Une bande pleine largeur posée par-dessus une colonne sticky (z-index) vide la colonne pendant son passage : la garder dans la colonne des réponses.
- 2026-12-22 portfolio-revision (d01) : les photos client de l'entreprise générale portent un logo-filigrane vert (« DE », téléphone) en bas à droite, parfois sur une bande blanche ; une planche des coins bas-droits de toutes les photos les repère en une lecture, puis PIL : rognage des bandes blanches (moyenne > 238), recadrage au-dessus du logo détecté par seuil vert (G > 150, G−R > 35, G−B > 70), dimensions recalculées dans site.ts.
- 2026-12-22 · portfolio-revision (d06) : la ligne « Travaux » plus haute que les autres venait d'un curseur ::after en inline-block d'opacité 0 qui prend sa place et fait passer la valeur à la ligne ; un curseur invisible doit être en display: none, pas seulement transparent.
- 2026-12-22 · d10 portfolio-revision : un loader piloté en JS (attente des polices et images, plafond 2,6 s) mesurait 4,9 à 6,9 s sur téléphone lent (JS chargé tard) ; le passer en animation CSS courte (≤ 1 s après premier rendu), accueil seulement et une fois par session (classe posée par un script inline du head avant le premier rendu), `runLoader` n'attendant que `getAnimations()` : 5,8 s devient 2,2 s (le reste est réseau avant premier rendu).
- 2026-12-22 portfolio-revision (d03) : une grille « trouée » par une photo portrait malgré `aspect-ratio: 4/3` vient de `min-height: auto` des boîtes à ratio (le contenu impose sa hauteur, `overflow: clip` n'y change rien) : `min-height: 0` + image en `position: absolute; inset: 0`. Le LCP mobile se mesure au DPR 2 : une variante 640 px ne suffit pas (le navigateur prend 1600), générer aussi 960 px.
- 2026-12-22 · d11 portfolio-revision : un logo client posé à cheval sur la photo et sa bande blanche masque la bande à la détection par rangées (rangées < 97 % blanches) ; retirer d'abord le logo, puis refaire une passe de rognage des bandes, et recalculer les cadres en % à chaque passe.
- 2026-12-22 portfolio-revision (d09) : la règle de rythme `.entete > div > * + *` du socle entreprise générale décale le 2e bouton d'une rangée `.actions` (11 px) et tout groupe flex ajouté dans l'entête (filtres) : remettre `margin-top: 0` aux enfants des rangées flex. Logo vert des photos client : recadrer 5 % au-dessus du premier pixel vert (le cadre clair du logo dépasse) et ne pas appliquer la détection aux séries avec herbe (annexe).
- 22/12/2026 · entreprise-generale d08 (révision) : porter une signature aux pages intérieures sans 9 pins GSAP = piste native `overflow-x` + `scroll-snap` (composant partagé) ; les `img loading=lazy` hors du cadre d'un rail horizontal ne se chargent pas, d'où 2,3 Mo → 0,3 Mo d'images ; une figcaption identique à l'alt donne axe `image-redundant-alt` : alt vide dans ce cas.
- 2026-12-22 portfolio-revision (d13) : dans une grille à rangs `minmax(H, auto)`, une `<img>` en flux (height: 100 %) impose sa hauteur intrinsèque au rang (710 px au lieu de 230) : mettre les images des cellules en `position: absolute; inset: 0`. Mesurer aussi la hauteur de page mobile avant et après une correction de mise en page : une grille appareillée peut ajouter des rangs de remplissage (+ 760 px sur l'accueil d13 avant la règle du linteau).
- 2026-12-22 portfolio-revision (d15) : morphing « couverture -> hero d'article » avec les View Transitions d'Astro sans `transition:name` (une page porte plusieurs couvertures du même numéro : un nom statique en double fait échouer la VT) : poser `style.viewTransitionName` sur la photo cliquée dans `astro:before-preparation` (avant la capture de l'ancienne page), puis sur le hero de la nouvelle page dans `astro:after-swap` (encore dans le callback de la VT), retirer les noms à `astro:page-load` ; ne rien nommer en reduced motion. Les captures `d-90` du jury cliquent la navigation : une signature portée par les couvertures ne s'y voit pas, la prouver par un script Playwright qui clique la couverture et capture à ~380 ms.
- 2026-12-22 portfolio-revision (d04) : la leçon d12 (logo vert en bas à droite) n'avait été appliquée qu'à une photo ; un contrôle automatique sur TOUTES les photos du gabarit (part de pixels verts g>150, g>r+40, g>b+60 dans le quart bas droit > 1 %) en a trouvé 5 autres, et le profil des colonnes/rangées blanches (> 245) a révélé 3 photos en letterbox. Rogner, refaire les variantes et `dimensions`, puis relancer le contrôle (0 attendu).
- (22/12, d12 rév. 2) Corriger un vide de colonne en raccourcissant l'autre colonne (formulaire découpé en pas) peut
  inverser le vide : mesurer les deux hauteurs (`getBoundingClientRect`) après chaque correction de composition, pas
  seulement la cible. Formulaire en pas : `form.noValidate = true` + `reportValidity()` par pas, sinon un champ requis
  masqué bloque l'envoi sans événement `submit`.
- 2026-12-22 portfolio-revision (d10) : un `<link rel="preload" as="image" href="x-s.webp">` sans `imagesrcset`/`imagesizes` à côté d'une `<img srcset>` fait charger deux fichiers sur téléphone dès qu'on ajoute une variante plus petite ; passer au préchargement la paire (ou l'image) entière et générer le même srcset que le composant. Pour retirer un loader sur petit écran sans que `shoot.mjs` le compte (`hadLoader` lit `#loader` au DOMContentLoaded), supprimer le nœud par un script inline juste après lui, pas seulement le masquer.
- (22/12/2026, d02 révision 2) Les réviseurs lancés en parallèle partagent le même dossier scratchpad : un script
  `cap.mjs` et un port de `serve.mjs` génériques ont été écrasés / tués par un autre réviseur en cours de passe. Mettre
  ses scripts et captures dans un sous-dossier propre au gabarit (`scratchpad/<id>rev<p>/`) et prendre un port
  dérivé de l'id. Le `keyboard.stuck` de `shoot.mjs` après 12 arrêts est souvent la limite `--tabs 12` : vérifier par
  un parcours Tab de 40 arrêts avant de corriger.
- **Pseudo-élément agrandi réutilisé sur un élément pleine largeur (d11, révision 2, 22/12/2026).** Le repère à
  poignées des CTA (`::before/::after`, `transform: scale(1.12)` au repos, opacité 0) réutilisé sur les champs du
  formulaire a créé 16 px de débordement horizontal au téléphone : un élément invisible mais transformé compte dans le
  défilement. Après toute correction qui pose un pseudo-élément ou une étiquette hors de sa boîte, mesurer
  `document.documentElement.scrollWidth - innerWidth` à 360 et 390 px sur la page touchée.
- 2026-12-22 portfolio-revision (d01) : une image LCP enveloppée dans un `data-reveal="clip"` n'est comptée qu'à sa révélation par le JS : un srcset seul laissait 2,56 s, retirer le reveal de la carte critique a donné 1,2 s ; avant d'alléger une image LCP, vérifier si un reveal (clip, opacité) la masque au premier rendu.
- 2026-12-22 portfolio-revision (d03) : une photo « floue et pixelisée » au jury n'était pas une source basse
  définition mais un `sizes="33vw"` posé sur une case qu'un flex à `flex-grow: 1` étirait seule sur toute la largeur : le
  navigateur servait la variante 640 à 1 408 px. Avant de remplacer une photo jugée floue, mesurer `img.currentSrc` et la
  largeur rendue ; faire suivre `sizes` au nombre réel de cases de la rangée.
- 2026-12-22 revision (d05) : `shoot.mjs` classe `masked` une image-lien recouverte au point de survol (pin, cordeau) même quand elle répond ; prouver la réponse par le style calculé (`getComputedStyle(a, '::after').transform` avant/après `hover()`). Une texture SVG `feTurbulence` sur un trait animé coûte ~12 FPS mobile : la capturer une fois (`locator.screenshot({ omitBackground: true })`, DPR 2) en webp lossless et la poser en `background` répété. Ne jamais rebuild pendant un shoot de fond.
- 2026-12-22 revision (d15) : un nom de revue « sur toute la largeur » se règle par mesure, pas à l'œil : `font-size: calc(min(<max grille>, 100vw - 2 * gutter) / R)` avec `R` = largeur du texte / taille de police, lue par `Range.getBoundingClientRect()` sur un premier build (Boska « Maison par maison » : R ≈ 7,1) ; vérifier aussi à 390 px. Une règle à modificateur (`.une--couverture .une__photo`) bat la règle mobile non modifiée de même propriété : la reprendre dans la media query.
- 2026-12-22 revision (d11) : le socle pose `overflow-x: clip` sur html/body, donc `documentElement.scrollWidth` reste égal à la fenêtre même quand un titre déborde (« 0 débordement » annoncé en révision 2, démenti au jury 3). Mesurer chaque h1/h2 : `Range` sur ses nœuds texte (pas sur les enfants, un cadre absolu fausse la mesure) comparé à sa boîte, sur toutes les pages. Plafond de taille sans casser le design : `.contenu { container-type: inline-size }` puis `font-size: min(<clamp>, 100cqi / (signes du mot le plus long × chasse))`.
- 2026-12-22 revision (d13) : donner un point focal à une grille modulaire (mur de briques, mosaïque) sans casser son appareil : une pièce en double hauteur (`grid-row: span 2`) n'est sûre qu'en pleine largeur, ou en tête d'un rang plein, le rang suivant réduisant sa capacité de la largeur prise (l'auto-placement CSS le pose seul à côté) ; la calculer dans la fonction d'appareil, pas en CSS seul. Titres Bodoni à `line-height` < 0,9 : le jambage (p, q) passe sous le texte suivant, ajouter `padding-bottom: 0.14em`. Un numéro de téléphone en `nowrap` dans une colonne texte + photo se coupe au téléphone : retirer la photo sous 768 px.
- (22/12, d12 révision finale) Avant de nommer une nouvelle classe, `grep -n "\.<nom>\b" src/styles/*.css` : `.pastille`
  existait déjà (compteur de l'en-tête, fond encre) et a peint un carré sombre sous chaque pastille de la coupe. Et
  `scripts/planche.py` prend la SORTIE en premier argument : l'oublier écrase la première capture.
- (23/12/2026, avocats-d07) Un réglage de mise en page qui ne vaut qu'avec JS (masque, alignement, boutons posés sur la signature) s'écrit sous `:where(.js)` + media query, pas sur une classe ajoutée par le script (`.est-tournante`) : sinon décalage au chargement (CLS). Poser des boutons sur une zone de phrases les masque : vérifier à la capture.
- 2026-12-23 portfolio-revision (avocats-d06, révision 1) : `skipLinkFirst: false` de shoot.mjs est un faux négatif sur un site français : le test lit `/skip|#main|#content/` dans le libellé (« Aller au contenu » échoue). Avant de corriger, lire `keyboard.stops[0]` dans report.json. Dupliqué « sentence repeated » : chercher aussi FAQ × liste de mémos, pas seulement la source citée par le jury.
- (23/12/2026, avocats-d11, révision 1) Le scratchpad est partagé par tous les gabarits (des milliers de fichiers) : ne jamais `ls` sa racine ; écrire et lire dans un sous-dossier propre (`<scratch>/rev-<id>-<p>/`). Titre rogné dans une colonne de grille : rendre la grille conteneur (`container-type: inline-size`) et borner le corps en `min(token, Ncqi)` plutôt que réduire le token global ; formulaire qui déborde en mobile : `minmax(0,1fr)` sur la grille, `min-width: 0` sur ses enfants et champs à `width: 100%`.
- (23/12/2026, avocats-d02 rév. 1) Extraits scrapés finis par « : » (la liste qui suivait est perdue) : `grep -n ':",$' src/data/site.ts` sur tous les champs affichés, pas seulement ceux cités par le jury (6 trouvés pour 1 cité). Arche ou sujet de signature sans personne désignée : un mapping de portraits par page (`d02.portraits`) plutôt qu'un monogramme.
- (23/12/2026, avocats-d14 rév. 1) Raccord courbe en pseudo-élément qui déborde de son parent vers le haut (fourche mobile) : une animation `clip-path: inset(0 …)` sur le parent le coupe à la fin ; étendre l'inset (`inset(-200px 0 -20px 0)`) dans les deux images clés. Marche entre deux tracés SVG de largeurs différentes : la pièce d'évasement doit atteindre la largeur finale AVANT le départ du tracé suivant (bout droit), sinon le coin dépasse.
- 2027-01-01 identifier-rectifier (test approche 7) : le parcours visiteur ne signale pas un texte d'en-tête coupé par `text-overflow: ellipsis` (horloge à 834 px) : comparer scrollWidth et clientWidth sur tablette.
- 2027-01-01 correction (partage raw-skills) : sans les hooks (journal-lecture.py), `marqueur.sh` refuse même planches lues ; ne pas écrire le journal à la main, le signaler dans le compte rendu.
- 01/01/2027 : un regroupement d'horaires « lundi à samedi » calculé sur le rang dans la liste (et non dans la semaine) réintroduit des jours non sourcés ; vérifier le pied après tout retrait de jours.
