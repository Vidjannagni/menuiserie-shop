# Atelier Bois — boutique en ligne de meubles de menuiserie

Application e-commerce (Next.js 14, TypeScript, Tailwind CSS, Zustand) pour vendre des meubles en bois massif fabriqués à la main.

## Démarrer

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Ajouter vos photos de meubles

1. Copiez vos photos dans `public/images/` (par exemple `table-sahel.jpg`).
2. Dans `src/lib/data.ts`, remplacez `/images/placeholder.jpg` par `/images/table-sahel.jpg` dans le champ `images` du produit concerné. Un produit peut avoir plusieurs images ; la première sert de vignette.
3. Format conseillé : JPG ou WebP, ratio 4:5, 1600 px de côté long, moins de 400 Ko.

## Structure

```
src/
  app/                 Pages (accueil, catalogue, fiche produit, panier, atelier)
  components/
    layout/            Navbar, Footer
    home/              Sections de la page d'accueil
    products/          Carte, grille, filtres, catalogue, bouton d'ajout au panier
    ui/                Button, Badge
  lib/                 Types et données produits (mock)
  store/cart.ts        Panier (Zustand, sauvegardé dans le navigateur)
prisma/schema.prisma   Schéma de base de données pour la suite
```

## Design

- Palette : sable `#E8DFD0`, cendre `#F5F0E8`, noyer `#2C1F14`, teck `#8B6343`, fer `#4A4035`, grain `#D4C4A8`.
- Typographie : Playfair Display (titres), Inter (texte).
- Coins à 2 px, une seule animation d'entrée de page, focus clavier visible, mouvement réduit respecté.

## Prochaines étapes

- Remplacer les données mock par la base de données (Prisma + PostgreSQL).
- Paiement et gestion des commandes.
- Menu mobile, galerie multi-photos par produit, back-office pour l'atelier.
