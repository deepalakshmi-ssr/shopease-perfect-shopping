import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

import { products, type Product } from "../lib/catalog";

type CartLine = { product: Product; quantity: number };

type StoreContextValue = {
  cartItems: CartLine[];
  cartCount: number;
  subtotal: number;
  addToCart: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const value = useMemo<StoreContextValue>(() => {
    const cartItems = Object.entries(quantities)
      .map(([productId, quantity]) => {
        const product = products.find((item) => item.id === productId);
        return product ? { product, quantity } : null;
      })
      .filter((item): item is CartLine => item !== null);

    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    return {
      cartItems,
      cartCount,
      subtotal,
      addToCart: (productId) => {
        setQuantities((current) => ({ ...current, [productId]: (current[productId] ?? 0) + 1 }));
      },
      setQuantity: (productId, quantity) => {
        setQuantities((current) => {
          if (quantity < 1) {
            const next = { ...current };
            delete next[productId];
            return next;
          }
          return { ...current, [productId]: Math.min(quantity, 99) };
        });
      },
      removeFromCart: (productId) => {
        setQuantities((current) => {
          const next = { ...current };
          delete next[productId];
          return next;
        });
      },
    };
  }, [quantities]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStore must be used inside StoreProvider");
  return store;
}