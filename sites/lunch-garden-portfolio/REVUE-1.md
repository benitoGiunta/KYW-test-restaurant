# Revue portfolio · Lunch Garden (Jambes) · passe 1
Verdict : A_CORRIGER
(0 F0, 1 F1, 6 F2, 6 F3. Build OK (QA-revue1, 7 pages, dist 12:17 postérieur à src 12:11, captures 12:22 : réutilisés), 0 erreur console, 0 requête en échec, 0 lien mort, 0 débordement, 0 contraste en défaut, mention + logo KYW + noindex sur les 7 pages. Un seul fait faux bloque la publication : l'état d'ouverture ignore les jours de fête.)

Lecture en une ligne de l'idée du site (avant DESIGN.md) : une brasserie familiale rendue en « table dressée » : crème, vert sapin et corail, pictos au trait qui flottent, photos en tirages à cadre blanc posés de travers, carte-menu en fiche, pilule de navigation fixe en bas sur mobile.

Scores /10
- Design 8 : palette tenue (crème / vert #0a4a3a / corail), serif Zodiak + sans Satoshi, hero lisible à 1440 et 390 (d-01-hero, m-01-hero) ; ni dégradé violet ni glassmorphism ; léger point faible, aucun plat ou visage dans le premier écran desktop (que des pictos).
- Usabilité 7 : horaires, adresse, téléphone, carte à un clic, CTA « Venir » partout ; mais la nav mobile coupe « Groupes » et n'offre pas « Venir » (F2-5).
- Créativité 8 : tirages à attraper (« La grande tablée »), pictos animés, transition corail entre pages (d-90-transition-b) ; idée cohérente avec le sujet.
- Contenu 6 : 0 donnée inventée non marquée côté prix et plats (tous les prix du site correspondent à donnees.json : 6,99 / 9,99 / 9,99 / +3 +6 / 3,50 / 18,99, 0 écart) ; mais un statut d'ouverture faux (F1-1), une contradiction « jours fériés compris » (F2-1), une phrase d'histoire inventée (F2-2) et des avis d'exemple à 5 étoiles (F2-3).
- Technique 8 : 0 console, 0 requête en échec, CLS 0,007 / 0,005, scrollWidth = fenêtre à 390 et 1440 sur 7 pages, axe 0 critique/sérieux (seulement `region` moderate), contraste canvas sur 156 nœuds texte : 0 sous le seuil ; LCP mobile accueil 2,65 s (F2-7).

## Findings

### F1 (majeur)
**F1-1 · Statut d'ouverture faux les jours de fête** · `src/components/Marquee.astro:2-5` (ne reçoit que `site.horaires`, jamais `site.fetes` de `site.ts:65`).
Preuve : `page.clock.install` (fuseau Europe/Brussels) sur la page d'accueil : 25/12/2026 12:00 affiche « OUVERT, ARRIVÉE JUSQU'À 21:30 » alors que `donnees.json` > `horaires_feestdagen` et la page /venir/ disent « 25 décembre : fermé » ; 24/12 16:00 et 31/12 15:00 affichent « OUVERT… 21:30 » alors que la fermeture est à 15h30 ; 01/01/2027 10:00 affiche « OUVERT » alors que l'ouverture est à 11h. Nous sommes le 18/12 : l'erreur sera visible dans une semaine.
Correction : passer au Marquee une table d'exceptions datées (24/12 et 31/12 8h30-15h30, 25/12 fermé, 01/01 11h-20h, sans année en dur : jour et mois) prioritaire sur le jour de semaine ; ou, à défaut, retirer le calcul « Ouvert / Fermé » et garder la phrase statique. Retester sous horloge les quatre dates ci-dessus.

### F2 (mineur, à corriger)
**F2-1 · « Ouvert 7 jours sur 7 … jours fériés compris » contredit les jours de fête affichés** · `src/data/site.ts:137` (rendu sur l'accueil « Sept jours sur sept, à votre table » et sur /histoire/), bandeau « OUVERT 7 JOURS SUR 7 » (toutes pages) face à « 25 décembre : fermé » sur /venir/ et l'accueil.
Correction : « chaque jour de 8h30 à 21h30, dimanches compris (horaires réduits ou fermeture certains jours de fête, voir plus bas) » ; bandeau : « Ouvert tous les jours, 8h30 à 21h30 ».

**F2-2 · Phrase d'histoire inventée et dates présentées comme certaines** · `src/data/site.ts:136` « Depuis, le principe n'a pas bougé : de bons plats de chez nous, à prix doux, pour tout le monde. » ; 1966 et 1993 affichés sans réserve (« Une maison belge depuis 1966 », /histoire/).
Preuve : `dossier.md` l. 19 « Wikipédia FR via recherche, à confirmer » ; rien dans le dossier sur la continuité du « principe » (et le dossier signale faillite puis reprise 2025). Chapeau déduit = invention.
Correction : supprimer la phrase « Depuis, le principe… » ; ajouter « (source : Wikipédia, à confirmer) » ou la pastille « illustratif » aux deux dates.

**F2-3 · Avis d'exemple à cinq étoiles** · `src/pages/index.astro:121-133`, `src/data/site.ts:235`.
Trois citations à 5 étoiles (« Les enfants ont leur menu, nous notre rumsteak… ») étiquetées « Exemple d'avis », alors que le seul repère réel est TripAdvisor 2,9/5 (dossier l. 35). Le marquage existe (pas d'invention cachée) mais des étoiles pleines sur un texte fictif se lisent comme un score.
Correction : retirer les étoiles des citations d'exemple, ou remplacer la section par les valeurs de la maison ; garder l'étiquette.

**F2-4 · Noms de formules en néerlandais sans glose pour un public namurois** · `/carte/`, accueil : « Dinsdag Deal », « Voordeelmenu », « Kids Avonden », « Verwenontbijt avec bulles », « Pannenkoeken » (la description seule traduit parfois).
Le dossier précise que le site client est en néerlandais ; la maquette est en français pour Jambes. Garder le nom de marque mais ajouter la glose en titre : « Dinsdag Deal (le deal du mardi) », « Voordeelmenu (formule menu) », « Kids Avonden (soirées kids) ».

**F2-5 · Nav mobile fixe : « Groupes » coupé, « Venir » absente** · preuve m-01-hero à m-06-scroll (« Grou ») ; mesure à 390 px : nav `overflow-x: auto`, scrollWidth 402 pour 362 de large, liens Accueil 19-91 … Groupes 330-411 (sortie de fenêtre de 21 px), `Venir` n'existe pas dans la pilule (seulement le bouton d'en-tête). Aucun indice de défilement.
Correction : réduire les marges/typo pour tenir 5 liens dans 362 px (ou fenêtre à 6 entrées avec défilement et fondu de bord), et faire défiler vers le lien actif.

**F2-6 · axe : `region` (moderate) + `aria-prohibited-attr` à vérifier sur toutes les pages** · `src/components/Marquee.astro:7` : `<div class="marquee" aria-label="État du restaurant">` sans rôle ni landmark parent. Preuve : axe-core complet 7 pages × 1440/390, 14 violations `region`, toutes ce nœud ; le QA (axe seul à 1440 sur 3 pages) ne les signale pas.
Correction : `role="status"` (ou `role="region"`) avec `aria-label`, ou retirer l'`aria-label` et placer le bandeau dans le `header`.

**F2-7 · LCP mobile de l'accueil à 2 648 ms** (QA-revue1, > 2,5 s) ; loader mesuré 2,3 s à 1440 px (sous 2,6 s mais proche). Correction : raccourcir le loader en mobile et préchauffer la police du h1 / vérifier que le LCP n'est pas attendu par le loader (mesure CDP CPU ×4 + 4G à refaire en deux passes après correction).

### F3 (finition)
- F3-1 Légendes de tirages affirmées sans réserve : « Scampi diabolique » et « Vol-au-vent » (`photos/index.json` : « légende à confirmer » / « à confirmer »), « Moules frites » (sujet : « plat, moules » seulement). `site.ts:219-225`. Passer en légende neutre (« Un plat de moules ») ou noter « illustratif ».
- F3-2 Apostrophes mélangées : 9 droites et 8 courbes sur l'accueil (« c'est là qu'on se retrouve », « Exemple d'avis », « L'équipe ») ; unifier en U+2019.
- F3-3 « accès pmr » en minuscules sur /venir/ (PMR ailleurs). Majuscules à rétablir.
- F3-4 `info@lunchgarden.be` sur /venir/ est le contact général de la chaîne (dossier l. 30), présenté comme « E-mail » du restaurant de Jambes : ajouter « (contact général de la chaîne) ».
- F3-5 « Kids Menu » (6,99 €) apparaît trois fois sur /carte/ (section Kids, « Les deals », puis la page /kids/) : fusionner ou renvoyer vers /kids/.
- F3-6 Le premier écran desktop n'a aucune photo (que des pictos) ; les tirages commencent après la 2e section. Une photo de plat dans le hero (ou un tirage qui dépasse) rendrait l'idée « on se retrouve à table » plus immédiate.

## Faux positifs du QA-revue1 (à ne pas corriger)
- « 404 : color-contrast serious, cible 128×20, focus sort de la page » : la capture « 404 » est la réponse brute de `serve.mjs`. La vraie `404.html` (« Cette table n'existe pas », h1, lang fr, noindex, nav, pied KYW) : 0 violation sérieuse, 0 débordement, contraste OK (axe + canvas).
- « pas de robots.txt / pas de sitemap » : `dist/lunch-garden/portfolio/robots.txt` (`Disallow: /`), `sitemap-0.xml`, `sitemap-index.xml` existent.
- « sentence repeated 2x » (horaires du jour) : bandeau marquee dupliqué pour la boucle ; pas un doublon de contenu.
- `skipLinkFirst: false` : Tab donne « Aller au contenu » en premier arrêt (vérifié).
- Aucune erreur de lien : 7 pages internes + 404 en 200, liens externes = URL du dossier (facebook.com/lunchgarden.be, instagram.com/lunch.garden, LinkedIn, YouTube, lunchgarden.be/nl/groepen, tel +32 490 47 59 25).

## Ce qui est bien (à ne pas casser)
1. Les données dures sont exactes : adresse, téléphone, horaires 8h30-21h30 × 7, jours de fête, 6 prix de formules et conditions (≤ 12 ans, < 28 ans, mardi dès 17h, mercredi et dimanche dès 17h, tranche de 15 €), équipements ; la carte marque honnêtement « les prix des plats ne sont pas publiés ».
2. Technique propre : 0 console, CLS < 0,01, reduced-motion sans texte masqué (0 élément sous 0,3 d'opacité après défilement), JSON-LD `Restaurant` avec adresse, géo et horaires, Tab ordonné, contrastes tous conformes (0 sur 156 nœuds).
3. Direction artistique cohérente avec le lieu (tirages, pictos au trait, transition corail) ; ton chaleureux au vouvoiement, sans tiret cadratin ni filler flagrant ; pied de page KYW unique avec la mention exigée.

## Limites de cette passe
Captures lues : planches accueil, carte et 404 brute (QA) + 3 images pleines résolution (d-01, d-02, m-01). Les pages /histoire/, /kids/, /groupes/, /venir/ n'ont pas été vues en capture (QA ne les couvrait pas) : texte extrait du `dist/` et confronté au dossier, mesures axe, débordement, contraste, liens à 1440 et 390 px sur les 7 pages. DESIGN.md non lu (avis formé avant). Scripts : `scripts/q.sh` journaux `.logs/relecteur-mesure.log`, `relecteur-cible.log`, `relecteur-cible2.log`.
