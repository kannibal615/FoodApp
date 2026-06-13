# Foodie — Prototype livraison de repas

Ce dépôt contient un prototype TypeScript/Vite pour visualiser l'app client Foodie et préparer les surfaces restaurant, livreur et back-office.

## Voir le projet dans GitHub Codespaces

1. Ouvre le dépôt GitHub.
2. Clique sur **Code**.
3. Va dans l'onglet **Codespaces**.
4. Clique sur **Create codespace on current branch**.
5. Attends que Codespaces termine l'installation automatique (`npm install`).
6. Dans le terminal Codespaces, lance :

```bash
npm run dev
```

7. Quand Codespaces détecte le port `5173`, clique sur **Open in Browser**.
8. Si tu es sur téléphone, ouvre l'onglet **Ports**, mets le port `5173` en visibilité **Public** si nécessaire, puis copie l'URL générée.

## Commandes utiles

```bash
npm install
npm run dev
npm run typecheck
npm run lint
```

## Ce qui est visible aujourd'hui

- La page web principale charge `index.html`.
- `index.html` monte l'entrée React `apps/web-client/src/main.tsx`.
- Cette entrée affiche `CustomerApp`, le prototype de l'app client.

Les modules admin, restaurant et livreur existent dans `apps/`, mais ils ne sont pas encore exposés via des routes séparées comme `/admin`, `/restaurant` ou `/driver`.

## Si tu ne vois rien dans Codespaces

- Vérifie que le terminal est bien dans le dossier du projet.
- Relance `npm install` si `node_modules` n'existe pas.
- Lance `npm run dev`.
- Ouvre le port `5173` depuis l'onglet **Ports**.
- Si la page est blanche, ouvre la console navigateur et vérifie les erreurs.

## Structure rapide

```text
apps/web-client          Prototype web client
apps/admin               Module dashboard admin
apps/restaurant-tablet   Module restaurant tablette
apps/mobile-driver       Module mission livreur
apps/mobile-customer     Navigation client mobile
packages/shared          Types, fixtures, algorithmes, design system
supabase                 Migrations SQL et Edge Function dispatch
```
