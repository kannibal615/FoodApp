import { rankDrivers } from '../../../packages/shared/src/algorithms';
import type { DispatchOrderRequest } from '../../../packages/shared/src/api-contracts';

export type DispatchRequest = DispatchOrderRequest;

export function selectBestDriver(request: DispatchRequest) {
  const [best] = rankDrivers(request.drivers, request.restaurant, request.customer);
  return best ? { orderId: request.orderId, driverId: best.driver.id, score: best.score, pickupDistance: best.pickupDistance, dropoffDistance: best.dropoffDistance } : null;
}

export async function handler(request: Request) {
  if (request.method !== 'POST') return Response.json({ error:'Method not allowed' }, { status:405 });
  const payload = await request.json() as DispatchRequest;
  const assignment = selectBestDriver(payload);
  if (!assignment) return Response.json({ error:'No available driver' }, { status:404 });
  return Response.json({ assignment });
}
