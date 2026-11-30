// Photos : aucune photo propre au client. Hero = image générique Takeaway.com (placeholder: true, signalée sur la page).
import hero from '../assets/photos/01-hero-generique-takeaway.jpg';
import logo from '../assets/photos/05-logo.png';

export const photos = {
  hero: { src: hero, alt: 'Pizzas cuites vues du dessus, sorties du four, croûte dorée et garnitures fondues (image illustrative).', placeholder: true },
  logo: { src: logo, alt: 'Logo Pizzeria Napoli, texte noir et tricolore italien.', placeholder: false },
} as const;
export type CleePhoto = keyof typeof photos;
