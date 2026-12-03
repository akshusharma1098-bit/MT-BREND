"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Product } from "@/data/products";
import {
  CartItem,
  OrderRecord,
  SavedAddress,
  createCartItem,
  getCartCount,
  getCartSubtotal,
} from "@/lib/cart";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/utils";

export interface FlyingItem {
  id: string;
  image: string;
  startX: number;
  startY: number;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  orders: OrderRecord[];
  addresses: SavedAddress[];
  cartCount: number;
  cartSubtotal: number;
  amountToFreeShipping: number;
  freeShippingProgress: number;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isMobileMenuOpen: boolean;
  quickViewProduct: Product | null;
  flyingItems: FlyingItem[];
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  addToCart: (
    product: Product,
    options?: {
      color?: string;
      colorHex?: string;
      size?: string;
      quantity?: number;
      image?: string;
      sourceRect?: { x: number; y: number } | null;
      openDrawer?: boolean;
    }
  ) => void;
  removeFromCart: (productId: string, color: string, size: string) => void;
  updateQuantity: (productId: string, color: string, size: string, delta: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  addOrder: (order: OrderRecord) => void;
  addAddress: (address: SavedAddress) => void;
  removeAddress: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  cart: "mtbrend_cart_v1",
  wishlist: "mtbrend_wishlist_v1",
  orders: "mtbrend_orders_v1",
  addresses: "mtbrend_addresses_v1",
};

const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: "MTB-2026-8419",
    date: "18 Nov 2026",
    status: "Delivered",
    items: [
      {
        productId: "w-oversized-blazer",
        name: "Atelier Oversized Wool Blazer",
        category: "Women",
        price: 12999,
        image: "/images/products/w-oversized-blazer-1.svg",
        color: "Obsidian Black",
        colorHex: "#111111",
        size: "M",
        quantity: 1,
      },
    ],
    total: 12999,
    shippingAddress: "42 Pali Hill, Bandra West, Mumbai 400050",
    paymentMethod: "UPI",
  },
];

const INITIAL_ADDRESSES: SavedAddress[] = [
  {
    id: "addr-1",
    label: "Atelier Residence",
    fullName: "Aarav Mehta",
    phone: "+91 98204 51190",
    line1: "42 Pali Hill, Bandra West",
    city: "Mumbai",
    state: "Maharashtra",
    postalCode: "400050",
    isDefault: true,
  },
  {
    id: "addr-2",
    label: "Studio Office",
    fullName: "Aarav Mehta",
    phone: "+91 98204 51190",
    line1: "Level 8, One BKC, Bandra Kurla Complex",
    city: "Mumbai",
    state: "Maharashtra",
    postalCode: "400051",
  },
];

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(["w-oversized-blazer", "s-minimal-sneakers"]);
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [addresses, setAddresses] = useState<SavedAddress[]>(INITIAL_ADDRESSES);
  const [hydrated, setHydrated] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [flyingItems, setFlyingItems] = useState<FlyingItem[]>([]);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const savedCart = localStorage.getItem(STORAGE_KEYS.cart);
        const savedWishlist = localStorage.getItem(STORAGE_KEYS.wishlist);
        const savedOrders = localStorage.getItem(STORAGE_KEYS.orders);
        const savedAddresses = localStorage.getItem(STORAGE_KEYS.addresses);

        if (savedCart) setCart(JSON.parse(savedCart));
        if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
        if (savedOrders) setOrders(JSON.parse(savedOrders));
        if (savedAddresses) setAddresses(JSON.parse(savedAddresses));
      } catch {
        // Ignore storage read errors in restricted environments
      } finally {
        setHydrated(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
      localStorage.setItem(STORAGE_KEYS.addresses, JSON.stringify(addresses));
    } catch {
      // Ignore storage write errors
    }
  }, [cart, wishlist, orders, addresses, hydrated]);

  // Escape key closes active modals/drawers
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCartOpen(false);
        setIsSearchOpen(false);
        setIsMobileMenuOpen(false);
        setQuickViewProduct(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const triggerFlyToCart = useCallback((image: string, startX: number, startY: number) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setFlyingItems((prev) => [...prev, { id, image, startX, startY }]);
    setTimeout(() => {
      setFlyingItems((prev) => prev.filter((item) => item.id !== id));
    }, 750);
  }, []);

  const addToCart = useCallback(
    (
      product: Product,
      options?: {
        color?: string;
        colorHex?: string;
        size?: string;
        quantity?: number;
        image?: string;
        sourceRect?: { x: number; y: number } | null;
        openDrawer?: boolean;
      }
    ) => {
      const nextItem = createCartItem(product, options);

      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (i) =>
            i.productId === nextItem.productId &&
            i.color === nextItem.color &&
            i.size === nextItem.size
        );
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + nextItem.quantity,
          };
          return updated;
        }
        return [...prev, nextItem];
      });

      if (options?.sourceRect) {
        triggerFlyToCart(nextItem.image, options.sourceRect.x, options.sourceRect.y);
      }

      if (options?.openDrawer !== false) {
        setTimeout(() => setIsCartOpen(true), options?.sourceRect ? 320 : 0);
      }
    },
    [triggerFlyToCart]
  );

  const removeFromCart = useCallback((productId: string, color: string, size: string) => {
    setCart((prev) =>
      prev.filter(
        (i) => !(i.productId === productId && i.color === color && i.size === size)
      )
    );
  }, []);

  const updateQuantity = useCallback(
    (productId: string, color: string, size: string, delta: number) => {
      setCart((prev) =>
        prev
          .map((item) => {
            if (
              item.productId === productId &&
              item.color === color &&
              item.size === size
            ) {
              const nextQty = item.quantity + delta;
              return nextQty > 0 ? { ...item, quantity: nextQty } : null;
            }
            return item;
          })
          .filter((item): item is CartItem => item !== null)
      );
    },
    []
  );

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const addOrder = useCallback((order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
  }, []);

  const addAddress = useCallback((address: SavedAddress) => {
    setAddresses((prev) => [...prev, address]);
  }, []);

  const removeAddress = useCallback((id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const cartCount = useMemo(() => getCartCount(cart), [cart]);
  const cartSubtotal = useMemo(() => getCartSubtotal(cart), [cart]);
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const freeShippingProgress = Math.min(
    100,
    Math.round((cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      orders,
      addresses,
      cartCount,
      cartSubtotal,
      amountToFreeShipping,
      freeShippingProgress,
      isCartOpen,
      isSearchOpen,
      isMobileMenuOpen,
      quickViewProduct,
      flyingItems,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      openSearch: () => setIsSearchOpen(true),
      closeSearch: () => setIsSearchOpen(false),
      openMobileMenu: () => setIsMobileMenuOpen(true),
      closeMobileMenu: () => setIsMobileMenuOpen(false),
      openQuickView: (p) => setQuickViewProduct(p),
      closeQuickView: () => setQuickViewProduct(null),
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted,
      addOrder,
      addAddress,
      removeAddress,
    }),
    [
      cart,
      wishlist,
      orders,
      addresses,
      cartCount,
      cartSubtotal,
      amountToFreeShipping,
      freeShippingProgress,
      isCartOpen,
      isSearchOpen,
      isMobileMenuOpen,
      quickViewProduct,
      flyingItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted,
      addOrder,
      addAddress,
      removeAddress,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}
