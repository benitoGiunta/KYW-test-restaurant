# REVISION-1 · coulisses-de-namur · legacy

F0 : aucun. F1-1 corrigé, F2-1 à F2-5 corrigés. F3 non traités (hors liste).

- F1-1 : pastille « illustratif » « Photos du local précédent, à confirmer » sous le h1 de /photos/ ; « Photo du local précédent, à confirmer » sous la photo de l'accueil. grep dist : présent.
- F2-1 : Reservation prend une prop `photo` ; seul l'accueil garde `comptoir` (lescoulisses-06) ; carte, boissons, menus, contact : bandeau sans image. grep dist : 06 absent des 4 pages.
- F2-2 : JSON-LD avec openingHoursSpecification (mar-sam, 12:00-13:30 et 18:30-21:30) et url ; retiré de la 404. grep dist : 1 occurrence index, 0 sur 404.
- F2-3 : pied du site en section aria-label="Coordonnées" ; un seul footer (kyw) par page (mesuré sur contact). Axe non relancé.
- F2-4 : « Carte à venir. », « Prix à venir. », « Édition à confirmer. » (pastilles conservées, procédure téléphonique retirée). Boissons et Menus restent courtes (fusion non faite, hypothèse : contenu fourni plus tard).
- F2-5 : cibles tactiles sous pointer: coarse, mesurées sur /contact/ en mobile tactile : 93x44, 105x44, 81x44 (lien tel 105x44). 0 erreur console.
Rebuild via scripts/q.sh : 8 pages OK. Hypothèse : pas de capture visuelle des bandeaux sans image (non vérifiée à l'œil).
