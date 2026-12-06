import './global.css';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CartProvider } from './src/context/cart-context';
import HomeScreen from './src/screens/home-screen';

export default function App() {
  return (
    <SafeAreaProvider>
      <CartProvider>
        <StatusBar style="light" />
        <HomeScreen />
      </CartProvider>
    </SafeAreaProvider>
  );
}
