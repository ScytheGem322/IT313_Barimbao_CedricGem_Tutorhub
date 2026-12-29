import type { NavigatorScreenParams } from '@react-navigation/native';

export type MainTabsParamList = {
  Sessions: undefined;
  MyBookings: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  /** Login accepts an optional email so Register can fill the field. */
  Login: { email?: string } | undefined;
  Register: undefined;
  MainTabs: NavigatorScreenParams<MainTabsParamList> | undefined;
  /** Only the id is passed; the screen reads the session from the service. */
  SessionDetails: { sessionId: number };
  /** Only the id is passed; the screen reads the session from the service. */
  BookSession: { sessionId: number };
};

export type AuthStackParamList = Pick<RootStackParamList, 'Splash' | 'Login' | 'Register'>;

declare global {
  namespace ReactNavigation {
    // React Navigation uses this interface for its global route type augmentation.
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends RootStackParamList {}
  }
}
