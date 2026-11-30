# RAPPORT : Napoli Jambes, variante awwwards (phase 3, QA)
## Données réelles utilisées
Nom, adresse, téléphone, horaires, 144 références et prix (donnees.json), note 4,5 sur 952 avis et quatre extraits (page /review du site client, Takeaway.com), BCE.
## Placeholders et incertitudes
- Image du hero : image générique Takeaway.com (`placeholder: true`), signalée en légende comme illustrative. Aucune photo propre au client.
- Téléphone 081 30 45 51 : relevé dans les annuaires, absent du site client ; autres numéros contradictoires (0800 15 570, 0488 23 27 81). À confirmer.
- Horaires : ceux du site client ; un annuaire donne 12:00-14:00 / 18:00-22:00, fermé le week-end (contradictoire).
- Prix minimum : la margherita 30 cm est à 11,00 € dans donnees.json alors que le dossier annonce « dès 12,00 € » ; donnees.json fait foi.
- « Moeleux au chocolat » : faute d'origine de la carte, non corrigée. Descriptions : seulement les espaces avant virgule normalisés.
- Mention « Hallal » (titre de la page avis) non reprise, non confirmée. Histoire, équipe, réseaux, e-mail : inconnus, rien d'inventé.
- Avis Google divergents non repris. Zone et frais de livraison inconnus : renvoi à la page de commande.

## QA phase 3 (preuves : .shots/<page>/report.json, .shots/audit.txt, planches lues : accueil desktop et mobile, carte, a-propos, reservation, survols)
**Concept** : Trente ou cinquante, une pizzeria qui se lit par le diamètre (30 ou 50 cm). **Stack** : Astro 5 + GSAP + Lenis, sans OGL (pas de GL : le concept tient en SVG). Base `/napoli-jambes/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/napoli-jambes-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.
**Notation** : QA-build.md de l'agent captures absent (aucune capture existante) : shoot et audit relancés ici (4 pages, 1440 / 390 bridé / réduit / clavier / survols). Pas d'outil Agent : aucun critique jury indépendant, pas de score chiffré. Auto-lecture : design et contenu solides, lecture de l'idée conforme à la Concept Card (30 ou 50 cm, surface x 2,8). Self-score, non indépendant, non chiffré.
### Mesures (4 pages)
audit : 0 FAIL, 12 WARN. LCP mobile 988 à 1936 ms, CLS 0 à 0,003, loaderMs null (pas de loader), settledMs 2305 à 2435, FPS 60 desktop et mobile, axe 0, overflowX false partout, reduced.hiddenText 0 et moving false, console 0, requêtes échouées 0, noVisibleFocus/invisibleFocus/smallTargets/noHoverChange vides, covered 0, contrastNeedsReview 0, idleMotion true (accueil). Page la plus lourde 448 Ko, JS 60 Ko gz, aucune police ttf/otf, aucune image > 500 Ko. Robots noindex partout, sitemap-index présent, 0 tiret cadratin.
### Points non résolus et justifications
- [audit WARN] 11 « sentence repeated » sur la carte : lignes de prix « 30 cm : x € 50 cm : y € » identiques entre pizzas, données réelles, justifié. « no sitemap » : racine de QA, faux positif connu.
- [hover colorOnly] logo « Napoli » et liens de navigation/téléphone ne changent que de couleur ou d'épaisseur de soulignement ; les CTA « Commander » inversent leur remplissage (traitement). Amélioration possible : décalage ou soulignement animé sur le logo.
- [skipLinkFirst false] faux positif : stops[0] = « Aller au contenu ».
- [layout] a-propos : bas du hero vide au desktop ; avis (accueil) : cartes de hauteur inégale. Cosmétique, non corrigé.
- [jury] Pas de scores critique : relancer `/jury` avec un critique neuf. Ce qui ferait monter : vraie photo du client, histoire réelle, logo avec survol riche.
## Placeholders et hypothèses (à remplacer par le client)
Voir la section phase 1 : image du hero générique Takeaway.com (placeholder), téléphone 081 30 45 51 à confirmer, horaires à confirmer, prix et faute « Moeleux » d'origine, histoire/équipe/réseaux/e-mail inconnus. Aucun placeholder lorem, example.com ou TODO détecté.
## Décisions de théâtre
Pas de loader, pas de GL, repos par pointillés qui défilent (idle.ts). Accessoire retiré : aucun nouvel effet à couper, le curseur suiveur avait déjà été écarté en phase 2.
## Leçons structurelles
Voir data/usage/test-3/lecons-proposees/napoli-jambes.md.
