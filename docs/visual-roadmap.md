# Prochaines étapes pour obtenir un rendu proche des maquettes

Ce document transforme les maquettes jointes en plan d'exécution concret pour les 4 surfaces : app client, app restaurant, app livreur et back-office web.

## 1. Priorité immédiate : design system commun

Objectif : obtenir une identité visuelle cohérente avant d'ajouter davantage de logique métier.

- Créer les tokens partagés : orange Foodie, vert succès, textes, bordures, ombres, rayons, dimensions mobile et sidebar admin.
- Remplacer les styles inline par des composants réutilisables : `MobileFrame`, `StatusBar`, `BottomTabBar`, `PrimaryButton`, `FoodCard`, `OrderCard`, `MapPreview`, `MetricCard`.
- Définir une librairie d'illustrations/images : burgers, pizzas, livreur scooter, carte, confirmation, preuve photo.
- Normaliser les états : vide, chargement, erreur, hors ligne, commande en retard, paiement refusé.

## 2. App client : écrans à produire en premier

La maquette client montre 15 écrans. L'ordre de livraison recommandé est :

1. Splash / onboarding avec logo, illustrations et CTA.
2. Connexion / inscription avec email, téléphone, Google, Apple et mot de passe oublié.
3. Accueil avec adresse active, recherche, bannière promo, catégories, restaurants populaires et bottom nav.
4. Liste restaurants avec recherche, filtres, tri, cards et frais/ETA.
5. Menu restaurant avec hero image, favoris, catégories horizontales et produits.
6. Détail produit avec options, suppléments, quantité et ajout panier.
7. Panier avec quantités, suppression, sous-total, livraison et total.
8. Adresse de livraison avec adresses enregistrées et nouvelle adresse.
9. Paiement Stripe avec carte, PayPal/Apple Pay simulés, espèces si activé et résumé.
10. Confirmation commande avec numéro, adresse, ETA et bouton suivi.
11. Suivi commande avec timeline, carte, livreur, appels et chat.
12. Historique commandes avec filtres et statuts.
13. Profil avec adresses, paiements, commandes, favoris, parrainage, support et déconnexion.
14. Favoris restaurants/plats.
15. Aide & support avec FAQ, tickets et contact.

## 3. App restaurant tablette

La priorité restaurant est de rendre la prise de commande réellement opérable :

- Dashboard tablette avec statut ouvert/fermé, commandes du jour, CA, temps moyen de préparation.
- Kanban temps réel : nouvelles commandes, acceptées, en préparation, prêtes, terminées/refusées.
- Détail commande : client, articles, options, allergènes, note, total, paiement, boutons accepter/refuser/prêt.
- Gestion menu : catégories, produits, options, suppléments, disponibilité, photos, prix.
- Horaires, pauses exceptionnelles et surcharge de préparation.
- Statistiques : ventes par produit, temps préparation, annulations, notes.

## 4. App livreur

La maquette livreur impose un parcours mission complet :

- Onboarding + connexion livreur.
- Dashboard avec disponibilité, livraisons, gains, temps en ligne, prochaine mission et performance.
- Offre mission avec carte, timer d'acceptation, restaurant, client, distance et gain estimé.
- Navigation pickup avec carte et instructions.
- Arrivée restaurant puis validation `commande récupérée`.
- Navigation dropoff avec contact client et ETA.
- Arrivée client, preuve photo/signature, livraison sans contact.
- Livraison terminée, gain, note client.
- Gains jour/semaine/mois, historique, profil, documents, véhicule, paiement et paramètres.

## 5. Back-office web

Le back-office doit être traité comme une vraie application desktop, pas une simple page KPI :

- Layout admin complet : sidebar sombre, topbar, recherche globale, notifications, profil admin et sélecteur de période.
- Dashboard : KPI cards, courbe commandes, donut statuts, commandes temps réel, revenus, top restaurants, top catégories, zones, activité livreurs, méthodes paiement, avis récents, alertes.
- Modules CRUD : utilisateurs, livreurs, restaurants, commandes, avis/réclamations.
- Catalogue : catégories, menus, produits, options/suppléments.
- Marketing : promotions, codes promo, bannières, fidélité/parrainage.
- Finance : paiements, commissions, revenus, retraits, factures.
- Réglages : zones de livraison, frais, moyens de paiement, paramètres globaux et apparence.

## 6. Backend nécessaire pour rendre le système fonctionnel

- Brancher Supabase Auth sur chaque surface avec rôles et redirections.
- Implémenter les CRUD Supabase pour restaurants, menus, produits, adresses, commandes, tickets et avis.
- Ajouter Stripe Connect : onboarding restaurant, PaymentIntent client, split commission, remboursements et webhooks.
- Activer Supabase Realtime : commandes restaurant, tracking client, missions livreur, dashboard admin.
- Ajouter Storage : images produits, avatars, documents livreur/restaurant, preuves livraison, factures.
- Déployer Edge Functions : create-order, create-payment-intent, dispatch-order, update-order-status, stripe-webhook, notify-user.
- Ajouter notifications FCM pour nouvelle commande, mission livreur, changement de statut et support.

## 7. Ordre de réalisation recommandé

### Sprint 1 — UI pixel proche des maquettes
- Mettre en place le design system.
- Refaire les 15 écrans client en composants propres.
- Créer le layout admin complet.
- Créer les écrans principaux livreur et restaurant.

### Sprint 2 — Données réelles Supabase
- Brancher Auth + profils.
- Brancher restaurants, menus, produits et commandes.
- Remplacer les fixtures par des repositories Supabase.
- Ajouter RLS vérifiée par rôle.

### Sprint 3 — Commande et paiement
- Créer le panier persistant.
- Créer les Edge Functions commande/paiement.
- Ajouter Stripe Connect et webhooks.
- Ajouter confirmation et historique réel.

### Sprint 4 — Realtime et dispatch
- Brancher Realtime restaurant.
- Brancher tracking livreur.
- Créer l'affectation livreur et l'acceptation/refus.
- Ajouter notifications push.

### Sprint 5 — Production readiness
- Tests unitaires et e2e.
- Observabilité, audit logs et alertes.
- RGPD, export/suppression de compte.
- CI/CD, environnements dev/staging/prod.
