# ANTISLOP — Le D'Arville, variante portfolio (copie `-as-`)

antislop active: during (session override). Skills appliquées : antislop 4.1.4 (cœur + ui, copywriting, human, layoutmobile), frontend-design (anthropics/skills c82f95b), avoid-ai-writing-fr 1.0.0 (jurigis 1dac06d).

Design Read : site vitrine d'un restaurant gastronomique de patrimoine pour une clientèle régionale et d'affaires, langage « Velours » (sapin, cuivre, Boska), dial ENERGY 2 / RHYTHM 2 / MOTION 2 (voir `DESIGN.md`).

Impeccable 4.13.20 : 33 signalements avant (25 quality, 8 slop), 0 après.

## Changements
- Surtitres en capitales espacées au-dessus des h1 et des h2 supprimés (8 pages). Sous-titres en Boska italique sous le titre ; titres de chapitre réécrits en phrase (« 2 hôtes, Estelle et Olivier »).
- `.petite-cap` : plus de capitales espacées ; Boska casse de phrase 20 px. Capitales gardées pour le nom, les titres de page, la nav et les boutons (espacement réduit de 0,16 à 0,1 em).
- Boutons : remplissage par ombre intérieure (même geste de rideau), le texte passe en vert profond. Plus d'ivoire sur cuivre (2,2:1). Bouton « Réserver » courant : fond cuivre réel.
- Filigrane des pages intérieures : chiffre en contour cuivre (avant : #a07a56 sur sapin, 3,3:1).
- Marges intérieures sur les sections à fond (pied, citation, récit, contact) ; pied à colonne « maison » double.
- Interlignage 1,3 sur les titres en phrase ; catégories de la carte à `--t-l` (hiérarchie).
- Mouvement : fondus en cascade (carte, menus, galerie, récit), bouton aimanté et curseur « Voir » sur des photos non cliquables retirés ; onglets sans rotation automatique de 6 s ; photos d'onglet révélées en rideau (plus d'images à opacité 0).
- Section « Ce qui compte » (trois pastilles, doublon du récit) retirée de /histoire/ ; le bouton Réserver passe sous le récit.
- Textes réécrits (14) : CTA « Découvrir la maison » → « Voir les deux menus », « Les formules » → « Les menus et leurs prix », « Séminaires, traiteur, cadeau » → « Organiser un séminaire ou offrir un repas », intro des onglets, récit (4 paragraphes), Barabas, 404, généralisation corrigée (« Les desserts se terminent à la minute » → « La dame blanche est tournée à la minute », seul dessert concerné d'après la carte).

## Delivery Gate (rapport complet)

### Bloc 1 : Hard Gate
- R-02 PASS : `grep —` sur les 8 pages construites : 0.
- R-03 PASS : 390×844 et 1440×900, 8 pages : `scrollWidth - innerWidth = 0` partout ; cibles ≥ 44 px (boutons, nav, onglets).
- R-17 PASS : chaque chiffre a sa preuve dans `site.ts` (`preuve`) ; aucun ajouté.
- R-18 PASS : aucun avis ; la citation est un extrait de la carte, signalé comme tel.
- R-23 PASS : aucun asset créé ; logo = initiales en texte (inchangé).
- R-24 PASS : 7 liens internes testés, 0 cassé ; ancres `#main`, `#services` existent.
- R-25 PASS : Impeccable `low-contrast` 0 ; ivoire 11,7:1, orange pâle 6,9:1, cuivre 4,7:1 sur sapin, vert profond sur cuivre ≈ 6:1.
- R-26 PASS : onglets (clic et flèches), menu mobile, liens et boutons ont tous une action ; curseur « Voir » sans action retiré.
- R-27 PASS (N/A) : aucune vue de données chargées ; page 404 existante et testée.
- R-28 PASS (N/A) : pas de FAQ.
- R-32 PASS : flèches gauche/droite sur les onglets, menu mobile fermé par Échap (testé), `:focus-visible` 2 px sur tous les contrôles.
- R-33 PASS : modifications faites dans les sources Astro et CSS, aucun script de patch laissé dans le dépôt.
- R-34 PASS (N/A) : thème unique.
- R-35 PASS : build OK ; clics enregistrés : onglet 2 → aria-selected true et panneau visible ; 7 s plus tard toujours onglet 2 ; flèche droite → onglet 3 ; menu mobile → ouvert, Échap → fermé ; 0 erreur console sur 7 pages × 2 tailles (la seule erreur est le 404 attendu de l'URL de test).
- R-36 PASS : aucune revendication ajoutée.
- R-37 PASS : direction = `DESIGN.md` (repris de `DESIGN-origine.md`).
- R-38 PASS : placeholders existants gardés et marqués (heures illustratives).
- R-39 PASS : `cursor: pointer` posé en base sur a[href], button, summary, select, label[for], [role=tab] ; `not-allowed` sur désactivé ; `lang="fr"`, `<main>`, un h1 par page ; plus de mouvement de plus de 5 s ; reduced-motion respecté (CSS + moteur).
- R-40 PASS : images dimensionnées, hero `fetchpriority="high"` non lazy ; aucune mesure de performance annoncée (non mesuré).

### Bloc 2 : Purpose-Gate
- R-01 PASS : seuls dégradés = voiles sapin sur photo (lisibilité du texte).
- R-04 PASS : aucune icône.
- R-06 PASS : capitales réservées au nom, titres de page, nav et boutons (raison : voix de l'enseigne, actions distinguées du texte) ; plus de libellés espacés.
- R-07 PASS : aucun fond motif.
- R-08 PASS : une seule flèche (↓) sur le lien qui descend à #services : elle dit la direction.
- R-09 PASS : aucune pastille ; marque « illustratif » = vrai statut.
- R-10 / R-12 / R-13 PASS : ni verre, ni ombre portée, ni lueur (une ombre de texte sous le nom du hero, pour la lisibilité sur photo).
- R-14 PASS : pas de cartes identiques ; galerie à hauteurs variées.
- R-19 PASS : un geste (rideau) + compteurs + filet de lecture ; cascades retirées. Conforme à MOTION 2.
- R-22 PASS : aucune illustration.

### Bloc 3 : Liveliness
- Dials déclarés : oui (ENERGY 2 / RHYTHM 2 / MOTION 2).
- Cohérence : oui, sections variées (chapitres alternés, citation profonde, onglets sur photo, galerie, clôture centrée).
- Point focal par écran : oui (le chiffre monumental ou le nom du hero).
- Blanc structurel : oui (200 px entre chapitres).
- Un accent : oui (cuivre, chiffres et traits).
- Motif d'identité : oui (chiffre vrai + rideau).
- Design Read : oui (ci-dessus).

### Bloc 4 : Craftsmanship
- C-1 PASS, C-2 PASS, C-3 PASS (section « Ce qui compte » retirée), C-4 PASS, C-5 PASS.
- R-05 PASS : pas de gabarit héros + cartes ; pied varié (colonne maison double).
- R-11 PASS : radius 0, cercle du logo seul.
- R-15 PASS : CTA concrets (Réserver une table, Voir les deux menus, Les chambres de Barabas).
- R-16 PASS : aucun mot de la liste.
- R-20 PASS : sans le nom, la combinaison sapin/cuivre/chiffres de la maison reste propre au lieu.
- R-21 PASS : thème sombre fixe justifié par la marque (vigne de la façade, sapin du gabarit), pas par « l'air tech ». Pas de bascule : choix assumé, discutable au regard de la règle.
- R-29 PASS : sapin, profond, ivoire + un accent cuivre (orange pâle = nuance du cuivre).
- R-30 PASS. R-31 PASS : raisons écrites dans `DESIGN.md` et ci-dessus.

Verdict : **PASS**.

## Avoid AI Writing (FR), second passage
Aucune ouverture chatbot, formule de clôture ou marqueur d'emphase. Restent volontairement : « petite sœur » (expression de la maison, citée par le dossier), les listes de plats (contenu de carte, pas des puces nominales).
