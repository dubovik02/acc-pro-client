enum AppRoutes {
  MAIN = 'main',
  HOME = 'home',
  SEARCH = 'search',
}

export const RoutePath: Record<AppRoutes, string> = {
  [AppRoutes.MAIN]: '/',
  [AppRoutes.HOME]: '/home',
  [AppRoutes.SEARCH]: '/search',
};
