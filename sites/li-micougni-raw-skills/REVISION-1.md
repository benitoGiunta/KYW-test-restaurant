# Révision 1 · Li Micougni · raw-skills (revue passe 1)

Périmètre : F1 et F2 (aucun F0). 11 corrigés, 0 refusé, 0 impossible ; F2-7 sans plan statique. F3 non traités (hors consigne).

Vérifications : build OK, puis mesures Playwright (reduced motion) sur accueil, carte, La maison et infos à 320, 390, 768, 1024, 1280 et 1440 px : 0 erreur console, `scrollWidth` = largeur partout, captures ciblées relues.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `global.css` : padding réduit et retour à la ligne permis dès 64 rem, traits de survol sous le libellé ; fondu de bord en dessous | débordement de l'index : 0 px à 1024, 1280, 1440, sur une ligne (59 px) ; fondu visible à 320 |
| F1-2 | corrigé | `Reserver.astro` (nouveau), en-tête, héros, bas de carte : `tel:` sous 48 rem, `/infos/#reserver` au-delà | href visible mesuré aux 6 largeurs |
| F1-3 | corrigé | `global.css` : logo 44 px en mobile, réglages sous 24 rem, `top` de l'index ajusté | en-tête 98 px à 320 et 390, marque et bouton sur une ligne, trois liens visibles (bord droit 308 px à 320) |
| F1-4 | corrigé | `la-maison` : section « Privatisation et menus sur mesure » avec lien vers la réservation | `grep rivatis dist` : 3 ; capture |
| F2-1 | corrigé | `data.ts` : phrase demandée, avec « Pour les heures de service, appelez-nous » (R19 interdit « à confirmer » en texte visible) ; `Base.astro` : pas d'`openingHours` (une seule borne connue), raison notée | « heures de service » dans `dist/` : 5 ; `verifier-livraison.mjs` OK ; `openingHours` absent |
| F2-2 | corrigé | « Pour 2 personnes » sous le titre, accueil et carte | 2 occurrences |
| F2-3 | corrigé | `la-maison` : 3 points sans numéros (maison, Mamy Max, charbon) ; en-tête de carte : « saison » gardé dans le seul titre | captures |
| F2-4 | corrigé | lignes en grille, conduite de largeur fixe devant le prix, masquée sous 480 px ; même règle pour les extraits d'accueil | écart conduite-prix constant (12 px) ; 0 prix renvoyé à la ligne et 0 débordement sur la carte aux 6 largeurs |
| F2-5 | corrigé | surtitre « La devise de la maison », phrase limitée au dossier | `grep Pourquoi dist` : 0 |
| F2-6 | corrigé | accueil : photos salle et cour dans le bloc final, « Voir la carte » sous les assiettes | captures 390 et 1440 |
| F2-7 | corrigé en partie | « formulaire sur limicougni.com » ; note de mise en ligne dans `CONTROLE.md`. Plan statique non ajouté : aucun plan fourni dans le dossier, le lien OpenStreetMap reste | capture infos |
