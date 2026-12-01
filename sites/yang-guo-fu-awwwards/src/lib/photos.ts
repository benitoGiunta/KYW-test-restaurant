// Visuels de l'enseigne (data/restaurants/yang-guo-fu/photos/), servis par astro:assets.
// Ce sont des visuels de marque, pas des photos du local namurois (aucune photo de salle, façade ou équipe).
import hero from '../assets/photos/01-hero-bol-bouillon-roche.jpg';
import crevettes from '../assets/photos/02-bol-crevettes-mais.jpg';
import clair from '../assets/photos/03-bol-fond-clair.jpg';
import affiche from '../assets/photos/04-affiche-orange-logo.jpg';
import os from '../assets/photos/05-bouillon-creme-crevettes.jpg';
import tomate from '../assets/photos/06-bouillon-tomate.jpg';
import pimente from '../assets/photos/07-nouilles-sauce-arachide.jpg';
import tomyum from '../assets/photos/08-bouillon-tom-yum.jpg';

export const photos = {
  hero: { src: hero, alt: 'Un bol blanc de malatang en bouillon ambré, entouré de ramequins de condiments, sur une ardoise sombre.' },
  crevettes: { src: crevettes, alt: 'Un bol noir garni de crevettes, tomates, maïs, champignons et nouilles, posé sur un rond de corde.' },
  clair: { src: clair, alt: 'Vue de dessus d’un bol noir garni de crevettes, tomates, maïs, viandes et nouilles, avec des baguettes, sur fond clair.' },
  affiche: { src: affiche, alt: 'Affiche orange de l’enseigne : logo Yangguofu et un bol de malatang en éclaboussure de bouillon.' },
  os: { src: os, alt: 'Bol de bouillon clair garni de crevettes, brocoli et viandes, éclaboussure de bouillon sur fond orange.' },
  tomate: { src: tomate, alt: 'Bol de bouillon de tomates rouge, tomates fraîches et os, entouré de casiers d’ingrédients.' },
  pimente: { src: pimente, alt: 'Bol de nouilles et de légumes nappés d’une sauce pimentée, sur fond rouge.' },
  tomyum: { src: tomyum, alt: 'Bol de bouillon rouge garni de fruits de mer et de légumes, posé sur un napperon tressé.' },
} as const;
export const credit = 'Photos : Yangguofu Namur (visuels de l’enseigne)';
