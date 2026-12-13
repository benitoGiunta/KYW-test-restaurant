export interface Tarif { prix: string; detail: string | null }
/** n = Namur, g = Grez-Doiceau ; null = non relevé pour cet établissement. */
export interface CartePlat { num: number | null; nom: string; description: string; piquant: boolean; n: Tarif | null; g: Tarif | null }
export interface Categorie { categorie: string; plats: CartePlat[] }
