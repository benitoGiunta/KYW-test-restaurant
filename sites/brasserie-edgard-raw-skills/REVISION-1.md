# Révision 1 · Brasserie Edgard (raw-skills)

Périmètre : F0, F1, F2 de REVUE-1.md. F3 non traités. Vérification ciblée seulement (pas de QA complète).

| Finding | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F0-1 Al Giuseppe | corrigé | Les trois photos sont montrées sans nom ni prix, avec une légende descriptive et un alt juste ; titre « Trois assiettes en photo » (`carte.astro`) | planche des sources ; les noms ne restent que dans la liste de la carte |
| F1-1 Burger du chef | corrigé | idem | idem |
| F1-2 bar « sculpté » | corrigé | « comptoir en lattes de bois » pour le bar, « muret » pour le bois sculpté (`maison.astro`, `index.astro`) | grep dist : 0 ancienne formule |
| F1-3 enseigne masquée | corrigé | bureau : photo à 52 %, panneau arrêté avant elle, titre à 4,4vw (`global.css`) | 1024/1280/1440/1920 : bord droit du texte avant la photo ; captures 1024 et 1280 avec enseigne entière |
| F1-4 nav mobile | corrigé | 4 liens répartis, corps .8125rem (`global.css`) | 360 et 390 px, 4 pages : 4e lien à 340/370, scrollWidth = viewport |
| F1-5 axe bande défilante | corrigé | `tabindex="0"` et `aria-label` (`carte.astro`) | axe sur carte à 390 : 0 violation |
| F2-1 filtre et index | corrigé | liens d'index filtrés par la même règle `:has` (`global.css`, `carte.astro`) | « Poissons » : restent Poissonnier et Formules, à 390 et 1440 |
| F2-2 ancre mobile | corrigé | le clic d'index ouvre la rubrique (`Base.astro`) ; en-tête 6rem, index collé dessous | 390 : Desserts ouvert, en-tête 96 px, index à 96 px |
| F2-3 affirmations sans source | corrigé | phrase sur les prix supprimée ; « Six plats de la carte » | grep dist : 0 |
| F2-4 moules | corrigé | renvoi de « Prix du jour » vers l'ardoise, mention « Suggestions et prix varient avec la saison » | lien `#ardoise` présent dans dist |

Décision de design : au bureau, le panneau du hero ne recouvre plus la photo ; le titre est plus petit.
Hypothèse : la photo 23 montre bien un tartare de bœuf (sujet de `photos/index.json`), mais n'est pas rattachée à une ligne de la carte.
