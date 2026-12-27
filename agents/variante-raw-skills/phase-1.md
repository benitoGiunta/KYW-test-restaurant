# Raw skills · phase 1 sur 3 : direction, système, plan, pages statiques

Lis d'abord `commun.md` et `regles.md`, puis `outils.md`. Installe les skills du harnais comme indiqué dans `commun.md`.

1. **Direction ancrée dans le lieu**, avec `website-art-direction`.
   - Preuves : `data/restaurants/<slug>/photos/`, `site-actuel/` et `dossier.md`, pour le visuel seulement.
   - Fais l'audit en séparant observations et hypothèses.
   - Propose **3 directions**, chacune bâtie sur **un objet réel nommé du lieu** (enseigne, vaisselle, matériau, façade, mobilier, affiche…), avec le fichier photo à l'appui.
   - Élimine toute direction qui pourrait servir à un autre restaurant.
   - Choisis sur des critères écrits : singularité, faisabilité avec les photos, lisibilité de la carte, et aptitude de l'objet à devenir un **système de composants** (R1).
   - Ensuite seulement, Refero, pour l'exécution.
   - Écris `DIRECTION.md`.
2. **Direction photo**, avec `design-imagery-photography`, plus R5, R6 et R7.
   - Inventaire des photos par script hors dépôt : dimensions, sujet, point focal, qualité.
   - Classe les photos par qualité. La meilleure va au plus grand emplacement.
   - Affichage maximal = largeur source / 1,5.
   - Fixe 2 ou 3 ratios, **un** héros par page, et un traitement commun.
   - Remplis la table photo → emplacement.
   - Sans photo, applique la stratégie R7. Jamais d'icônes SVG en formes primitives agrandies.
3. **Système** : DESIGN.md (lint puis export) et web-typography. Le DESIGN.md contient :
   - les implementation principles ;
   - la palette tirée du lieu, avec le fichier photo (R9) ;
   - les deux voix typographiques (R8) ;
   - R1 à R20 dans « Do's and Don'ts » ;
   - les **composants nommés du système de l'objet**, au moins 3, et sur quelles pages ils apparaissent (R1) ;
   - la section « Outils raw-skills » (3 à 6 outils retenus, une raison par outil retenu ou écarté).
4. **Plan de sections**, avec `section-layout-systems` : `PLAN-SECTIONS.md`.
   - Aucun motif 3 fois de suite.
   - R2 : pas de charpente commune, une scène pleine page par accueil, une forme exclusive par page.
   - Il loge R11 (forme de la carte selon sa quantité), R13, R15 et R16.
5. **Pages et mise en page statique** avec Modern Web Guidance, puis build qui passe.
   - Pas encore d'animations avancées.
   - Polices auto-hébergées.
   - Toutes les données viennent de `donnees.json`.
   - Termine par `ETAT.md`.
