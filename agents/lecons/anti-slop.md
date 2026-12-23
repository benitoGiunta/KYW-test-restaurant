# Leçons : anti-slop

- 2026-12-22 · R&D lot 2 (36 sites) : Impeccable compte le même défaut du CSS commun sur chaque page : raisonner en défauts distincts (antipattern + snippet), pas en total brut.
- 2026-12-22 · R&D lot 2 : faux positifs fréquents d'Impeccable : `cramped-padding` sur un mot géant volontairement rogné au pied de page ou un filet de 1 px ; `low-contrast` sur un remplissage de bouton en `::before` masqué au repos ; vérifier au navigateur avant de corriger.
- 2026-12-22 · R&D lot 2 : la règle « crème + serif + terracotta » de frontend-design et `cream-palette` d'Impeccable poussent les 3 variantes d'un même restaurant vers le même gris froid : palette protégée, ne pas l'appliquer.
- 2026-12-22 · R&D lot 2 : Avoid AI Writing a fait remonter une vraie erreur d'horaires (tariki legacy) : toute incohérence de fait se vérifie dans data/restaurants/<slug>/donnees.json et se cite.
- 2026-12-22 · R&D lot 2 : chemins de polices codés en dur (`/<slug>/<variante>/fonts/`) dans tokens.css : à signaler, la base vient de KYW_BASE.
- 2026-12-22 · R&D lot 2 : le Delivery Gate complet d'Anti-Slop (R-01 à R-40) gonfle les rapports : ANTISLOP.md tient en 30 lignes (mesures, changements, signalements gardés).
- 2026-12-23 · repasse anti-slop : `npx -y impeccable@4.13.20 detect` échoue parfois (« impeccable: not found ») ; écrire `npx -y -p impeccable@4.13.20 impeccable detect …`.
- 2026-12-23 · repasse anti-slop : Impeccable peut rendre 0 signalement sur un site qui garde des tells (capitales espacées, flèches, chutes à deux-points) : faire la passe manuelle (grep uppercase, letter-spacing, « → ») même à 0.
- 2026-12-23 · repasse anti-slop : sous-agents en parallèle dans le même scratchpad : suffixer captures, planches et journaux par <slug>-<variante> (fichiers homonymes écrasés et relus par erreur).
- 2026-12-23 · repasse anti-slop : `undersized-ui-text` d'Impeccable calcule mal les tailles en em sous clamp() : mesurer au navigateur avant de corriger.
- 2026-12-23 · repasse anti-slop : `data/restaurants/<slug>/site-actuel/pages/*/page.html` n'est pas toujours dans le dépôt : un fait invérifiable se garde « à confirmer », jamais supprimé ni inventé.
- 2026-12-23 · repasse anti-slop : `serve.mjs --help` lance un serveur et bloque : ne pas l'appeler ; et les noms d'étapes `scripts/q.sh` (journaux .logs/) doivent aussi porter <slug>-<variante>.
- 2026-12-23 · repasse anti-slop : gabarit « encre » : légendes `.quinconce` rognées à 390 px (grille sans minmax(0,1fr) + overflow clip) ; à vérifier sur chaque site encre.
- 2026-12-23 · repasse anti-slop : la transition de 0,01 ms d'engine.css en mouvement réduit fausse l'ajustement du nom (fitNom) : `[data-fit]{transition:none!important}` ; à vérifier sur les autres gabarits.
- 2026-12-23 · repasse anti-slop : le formulaire de réservation du gabarit Nocturne ne transmet aucun champ à Tablebooker (invisible au détecteur) : l'étiqueter honnêtement et le signaler.
- 2026-12-23 · repasse anti-slop : une règle de base à deux classes écrase une remise en une colonne à une classe dans la media query mobile (photo minuscule sans débordement, scrollWidth ne la voit pas) : regarder la capture 390.
- 2026-12-23 · repasse anti-slop (le-servais) : gabarit Journée, `.form input:focus { outline: none }` bat `:focus-visible` ; rétablir le contour par `.form input:focus-visible`.
- 2026-12-23 · repasse anti-slop (le-servais) : donnees.json peut mal rattacher un encadré de carte ; vérifier la page du PDF (pdftoppm), pas seulement le .txt.
