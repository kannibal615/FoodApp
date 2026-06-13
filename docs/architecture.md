# Architecture Foodie

Foodie est un monorepo TypeScript avec quatre surfaces synchronisées : application client web/mobile, tablette restaurant, application livreur et back-office administrateur.

## Applications
- `apps/web-client` : parcours client React/Vite couvrant onboarding, auth, adresse, restaurants, menu, produit, panier, paiement, confirmation, tracking, historique, favoris, profil et support.
- `apps/mobile-customer` : cible Expo React Native partageant la navigation client et les types métier.
- `apps/restaurant-tablet` : interface tablette Android pour réception, acceptation, préparation, disponibilité catalogue, promotions et statistiques.
- `apps/mobile-driver` : application livreur Expo pour disponibilité, missions, GPS, validation des étapes, preuve de livraison, gains et incidents.
- `apps/admin` : back-office desktop pour opérations, restaurants, livreurs, clients, commandes, marketing, finance, zones et paramètres globaux.

## Backend Supabase
- PostgreSQL + PostGIS pour géolocalisation restaurants, zones, adresses et livreurs.
- Supabase Auth + JWT avec rôles `customer`, `restaurant`, `driver` et `admin`.
- RLS par rôle métier sur profils, commandes, catalogues, adresses, preuves de livraison et audit logs.
- Realtime sur `orders`, `order_events`, `driver_locations`, `delivery_assignments` pour synchroniser les 4 applications.
- Storage pour photos produits, preuves de livraison, factures et pièces justificatives restaurant/livreur.
- Edge Function `dispatch-order` pour scorer les livreurs et retourner l'affectation optimale.

## Flux commande
1. Le client choisit une adresse, filtre les restaurants, compose un panier et paie via Stripe Connect.
2. Le restaurant reçoit l'événement Realtime, accepte/refuse et annonce un temps de préparation.
3. La fonction dispatch calcule le meilleur livreur avec ETA restaurant, attente, distance, retards, refus et fiabilité.
4. Le livreur valide arrivée restaurant, pickup, arrivée client, preuve de livraison et incidents éventuels.
5. Le client suit l'état et la position en temps réel, note la commande et peut ouvrir un ticket support.
6. L'administrateur suit KPIs live, litiges, promotions, paiements, commissions, reversements et factures.

## Installation locale
1. Installer les dépendances : `npm install`.
2. Vérifier le cœur TypeScript : `npm run typecheck`.
3. Lancer le prototype web : `npm run dev`.
4. Appliquer les migrations Supabase dans l'ordre `001`, `002`, puis `003`.
