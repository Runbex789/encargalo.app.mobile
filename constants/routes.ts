export const ROUTES = {
  // Auth
  WELCOME: "/(auth)",
  SIGN_IN: "/(auth)/sign-in",
  REGISTER: "/(auth)/register",

  // App
  HOME: "/(app)/home",
  ORDERS: "/(app)/orders",
  PROFILE: "/(app)/profile",
  ADD_ADDRESS: "/(app)/address/add-address",
} as const;

export const shopRoute = (tag: string) => `/(app)/${tag}` as const;
