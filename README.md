# M’kaly

Site vitrine responsive d’une page pour M’kaly, construit avec Angular 20, TypeScript et Tailwind CSS.

## Démarrage

```bash
npm install
npm start
```

## Contenu et photographies

Les informations de la carte, les prix, les coordonnées, les réseaux et les références aux photographies sont regroupés dans `src/app/content.ts`. Les informations métier source sont dans `src/info.md`. Les photographies originales sont conservées sans modification dans `src/photos/`; leurs copies WebP optimisées pour le site se trouvent dans `public/images/`.

Les produits sans photographie dédiée utilisent un visuel neutre, sans photo d’un autre produit. Les prix de boisson distinguent les formats PM et GM.

## Production et Cloudflare Pages

```bash
npm run build
```

Déployer le contenu de `dist/mkaly/browser` sur Cloudflare Pages. Aucun backend ni service de commande n’est requis.

## Tests

```bash
npm test -- --watch=false
```
