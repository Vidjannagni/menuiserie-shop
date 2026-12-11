export type ProductCategory = 'table' | 'chaise' | 'armoire' | 'buffet' | 'lit' | 'bureau'

export interface Product {
  id: string
  name: string
  // La catégorie est facultative : elle sera définie plus tard
  category?: ProductCategory
  price: number // en MAD
  description: string
  material?: string
  dimensions?: { width: number; height: number; depth: number }
  images: string[] // chemins publics, ex. /media/abc123.jpg ou /images/xxx.jpg
  featured: boolean
  inStock: boolean
  craftTime?: string // ex: "3-4 semaines"
}

export interface CartItem {
  product: Product
  quantity: number
}
