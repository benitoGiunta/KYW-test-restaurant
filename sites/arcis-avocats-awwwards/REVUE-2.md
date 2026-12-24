# Revue awwwards · Arcis Avocats · passe 2

Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 9 F3)

Lecture en une ligne de l'idée du site : deux avocates « au pied de la citadelle », les matières posées en pierres et éclairées selon l'avocate choisie.

Scores /10 :
- Design 7 : pierres, filets et deux polices tiennent sur les six pages (`p-bureau.png`) ; titre d'accueil sur 2 lignes à 900 px.
- Usabilité 8 : retour arrière restitué, numéros et adresse au premier écran sur accueil, Cabinet, Mentions et 404 ; adresse sous l'écran sur Rendez-vous.
- Créativité 6 : le mur filtrable reste propre à ce cabinet ; les pages intérieures sont sages.
- Contenu 8 : « trois groupes » et les deux chapeaux sont vrais pour les douze matières ; faits rattachés à la source.
- Technique 9 : axe 0 (6 pages à 1440, 390 et 320), 0 erreur console, 0 débordement, 48 liens et ressources internes sans casse, LCP mobile 1,0 s, CLS 0,005.

## Corrections de REVISION-1 (vérifiées)

| id | état | preuve |
|---|---|---|
| F1-1 | tenu | « Douze matières, trois groupes. » ; aucun « assises » dans le texte de `dist/` |
| F2-1 | tenu | clic sur « Droit de la jeunesse » puis retour : 926 → 942 (1440), 1866 → 1824 (390) ; avant puis retour identique ; aucun bloc resté transparent (`retour-390.png`) ; page à ancre : 1652 → 1652 (1440), 1671 → 1619 (390) ; navigation neuve : 0 |
| F2-2 | tenu | nouveaux chapeaux lus sur l'accueil et Matières ; couples avocate / matière : 12 + 12 comparés à `donnees.json`, 0 écart |
| F2-3 | tenu | bas de l'adresse : accueil 590 px à 320x640, 515 à 900x700 ; Cabinet 335, Mentions 383, 404 455 à 320x640 ; aucun débordement |
| F2-4 | tenu | plus aucun lien de site seul sur sa ligne sous 44 px (reste le lien du pied KYW, 24 px, composant partagé) |

## Contrôles de déontologie et de faits

- Contrôle métier relancé : aucune ligne ALERTE, « à juger » ni montant ; les trois liens avocats.be répondent 200 ; code de déontologie lié sur 6 pages ; 0 police tierce.
- Les trois lignes § 9 sont légitimes : titre de spécialiste (droit du travail et de la sécurité sociale, attribué par le Conseil de l'Ordre), « finalité spécialisée » (diplôme), « Expertise » (titre d'un ouvrage).
- Mentions : deux avocates, barreau, deux BCE (conformes à `donnees.json`), adresse, deux `tel:`, deux `mailto:`, Ordre, AVOCATS.BE, code, vie privée.
- Formulaire : mise en garde au-dessus du bouton ; JS coupé, bouton désactivé et aucune requête après Entrée ; bouton actif après navigation client.
- `noindex`, mention KYW et logo présents sur les 6 pages.

## Findings

Aucun F0, F1 ni F2.

### F3

- **R2-1** `rendez-vous.astro`, `matieres.astro` : l'adresse n'est pas au premier écran. Rendez-vous : bas à 871 px à 320x640, 873 à 390x844, 800 à 900x700 ; Matières n'a l'adresse qu'en pied. Les numéros, eux, sont visibles. Attendu : une ligne d'adresse sous les deux numéros de Rendez-vous (ou `<Coords />` sur Matières).
- **R2-2** `site.css:25` : dans `.coords`, au téléphone, « Cabinet » et l'adresse passent sur deux lignes collées aux filets (`top-320-home` montre le même effet sur l'accueil ; `390-mentions-0.png`). Attendu : `padding-block: 0.5rem`.
- **R2-3** (ex F3-1) `index.astro:45` : alt « Portrait de Hélène Preumont » ; écrire « Portrait de Me Hélène Preumont ».
- **R2-4** (ex F3-2) `index.astro:28` : l'alt nomme Me Devies puis Me Preumont, la photo montre l'ordre inverse.
- **R2-5** (ex F3-3) `site.css:124` : à 900 px, le titre « Publications » dépasse sa colonne de 28 px (328 pour 300) et reste à 5 px de la liste.
- **R2-6** (ex F3-4) Accueil, « Les associées » : 0 px entre la boîte du titre et le portrait à 900, 1024 et 1440.
- **R2-7** (ex F3-5) `mentions.astro:23` : « Portraits en robe : Photographe : SophieLex. » ; écrire « Photographe : SophieLex ».
- **R2-8** (ex F3-6) `Base.astro:61` : « Appeler » mène au choix des deux lignes ; « Nous appeler » l'annoncerait mieux.
- **R2-9** (ex F3-7) `Base.astro:22` : JSON-LD `jobTitle: 'Avocat'` pour deux femmes ; « Avocate ».

## Ce qui est bien (à ne pas casser)

1. Le mur filtré par avocate : attributions exactes, les deux matières sans avocate restent honnêtes.
2. Les deux lignes directes en grand sur Rendez-vous et le formulaire qui ne promet aucun envoi.
3. Le retour arrière qui rend la position, sans toucher au départ en haut des navigations neuves.

## Notes de méthode

- Build non relancé : `dist/` est postérieur à `src/` (aucun fichier plus récent) et le QA de la revue 2 l'a construit sans erreur.
- Mesures ciblées sur le serveur local (port 4936, arrêté) ; captures des pages non couvertes par le QA (Cabinet, Mentions, Rendez-vous) dans `.shots-arcis-avocats-awwwards-r2-cible/`.
