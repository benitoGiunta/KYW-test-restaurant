# Seuil Inox

*Philosophie de direction artistique — mouvement nommé avant tout code (skill canvas-design).*

**Seuil Inox** est une esthétique du comptoir de passage : la bande de métal froid où deux mains se croisent sans se toucher. Tout l'espace s'organise autour d'une seule ligne horizontale, épaisse, mate, qui partage la composition en deux mondes de densité différente. Au-dessus, l'air, la lumière, le vide ménagé ; au-dessous, la chaleur, le chiffre, l'accumulation. La ligne n'est jamais décorative : elle est le lieu de l'échange, et chaque élément se définit par sa position par rapport à elle. Le travail doit sembler méticuleusement réglé, comme un poste de travail que quelqu'un a rangé chaque soir pendant vingt-cinq ans.

La couleur vient du matériau, jamais du nuancier. Un gris d'acier très pâle, légèrement bleuté, couvre la plus grande part de la surface et porte des stries horizontales presque invisibles, celles d'un métal brossé. Un brun gris, sourd, tiré d'une enseigne, tient le tiers de la composition : c'est la couleur de l'objet qu'on tient, du plateau, de la bande. Un seul orange chaud, vif, réservé à deux disques, ponctue l'ensemble : jamais plus d'un dixième de la surface, jamais en aplat de fond. Ce rapport est tenu avec une rigueur de maître, au pourcentage près.

L'échelle oppose deux régimes. D'un côté, des formes pleines et rares, de grande taille, posées avec la gravité d'un objet sur une table. De l'autre, des marques minuscules, répétées, alignées sur une grille temporelle : traits, barres, graduations, comme le relevé patient d'une activité qui recommence chaque jour à la même heure. La répétition fait le sens ; l'œil qui s'attarde découvre que les marques ne sont pas uniformes, qu'il y a des absences régulières, des jours vides, un rythme. Chaque graduation est placée à la main, avec une attention minutieuse, comme le produit d'heures de calibrage.

La composition refuse la symétrie centrale. Les deux disques sont proches mais pas jumeaux de position : l'un s'avance, l'autre se tient un peu en retrait, séparés par un filet vertical d'un seul pixel. L'équilibre naît de la tension entre la masse des disques en haut et la densité de la grille en bas, de part et d'autre de la bande. Les marges sont larges et égales ; rien ne touche le bord, rien ne se chevauche. Le moindre écart d'alignement serait visible, donc il n'y en a aucun : c'est une exécution de très haut niveau, reprise jusqu'à l'évidence.

La typographie chuchote. Une grotesque aux minuscules rondes, à la graisse légère, pour un seul mot de signature ; une police à chasse fixe, petite, espacée, pour les repères chiffrés, comme une étiquette de cuisine ou un bon de commande. Le texte est une marque parmi les autres, jamais un paragraphe. La hiérarchie visuelle se lit ainsi : la bande d'abord, les deux disques ensuite, la grille de marques enfin, et seulement après, les mots. Le résultat doit avoir l'air d'avoir coûté d'innombrables heures, d'être l'œuvre de quelqu'un au sommet de son métier, et de n'avoir rien de superflu.

---

## Référence subtile (pour l'affiche)

La bande est la passe de cuisine (photo `21-cuisine-pass.jpg`) ; les deux disques cerclés sont les pastilles du logo, lues comme deux personnes (« & Nous ») ; la grille de marques sous la bande est l'horaire réel de service, mardi à samedi, midi et soir, lundi et dimanche vides. Rien n'est inventé : 1999, l'adresse et les heures viennent de `donnees.json`.

## Traduction pour le site (DA → web)

- La « passe » devient un filet horizontal épais (taupe, 10–14 px) qui sépare salle et cuisine dans le héros et revient comme séparateur de sections ; la navigation y est accrochée.
- Les pastilles cerclées (⊙) marquent la page courante, les puces et le survol ; l'orange ne sort pas de ce rôle (et du bouton de réservation).
- Les données chiffrées (prix, heures) sont en chasse fixe, alignées comme un bon de commande.
- Fond acier pâle à stries très faibles ; pas de crème, pas de mode sombre par défaut.
