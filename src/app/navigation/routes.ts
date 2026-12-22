export const RootRoute = {
  Tabs: 'Tabs',
  Reader: 'Reader',
} as const;

export type RootRoute = (typeof RootRoute)[keyof typeof RootRoute];

export const TabRoute = {
  Home: 'Home',
  Explore: 'Explore',
  Library: 'Library',
  Settings: 'Settings',
} as const;

export type TabRoute = (typeof TabRoute)[keyof typeof TabRoute];
