import { Product } from "@/data/products";

export interface CartItem {
  productId: string;
  name: string;
  category: string;
  price: number;
  image: string;
  color: string;
  colorHex: string;
  size: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  status: "Confirmed" | "In Transit" | "Delivered";
  items: CartItem[];
  total: number;
  shippingAddress: string;
  paymentMethod: string;
}

export interface SavedAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  postalCode: string;
  isDefault?: boolean;
}

export function getCartSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function getCartCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function createCartItem(
  product: Product,
  options?: { color?: string; colorHex?: string; size?: string; quantity?: number; image?: string }
): CartItem {
  const defaultColor = product.colors[0];
  return {
    productId: product.id,
    name: product.name,
    category: product.category,
    price: product.price,
    image: options?.image ?? product.images[0],
    color: options?.color ?? defaultColor.name,
    colorHex: options?.colorHex ?? defaultColor.hex,
    size: options?.size ?? product.sizes[0],
    quantity: options?.quantity ?? 1,
  };
}
