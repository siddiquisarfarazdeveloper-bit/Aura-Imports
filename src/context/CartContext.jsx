import React, { createContext, useContext, useState, useEffect } from 'react';

/**
 * @typedef {Object} CartItem
 * @property {string} key
 * @property {string} id
 * @property {string} name
 * @property {string} category
 * @property {number} price
 * @property {number | null} [compareAtPrice]
 * @property {string} image
 * @property {string} size
 * @property {string} color
 * @property {number} quantity
 */

/**
 * @typedef {Object} AddToCartOptions
 * @property {string} [size]
 * @property {string} [color]
 * @property {number} [quantity]
 * @property {boolean} [openDrawer]
 */

/**
 * @typedef {Object} CartContextValue
 * @property {CartItem[]} items
 * @property {boolean} isCartOpen
 * @property {() => void} openCart
 * @property {() => void} closeCart
 * @property {(product: any, options?: AddToCartOptions) => void} addToCart
 * @property {(key: string) => void} removeFromCart
 * @property {(key: string, delta: number) => void} updateQuantity
 * @property {() => void} clearCart
 * @property {number} cartCount
 * @property {number} subtotal
 */

const STORAGE_KEY = 'aura_imports_cart';

/** @type {React.Context<CartContextValue | null>} */
const CartContext = createContext(null);

/**
 * @param {{ children: React.ReactNode }} props
 */
export function CartProvider({ children }) {
  /** @type {[CartItem[], React.Dispatch<React.SetStateAction<CartItem[]>>]} */
  const [items, setItems] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [items]);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  /**
   * @param {any} product
   * @param {AddToCartOptions} [options]
   */
  const addToCart = (product, options = {}) => {
    const size = options.size || product.sizes?.[1] || product.sizes?.[0] || 'M';
    const color = options.color || product.colors?.[0]?.name || 'Default';
    const quantity = Math.max(1, options.quantity || 1);
    const key = `${product.id}__${size}__${color}`;

    setItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          compareAtPrice: product.compareAtPrice,
          image: product.images?.[0] || '',
          size,
          color,
          quantity,
        },
      ];
    });

    if (options.openDrawer !== false) {
      setIsCartOpen(true);
    }
  };

  /** @param {string} key */
  const removeFromCart = (key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  };

  /**
   * @param {string} key
   * @param {number} delta
   */
  const updateQuantity = (key, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        openCart,
        closeCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

/** @returns {CartContextValue} */
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
