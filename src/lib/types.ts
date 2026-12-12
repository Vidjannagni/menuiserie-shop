// Catégorie créée depuis /admin ; l'id est un identifiant court dérivé du nom (ex. « tables-basses »)
export interface Category {
  id: string
  name: string
}

// Caractéristique libre d'un meuble, ex. { label: 'Finition', value: 'Huile naturelle' }
export interface Characteristic {
  label: string
  value: string
}

export interface Dimensions {
  width: number // largeur, cm
  height: number // hauteur, cm
  depth: number // profondeur, cm
}

// Informations facultatives qui décrivent un meuble
export interface ProductDetails {
  category?: string // id d'une Category
  material?: string
  craftTime?: string // ex: "3-4 semaines"
  dimensions?: Dimensions
  characteristics?: Characteristic[]
}

export interface Product extends ProductDetails {
  id: string
  name: string
  price: number // en FCFA (XOF)
  description: string
  images: string[] // chemins publics, ex. /media/abc123.jpg ou /images/xxx.jpg
  featured: boolean
  inStock: boolean
  // Nom de la catégorie, ajouté à la lecture (non enregistré dans products.json)
  categoryName?: string
}

// Coordonnées de l'atelier, modifiables dans l'administration
export interface Settings {
  whatsapp: string // chiffres avec indicatif, ex. +2290190101902 — reçoit les commandes
  phone: string // numéro affiché ; vide = on affiche le numéro WhatsApp
  email: string // optionnel
  location: string // ex. « Cotonou, Bénin »
}

export interface CartItem {
  product: Product
  quantity: number
}
