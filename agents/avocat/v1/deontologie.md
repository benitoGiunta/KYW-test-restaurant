# Règles du corps de métier « avocats » (v1, 23/12/2026)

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
- **Photos** : celles du site du cabinet d'abord. Une photo libre (`photos.mjs`, thème Hallmark) ne montre jamais une
  personne présentée comme avocat ou client, ni un palais, une balance, un marteau ou des livres reliés (clichés). On
  préfère la composition typographique ou une photo de lieu réel (façade, Namur) clairement non attribuée au cabinet.
- **Textes génériques** sur une matière (ce que recouvre le droit de la famille, ce qu'est l'aide juridique) : permis
  seulement s'ils sont **exacts en droit belge**, sans chiffre, et formulés comme une information générale, pas comme un
  engagement du cabinet. En cas de doute : ne pas écrire.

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
   faiblesse (« Vous venez d'avoir un accident ? Appelez-nous maintenant »).
7. **Prix d'appel** : pas de « à partir de », de prix minimum ni de tarif isolé ; un tarif publié par le cabinet est
   repris tel quel, avec les services qu'il couvre et la façon dont les frais sont facturés (OVB art. 87).
8. **Publicité pour des tiers** ou liens qui atteignent l'indépendance ou la dignité (art. 4.11 § 3) : pas de
   partenaires commerciaux mis en avant.
9. **Fonctions judiciaires et mandats politiques** : seulement dans la fiche (CV) de l'avocat, jamais en argument.

## 3. Titres, matières, spécialisations (art. 4.6, 4.60 à 4.70 bis, 5.4)

- L'avocat peut **énumérer les matières** et modes alternatifs (médiation, droit collaboratif) qu'il pratique
  habituellement : on reprend la liste et les mots du site du cabinet. Vocabulaire : « matières », « domaines
  d'intervention », « activités préférentielles » ; jamais « expert de », « spécialiste en », « spécialisé dans ».
- **Titre de spécialiste** : seulement si le site du cabinet ou l'annuaire de l'Ordre le dit (titre reconnu par
  l'Ordre, deux matières au plus) ; source citée dans `donnees.json`. Sinon, aucun « spécialiste » ni terme analogue.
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
- Jamais de cas client (même anonymisé et inventé) ni de « dossier type » raconté comme vécu.
- Pas de consultation ou d'avis personnalisé en ligne (pas de chat « parlez à un avocat », pas de simulateur qui
  conclut sur une situation).

## 5. Honoraires (art. 5.18 à 5.22 ; C. jud. art. 446ter)

- La page « Honoraires » n'existe que si le site du cabinet publie quelque chose (méthode, taux horaire, forfait,
  provision, premier rendez-vous). Sinon, un paragraphe factuel général peut figurer : l'avocat informe le client, dès
  le premier rendez-vous, de la méthode de calcul de ses honoraires, frais et débours ; possibilité d'une protection
  juridique (assurance) ; aide juridique sous conditions. **Aucun montant** qui ne vienne pas du cabinet.
- Jamais « no win no fee », « payé seulement en cas de succès » (pacte de quota litis interdit).
- TVA : 21 % sur les honoraires d'avocat (depuis 2014), à ne citer que si le cabinet publie ses tarifs.

## 6. Aide juridique (art. 5.10)

- Mentionnée seulement si le cabinet la mentionne (« intervient dans le cadre de l'aide juridique », « pro deo »).
  Formulation exacte : aide juridique de première ligne (premiers conseils, gratuite) ; de deuxième ligne (avocat
  désigné par le Bureau d'aide juridique (BAJ) de Namur, gratuite ou partiellement gratuite selon les revenus). Pas de
  seuils de revenus (ils changent chaque année) : lien vers le BAJ ou avocats.be.

## 7. Mentions légales du site (page « Mentions », obligatoire)

Seulement ce qui est prouvé : dénomination et forme de la structure (association, SRL…), avocats et barreau(x)
d'inscription, adresse du cabinet, **numéro d'entreprise (BCE)** de chaque structure ou avocat (tiré de la base KYN ou
du site), e-mail, téléphone, Ordre de rattachement (Ordre des avocats du barreau de Namur, Ordre des barreaux
francophones et germanophone AVOCATS.BE) et renvoi aux règles professionnelles (lien vers le code de déontologie sur
avocats.be), assureur de responsabilité civile professionnelle s'il est publié, TVA s'il est publiée, protection des
données (RGPD : responsable du traitement = le cabinet ; contact) sans inventer de délégué. Les avocats inscrits en
Belgique sont couverts par l'assurance RC collective de leur Ordre : on ne cite un assureur que si le site le fait.

## 8. Ton et forme

- Sobre, clair, digne de confiance, vouvoiement, phrases courtes ; le vocabulaire juridique est expliqué une fois.
- Clichés interdits (`FICHE-METIER.md` § Clichés) : balance, marteau de juge (absent des tribunaux belges), Thémis,
  colonnes, mur de livres, poignée de main, stylo plume ; bleu marine + or ou bordeaux + or avec serif en capitales
  espacées par réflexe ; « votre partenaire juridique de confiance », « l'excellence du droit », citations latines ;
  grille d'icônes de matières aux textes identiques.
- **Accessibilité** (public souvent en situation de stress, âgé ou peu à l'aise avec le numérique) : WCAG 2.2 AA,
  corps ≥ 17 px, contraste AA partout, cibles 44 px, téléphone et adresse lisibles dès le premier écran mobile,
  aucun texte en image, formulaire étiqueté, motion réduite respectée, langage clair.
- Parcours prioritaires : (1) appeler / écrire, (2) prendre rendez-vous (comment se passe le premier rendez-vous,
  documents à apporter seulement si le cabinet les publie), (3) trouver la matière, (4) venir au cabinet (adresse,
  accès, PMR si publié).

## 9. Contrôle (relecteur, réviseur, anti-slop, correction)

Chaque manquement aux § 1 à 7 est un finding **F0 / bloquant**, catégorie `deontologie` : avis ou témoignage,
chiffre, promesse, comparaison, « spécialiste » non prouvé, tarif ou fait inventé, formulaire sans mise en garde, cas
client. Grep minimal sur `dist/<slug>/<variante>/` (à lancer par le relecteur et la correction) :
`grep -rioE "spécialis|expert|meilleur|n°1|leader|excellence|garanti|gagn|succès|réussite|témoignage|avis client|ils nous font confiance|[0-9]+ ?(ans|dossiers|clients|%)|à partir de|no win|étoiles|★" dist/<slug>/<variante>/ --include=*.html`
puis lecture de chaque occurrence (une date d'inscription sourcée ou « spécialiste » prouvé peuvent rester).
