import { driverEarning, formatMoney, rankDrivers } from '../../../packages/shared/src/algorithms';
import { drivers, liveOrders, restaurants } from '../../../packages/shared/src/fixtures';

export type MissionStep = 'offer' | 'accepted' | 'arrived_restaurant' | 'picked_up' | 'arrived_customer' | 'delivered';
export const missionSteps: MissionStep[] = ['offer','accepted','arrived_restaurant','picked_up','arrived_customer','delivered'];
export const currentMission = {
  orderRef: liveOrders[0].publicRef,
  restaurant: restaurants[0].name,
  customerAddress: liveOrders[0].deliveryAddress.line1,
  steps: missionSteps,
  rankedDrivers: rankDrivers(drivers, restaurants[0], liveOrders[0].deliveryAddress),
  estimatedEarning: formatMoney(driverEarning({ guaranteedMinimum: 350, pickupDistance: 120, dropoffDistance: 210, bonus: 100, tip: 250 }))
};
