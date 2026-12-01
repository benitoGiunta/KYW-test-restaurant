# Révision 1 · six-boulettes awwwards (ciblée, F0 à F2)

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 contraste étapes | corrige | `src/motion/ticket.ts` : l'atténuation ne porte plus que sur le titre h3 (0,5 au lieu de 0,28 sur toute l'étape) ; options et « Étape n » restent pleins | axe color-contrast : 0 violation à 1440 et 1024 |
| F1-2 scroller clavier | corrige | `index.astro` : `tabindex="0"` + `aria-label="Les quatre étapes"` sur `ol.steps__list`, focus visible (`site.css`). `role=region` essayé puis retiré (axe aria-allowed-role) | axe scrollable-region-focusable + aria-allowed-role : ok à 390 |
| F2-1 cibles < 24 px | corrige | `site.css` : `min-height: 24px` en bureau (44 px en mobile/coarse) sur liens de pied de page et `a.tl` | 0 lien < 24 px à 1440, 1024, 390 |
| F2-2 titre sur photo | corrige | `site.css` : `.menu-step__side` n'est plus sticky | position `static` mesurée sur la carte à 1440 |
| F2-3 « dès 0,00 € » | corrige | `ticket.ts` : « — » avant la 1re étape, puis total cumulé (3,54 / 6,36 / 9,19 / 12,02 / 12,60 €) | mesure au scroll à 1440 : 12,60 € atteint en fin de pin |
| F2-4 sauces | corrige | `histoire.astro` : « Duo de tomates, liégeoise, vin blanc, AEKI. » sans verbe de provenance | grep dans `dist/` : 1 occurrence |
| F3-2 | corrige (bonus) | `SiteFooter.astro` : « Ouvert » renommé « Horaires » | |
| F3-1, F3-3 | non traités | hors liste demandée | |

Build OK. Pas de capture visuelle (mesures seulement). DESIGN.md inchangé.
