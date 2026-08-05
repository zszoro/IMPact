"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem, Order, Product } from "@/types";
import { products } from "@/data/products";

type Toast = { id: number; message: string } | null;
type ShopContextValue = {
  cart: CartItem[]; favorites: string[]; orders: Order[]; cartOpen: boolean; searchOpen: boolean; toast: Toast;
  setCartOpen: (open: boolean) => void; setSearchOpen: (open: boolean) => void;
  addToCart: (product: Product, options?: { size?: string; color?: string; quantity?: number }) => void;
  updateQuantity: (index: number, quantity: number) => void; removeFromCart: (index: number) => void;
  toggleFavorite: (id: string) => void; createOrder: (total: number) => Order; clearCart: () => void;
  cartCount: number; subtotal: number;
};

const ShopContext = createContext<ShopContextValue | null>(null);

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState<Toast>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const timer = window.setTimeout(() => {
        try {
          setCart(JSON.parse(localStorage.getItem("impact-cart") || "[]"));
          setFavorites(JSON.parse(localStorage.getItem("impact-favorites") || "[]"));
          setOrders(JSON.parse(localStorage.getItem("impact-orders") || "[]"));
        } catch { /* localStorage indisponível: segue com estado vazio */ }
        setReady(true);
      }, 0);
      return () => window.clearTimeout(timer);
    } catch { /* localStorage indisponível: segue com estado vazio */ }
  }, []);

  useEffect(() => { if (ready) localStorage.setItem("impact-cart", JSON.stringify(cart)); }, [cart, ready]);
  useEffect(() => { if (ready) localStorage.setItem("impact-favorites", JSON.stringify(favorites)); }, [favorites, ready]);
  useEffect(() => { if (ready) localStorage.setItem("impact-orders", JSON.stringify(orders)); }, [orders, ready]);

  const notify = useCallback((message: string) => {
    const id = Date.now(); setToast({ id, message });
    window.setTimeout(() => setToast((current) => current?.id === id ? null : current), 2600);
  }, []);

  const addToCart = useCallback((product: Product, options?: { size?: string; color?: string; quantity?: number }) => {
    const next = { productId: product.id, size: options?.size || product.sizes[0], color: options?.color || product.colors[0], quantity: options?.quantity || 1 };
    setCart((items) => {
      const index = items.findIndex((item) => item.productId === next.productId && item.size === next.size && item.color === next.color);
      if (index < 0) return [...items, next];
      return items.map((item, i) => i === index ? { ...item, quantity: Math.min(product.stock, item.quantity + next.quantity) } : item);
    });
    setCartOpen(true); notify("Produto adicionado ao carrinho");
  }, [notify]);

  const updateQuantity = useCallback((index: number, quantity: number) => setCart((items) => items.map((item, i) => i === index ? { ...item, quantity: Math.max(1, quantity) } : item)), []);
  const removeFromCart = useCallback((index: number) => { setCart((items) => items.filter((_, i) => i !== index)); notify("Produto removido"); }, [notify]);
  const toggleFavorite = useCallback((id: string) => setFavorites((items) => { const exists = items.includes(id); notify(exists ? "Removido dos favoritos" : "Adicionado aos favoritos"); return exists ? items.filter((item) => item !== id) : [...items, id]; }), [notify]);
  const createOrder = useCallback((total: number) => { const order: Order = { id: `IMP-${Date.now().toString().slice(-8)}`, createdAt: new Date().toISOString(), total, status: "aguardando pagamento", items: cart }; setOrders((items) => [order, ...items]); return order; }, [cart]);
  const clearCart = useCallback(() => setCart([]), []);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + (products.find((p) => p.id === item.productId)?.price || 0) * item.quantity, 0);
  const value = useMemo(() => ({ cart, favorites, orders, cartOpen, searchOpen, toast, setCartOpen, setSearchOpen, addToCart, updateQuantity, removeFromCart, toggleFavorite, createOrder, clearCart, cartCount, subtotal }), [cart, favorites, orders, cartOpen, searchOpen, toast, addToCart, updateQuantity, removeFromCart, toggleFavorite, createOrder, clearCart, cartCount, subtotal]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) throw new Error("useShop precisa estar dentro de ShopProvider");
  return context;
}
