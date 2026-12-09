import { CartProduct } from "@/features/cart/interfaces/cart.interface";

export interface ShippingAddress {
  details: string;
  phone: string;
  city: string;
  postalCode?: string;
}

export interface OrderUser {
  _id: string;
  name: string;
  email: string;
  phone: string;
}

export interface Order {
  _id: string;
  id: number;
  shippingAddress?: ShippingAddress;
  taxPrice: number;
  shippingPrice: number;
  totalOrderPrice: number;
  paymentMethodType: "cash" | "card";
  isPaid: boolean;
  isDelivered: boolean;
  paidAt?: string;
  user: OrderUser;
  cartItems: CartProduct[];
  createdAt: string;
  updatedAt: string;
}

// create Cash Order
export interface CreateOrderResponse {
  status: string;
  message: string;
  user: { id: string; name: string; email: string };
  pricing: {
    cartPrice: number;
    taxPrice: number;
    shippingPrice: number;
    totalOrderPrice: number;
  };
  data: Order;
}