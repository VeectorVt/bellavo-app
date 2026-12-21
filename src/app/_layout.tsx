import '../../global.css';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { MarketplaceProvider } from '../context/marketplace-context';
import { ThemeProvider, useAppTheme } from '../context/theme-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <MarketplaceProvider>
          <ThemedApp />
        </MarketplaceProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

function ThemedApp() {
  const { theme } = useAppTheme();
  const dark = theme === 'dark';

  return (
    <>
      <StatusBar style={dark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'fade',
          contentStyle: { backgroundColor: dark ? '#080808' : '#F7F7F5' },
        }}
      />
    </>
  );
}
