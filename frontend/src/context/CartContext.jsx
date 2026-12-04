import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  addToCart,
  fetchCart,
  placeOrder,
  removeCartItem,
  updateCartItem,
} from '../api/client';

const EMPTY_CART = {
  items: [],
  totalCount: 0,
  subtotalInr: 0,
  subtotal: '₹0',
  careKitInr: 0,
  careKitTotal: '₹0',
  totalInr: 0,
  total: '₹0',
};

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(EMPTY_CART);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);

  const refreshCart = useCallback(async () => {
    try {
      const data = await fetchCart();
      if (data?.cart) setCart(data.cart);
    } catch {
      // Backend may be offline during standalone frontend preview
    }
  }, []);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addItem = useCallback(async (payload) => {
    setIsBusy(true);
    setLastOrder(null);
    try {
      const data = await addToCart(payload);
      if (data?.cart) setCart(data.cart);
      return data;
    } finally {
      setIsBusy(false);
    }
  }, []);

  const updateItem = useCallback(async (id, payload) => {
    setIsBusy(true);
    try {
      const data = await updateCartItem(id, payload);
      if (data?.cart) setCart(data.cart);
      return data;
    } finally {
      setIsBusy(false);
    }
  }, []);

  const removeItem = useCallback(async (id) => {
    setIsBusy(true);
    try {
      const data = await removeCartItem(id);
      if (data?.cart) setCart(data.cart);
      return data;
    } finally {
      setIsBusy(false);
    }
  }, []);

  const submitOrder = useCallback(async (orderForm) => {
    setIsBusy(true);
    try {
      const data = await placeOrder(orderForm);
      if (data?.order) {
        setLastOrder(data.order);
        setCart(EMPTY_CART);
      }
      return data;
    } finally {
      setIsBusy(false);
    }
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        isBusy,
        lastOrder,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        clearLastOrder: () => setLastOrder(null),
        refreshCart,
        addItem,
        updateItem,
        removeItem,
        submitOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
