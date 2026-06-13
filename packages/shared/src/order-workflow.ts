import { cartSubtotal, customerDeliveryFee, driverEarning, productOptionTotal, type DeliveryFeeInput, type DriverPayInput } from './algorithms';
import type { Address, CartItem, Order, OrderStatus, Product } from './types';

export const orderStatusFlow: Record<OrderStatus, OrderStatus[]> = {
  pending: ['accepted', 'cancelled'],
  accepted: ['preparing', 'cancelled'],
  preparing: ['ready', 'cancelled'],
  ready: ['assigned', 'cancelled'],
  assigned: ['picked_up', 'cancelled'],
  picked_up: ['delivering', 'cancelled'],
  delivering: ['delivered', 'cancelled'],
  delivered: [],
  cancelled: []
};

export function canTransitionOrder(from: OrderStatus, to: OrderStatus) {
  return orderStatusFlow[from].includes(to);
}

export function transitionOrder(order: Order, to: OrderStatus, now = new Date()): Order {
  if (!canTransitionOrder(order.status, to)) {
    throw new Error(`Invalid order transition from ${order.status} to ${to}`);
  }
  return { ...order, status: to, createdAt: order.createdAt || now.toISOString() };
}

export function buildCartItem(product: Product, quantity: number, optionIds: string[] = []): CartItem {
  if (quantity < 1) throw new Error('Quantity must be at least 1');
  const unitPriceCents = product.priceCents + productOptionTotal(product, optionIds);
  return { productId: product.id, name: product.name, quantity, unitPriceCents, optionIds };
}

export function quoteOrder(items: CartItem[], fee: DeliveryFeeInput, promoCents = 0) {
  const subtotalCents = cartSubtotal(items);
  const deliveryFeeCents = Math.round(customerDeliveryFee(fee));
  const discountCents = Math.min(subtotalCents, Math.max(0, promoCents));
  const totalCents = Math.max(0, subtotalCents + deliveryFeeCents - discountCents);
  return { subtotalCents, deliveryFeeCents, discountCents, totalCents };
}

export function createDraftOrder(input: {
  id: string;
  publicRef: string;
  customerId: string;
  restaurantId: string;
  deliveryAddress: Address;
  items: CartItem[];
  fee: DeliveryFeeInput;
  promoCents?: number;
  createdAt?: string;
}): Order {
  const quote = quoteOrder(input.items, input.fee, input.promoCents);
  return {
    id: input.id,
    publicRef: input.publicRef,
    customerId: input.customerId,
    restaurantId: input.restaurantId,
    status: 'pending',
    paymentStatus: 'requires_payment',
    subtotalCents: quote.subtotalCents,
    deliveryFeeCents: quote.deliveryFeeCents,
    totalCents: quote.totalCents,
    deliveryAddress: input.deliveryAddress,
    items: input.items,
    createdAt: input.createdAt ?? new Date().toISOString()
  };
}

export function quoteDriverMission(pay: DriverPayInput) {
  return Math.round(driverEarning(pay));
}
