# Révision 1 · lunch-garden awwwards (revue REVUE-1.md, passe 1, ciblée F0/F1/F2)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 jours de fêtes | corrigé | `src/data/site.ts` : `plageDuJour(mois, jour)` (24/12 et 31/12 8 h 30 à 15 h 30, 25/12 fermé, 1/1 11 h à 20 h, source donnees.json). `src/motion/journee.ts` : date lue à Bruxelles, état et curseur « maintenant » selon la plage du jour, message « fermé, réouverture <jour> à <heure> » | horloge simulée Europe/Brussels : 25/12 12 h, 24/12 17 h ("fermé, réouverture samedi 26 décembre à 8 h 30", curseur masqué), 01/01 9 h ("fermé, réouverture aujourd'hui à 11 h"), 01/01 12 h ("ouvert jusqu'à 20 h"), mardi 12 h (ouvert jusqu'à 21 h 30), mardi 22 h 30 ("réouverture demain à 8 h 30") |
| F2-1 CLS mobile | corrigé sur l'accueil, partiel sur la carte | cause trouvée : au découpage en lignes (SplitText), `.split-line` ajoute 0,08 em de padding-bas par ligne, soit +7,2 px sous le h1 (151 px avant, 158,2 px après) ; `site.css` : `.hero__nom .split-line, .entree__titre .split-line { padding-bottom: 0; margin-bottom: 0 }` (capitales, sans jambage). `tokens.css` : `font-display: optional` sur les 3 polices (la bascule de police n'était pas la cause, mais ne génère plus de décalage) | accueil mobile CPU x4 + 4G lente : CLS 0,106 / 0,106 avant, 0 après (aucun décalage) ; carte : 0,092 avant, 0,093 après, NON résolu (un seul décalage de 0,6 px sur `div.wrap`, cause non identifiée, plus de réponses disponibles) |
| F2-2 deux contentinfo | corrigé | `components/Footer.astro` : `footer.pied` devient `div.pied` | `grep -o "<footer"` sur dist/index.html : 1 seul (pied KYW) |
| F2-3 espaces sécables | corrigé | U+00A0 dans « N h NN » et « N h » de `site.ts`, `Regle.astro`, `pages/*.astro` | grep `\d h \d\d` sur dist/*.html : 0 |
| F2-4 alts avec notes | corrigé | `lib/photos.ts` : « (légende à confirmer) » retiré des 3 alts | grep « légende à confirmer » sur dist : 0 |
| F2-5 étiquette d'heure | corrigé (non capturé) | `site.css` : `.regle` margin-top >= 3,25 rem (2,5 rem dans le hero) | mesure `reservation/` et `histoire/` non aboutie (script interrompu par un délai) : à revérifier par la revue 2 |

Hors périmètre (F3) non traités. Build : `scripts/build-site.mjs` passe. Hypothèse : 25/12 non relu en sortie (ligne coupée), le code le traite par `EXCEPTIONS['12-25'] = null`.
