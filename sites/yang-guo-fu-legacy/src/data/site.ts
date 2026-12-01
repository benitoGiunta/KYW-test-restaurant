// Données : data/restaurants/yang-guo-fu/{donnees.json,dossier.md}, site-actuel/page.html. Rien d'inventé ; manques en `fill`.
const nb = ' ';
export const resto = {
  nom: 'Yangguofu Malatang Namur',
  court: 'Yangguofu',
  adresse: ['Rue Saint-Jacques 30', '5000 Namur'],
  tel: '081 60 08 89', telHref: 'tel:+3281600889',
  commande: 'https://yangguofubelgium.be/online_order/',
  origine: 'https://yangguofubelgium.be/index.php?lang=fr',
  origineEn: 'https://yangguofubelgium.be/index.php?lang=en',
  carte: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2539.704674214743!2d4.861406676613559!3d50.4652238862998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c199ae10373319%3A0x9bceabbf51cf9218!2sYangguofu%20Malatang%20Namur!5e0!3m2!1sen!2sbe!4v1753303577757!5m2!1sen!2sbe',
  prix: `3,49${nb}€`, parPoids: `3,49${nb}€${nb}/${nb}100${nb}g`, minimum: `400${nb}g`,
};
export const horaires = [
  ['Lundi', true], ['Mardi', true], ['Mercredi', true], ['Jeudi', true], ['Vendredi', true], ['Samedi', true], ['Dimanche', false],
] as [string, boolean][];
export const midi = ['12:00', '15:00'], soir = ['18:00', '22:00'];
export const glyphes = [
  { c: '麻', py: 'má', t: 'la sensation de picotement provoquée par le poivre du Sichuan' },
  { c: '辣', py: 'là', t: 'le piquant du piment' },
  { c: '烫', py: 'tàng', t: 'la chaleur brûlante de la cuisson' },
];
export const gestes = [
  'Prenez un bol et une pince',
  'Sélectionnez vos ingrédients et vos boissons',
  'Choisissez une saveur',
  'Préparez votre propre sauce',
];
export const bouillons = [
  { nom: 'Bouillon d’os de bœuf aux herbes classique', zh: '经典草本骨汤', note: 'Léger, moyen ou extra épicé', feu: 3, vegan: false, img: 'bouillon-os', alt: 'Bol à bouillon clair garni de crevettes, brocoli et viandes' },
  { nom: 'Bouillon de tomates aigre-doux', zh: '酸甜番茄汤', note: 'Aigre-doux', feu: 0, vegan: true, img: 'bouillon-tomate', alt: 'Bol à bouillon de tomates, tomates fraîches et os' },
  { nom: 'Mélange pimenté au beurre de cacahuète', zh: '石磨醇香麻辣拌', note: 'Légèrement épicé', feu: 1, vegan: true, img: 'bouillon-cacahuete', alt: 'Bol de nouilles et légumes en sauce épicée' },
  { nom: 'Bouillon de tom yum épicé et acidulé', zh: '酸辣冬阴功', note: 'Légèrement épicé', feu: 1, vegan: false, img: 'bouillon-tom-yum', alt: 'Bol de bouillon rouge garni de fruits de mer et de légumes' },
];
export const sauces = [
  { nom: 'Sauce classique', zh: '国福力荐百搭招牌味碟', note: 'Se marie avec tous les bouillons', compo: 'Petits piments, sauce cacahuète et sésame, huile de piment, coriandre, sucre' },
  { nom: 'Aigre et épicé', zh: '秘制酸辣风味碟', note: '', compo: 'Sauce cacahuète et sésame, huile de piment, petits piments' },
  { nom: 'Saveur du Sichuan', zh: '吃嘛嘛香味碟', note: '', compo: 'Sauce cacahuète et sésame, coriandre, huile de sésame, huile de piment, oignons verts, petits piments' },
  { nom: 'Pour le bouillon de tomates', zh: '番茄风味碟', note: '', compo: 'Ail, coriandre, huile de piment, huile de sésame' },
  { nom: 'Pour le bouillon d’os de bœuf', zh: '骨汤搭档味碟', note: '', compo: 'Sauce cacahuète et sésame, sauce huître, oignons verts, petits piments, huile de piment' },
  { nom: 'Sauce spéciale maison', zh: '拌你左右味碟', note: '', compo: 'Sauce cacahuète et sésame, huile de piment' },
];
