# Règles du corps de métier « avocats » (v3, 25/12/2026)

> v2 : règles du v1 précisées par la revue du lot 1 (15 cabinets, 45 sites ; `agents/avocat/v2/REVUE-LOT1.md`). Les
> ajouts portent la mention « (v2) ».
> v3 : précisions de la revue du lot 11 (9 cabinets, 27 sites ; `agents/avocat/v3/REVUE-LOT11.md`), mention « (v3) ».

Ce fichier lie **tous** les agents avocat (recherche, construction, revue, révision, anti-slop, correction). Il prime
sur les prompts de variante, les skills (`awwwards`, `hallmark`, `jury`, anti-slop) et les leçons quand ils se
contredisent. Une règle ci-dessous n'est jamais levée par un `waive`, une « signature » ni un « placeholder ».

Sources : Code de déontologie de l'avocat d'AVOCATS.BE (version en vigueur au 30/04/2026, art. 4.6 à 4.13, 4.60 à
4.70 bis, 5.1 à 5.9, 5.10 et 5.18 à 5.35), Code de déontologie de l'OVB (mise à jour M.B. 09/12/2025, art. 82 à 88),
Code judiciaire (art. 446ter : pacte de quota litis interdit), Code pénal (art. 458 : secret professionnel), Code de
droit économique (art. III.74 : informations des professions libérales ; livre XII : identification du prestataire en
ligne), décision de Benito du 23/12/2026 (aucun contenu illustratif autre que la mention maquette). Résumé dans
`data/portfolio-avocats/FICHE-METIER.md`.

## 1. Décision du porteur (23/12/2026) : rien d'illustratif

- **Contenu factuel, tiré du site du cabinet** (ou d'une source officielle citée : annuaire AVOCATS.BE / barreau de
  Namur, BCE, OVB). Chaque phrase du site maquette doit pouvoir être rattachée à `data/avocats/<slug>/donnees.json`
  ou `dossier.md`. Un fait non trouvé n'apparaît pas : la section se réduit ou disparaît.
- **Interdit, même marqué `placeholder`** : chiffre ou fait illustratif (années d'expérience, nombre de dossiers,
  délais moyens, taux, montants, dates), avocat, matière, honoraire, horaire, adresse, langue ou titre inventés, faux
  exemple de dossier, faux article ou faux mémo, faux formulaire présenté comme reçu.
- **Seule mention illustrative permise** : « Maquette KYW, certaines données sont illustratives » (pied KYW), sans
  autre étiquette « exemple », « illustratif » ou « à confirmer » visible.
- **(v2) Aucune note de travail visible** (11 cabinets sur 15 en ont publié une au lot 1) : jamais « cette maquette »,
  « le site actuel », « l'ancien site », « à vérifier », « non publié », « ce formulaire n'est pas encore relié »,
  « (non avocate) », provenance d'un fait (« selon l'annuaire », « source : BCE ») ni crédit « reprise du site actuel ».
  Le site parle à la voix du cabinet ; la provenance reste dans `donnees.json`. Un crédit photo n'apparaît que si la
  source nomme l'auteur. **(v3)** Jamais « Photos : <nom du cabinet> » ni « © <cabinet> » quand la source ne nomme
  aucun auteur (3 cabinets au lot 11 : F0 en revue 1). Messages de formulaire, `alt`, `title`, méta et textes posés par script comptent aussi.
- **(v2) Aucune valeur fictive dans les formulaires** (8 sites sur 45 en fin de lot) : pas de `placeholder` d'exemple
  (« nom@domaine.be », « 081 00 00 00 », « Jean Dupont ») ; une aide de format s'écrit en texte (« 10 chiffres »).
- **Photos** : celles du site du cabinet d'abord, **filtrées sur `usage_conseille` de `photos/index.json`** (v2 : une
  photo « à éviter », « image de banque » ou « tiers visible » n'est jamais publiée, même si le site du cabinet l'affiche ;
  3 cabinets au lot 1). **(v3)** Une photo où se lisent un dossier, un écran, un courrier ou un nom de client n'est
  jamais publiée, même recadrée (secret professionnel, lot 11) ; on le signale `a_verifier` pour le cabinet. Une photo libre (`photos.mjs`, thème Hallmark) ne montre jamais une
  personne présentée comme avocat ou client, ni un palais, une balance, un marteau ou des livres reliés (clichés). On
  préfère la composition typographique ou une photo de lieu réel (façade, Namur) clairement non attribuée au cabinet.
- **Textes génériques** sur une matière (ce que recouvre le droit de la famille, ce qu'est l'aide juridique) : permis
  seulement s'ils sont **exacts en droit belge**, sans chiffre, et formulés comme une information générale, pas comme un
  engagement du cabinet. En cas de doute : ne pas écrire.
- **(v2) Effet juridique = condition comprise** (5 cabinets au lot 1) : une phrase qui dit un effet (« indemnisation
  automatique », « recours de l'assureur », « la TVA se déduit ») garde la condition de la phrase source (véhicule
  automoteur impliqué, assujetti à la TVA…) ; on compare à la phrase source entière, pas au résumé de `donnees.json`. Un
  texte repris d'une vieille page du cabinet peut être périmé : pas de « commerçant » ni « actes de commerce » (supprimés
  en 2018), « SRL » et non « SPRL » pour une société constituée ou convertie depuis 2019 sauf dénomination publiée ; en
  cas de doute, ne pas reprendre et signaler `a_verifier`.
- **(v2) « par exemple »** dans un texte du site : écrire « notamment » (le scan brouillon le prend pour une étiquette),
  sauf citation mot pour mot du cabinet.

## 2. Publicité (AVOCATS.BE art. 5.3 à 5.6 ; OVB art. 82 à 87)

Une publicité « personnelle » (un site de cabinet en est une) est loyale, digne, délicate, probe, discrète, **sincère**,
respectueuse du secret professionnel et de l'indépendance. Ses informations se limitent à des **éléments objectifs et
vérifiables** par le bâtonnier. Interdits, sans exception :

1. **Avis de clients, témoignages, notes Google, étoiles, citations de clients**, même réels et publics.
2. **Clientèle ou affaires identifiables** : logos ou noms de clients, « ils nous font confiance », dossiers nommés,
   cas réels reconnaissables.
3. **Résultats et volumes** : nombre d'affaires traitées, dossiers gagnés, pourcentage de réussite, montants obtenus,
   chiffre d'affaires, « X ans d'expérience » présentés comme argument chiffré (une date d'inscription au barreau,
   sourcée, reste un fait de CV).
4. **Promesse de résultat** (« nous gagnons », « obtenez réparation », « vos droits seront respectés », « garantie »).
5. **Comparaison ou dénigrement** : « le meilleur », « le premier », « leader », « plus rapide que », « contrairement
   aux autres cabinets », superlatifs (« excellence », « inégalé »).
6. **Démarchage ciblé** : jamais de texte qui sollicite une personne dans une affaire précise ou profite d'un état de
   faiblesse (« Vous venez d'avoir un accident ? Appelez-nous maintenant »). **(v2)** Aucune question adressée à une
   personne en difficulté (victime, proche en deuil, prévenu, parent en conflit), ni en titre, ni en chapô, ni sur un
   bouton : « Blessé dans un accident ? » devient l'intitulé nominal « Victimes d'accidents de la route ». Les
   « situations » d'une matière s'écrivent sans guillemets (sinon elles se lisent comme des paroles de clients) et
   seulement avec les mots du cabinet. Une question neutre d'orientation (« Quelle matière ? ») reste permise.
7. **Prix d'appel** : pas de « à partir de », de prix minimum ni de tarif isolé ; un tarif publié par le cabinet est
   repris tel quel, avec les services qu'il couvre et la façon dont les frais sont facturés (OVB art. 87). **(v2,
   7 cabinets sur 15 au lot 1)** : un montant ne paraît que dans le bloc qui porte, à côté de lui, ce qu'il couvre, HTVA
   ou TVAC comme publié, les frais et débours, et toute condition qui change le prix (majoration d'urgence, indexation,
   provision, minimum) ; jamais en hero, chapô, en-tête, bandeau d'appel, composant répété sur plusieurs pages, page
   matière, 404 ni image OG. Un barème se recopie en entier (lignes, colonnes, totaux cumulés, notes) depuis le texte
   source (`site-actuel/textes/`, conditions générales en PDF), pas depuis un résumé ; une erreur d'arithmétique du
   cabinet se signale (`a_verifier`), elle ne se corrige pas. Les trois variantes donnent les mêmes conditions.
8. **Publicité pour des tiers** ou liens qui atteignent l'indépendance ou la dignité (art. 4.11 § 3) : pas de
   partenaires commerciaux mis en avant.
9. **Fonctions judiciaires et mandats politiques** : seulement dans la fiche (CV) de l'avocat, jamais en argument.
   **(v2)** Pas de fréquence ni de volume (« régulièrement désigné », « de nombreux mandats de curateur ») ; un mandat
   (curateur, administrateur provisoire, médiateur de dettes) se cite comme fait daté si la source le date.

## 3. Titres, matières, spécialisations (art. 4.6, 4.60 à 4.70 bis, 5.4)

- L'avocat peut **énumérer les matières** et modes alternatifs (médiation, droit collaboratif) qu'il pratique
  habituellement : on reprend la liste et les mots du site du cabinet. Vocabulaire : « matières », « domaines
  d'intervention », « activités préférentielles » ; jamais « expert de », « spécialiste en », « spécialisé dans ».
- **Titre de spécialiste** : seulement si le site du cabinet ou l'annuaire de l'Ordre le dit (titre reconnu par
  l'Ordre, deux matières au plus) ; source citée dans `donnees.json`. Sinon, aucun « spécialiste » ni terme analogue.
  **(v2)** L'annuaire AVOCATS.BE (`https://avocats.be/trouver-une-avocate`, fiche de l'avocat) est la preuve de
  référence. Si seul le site du cabinet l'affirme, on reprend ses mots exacts seulement s'il parle d'un « titre de
  spécialiste » dans une matière nommée, et on le signale `a_verifier` ; « spécialisé en », « expert en » du site
  deviennent « matières ».
- **(v2) Rattachement avocat ↔ matière** (4 cabinets au lot 1, dont une attribution restée jusqu'à la correction) : un
  avocat n'est lié à une matière (fiche, page matière, liste « avocats concernés ») que si la source le nomme pour cette
  matière (sa fiche, la page de la matière, l'annuaire) ; jamais par parenté (« baux » ≠ « immobilier »,
  « commercial » ≠ « obligations professionnelles »), par mot-clé ni par un libellé composé dont la source ne prouve
  qu'une partie (préciser la partie prouvée) ; **(v3)** le libellé d'une liste « avocats concernés » ou d'un index
  matière → avocats est celui de la fiche de CHAQUE personne listée : si deux fiches disent « droit de la famille » et
  « droit de la famille et des personnes », on scinde la ligne ou on garde la partie commune (9 F0 de revue 1 sur 24 au
  lot 11 : gilson, terra, wallaw) ; « matière préférentielle » seulement si l'annuaire emploie ce terme pour
  cette personne. Les matières d'un avocat sont celles qu'il **pratique** (fiche, page des matières), pas celles de sa
  formation (« elle a abordé le droit fiscal »). La recommandation d'un relecteur ne vaut pas source.
- **(v2) Barreau** : « avocat au barreau de Namur » seulement si l'annuaire ou le site le dit pour cette personne ;
  l'adresse du cabinet ne le prouve pas (4 cabinets au lot 1). À défaut, « avocat » seul. **(v3)** L'inscription
  actuelle reprend le libellé exact de la fiche de l'annuaire (au lot 11, « Barreau de Namur-Dinant » pour 5 cabinets,
  noté `a_verifier` faute de règle) ; « barreau de Namur » reste pour un fait daté du site (serment). Les Mentions et
  l'Ordre de rattachement suivent le même libellé.
- **(v3) « Matière(s) préférentielle(s) »** : seulement si la fiche de l'annuaire de CETTE personne emploie le terme (3 F0
  de revue 1 au lot 11, repris d'une bio ou d'un titre de fiche du site) ; sinon « matières ».
- **(v3) Statut actuel** : « stagiaire », « collaborateur », « associé » se reprennent de la source la plus récente ;
  si l'annuaire montre un cabinet propre ou une BCE arrêtée, le statut ancien du site n'est pas repris et le lien avec
  le cabinet se note `a_verifier` (lot 11 : gilson, wallaw).
- **(v3) Cabinet membre d'un réseau** (site commun à plusieurs villes, ex. THALES) : la maquette présente le bureau de
  la base KYN ; conditions générales, honoraires, assureur, politique de vie privée et domaines ne lui sont attribués
  que si la source les rattache à ce bureau ou au réseau entier (alors « le cabinet » = le réseau, nommé).
- **(v2) Personnes de la base KYN** : l'entreprise de la base KYN (souvent une personne physique) peut ne pas figurer
  sur le site du cabinet (6 cabinets sur 15 au lot 1 : collaboratrice partie, autre structure, SRL non citée). Le site
  maquette ne présente que les personnes que le site du cabinet présente ; l'écart se note dans `dossier.md`
  (« Base KYN ») et en `a_verifier`, jamais sur le site ni dans les Mentions.
- **Qualités protégées** : « médiateur agréé » (Commission fédérale de médiation), « avocat collaboratif agréé »,
  « avocat honoraire » (avocat retiré : jamais présenté comme « avocat »), « avocat stagiaire » : seulement prouvées,
  avec la graphie exacte.
- **Identité de chaque avocat** : nom et prénom exacts, « avocat au barreau de <ville> » (barreau d'inscription prouvé ;
  à défaut, « avocat » seul), langues et diplômes seulement s'ils sont publiés. Pas de portrait inventé : initiales ou
  composition typographique.
- Nom de domaine et dénomination : on garde ceux du cabinet (jamais un terme générique comme nom du site).

## 4. Secret professionnel et confidentialité (art. 458 C. pén. ; art. 4.9 § 3, 4.12, 4.13)

- **Formulaire** (contact, rendez-vous, « exposer sa situation ») : aucun envoi réel (`mailto:` ou `data-endpoint=""`)
  et, au-dessus du bouton, la mise en garde : « N'indiquez pas ici d'informations confidentielles : décrivez
  brièvement l'objet de votre demande, le cabinet vous recontacte. » Pas de champ « nom de la partie adverse » ni de
  téléversement de pièces.
- **(v2) Sans JavaScript, rien ne part** (2 cabinets au lot 1 envoyaient nom et situation en GET au serveur) : `<form>`
  avec `method="dialog"` ou `method="post" action="mailto:…"`, bouton `disabled` dans le HTML et activé par le script,
  `<noscript>` qui donne téléphone et e-mail ; contrôle : soumettre une fois JS coupé et lire l'URL. Un `mailto:` se
  compose en script avec `encodeURIComponent` (jamais `enctype="text/plain"` natif : accents et « & » cassés ; tester
  « Zoé & fils »). Si le formulaire prépare seulement un e-mail, la mise en garde dit : « Ce formulaire prépare un
  message dans votre messagerie ; n'y indiquez pas d'informations confidentielles. » Aucun message « envoyé ».
- Jamais de cas client (même anonymisé et inventé) ni de « dossier type » raconté comme vécu.
- Pas de consultation ou d'avis personnalisé en ligne (pas de chat « parlez à un avocat », pas de simulateur qui
  conclut sur une situation).

## 5. Honoraires (art. 5.18 à 5.22 ; C. jud. art. 446ter)

- La page « Honoraires » n'existe que si le site du cabinet publie quelque chose (méthode, taux horaire, forfait,
  provision, premier rendez-vous). Sinon, un paragraphe factuel général peut figurer : l'avocat informe le client, dès
  le premier rendez-vous, de la méthode de calcul de ses honoraires, frais et débours ; possibilité d'une protection
  juridique (assurance) ; aide juridique sous conditions. **Aucun montant** qui ne vienne pas du cabinet.
- Jamais « no win no fee », « payé seulement en cas de succès » (pacte de quota litis interdit).
- **(v2) Honoraire de résultat** (5 cabinets au lot 1 en publient un : « prime de réussite », « success fee »,
  pourcentage du montant obtenu) : permis en Belgique seulement **en complément** d'un honoraire de base (C. jud.
  art. 446ter interdit la rémunération exclusivement liée au résultat). On le reprend avec les mots du cabinet, dans le
  même bloc que la méthode de base, jamais comme mode de calcul autonome, jamais en accroche ni seul dans une liste de
  « modes de calcul ». Même traitement dans les trois variantes (pas repris ici et omis là). Si la source le présente
  comme autonome ou cite un mauvais article : reprendre la base et le complément, signaler `a_verifier`.
- TVA : 21 % sur les honoraires d'avocat (depuis 2014), à ne citer que si le cabinet publie ses tarifs.

## 6. Aide juridique (art. 5.10)

- Mentionnée seulement si le cabinet la mentionne (« intervient dans le cadre de l'aide juridique », « pro deo »)
  **ou si la fiche de l'avocat dans l'annuaire AVOCATS.BE l'indique** (v2 ; source notée dans `donnees.json`, jamais
  affichée).
  Formulation exacte : aide juridique de première ligne (premiers conseils, gratuite) ; de deuxième ligne (avocat
  désigné par le Bureau d'aide juridique (BAJ) de Namur, gratuite ou partiellement gratuite selon les revenus). Pas de
  seuils de revenus (ils changent chaque année) : lien vers https://avocats.be/aide-juridique. **(v2)** Pas de liste
  de pièces ni de conditions reprise d'une page ancienne du cabinet (lot 1 : une liste de 2017) : le lien suffit.

## 7. Mentions légales du site (page « Mentions », obligatoire)

Seulement ce qui est prouvé : dénomination et forme de la structure (association, SRL…), avocats et barreau(x)
d'inscription, adresse du cabinet, **numéro d'entreprise (BCE)** de chaque structure ou avocat (tiré de la base KYN ou
du site), e-mail, téléphone, Ordre de rattachement (Ordre des avocats du barreau de Namur, Ordre des barreaux
francophones et germanophone AVOCATS.BE) et renvoi aux règles professionnelles (lien vers le code de déontologie :
**`https://avocats.be/deontologie`**, réponse 200 vérifiée le 24/12/2026 ; jamais `/fr/deontologie` ni
`/index.php/fr/deontologie`, qui répondent 404, ni la seule racine `https://avocats.be` : au lot 1, les 15 cabinets
ont eu un lien mauvais ou absent, et 15 sites de 6 cabinets n'ont toujours pas de lien valide en fin de lot ; le PDF
du code sur avocats.be est aussi valide), assureur de responsabilité civile professionnelle s'il est publié, TVA s'il est publiée, protection des
données (RGPD : responsable du traitement = le cabinet ; contact ; **(v3)** si la politique de vie privée du cabinet
désigne nommément un autre responsable, par exemple chaque avocat pour ses dossiers, on reprend ses mots exacts : ce
n'est pas un F0 ; le paragraphe « protection des données » est obligatoire, un simple lien ne suffit pas) sans inventer de délégué ni d'adresse de contact
non publiée (v2). Les avocats inscrits en
Belgique sont couverts par l'assurance RC collective de leur Ordre : on ne cite un assureur que si le site le fait.
**(v2) Contrôle de la page Mentions** (4 cabinets incomplets au lot 1) : chaque avocat présenté sur le site avec son
barreau prouvé, chaque `bce` des personnes et structures présentées, chaque adresse, téléphone (`tel:`) et e-mail
(`mailto:`) publiés y figurent ; grep de chacun sur le HTML de la page. Une fonction qui garde un état (sessionStorage,
cookie) se décrit dans le paragraphe vie privée.

## 8. Ton et forme

- Sobre, clair, digne de confiance, vouvoiement, phrases courtes ; le vocabulaire juridique est expliqué une fois.
- Clichés interdits (`FICHE-METIER.md` § Clichés) : balance, marteau de juge (absent des tribunaux belges), Thémis,
  colonnes, mur de livres, poignée de main, stylo plume ; bleu marine + or ou bordeaux + or avec serif en capitales
  espacées par réflexe ; « votre partenaire juridique de confiance », « l'excellence du droit », citations latines ;
  grille d'icônes de matières aux textes identiques.
- **Accessibilité** (public souvent en situation de stress, âgé ou peu à l'aise avec le numérique) : WCAG 2.2 AA,
  corps ≥ 17 px, contraste AA partout, cibles 44 px, téléphone et adresse lisibles dès le premier écran mobile,
  aucun texte en image, formulaire étiqueté, motion réduite respectée, langage clair. **(v2)** Le corps ≥ 17 px vaut
  aussi pour les textes secondaires (mise en garde, messages, sommaire, pied, Mentions) : les jetons `--t-s`/`--t-xs`
  des gabarits sont sous 17 px (5 cabinets au lot 1). Téléphone et adresse au premier écran se mesurent à 320, 360 et
  390 px et entre 900 et 1100 px de large (6 cabinets au lot 1 : en-tête qui les cache à une largeur intermédiaire). Aucun
  mouvement de repos sans fin : il s'arrête après 5 s au plus (WCAG 2.2.2 ; 5 cabinets au lot 1, `gsap.ticker` en
  boucle). **(v3)** Le pied KYW (`packages/kyw-footer`, `.75rem` = 12 px, paquet partagé qu'on ne modifie pas) se
  surcharge dans la feuille du site dès la phase 1 : `body .kyw-footer, body .kyw-footer * { font-size: 1.0625rem }`
  (19 sites sur 27 du lot 11 restés à 12 px). Polices auto-hébergées en woff2 (aucune requête à Google Fonts : RGPD et CLS ; 4 sites legacy en fin de lot).
- Parcours prioritaires : (1) appeler / écrire, (2) prendre rendez-vous (comment se passe le premier rendez-vous,
  documents à apporter seulement si le cabinet les publie), (3) trouver la matière, (4) venir au cabinet (adresse,
  accès, PMR si publié).

## 9. Contrôle (relecteur, réviseur, anti-slop, correction)

Chaque manquement aux § 1 à 7 est un finding **F0 / bloquant**, catégorie `deontologie` : avis ou témoignage,
chiffre, promesse, comparaison, « spécialiste » non prouvé, tarif ou fait inventé, formulaire sans mise en garde, cas
client. Grep minimal sur `dist/<slug>/<variante>/` (à lancer par le relecteur et la correction) :
`grep -rioE "spécialis|expert|préférenti|meilleur|n°1|leader|excellence|garanti|gagn|succès|réussite|témoignage|avis client|ils nous font confiance|[0-9]+ ?(ans|dossiers|clients|%)|à partir de|no win|étoiles|★" dist/<slug>/<variante>/ --include=*.html`
puis lecture de chaque occurrence (une date d'inscription sourcée ou « spécialiste » prouvé peuvent rester).

**(v2) Contrôles que le grep ne voit pas** (ils ont manqué au lot 1 jusqu'à la correction) :
1. `bash agents/avocat/v3/controle-metier.sh <slug> <variante>` (par `scripts/q.sh <slug>-<variante>-metier`) : code
   HTTP de chaque lien avocats.be et présence de `https://avocats.be/deontologie`, polices tierces, notes de travail,
   chaque montant « € » avec sa phrase et ses pages, valeurs fictives des formulaires, titres en question, pied KYW et
   noindex par page, 404 du site ; (v3) « préférentiel », crédit photo, paragraphe « protection des données » des
   Mentions, taille du pied KYW. Chaque ligne ALERTE se juge.
2. Couples avocat ↔ matière : pour chaque lien fiche → matière et chaque liste d'avocats d'une matière, comparer à
   `donnees.json` (`avocats[].matieres`) et au texte source, par script, sur toutes les matières.
3. Tarifs : chaque montant contre la phrase et le tableau source entiers (conditions, colonnes, cumuls, majorations).
4. Mentions : chaque élément du § 7 cherché dans le HTML de la page Mentions.
5. Textes générés hors HTML statique : messages posés par script (`textContent`, `replaceChildren`), `og:image`
   (texte du hero à jour) et `alt` se relisent aussi.
6. **(v3)** Textes réécrits par l'anti-slop (tableau « avant → après » de `ANTISLOP.md`) : chacun se compare à la phrase
   source ; une réécriture qui ajoute une définition, un effet ou une procédure absents de la source est un F0.
7. **(v3)** Couples avocat ↔ matière dans les DEUX sens (attributions non prouvées ET matières d'une fiche perdues
   par un index), sur chaque vue qui les affiche (accueil, tableau, page Matières, fiche, méta), apostrophes normalisées.
