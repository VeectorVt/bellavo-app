import { createContext, useContext, useState, type ReactNode } from 'react';

type CartContextValue = {
  itemCount: number;
  addItem: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [itemCount, setItemCount] = useState(0);

  function addItem() {
    setItemCount((count) => count + 1);
  }

  return (
    <CartContext.Provider value={{ itemCount, addItem }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }

  return context;
}
