"use client";
// context/CartContext.tsx — Global cart state with localStorage persistence

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { Cart, CartItem, Coupon, Product } from "@/types";
import { COUPONS } from "@/lib/products";

// ─── State & Actions ────────────────────────────────────────────────────────

interface CartState extends Cart {
  isOpen: boolean;
  isHydrated: boolean;
}

type CartAction =
  | { type: "HYDRATE"; payload: Cart }
  | { type: "ADD_ITEM"; payload: { product: Product; quantity: number } }
  | { type: "REMOVE_ITEM"; payload: { productId: string } }
  | { type: "UPDATE_QUANTITY"; payload: { productId: string; quantity: number } }
  | { type: "APPLY_COUPON"; payload: { code: string } }
  | { type: "REMOVE_COUPON" }
  | { type: "CLEAR_CART" }
  | { type: "TOGGLE_CART" }
  | { type: "OPEN_CART" }
  | { type: "CLOSE_CART" };

const initialState: CartState = {
  items: [],
  coupon: null,
  updatedAt: new Date().toISOString(),
  isOpen: false,
  isHydrated: false,
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "HYDRATE":
      return {
        ...state,
        ...action.payload,
        isOpen: false,
        isHydrated: true,
      };

    case "ADD_ITEM": {
      const { product, quantity } = action.payload;
      const existingIndex = state.items.findIndex(
        (i) => i.product.id === product.id
      );
      let newItems: CartItem[];
      if (existingIndex >= 0) {
        newItems = state.items.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        newItems = [
          ...state.items,
          {
            product,
            quantity,
            addedAt: new Date().toISOString(),
          },
        ];
      }
      return {
        ...state,
        items: newItems,
        isOpen: true,
        updatedAt: new Date().toISOString(),
      };
    }

    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter(
          (i) => i.product.id !== action.payload.productId
        ),
        updatedAt: new Date().toISOString(),
      };

    case "UPDATE_QUANTITY": {
      const { productId, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((i) => i.product.id !== productId),
          updatedAt: new Date().toISOString(),
        };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        ),
        updatedAt: new Date().toISOString(),
      };
    }

    case "APPLY_COUPON": {
      const code = action.payload.code.toUpperCase().trim();
      const coupon = COUPONS[code as keyof typeof COUPONS] as Coupon | undefined;
      if (!coupon) return state;
      return { ...state, coupon, updatedAt: new Date().toISOString() };
    }

    case "REMOVE_COUPON":
      return { ...state, coupon: null, updatedAt: new Date().toISOString() };

    case "CLEAR_CART":
      return {
        ...state,
        items: [],
        coupon: null,
        updatedAt: new Date().toISOString(),
      };

    case "TOGGLE_CART":
      return { ...state, isOpen: !state.isOpen };

    case "OPEN_CART":
      return { ...state, isOpen: true };

    case "CLOSE_CART":
      return { ...state, isOpen: false };

    default:
      return state;
  }
}

// ─── Context & Provider ─────────────────────────────────────────────────────

interface CartContextValue {
  state: CartState;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  subtotal: number;
  discount: number;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextValue | null>(null);

const CART_STORAGE_KEY = "dw4u_cart_v2";

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (raw) {
        const parsed: Cart = JSON.parse(raw);
        dispatch({ type: "HYDRATE", payload: parsed });
      } else {
        dispatch({
          type: "HYDRATE",
          payload: { items: [], coupon: null, updatedAt: new Date().toISOString() },
        });
      }
    } catch {
      dispatch({
        type: "HYDRATE",
        payload: { items: [], coupon: null, updatedAt: new Date().toISOString() },
      });
    }
  }, []);

  // Persist to localStorage whenever cart changes
  useEffect(() => {
    if (!state.isHydrated) return;
    try {
      const toSave: Cart = {
        items: state.items,
        coupon: state.coupon,
        updatedAt: state.updatedAt,
      };
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(toSave));
    } catch {
      // localStorage unavailable
    }
  }, [state.items, state.coupon, state.updatedAt, state.isHydrated]);

  // Computed values
  const subtotal = state.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const discount = state.coupon
    ? Math.round(subtotal * state.coupon.discount)
    : 0;
  const total = subtotal - discount;
  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

  const addItem = useCallback((product: Product, quantity = 1) => {
    dispatch({ type: "ADD_ITEM", payload: { product, quantity } });
  }, []);

  const removeItem = useCallback((productId: string) => {
    dispatch({ type: "REMOVE_ITEM", payload: { productId } });
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      dispatch({ type: "UPDATE_QUANTITY", payload: { productId, quantity } });
    },
    []
  );

  const applyCoupon = useCallback((code: string): boolean => {
    const upper = code.toUpperCase().trim();
    const valid = upper in COUPONS;
    if (valid) dispatch({ type: "APPLY_COUPON", payload: { code } });
    return valid;
  }, []);

  const removeCoupon = useCallback(() => {
    dispatch({ type: "REMOVE_COUPON" });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR_CART" });
  }, []);

  const openCart = useCallback(() => dispatch({ type: "OPEN_CART" }), []);
  const closeCart = useCallback(() => dispatch({ type: "CLOSE_CART" }), []);
  const toggleCart = useCallback(() => dispatch({ type: "TOGGLE_CART" }), []);

  return (
    <CartContext.Provider
      value={{
        state,
        addItem,
        removeItem,
        updateQuantity,
        applyCoupon,
        removeCoupon,
        clearCart,
        openCart,
        closeCart,
        toggleCart,
        subtotal,
        discount,
        total,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return ctx;
}
