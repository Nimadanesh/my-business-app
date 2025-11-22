import { OrderItem } from "@/components/features/OrderForm/types";

interface OrderTotals {
  totalPrice: number;
  totalMeters: number;
}

export const calculateOnlineFormOrderTotals = (items: OrderItem[]): OrderTotals => {
  return items.reduce(
    (acc, item) => {
      // Get the latest price from the product
      const priceDoc = item.product.prices?.docs?.[0]; // latest price
      const price = typeof priceDoc === "string" ? 0 : (priceDoc?.price ?? 0);

      // Calculate total based on whether length exists
      const itemTotal = item.length ? item.count * item.length : item.count;
      const itemPrice = itemTotal * price;

      return {
        // Only add to total meters if length exists
        totalMeters: acc.totalMeters + (item.length ? itemTotal : 0),
        // Always add to total price
        totalPrice: acc.totalPrice + itemPrice,
      };
    },
    { totalMeters: 0, totalPrice: 0 },
  );
};
