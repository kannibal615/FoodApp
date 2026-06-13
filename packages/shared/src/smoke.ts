import { rankDrivers } from './algorithms';
import { cartItems, drivers, liveOrders, restaurants } from './fixtures';
import { canTransitionOrder, quoteOrder } from './order-workflow';

const quote = quoteOrder(cartItems, { baseZone:250, distanceKm:120, demandSurcharge:0, weatherSurcharge:0, promotion:0 });
const ranked = rankDrivers(drivers, restaurants[0], liveOrders[0].deliveryAddress);
if (quote.totalCents <= 0) throw new Error('Expected a positive order quote');
if (!ranked[0]) throw new Error('Expected at least one available driver');
if (!canTransitionOrder('pending', 'accepted')) throw new Error('Expected pending orders to be acceptable');
