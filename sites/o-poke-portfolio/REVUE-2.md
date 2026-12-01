# Revue portfolio · O'Poké · passe 2
Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : une guinguette japonaise de papier, avec des objets au trait (bol, baguettes, gyoza, flacon, citron) que l'on peut déplacer sur des aplats crème, rouge et bleu-vert, une scène de cartes de plats « Sur la table » et une carte lisible, tout tourné vers un seul geste : commander sur Takeaway.com.

Fraîcheur des preuves : `dist/` (23:07) postérieur à tout `src/` et `public/` (`find -newer` vide) ; `QA-revue2.md` et ses planches (23:13) postérieurs au `dist/`, donc réutilisés (3 planches lues : home, o-poke-item, 404). Le QA ne couvre que accueil, carte et une « 404 » qui est la réponse brute de `serve.mjs` : commander, contact et le vrai `404.html` ont été mesurés ici (5 pages x 1440 et 390 px ; axe-core de `node_modules`, règles complètes, à 4 positions de défilement avec 2,3 s de repos ; console, requêtes, débordement, cibles, landmarks, titres, balises) et capturés (accueil 7 vues bureau, 4 vues mobile, commander, contact, 404 ; planches lues).

Hypothèses : l'ETAT.md annonce une phase 3 (contraste `.sauce`, déjà dans le `dist/`) ; REVISION-1 ne traite ni F3-1, F3-2, F3-4 (hors liste ciblée) : ils sont reportés tels quels, sans pénalité. « noindex, nofollow » est conforme au prompt de la variante.

## Vérification des corrections annoncées (REVISION-1)
| Item | Verdict | Preuve |
|---|---|---|
| F1-1 contraste section rouge | Corrigé | fond `#f04a3e`, encre `#1f1a17` : 4,72:1 (calcul) ; axe 0 violation à 390 et 1440 px, 4 positions, 5 pages ; bouton « Commander » sur ce fond lisible (`opoke-rev2-m-2`) |
| F1-2 note de travail | Corrigé | `grep` du texte servi : « dossier » 0, « confirmer » 0 sur les 5 pages ; phrase remplacée par « Le poké bowl existe en deux tailles… Les prix sont sur la carte. » (fait exact) |
| F2-1 page Commander | Corrigé | étape « Venir » avec l'adresse seule, plus d'étiquette doublon, bouton « Téléphone : +32 493 99 85 99 » (`opoke-rev2-c-0`) ; voir F2-2 ci-dessous pour une phrase voisine |
| F2-2 axe | Corrigé | 0 violation (règles complètes) sur 10 cas x 4 positions ; 1 seul `contentinfo` (celui de KYW) ; marquee en `<aside aria-label="Horaires du jour">` |
| F2-3 horaires répétés | Corrigé | le pied ne porte plus que « mercredi à dimanche, midi et soir. Fermé les autres jours. » ; le tableau complet reste une fois par page (accueil « Quand venir », contact) ; le bandeau défilant garde ses deux copies (voulu) |
| F2-4 tarifs « Petit ou grand » | Corrigé | paragraphe sans prix ; reste la scène de cartes (8 prix) puis l'extrait de carte : répétition atténuée, non bloquante |
| F2-5 section Avis | Corrigé | filigrane « Avis » retiré, plus de coupure (`opoke-rev2-h-3`) ; nom « Héloïse » en encre pleine, mais toujours en petit corps |
| Bonus F3-3 légende | Corrigé | « Photo illustrative » seule (`opoke-rev2-h-1`) |

## Scores /10
- Design 7,5 : identité nette (Zodiak, trois aplats, objets au trait), section Avis désormais propre (`opoke-rev2-h-3`) ; retirent : objets du héros posés sur du texte (F2-1), eyebrows, en-tête translucide.
- Usabilité 8 : 0 cible < 24 px, 0 débordement (1440, 1024, 768, 390, 360), CTA Commander partout, barre d'onglets mobile, 0 piège clavier (QA).
- Créativité 7 : cartes à attraper et 404 « Ce bol est vide » ; le reste suit le gabarit.
- Contenu 7,5 : 0 écart de fait (adresse, téléphone, horaires, JSON-LD à 10 créneaux corrects, avis du 7 août 2026), plus de note interne ni de procédure déduite, sauf une phrase (F2-2).
- Technique 9 : build OK, 0 erreur console, 0 requête en échec, 93 liens internes 0 mort, axe 0 violation, LCP mobile 1,06 à 1,11 s (CPU x4, 4G, 2 passes), CLS 0,046 accueil / 0,003 carte et commander, reduced-motion : 0 texte à opacité 0, 1 h1, `lang="fr"`, noindex, mention et un seul logo KYW sur les 5 pages.

## Findings restants (aucun F0, aucun F1)
Gravité : F0 0, F1 0, F2 2, F3 4.

### F2-1 · Objets du héros posés sur du texte (accueil)
- Preuve : `opoke-rev2-h-0.png` (1440 px) : le groupe de tomates recouvre le début de « O'Poké · Marché Saint-Rémy 4 » et la bouteille cache la fin de l'étiquette « exemple » (lue « EXEMPL ») ; `opoke-rev2-m-0.png` (390 px) : le gyoza coupe le bas du bouton « Voir la carte », ce que REVISION (ETAT : « ne recouvre plus… les boutons ») contredit ; même état sur `m-01-hero.png` du QA. Les objets sont déplaçables et ne bloquent pas les clics, mais l'étiquette « exemple » est la mention de donnée illustrative.
- Correction attendue : écarter ces trois objets (tomates, flacon, gyoza) de 40 à 60 px du texte réel (adresse, étiquette, deuxième bouton) dans `data/site.ts` (`x`/`y`) à 1440 et 390 px.

### F2-2 · Phrase déduite sur Commander
- Où : `src/pages/commander.astro`, étape 2 : « Sur la page Takeaway.com d'O'Poké, aux heures d'ouverture : 11:30 à 14:15, 17:30 à 21:15. » Le dossier donne ces horaires pour le restaurant (o-poke.be/contact) ; que la commande en ligne ne soit possible qu'à ces heures n'est pas établi.
- Correction attendue : « Sur la page Takeaway.com d'O'Poké. » (les horaires sont déjà sur la page Contact et dans le bandeau).

### F3 (reportés, finition)
- F3-1 : en-tête translucide, le haut de la carte « Quand venir » passe sous la barre (`opoke-rev2-h-5`).
- F3-2 : eyebrows (« Le poké bowl », « Ils en parlent », « Horaires et adresse », « Erreur 404 ») au-dessus de titres.
- F3-4 : scène « Sur la table » à 1440 px : une rangée de quatre cartes et ~150 px vides sous elles (nettement mieux qu'en passe 1).
- F3-5 : CLS mobile de l'accueil 0,046 (limite 0,05), sources `hero__slogan` et `actions` (bascule de police) : peu de marge.

## Ce qui est bien (à ne pas casser)
1. Le héros et son identité (titre serif, slogan italique rouge, objets au trait, un CTA principal) ; la scène de cartes « Sur la table ».
2. La carte : prix en pastilles, 41 lignes conformes, sauces avec leur piquant, lisible à 390 px.
3. La 404 « Ce bol est vide », le bandeau d'état du jour, le pied sobre (horaires résumés, un seul contentinfo) avec bandeau KYW et mention « Maquette KYW, certaines données sont illustratives ».
