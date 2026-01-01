import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type OrderItem = {
  id: string;
  name: string;
  price: number;
  image_url?: string;
  quantity: number;
};

export type Order = {
  orderId: string;
  items: OrderItem[];
  totalItems: number;
  totalPrice: number;
  createdAt: string;
};

type OrderStore = {
  orders: Order[];
  addOrder: (order: Order) => void;
  clearOrders: () => void;
};

export const useOrderStore = create<OrderStore>()(
  persist(
    (set) => ({
      orders: [],

      addOrder: (order) =>
        set((state) => ({
          orders: [order, ...state.orders],
        })),

      clearOrders: () => set({ orders: [] }),
    }),
    {
      name: "orders-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
