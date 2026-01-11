enum AppRoutes {
  MAIN = 'main',
  HOME = 'home',
  SEARCH = 'search',
  SANDBOX = 'sandbox',
  LOGIN = 'login',
}

export const RoutePath: Record<AppRoutes, string> = {
  [AppRoutes.MAIN]: '/',
  [AppRoutes.HOME]: '/home',
  [AppRoutes.SEARCH]: '/search',
  [AppRoutes.SANDBOX]: '/sandbox',
  [AppRoutes.LOGIN]: '/login',
};
