import type { Address, CartItem, Driver, OrderStatus, PaymentStatus } from './types';

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: { code: string; message: string } };
export type CreateOrderRequest = { customerId:string; restaurantId:string; deliveryAddress:Address; items:CartItem[]; promoCode?:string };
export type CreateOrderResponse = { orderId:string; publicRef:string; clientSecret:string; totalCents:number };
export type OrderEventPayload = { orderId:string; status:OrderStatus; note?:string; occurredAt:string };
export type DriverLocationPayload = { driverId:string; latitude:number; longitude:number; heading?:number; updatedAt:string };
export type DispatchOrderRequest = { orderId:string; restaurant:{latitude:number;longitude:number}; customer:{latitude:number;longitude:number}; drivers:Driver[] };
export type DispatchOrderResponse = { orderId:string; driverId:string; score:number; pickupDistance:number; dropoffDistance:number };
export type PaymentWebhookPayload = { orderId:string; paymentIntentId:string; status:PaymentStatus; amountCents:number };

export function ok<T>(data:T): ApiResult<T> { return { ok:true, data }; }
export function fail<T = never>(code:string, message:string): ApiResult<T> { return { ok:false, error:{ code, message } }; }
