import * as AuthSession from 'expo-auth-session';
import { Platform } from 'react-native';
import type { DiscoveryDocument } from 'expo-auth-session';

export const googleDiscovery: DiscoveryDocument = {
  authorizationEndpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
  tokenEndpoint: 'https://oauth2.googleapis.com/token',
  userInfoEndpoint: 'https://openidconnect.googleapis.com/v1/userinfo',
  revocationEndpoint: 'https://oauth2.googleapis.com/revoke',
};

export function getGoogleClientId() {
  if (Platform.OS === 'ios') {
    return process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID;
  }

  if (Platform.OS === 'android') {
    return process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID;
  }

  return process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
}

export function getGoogleRedirectUri() {
  return (
    process.env.EXPO_PUBLIC_GOOGLE_REDIRECT_URI ||
    AuthSession.makeRedirectUri({ scheme: 'bellavo', path: 'oauthredirect' })
  );
}
