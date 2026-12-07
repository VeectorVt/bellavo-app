import {
  createContext,
  useContext,
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  initialDeliveries,
  initialProducts,
  type CartItem,
  type Delivery,
  type NewProduct,
  type Product,
  type UserRole,
  type UserSession,
} from '../types/marketplace';

type MarketplaceContextValue = {
  session: UserSession | null;
  products: Product[];
  cartItems: CartItem[];
  deliveries: Delivery[];
  isAvailableForDeliveries: boolean;
  completeDemoSignIn: (role: UserRole) => void;
  signOut: () => void;
  addProduct: (product: NewProduct) => void;
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  acceptDelivery: (deliveryId: string) => void;
  completeDelivery: (deliveryId: string) => void;
  toggleCourierAvailability: () => void;
};

const MarketplaceContext = createContext<MarketplaceContextValue | null>(null);

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<UserSession | null>(null);
  const [products, setProducts] = useState(initialProducts);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [deliveries, setDeliveries] = useState(initialDeliveries);
  const [isAvailableForDeliveries, setIsAvailableForDeliveries] = useState(true);

  const completeDemoSignIn = useCallback((role: UserRole) => {
    setSession({
      name: 'Victor',
      businessName: role === 'merchant' ? 'Ateliê Victor' : undefined,
      role,
      authProvider: 'demo',
    });
  }, []);

  const signOut = useCallback(() => {
    setSession(null);
    setProducts(initialProducts);
    setCartItems([]);
    setIsAvailableForDeliveries(true);
    setDeliveries(initialDeliveries);
  }, []);

  const addProduct = useCallback((product: NewProduct) => {
    const newProduct: Product = {
      ...product,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      sellerName: session?.businessName ?? session?.name ?? 'Sua loja',
      rating: 0,
      reviewCount: 0,
    };

    setProducts((current) => [newProduct, ...current]);
  }, [session]);

  const addToCart = useCallback((productId: string) => {
    const product = products.find((candidate) => candidate.id === productId);
    if (!product) return;

    setCartItems((current) => {
      const existingItem = current.find((item) => item.product.id === productId);

      if (existingItem) {
        return current.map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...current, { product, quantity: 1 }];
    });
  }, [products]);

  const removeFromCart = useCallback((productId: string) => {
    setCartItems((current) =>
      current.flatMap((item) => {
        if (item.product.id !== productId) return [item];
        if (item.quantity <= 1) return [];
        return [{ ...item, quantity: item.quantity - 1 }];
      }),
    );
  }, []);

  const acceptDelivery = useCallback((deliveryId: string) => {
    setDeliveries((current) => {
      if (current.some((delivery) => delivery.status === 'accepted')) {
        return current;
      }

      return current.map((delivery) =>
        delivery.id === deliveryId && delivery.status === 'available'
          ? { ...delivery, status: 'accepted' }
          : delivery,
      );
    });
  }, []);

  const completeDelivery = useCallback((deliveryId: string) => {
    setDeliveries((current) =>
      current.map((delivery) =>
        delivery.id === deliveryId && delivery.status === 'accepted'
          ? { ...delivery, status: 'delivered' }
          : delivery,
      ),
    );
  }, []);

  const toggleCourierAvailability = useCallback(() => {
    setIsAvailableForDeliveries((available) => !available);
  }, []);

  const value = useMemo(
    () => ({
      session,
      products,
      cartItems,
      deliveries,
      isAvailableForDeliveries,
      completeDemoSignIn,
      signOut,
      addProduct,
      addToCart,
      removeFromCart,
      acceptDelivery,
      completeDelivery,
      toggleCourierAvailability,
    }),
    [
      session,
      products,
      cartItems,
      deliveries,
      isAvailableForDeliveries,
      completeDemoSignIn,
      signOut,
      addProduct,
      addToCart,
      removeFromCart,
      acceptDelivery,
      completeDelivery,
      toggleCourierAvailability,
    ],
  );

  return (
    <MarketplaceContext.Provider value={value}>
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  const context = useContext(MarketplaceContext);

  if (!context) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }

  return context;
}
