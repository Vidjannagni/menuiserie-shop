import { Product } from './types'

// Données mock — remplacer les images par de vraies photos dans /public/images/
export const products: Product[] = [
  {
    id: 'table-basse-teck-001',
    name: 'Table basse Sahel',
    category: 'table',
    price: 3800,
    description:
      'Table basse en teck massif travaillé à la main. Les veines naturelles du bois sont préservées et mises en valeur par une finition huile naturelle. Chaque pièce est unique.',
    material: 'Teck massif, huile naturelle',
    dimensions: { width: 120, height: 42, depth: 60 },
    images: ['/images/placeholder.jpg'],
    featured: true,
    inStock: true,
    craftTime: '2-3 semaines',
  },
  {
    id: 'armoire-acajou-002',
    name: 'Armoire coloniale Baobab',
    category: 'armoire',
    price: 18500,
    description:
      "Armoire deux portes en acajou massif d'origine béninoise. Structure robuste, ferrures en laiton forgé, intérieur compartimenté. Un meuble qui traverse les générations.",
    material: 'Acajou massif, laiton forgé',
    dimensions: { width: 110, height: 210, depth: 55 },
    images: ['/images/placeholder.jpg'],
    featured: true,
    inStock: true,
    craftTime: '5-6 semaines',
  },
  {
    id: 'buffet-enfilade-003',
    name: 'Buffet enfilade Kora',
    category: 'buffet',
    price: 9200,
    description:
      'Buffet bas quatre portes en noyer et frêne. Design épuré, poignées bois taillées dans la masse. Intérieur ajustable selon vos besoins de rangement.',
    material: 'Noyer et frêne massif',
    dimensions: { width: 180, height: 75, depth: 45 },
    images: ['/images/placeholder.jpg'],
    featured: true,
    inStock: true,
    craftTime: '4-5 semaines',
  },
  {
    id: 'lit-noyer-004',
    name: 'Lit Iroko',
    category: 'lit',
    price: 14500,
    description:
      "Lit deux places en noyer africain, tête de lit sculptée à la main. Structure massive et stable, finition cire d'abeille. Livré sans sommier ni matelas.",
    material: 'Noyer africain, cire naturelle',
    dimensions: { width: 160, height: 90, depth: 210 },
    images: ['/images/placeholder.jpg'],
    featured: false,
    inStock: true,
    craftTime: '6-7 semaines',
  },
  {
    id: 'bureau-atelier-005',
    name: 'Bureau Atelier',
    category: 'bureau',
    price: 7400,
    description:
      "Bureau à plateau large en chêne massif, pieds carrés en métal peint anthracite. Un meuble de travail pensé pour durer, avec deux tiroirs latéraux et un espace câbles intégré.",
    material: 'Chêne massif, acier peint',
    dimensions: { width: 150, height: 76, depth: 70 },
    images: ['/images/placeholder.jpg'],
    featured: false,
    inStock: true,
    craftTime: '3-4 semaines',
  },
  {
    id: 'chaise-sculpturale-006',
    name: 'Chaise Tamale',
    category: 'chaise',
    price: 1800,
    description:
      'Chaise sculpturale en sipo massif, assise légèrement inclinée pour un confort naturel. Finition huile tung. Vendue à l\'unité ou en set de 4.',
    material: 'Sipo massif, huile tung',
    dimensions: { width: 46, height: 88, depth: 50 },
    images: ['/images/placeholder.jpg'],
    featured: false,
    inStock: true,
    craftTime: '2-3 semaines',
  },
  {
    id: 'table-manger-007',
    name: 'Table à manger Ouidah',
    category: 'table',
    price: 24000,
    description:
      "Grande table familiale en acajou massif pour 8 personnes. Plateau d'un seul tenant issu d'une pièce de bois exceptionnelle. Pieds tournés à la main, finition laque mate.",
    material: 'Acajou massif, laque mate',
    dimensions: { width: 240, height: 76, depth: 100 },
    images: ['/images/placeholder.jpg'],
    featured: false,
    inStock: false,
    craftTime: '8-10 semaines',
  },
  {
    id: 'bibliotheque-008',
    name: 'Bibliothèque Cotonou',
    category: 'buffet',
    price: 11800,
    description:
      'Bibliothèque sur mesure en frêne massif, cinq étagères réglables, socle surélevé. Peut être réalisée en plusieurs longueurs selon votre espace. Chaque commande est unique.',
    material: 'Frêne massif',
    dimensions: { width: 160, height: 200, depth: 35 },
    images: ['/images/placeholder.jpg'],
    featured: false,
    inStock: true,
    craftTime: '5-6 semaines',
  },
]

// Renvoie un produit par son id
export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

// Renvoie les produits similaires (même catégorie, différent id)
export function getSimilarProducts(product: Product, count = 3): Product[] {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, count)
}

// Produits mis en avant sur la page d'accueil
export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured)
}
