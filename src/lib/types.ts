export interface Product {
  id: string
  name: string
  category: 'table' | 'chaise' | 'armoire' | 'buffet' | 'lit' | 'bureau'
  price: number
  description: string
  material: string
  dimensions: { width: number; height: number; depth: number }
  images: string[] // chemins relatifs dans /public/images/
  featured: boolean
  inStock: boolean
  craftTime: string // ex: "3-4 semaines"
}

export interface CartItem {
  product: Product
  quantity: number
}
