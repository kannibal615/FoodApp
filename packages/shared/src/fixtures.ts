import type { CartItem, Driver, Order, Product, Promotion, Restaurant, SupportTicket } from './types';

export const categories = ['Burgers', 'Pizzas', 'Sushis', 'Salades', 'Desserts', 'Boissons'];

export const restaurants: Restaurant[] = [
  { id:'r1', name:'Burger House', slug:'burger-house', status:'active', address:'45 Rue du Faubourg, Paris', latitude:48.873, longitude:2.323, rating:4.6, reviews:120, etaMinutes:[20,30], cuisine:['Burgers','Américain'], minimumCents:1000, deliveryFeeCents:250, image:'🍔' },
  { id:'r2', name:'Pizza Time', slug:'pizza-time', status:'active', address:'12 Avenue Victor Hugo, Paris', latitude:48.869, longitude:2.285, rating:4.5, reviews:80, etaMinutes:[25,35], cuisine:['Pizzas','Italien'], minimumCents:1200, deliveryFeeCents:250, image:'🍕' },
  { id:'r3', name:'Sushi Zen', slug:'sushi-zen', status:'active', address:'8 Rue Saint-Anne, Paris', latitude:48.866, longitude:2.336, rating:4.7, reviews:50, etaMinutes:[30,40], cuisine:['Sushis','Japonais'], minimumCents:1500, deliveryFeeCents:300, image:'🍣' },
  { id:'r4', name:'Green Salads', slug:'green-salads', status:'active', address:'19 Rue Oberkampf, Paris', latitude:48.864, longitude:2.372, rating:4.4, reviews:76, etaMinutes:[15,25], cuisine:['Healthy','Salades'], minimumCents:800, deliveryFeeCents:200, image:'🥗' }
];

export const products: Product[] = [
  { id:'p1', restaurantId:'r1', categoryId:'burgers', name:'Cheese Burger', description:'Steak, cheddar, salade, tomates, oignons', priceCents:990, image:'🍔', available:true, options:[{id:'o1', name:'Bacon', priceDeltaCents:150},{id:'o2', name:'Double steak', priceDeltaCents:300}] },
  { id:'p2', restaurantId:'r1', categoryId:'burgers', name:'Double Bacon', description:'Steak, bacon, cheddar, sauce maison', priceCents:1190, image:'🥓', available:true, options:[{id:'o3', name:'Sauce barbecue', priceDeltaCents:50}] },
  { id:'p3', restaurantId:'r2', categoryId:'pizzas', name:'Regina', description:'Tomate, mozzarella, jambon, champignons', priceCents:1250, image:'🍕', available:true, options:[{id:'o4', name:'Mozzarella extra', priceDeltaCents:200}] },
  { id:'p4', restaurantId:'r3', categoryId:'sushis', name:'Menu Saumon', description:'12 pièces saumon, riz vinaigré, soupe miso', priceCents:1690, image:'🍣', available:true, options:[] }
];

export const cartItems: CartItem[] = [
  { productId:'p1', name:'Cheese Burger', quantity:1, unitPriceCents:990, optionIds:['o1'] },
  { productId:'p2', name:'Double Bacon', quantity:1, unitPriceCents:1190, optionIds:[] }
];

export const liveOrders: Order[] = [
  { id:'ord1', publicRef:'FHB03K', customerId:'c1', restaurantId:'r1', status:'preparing', paymentStatus:'paid', subtotalCents:2180, deliveryFeeCents:250, totalCents:2430, deliveryAddress:{label:'Maison', line1:'25 Rue de Paris', city:'Paris', latitude:48.856, longitude:2.352}, items:cartItems, createdAt:'2026-06-13T09:41:00Z' },
  { id:'ord2', publicRef:'PZA92L', customerId:'c2', restaurantId:'r2', status:'pending', paymentStatus:'paid', subtotalCents:2500, deliveryFeeCents:250, totalCents:2750, deliveryAddress:{label:'Bureau', line1:'10 Rue Lafayette', city:'Paris', latitude:48.875, longitude:2.347}, items:[{ productId:'p3', name:'Regina', quantity:2, unitPriceCents:1250, optionIds:[] }], createdAt:'2026-06-13T10:02:00Z' }
];

export const drivers: Driver[] = [
  { id:'d1', name:'Nora', status:'available', vehicleType:'bike', latitude:48.872, longitude:2.320, reliabilityScore:4.9, refusalCount:1, lateCount:0 },
  { id:'d2', name:'Karim', status:'available', vehicleType:'scooter', latitude:48.861, longitude:2.350, reliabilityScore:4.6, refusalCount:0, lateCount:2 },
  { id:'d3', name:'Lina', status:'busy', vehicleType:'car', latitude:48.881, longitude:2.300, reliabilityScore:4.8, refusalCount:2, lateCount:1 }
];

export const promotions: Promotion[] = [{ code:'WELCOME20', label:'-20% première commande', discountCents:500, percentOff:20, active:true }];
export const supportTickets: SupportTicket[] = [{ id:'t1', orderRef:'FHB03K', subject:'Adresse à préciser', status:'pending', priority:'medium' }];
export const orderTimeline = [
  { status:'confirmed', label:'Commande confirmée', time:'09:41', done:true },
  { status:'preparing', label:'En préparation', time:'09:45', done:true },
  { status:'delivering', label:'En cours de livraison', time:'10:05', done:true },
  { status:'delivered', label:'Livrée', time:'10:21', done:false }
];
