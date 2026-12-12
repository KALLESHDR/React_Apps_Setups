export type RootStackParamList = {
  Home: undefined;
};

export type RootRouteName = keyof RootStackParamList;

export interface NavigationContextValue {
  currentRoute: RootRouteName;
  navigate: (route: RootRouteName) => void;
}
