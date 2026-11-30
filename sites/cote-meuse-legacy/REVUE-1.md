# Revue legacy · Côté Meuse · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un site de brasserie sur l'eau, crème et brun, hero photo du quai, titres en questions (« Qu'est-ce qu'on y mange ? », « On peut venir à combien ? »), réservation par téléphone mise en avant ; sobre, honnête, sans effet.

Scores /10 :
- Design 7 : hero plein cadre lisible (d-01-hero.png), rythme crème/brun cohérent, photos nettes ; peu de personnalité au-delà du hero, blocs de clôture identiques partout.
- Usabilité 7 : skip link en premier Tab, menu mobile fonctionnel (burger, Esc), focus visible 2 px, 0 cible < 24 px ; mais saisie de l'heure bloquée sur clavier iOS (F2-3).
- Créativité 6 : le gabarit « questions + filet doré » est une idée, la page réveillon et les listes restent standard.
- Contenu 7 : faits conformes à donnees.json, hypothèses signalées (« Heures d'ouverture à confirmer ») ; un décompte de services faux (F1-1) et des intitulés de plats non prouvés (F2-1).
- Technique 9 : 8 pages x 1440/390/360 px : 0 violation axe, 0 débordement, 0 erreur console, 0 requête en échec, 0 lien mort, 1 h1, noindex, mention et 1 logo KYW sur chaque page ; LCP mobile 784 ms et CLS 0,002 sous CPU x4 + 4G.

Méthode : QA-revue1.md + planche de l'accueil lus ; mesures maison sur les 8 pages (axe-core complet, débordement, cibles, liens, JSON-LD, balises), clavier, menu mobile, formulaires, reduced-motion, hover, LCP/CLS throttlés ; texte du dist extrait et confronté à donnees.json, dossier.md et site-actuel/pages/groupeevent ; captures d'élément de réveillon et réservations à 390 px. Le QA ne couvre que 3 pages sur 8 et sa « 404 » est la réponse brute du serveur : /404.html mesurée à part (0 violation axe, le contraste noté par le QA est corrigé dans le dist). `skipLinkFirst: false` du QA est un faux positif connu (Tab 1 = « Aller au contenu »).

## Findings
- **F1-1 · Faux · réveillon.** « Quatre services, 68 € par personne » (reveillon.astro, description et lead) est suivi de **cinq lignes numérotées 1 à 5** (Mises en bouche, Entrée, Pâtes, Plat, Dessert ; `src/data/site.ts:49-53`). Preuve : texte extrait de `/reveillon/`, capture cm-p1-planche-mob.png (colonne de gauche). Correction : ne plus numéroter (ou numéroter 1 à 4 en présentant les mises en bouche comme préambule non compté) ; ne jamais afficher un décompte qui contredit les lignes.
- **F2-1 · T-invente · intitulés des plats du réveillon.** « Entrée », « Pâtes », « Plat » (`site.ts:50-53`) n'existent pas dans donnees.json, qui donne seulement la suite des plats ; « Pâtes » pour des ravioles de homard est un libellé déduit. Correction : intitulés neutres (le plat en titre, sa description dessous) ou marquer illustratif.
- **F2-2 · Bouton trompeur.** « Le menu traiteur des fêtes » (`reveillon.astro:22`) mène à `/groupe-event-traiteur/`, qui ne contient qu'une phrase (« Un menu traiteur des fêtes existe… »), aucun menu. Correction : « Traiteur et groupes » ou retirer le bouton.
- **F2-3 · Formulaire, heure.** `reservations.astro:19` : `inputmode="numeric"` sur un champ « 19:30 » avec motif `HH:MM` ; le pavé numérique d'iOS n'a pas de « : », la saisie conforme est impossible (comportement connu, non testé sur appareil réel). Correction : `inputmode` retiré (clavier texte) ou `type="time"`, ou liste d'heures.
- **F2-4 · Répétitions.** Le bloc « Pour finir / On vous attend à quai. / Réservez par téléphone, ou écrivez-nous : le chef et la salle s'occupent du reste. » est identique sur les 8 pages ; « le chef et la salle s'occupent du reste » est du remplissage. Sur `/reservations/`, « Les jours d'ouverture sont en bas de page » apparaît deux fois (chapeau + aide de la date). Correction : une formulation propre à chaque page (ou bloc réduit au téléphone et à l'adresse), une seule occurrence de la phrase.
- **F3-1 · JSON-LD sans horaires** sur les 8 pages (`ld+json` : adresse et téléphone, pas d'`openingHoursSpecification`) ; le prompt § C les attend. Les heures sont inconnues : poser les jours (jeudi, vendredi, samedi, dimanche) ou l'assumer dans ETAT.md.
- **F3-2 · Résidu d'outil en production.** `Base.astro:48` embarque `window.hallmarkSlots` (+ 2 `data-slot`) ; à retirer du build final.
- **F3-3 · Slop léger.** Chiffres décoratifs 1 à 4 devant chaque question de l'accueil, et un surtitre devant chaque h1/h2 (« Pour finir », « Réservations », « Traiteur et privatisation », « Terrasse 2026 et intérieur »). À réduire.
- **F3-4 · Inférence.** `carte.astro` : « la version d'hiver n'est pas publiée » affirme l'existence d'une version d'hiver que le dossier ne documente pas (il dit seulement que la carte d'été est encore en ligne). Reformuler.
- **F3-5 · Réveillon, photo.** La photo de feux d'artifice (09) porte logo et « www.cotemeuse.com » incrustés et, placée sous le menu, laisse croire à un feu d'artifice le 31/12, ce que le dossier ne dit pas. Légende neutre ou autre photo.
- **F3-6 · Technique mineure.** Polices Google Fonts (CDN tiers, sans préchargement) ; 38 WARN d'audit (ttf/otf, poids de polices) ; `og:image` en `.webp` (mal lu par plusieurs réseaux) ; bouton burger sans `aria-expanded` (popover natif, axe ne s'en plaint pas).

## Ce qui est bien (à ne pas casser)
- Hero : photo du quai, titre « Côté Meuse » en serif, deux CTA ; lisible à 1440, 390 et 360 px (d-01-hero.png, m-01-hero.png), aucun texte posé sur une zone claire.
- Honnêteté des données : formulaires qui disent « Rien n'a été envoyé », heures marquées « à confirmer », avis et notes absents, adresse du traiteur distincte de celle du restaurant, texte de la page Groupes fidèle au site d'origine (24 personnes, 44+, 100 à 150).
- Robustesse : skip link, focus visible, burger qui s'ouvre et se ferme à Esc, reduced-motion sans contenu caché, 0 violation axe sur 24 combinaisons page x largeur.
