import type { CartItem, Driver, Product } from './types';

export type DriverCandidate = { etaRestaurant:number; restaurantWait:number; totalDistance:number; latePenalty:number; refusalPenalty:number; reliabilityBonus:number };
export function deliveryAssignmentScore(candidate: DriverCandidate): number {
  return round2(0.35*candidate.etaRestaurant + 0.20*candidate.restaurantWait + 0.15*candidate.totalDistance + 0.10*candidate.latePenalty + 0.10*candidate.refusalPenalty - 0.10*candidate.reliabilityBonus);
}
export type DeliveryFeeInput = { baseZone:number; distanceKm:number; demandSurcharge:number; weatherSurcharge:number; promotion:number };
export function customerDeliveryFee(input: DeliveryFeeInput): number {
  return Math.max(0, round2(input.baseZone + input.distanceKm + input.demandSurcharge + input.weatherSurcharge - input.promotion));
}
export type DriverPayInput = { guaranteedMinimum:number; pickupDistance:number; dropoffDistance:number; bonus:number; tip:number };
export function driverEarning(input: DriverPayInput): number {
  return round2(input.guaranteedMinimum + input.pickupDistance + input.dropoffDistance + input.bonus + input.tip);
}
export function formatMoney(cents: number, locale = 'fr-FR') { return new Intl.NumberFormat(locale, { style:'currency', currency:'EUR' }).format(cents / 100); }
export function cartSubtotal(items: CartItem[]) { return items.reduce((sum, item) => sum + item.quantity * item.unitPriceCents, 0); }
export function productOptionTotal(product: Product, optionIds: string[]) { return product.options.filter(option => optionIds.includes(option.id)).reduce((sum, option) => sum + option.priceDeltaCents, 0); }
export function haversineKm(a:{latitude:number;longitude:number}, b:{latitude:number;longitude:number}) {
  const r = 6371;
  const dLat = deg2rad(b.latitude-a.latitude);
  const dLon = deg2rad(b.longitude-a.longitude);
  const lat1 = deg2rad(a.latitude);
  const lat2 = deg2rad(b.latitude);
  const h = Math.sin(dLat/2)**2 + Math.cos(lat1)*Math.cos(lat2)*Math.sin(dLon/2)**2;
  return round2(2*r*Math.asin(Math.sqrt(h)));
}
export function rankDrivers(drivers: Driver[], restaurant:{latitude:number;longitude:number}, customer:{latitude:number;longitude:number}) {
  return drivers.filter(driver => driver.status === 'available').map(driver => {
    const pickupDistance = haversineKm(driver, restaurant);
    const dropoffDistance = haversineKm(restaurant, customer);
    const score = deliveryAssignmentScore({ etaRestaurant: pickupDistance * 4, restaurantWait: 6, totalDistance: pickupDistance + dropoffDistance, latePenalty: driver.lateCount, refusalPenalty: driver.refusalCount, reliabilityBonus: driver.reliabilityScore });
    return { driver, pickupDistance, dropoffDistance, score };
  }).sort((a,b) => a.score - b.score);
}
function deg2rad(value:number) { return value * Math.PI / 180; }
function round2(value:number) { return Math.round(value * 100) / 100; }
