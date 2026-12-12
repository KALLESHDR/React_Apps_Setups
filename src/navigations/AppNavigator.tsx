import React, { createContext, useCallback, useContext, useState } from 'react';
import { ThemeProvider } from '../hooks';
import { HomeScreen } from '../screens';
import type { NavigationContextValue, RootRouteName } from './types';

const NavigationContext = createContext<NavigationContextValue>({
  currentRoute: 'Home',
  navigate: () => {},
});

/**
 * Hook to read the active route or navigate between registered screens.
 */
export function useAppNavigation() {
  return useContext(NavigationContext);
}

/**
 * Root application navigator. Defaults to HomeScreen on app launch.
 */
export function AppNavigator() {
  const [currentRoute, setCurrentRoute] = useState<RootRouteName>('Home');

  const navigate = useCallback((route: RootRouteName) => {
    setCurrentRoute(route);
  }, []);

  const renderScreen = () => {
    switch (currentRoute) {
      case 'Home':
      default:
        return <HomeScreen />;
    }
  };

  return (
    <ThemeProvider>
      <NavigationContext.Provider value={{ currentRoute, navigate }}>
        {renderScreen()}
      </NavigationContext.Provider>
    </ThemeProvider>
  );
}
