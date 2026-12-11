# Atelier Bois — boutique en ligne de meubles de menuiserie

Application e-commerce (Next.js 14, TypeScript, Tailwind CSS, Zustand) pour vendre des meubles en bois massif fabriqués à la main.

## Démarrer

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Ajouter vos meubles (photos et prix)

1. Copiez `.env.example` en `.env.local` et choisissez un mot de passe : `ADMIN_PASSWORD=...`
2. Lancez `npm run dev` et ouvrez http://localhost:3000/admin.
3. Connectez-vous, puis remplissez « Ajouter un meuble » : photos (JPG, PNG ou WebP, 8 Mo max, 8 photos max), nom, prix en MAD, description facultative.
4. Le meuble apparaît tout de suite sur le site. Vous pouvez ensuite modifier son nom, son prix ou sa description, le mettre en avant sur l'accueil, ou le supprimer.

Au premier lancement, le catalogue contient 8 meubles de démonstration : supprimez-les depuis /admin quand vos vrais meubles sont en ligne.

Les meubles sont enregistrés dans `data/products.json` et les photos dans `data/uploads/` (dossier ignoré par git : sauvegardez-le). Ce stockage sur disque fonctionne sur votre ordinateur ou sur un serveur classique ; il ne convient pas à un hébergement sans disque persistant comme Vercel. Pour cela, remplacez `src/lib/catalog.ts` par une base de données (le schéma Prisma est prêt).

La catégorie des meubles est facultative pour l'instant : les filtres par catégorie n'apparaissent que lorsqu'un meuble en a une.

## Structure

```
src/
  app/                 Pages (accueil, catalogue, fiche produit, panier, atelier, admin) et routes d'API
  components/
    layout/            Navbar, Footer
    home/              Sections de la page d'accueil
    products/          Carte, grille, filtres, catalogue, galerie photo, bouton d'ajout au panier
    admin/             Connexion, formulaire d'ajout, liste de gestion
    ui/                Button, Badge
  lib/                 Types, stockage des meubles (catalog.ts), authentification admin (auth.ts)
  store/cart.ts        Panier (Zustand, sauvegardé dans le navigateur)
prisma/schema.prisma   Schéma de base de données pour la suite
```

## Design

- Palette : sable `#E8DFD0`, cendre `#F5F0E8`, noyer `#2C1F14`, teck `#8B6343`, fer `#4A4035`, grain `#D4C4A8`.
- Typographie : Playfair Display (titres), Inter (texte).
- Coins à 2 px, une seule animation d'entrée de page, focus clavier visible, mouvement réduit respecté.

## Prochaines étapes

- Définir les catégories, puis la base de données (Prisma + PostgreSQL) si l'hébergement l'exige.
- Paiement et gestion des commandes.
- Menu mobile, modification des photos d'un meuble existant, suivi des commandes.
