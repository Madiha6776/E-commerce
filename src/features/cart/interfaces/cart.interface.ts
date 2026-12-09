import { ProductInterface } from "@/features/Products/interfaces/product.interface";

export interface CartRes {
  payload: Payload;
}

export interface Payload {
  status: string;
  message?: string;
  numOfCartItems: number;
  cartId: string;
  data: Data;
}

export interface Data {
  _id: string;
  cartOwner: string;
  products: CartProduct[];
  createdAt: string;
  updatedAt: string;
  __v: number;
  totalCartPrice: number;
}

export interface CartProduct {
  _id: string;
  count: number;
  price: number;
  product: ProductInterface;
}

// اسم تاني لـ Payload علشان الملفات اللي عملناها قبل كده تفضل شغّالة
export type CartResponse = Payload;