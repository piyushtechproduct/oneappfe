import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { OrderLine } from '../types/models';

interface CartContextValue {
  cart: OrderLine[];
  addItem: (item: OrderLine) => void;
  removeItem: (sku: string) => void;
  clearCart: () => void;
  setCart: (items: OrderLine[]) => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCartInternal] = useState<OrderLine[]>([]);

  const addItem = (item: OrderLine) => {
    setCartInternal((prev) => [...prev, item]); // TODO: merge by SKU for real logic
  };
  const removeItem = (sku: string) => {
    setCartInternal((prev) => prev.filter(i => i.sku !== sku));
  };
  const clearCart = () => setCartInternal([]);
  const setCart = (items: OrderLine[]) => setCartInternal(items);

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, clearCart, setCart }}>
      {children}
    </CartContext.Provider>
  );
};

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
