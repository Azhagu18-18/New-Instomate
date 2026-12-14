import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('insomate_cart') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('insomate_cart', JSON.stringify(items));
  }, [items]);

  function addItem(product, qty = 1) {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.productId === product._id);
      if (idx > -1) {
        const next = [...prev];
        const maxStock = product.stock || 10;
        next[idx] = { ...next[idx], qty: Math.min(maxStock, next[idx].qty + qty) };
        return next;
      }
      return [
        ...prev,
        {
          productId: product._id,
          slug: product.slug,
          title: product.title,
          brand: product.brand,
          sku: product.sku,
          price: product.price,
          originalPrice: product.originalPrice,
          conditionGrade: product.conditionGrade,
          stock: product.stock,
          image: product.images?.[0]?.src480 || product.images?.[0]?.url || '',
          qty: Math.min(product.stock || 1, qty)
        }
      ];
    });
  }

  function updateQty(productId, qty) {
    if (qty < 1) {
      removeItem(productId);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, qty: Math.min(i.stock || 10, qty) } : i))
    );
  }

  function removeItem(productId) {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }

  function clearCart() {
    setItems([]);
  }

  const itemCount = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shippingCharge = subtotal === 0 || subtotal >= 25000 ? 0 : 350;
  const grandTotal = subtotal + shippingCharge;

  return (
    <CartContext.Provider
      value={{ items, itemCount, subtotal, shippingCharge, grandTotal, addItem, updateQty, removeItem, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
