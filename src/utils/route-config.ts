enum AppRoutes {
  MAIN = 'main',
  HOME = 'home',
  SEARCH = 'search',
  SANDBOX = 'sandbox',
  SIGNUP = 'signup',
  LOGIN = 'login',
  RESTORE_PASSWORD = 'restore_pass',
  INTERNAL_ERROR = 'internal_error',
  NOT_FOUND = 'not_found',
}

export const RoutePath: Record<AppRoutes, string> = {
  [AppRoutes.MAIN]: '/',
  [AppRoutes.HOME]: '/home',
  [AppRoutes.SEARCH]: '/search',
  [AppRoutes.SANDBOX]: '/sandbox',
  [AppRoutes.SIGNUP]: '/signup',
  [AppRoutes.LOGIN]: '/login',
  [AppRoutes.RESTORE_PASSWORD]: '/restore_pass',
  [AppRoutes.INTERNAL_ERROR]: '/error',
  [AppRoutes.NOT_FOUND]: '*',
};
