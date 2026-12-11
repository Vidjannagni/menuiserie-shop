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
3. Dans la section **Catégories**, créez les catégories de votre catalogue (Tables basses, Consoles, Lits...). Vous pouvez les renommer ou les supprimer : un meuble dont la catégorie est supprimée reste en ligne, sans catégorie.
4. Remplissez « Ajouter un meuble » :
   - obligatoires : 1 à 8 photos (JPG, PNG ou WebP, 8 Mo max), nom, prix en MAD ;
   - facultatifs : description, catégorie, matériau, délai de fabrication, dimensions (largeur, profondeur, hauteur en cm, les trois ou aucune) et autres caractéristiques libres (par exemple « Finition : huile naturelle »).
5. Le meuble apparaît tout de suite sur le site. Chaque champ se modifie ensuite depuis la liste « Meubles en ligne » (bouton « Catégorie et caractéristiques »), et le meuble peut être mis en avant sur l'accueil ou supprimé.

Sur le site, les boutons de filtre du catalogue n'existent que pour les catégories qui contiennent au moins un meuble, et la fiche d'un meuble n'affiche que les informations renseignées.

Au premier lancement, le catalogue contient 6 catégories et 8 meubles de démonstration : supprimez-les depuis /admin quand vos vrais meubles sont en ligne.

Les meubles sont enregistrés dans `data/products.json`, les catégories dans `data/categories.json` et les photos dans `data/uploads/` (dossier ignoré par git : sauvegardez-le). Ce stockage sur disque fonctionne sur votre ordinateur ou sur un serveur classique ; il ne convient pas à un hébergement sans disque persistant comme Vercel. Pour cela, remplacez `src/lib/catalog.ts` par une base de données (le schéma Prisma est prêt).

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

- Base de données (Prisma + PostgreSQL) si l'hébergement l'exige.
- Paiement et gestion des commandes.
- Menu mobile, modification des photos d'un meuble existant, suivi des commandes.
