import React, { createContext, useContext, useEffect, useState } from 'react';
import { CartItem, Product } from '../types';
import { useStore } from './StoreContext';

interface DetailedCartItem extends CartItem {
  product: Product;
  lineTotal: number;
}

interface CartContextValue {
  items: CartItem[];
  detailedItems: DetailedCartItem[];
  totalCount: number;
  subtotal: number;
  shippingFee: number;
  freeShippingThreshold: number;
  addToCart: (
    productId: string,
    quantity?: number,
    selectedSize?: string,
    selectedColor?: string
  ) => void;
  updateQuantity: (
    productId: string,
    selectedSize: string,
    selectedColor: string,
    quantity: number
  ) => void;
  removeFromCart: (productId: string, selectedSize: string, selectedColor: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const CART_KEY = 'apnabazaar_demo_cart';
const FREE_SHIPPING_THRESHOLD = 3000;
const STANDARD_SHIPPING_FEE = 200;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { products } = useStore();
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  const addToCart: CartContextValue['addToCart'] = (
    productId,
    quantity = 1,
    selectedSize,
    selectedColor
  ) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    const size = selectedSize || product.sizes[0] || 'Standard';
    const color = selectedColor || product.colors[0] || 'Default';

    setItems((prev) => {
      const idx = prev.findIndex(
        (i) =>
          i.productId === productId &&
          i.selectedSize === size &&
          i.selectedColor === color
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: Math.min(next[idx].quantity + quantity, product.stock || 99),
        };
        return next;
      }
      return [...prev, { productId, quantity, selectedSize: size, selectedColor: color }];
    });
  };

  const updateQuantity: CartContextValue['updateQuantity'] = (
    productId,
    selectedSize,
    selectedColor,
    quantity
  ) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedSize, selectedColor);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId &&
        item.selectedSize === selectedSize &&
        item.selectedColor === selectedColor
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeFromCart: CartContextValue['removeFromCart'] = (
    productId,
    selectedSize,
    selectedColor
  ) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.selectedSize === selectedSize &&
            item.selectedColor === selectedColor
          )
      )
    );
  };

  const clearCart = () => setItems([]);

  const detailedItems: DetailedCartItem[] = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return {
        ...item,
        product,
        lineTotal: product.price * item.quantity,
      };
    })
    .filter((x): x is DetailedCartItem => x !== null);

  const totalCount = detailedItems.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = detailedItems.reduce((sum, i) => sum + i.lineTotal, 0);
  const shippingFee =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;

  return (
    <CartContext.Provider
      value={{
        items,
        detailedItems,
        totalCount,
        subtotal,
        shippingFee,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
