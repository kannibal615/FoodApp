export const customerScreens = ['Onboarding','Login','Address','Restaurants','RestaurantMenu','ProductDetail','Cart','Payment','Confirmation','Tracking','History','Favorites','Profile','Support'] as const;
export type CustomerScreen = typeof customerScreens[number];
export const customerTabScreens: CustomerScreen[] = ['Restaurants','Cart','Tracking','History','Profile'];
