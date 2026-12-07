import '../../global.css';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { MarketplaceProvider } from '../context/marketplace-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <MarketplaceProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: '#080808' },
          }}
        />
      </MarketplaceProvider>
    </SafeAreaProvider>
  );
}
