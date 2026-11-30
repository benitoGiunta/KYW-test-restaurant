# Revue awwwards · The Royal Snail (La Table du Royal Snail) · passe 1
Verdict : A_CORRIGER (0 F0, 3 F1, 4 F2, 3 F3)

Lecture en une ligne de l'idée du site (avant DESIGN.md) : un restaurant d'hôtel vu par un hublot de navire, nuit d'encre et bleu piscine, hero typographique « The Royal Snail » avec photo de table dans un cercle à anneau ambré, rideau-iris entre les pages.

Scores /10 (sources : QA-revue1.md, planches home/carte, mesures ciblées de cette passe sur histoire, reservation, 404.html à 1440 et 390 px)
- Design 8 : identité cohérente et mémorable (Gloock + Figtree, hublots, alternance encre / papier / bleu), hero propre à 1440 (d-01-hero) ; l'en-tête mobile abîme la lisibilité (F1-1).
- Usabilité 7 : CTA téléphone / réservation partout, horaires lisibles, 0 cible < 24 px sur 5 pages ; bande horizontale de Histoire inaccessible au clavier (F1-2).
- Créativité 8 : iris d'ouverture des hublots, rideau radial depuis le clic (d-90-transition-a/b/c), reflet ambré ; signature conservée en mobile.
- Contenu 6 : prix et plats conformes à donnees.json (19 plats + 2 menus comparés par script, 0 écart) ; quelques phrases d'ambiance inventées (F1-3).
- Technique 8 : build OK, 0 erreur console, 0 requête en échec, CLS 0, LCP mobile 1,08 s (accueil), 642 Ko max, pas de débordement horizontal (scrollWidth = fenêtre sur 5 pages x 2 largeurs), noindex + mention + logo KYW + lang fr + un h1 sur les 5 pages, JSON-LD Restaurant avec adresse, geo et horaires, skip link présent.

## Findings

F1-1 · F1 · En-tête mobile fixe et transparent : les titres défilent à travers le logo et le bouton « Appeler »
- Preuve : home/m-02-scroll (« passer à table. » traverse « The Royal Snail » et « Appeler »), m-03, m-04 (photo sous « Appeler »), m-05 (« Quand venir. » sur le logo, lettres bleues sur ambré), m-06 ; recadrage 100 % vérifié. Même cause visible à 1440 (d-05, d-06 : titre rogné sous la barre).
- Cause : `.tete` (src/styles/site.css:25) est `position: fixed` sans fond.
- Correction : fond plein ou `backdrop` opaque (couleur de la section sous la barre, ou encre à 92 % avec flou) sous 900 px au moins ; ou masquer l'en-tête au défilement vers le bas. Vérifier à 390 px sur fond clair et sombre.

F1-2 · F1 · Bande de photos de /histoire/ : région défilante non focusable (axe `scrollable-region-focusable`, serious)
- Preuve : mesure axe-core à 390 px sur /histoire/ (1 nœud) ; 0 violation sur les 4 autres pages et à 1440 px.
- Cause : `.histoire__bande` en `overflow-x: auto` sous 900 px (site.css:154).
- Correction : ajouter `tabindex="0"`, `role="region"` et `aria-label="Photos de la maison"` sur la bande, ou passer la bande en colonne sous 900 px.

F1-3 · F1 · T-invente : affirmations absentes du dossier, non marquées illustratives
- `index.astro:55` : « Le restaurant occupe le rez-de-chaussée de The Royal Snail » (étage absent du dossier) et « le soir, on dîne dans la salle aux murs végétaux » (le dossier dit : aucune photo de salle de restaurant certaine ; photo 12 « sans lien direct avec la table » ; « le soir » inventé).
- `site.ts` menus[1].quand : « Midi et soir, par table entière » ; donnees.json dit seulement « Servi par table entière » (le « midi et soir » n'est prouvé nulle part).
- `site.ts` acces : « prévenez-nous de vos convives en réservant » (procédure inventée, cf. leçon commune).
- `carte.astro` : « Le point ambré signale les plats de la maison » : le choix des 5 plats phares est celui du constructeur, pas du client.
- Correction : « Le restaurant se trouve dans l'hôtel The Royal Snail. Les beaux jours, la terrasse en bois ouvre sur la piscine. » ; quand = « Par table entière » ; retirer la phrase de procédure ; légende « Le point ambré signale une sélection » (ou marquer « illustratif »).

F2-1 · F2 · « par personne » collé au prix et écrasé
- Preuve : home/m-02-scroll (« 30 €parpersonne » en petit gris serré), d-02. `.petit` hérite de la police d'affichage, `line-height: 0.9` et `letter-spacing: -0.03em` de `.menu-carte__prix` (site.css:91).
- Correction : `.menu-carte__prix .petit { font-family: var(--f-body); letter-spacing: 0; margin-left: .4em; }`.

F2-2 · F2 · Texte de la mention de page 404 : faux positif du QA à ne pas corriger
- La violation axe color-contrast et la cible 128x20 de QA-revue1 viennent de la réponse brute de serve.mjs. `/royal-snail/awwwards/404.html` réelle : 0 violation axe à 1440 et 390, 0 cible < 24 px, h1 présent (mesure de cette passe). Aucune action.

F2-3 · F2 · Libellé de l'accueil « Dimanche : fermé, à confirmer par téléphone. Horaires d'après les annuaires, à vérifier à la réservation. »
- Honnête mais s'affiche tel quel au visiteur comme doute sur le restaurant ; la mention maquette est déjà là. Reformuler : « Horaires relevés le 30 novembre 2026 ; dimanche à confirmer par téléphone » (comme la carte).

F2-4 · F2 · Phrase d'attaque de /histoire/ générique
- « Un restaurant d'hôtel, une cuisine de chef. » pourrait aller à n'importe quel hôtel-restaurant. Remplacer par un fait du dossier (« Ancien L'Agathopède, cuisine de Carl Gillain, terrasse sur la piscine »).

F3-1 · F3 · `mailto:…?subject=Réservation` non encodé (reservation.astro) : utiliser `Réservation` -> `R%C3%A9servation`.
F3-2 · F3 · Pas de `robots.txt` (WARN audit.mjs) ; le sitemap existe (`sitemap-index.xml`, le WARN sous base est un faux positif connu). Sans effet vu le `noindex, nofollow` voulu.
F3-3 · F3 · Hypothèses du dossier à garder visibles dans RAPPORT.md : adresse n° 23 (le site client affiche aussi 22), téléphone du site client et non de restaurants.json ; acceptables, aucune action.

## Ce qui est bien (à ne pas casser)
1. Le hero (hublot + anneau ambré, grand titre, deux CTA, menu lunch en bas) et la transition-iris entre pages : signature forte, sobre, rapide (LCP mobile 1,08 s, CLS 0).
2. Exactitude des données de la carte et des menus : 19 plats et 2 menus identiques à donnees.json ; typographie propre (U+00A0 avant « € », 0 tiret cadratin, 0 espace manquante avant ponctuation).
3. Hygiène technique et légale : noindex, mention « Maquette KYW… », un seul logo KYW, lang fr, skip link, alt descriptifs fidèles à `sujet` (les personnes ne sont pas nommées), 404 conçue, 0 débordement à 390 px.

Méthode : captures et audit de QA-revue1.md réutilisés (dist 21:44 antérieur au QA 21:49) ; mesures complémentaires de cette passe sur histoire, reservation, 404.html (axe-core, scrollWidth, cibles, console, requêtes) et lecture des planches accueil et carte, recadrages mobile. Non vus : reduced-motion de histoire/reservation, hover de ces pages.
