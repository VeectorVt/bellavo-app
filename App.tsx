import './global.css';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { MarketplaceProvider } from './src/context/marketplace-context';
import LoginScreen from './src/screens/login-screen';

export default function App() {
  return (
    <SafeAreaProvider>
      <MarketplaceProvider>
        <StatusBar style="light" />
        <LoginScreen />
      </MarketplaceProvider>
    </SafeAreaProvider>
  );
}
