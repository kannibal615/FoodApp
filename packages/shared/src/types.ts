export type Role = 'customer' | 'restaurant' | 'driver' | 'admin';
export type OrderStatus = 'pending' | 'accepted' | 'preparing' | 'ready' | 'assigned' | 'picked_up' | 'delivering' | 'delivered' | 'cancelled';
export type PaymentStatus = 'requires_payment' | 'paid' | 'refunded' | 'failed';
export type RestaurantStatus = 'draft' | 'active' | 'paused';
export type DriverStatus = 'offline' | 'available' | 'busy';

export interface UserProfile { id:string; role:Role; email:string; fullName:string; phone?:string; createdAt:string; }
export interface Address { label:string; line1:string; city:string; latitude:number; longitude:number; instructions?:string; }
export interface Customer { id:string; userId:string; defaultAddress:Address; referralCode:string; favorites:string[]; }
export interface Restaurant { id:string; name:string; slug:string; status:RestaurantStatus; address:string; latitude:number; longitude:number; rating:number; reviews:number; etaMinutes:[number,number]; cuisine:string[]; deliveryFeeCents:number; minimumCents:number; image:string; }
export interface MenuCategory { id:string; restaurantId:string; name:string; position:number; }
export interface ProductOption { id:string; name:string; priceDeltaCents:number; required?:boolean; }
export interface Product { id:string; restaurantId:string; categoryId:string; name:string; description:string; priceCents:number; image:string; available:boolean; options:ProductOption[]; }
export interface CartItem { productId:string; name:string; quantity:number; unitPriceCents:number; optionIds:string[]; }
export interface Order { id:string; publicRef:string; customerId:string; restaurantId:string; status:OrderStatus; paymentStatus:PaymentStatus; subtotalCents:number; deliveryFeeCents:number; totalCents:number; deliveryAddress:Address; items:CartItem[]; createdAt:string; }
export interface Driver { id:string; name:string; status:DriverStatus; vehicleType:'bike'|'scooter'|'car'; latitude:number; longitude:number; reliabilityScore:number; refusalCount:number; lateCount:number; }
export interface DeliveryAssignment { id:string; orderId:string; driverId:string; score:number; status:'offered'|'accepted'|'rejected'|'completed'; }
export interface Promotion { code:string; label:string; discountCents:number; percentOff?:number; active:boolean; }
export interface SupportTicket { id:string; orderRef?:string; subject:string; status:'open'|'pending'|'closed'; priority:'low'|'medium'|'high'; }
