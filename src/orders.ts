export type OrderItem = {
  productId: string;
  quantity: number;
};

export type Order = {
  items: OrderItem[];
};

/**
 * Creates a fictional order from the supplied items.
 * @param items - The items to include in the order.
 * @returns The new order.
 * @throws {Error} If the item list is empty.
 */
export function createOrder(items: readonly OrderItem[]): Order {
  if (items.length === 0) {
    throw new Error('An order must contain at least one item.');
  }

  return { items: [...items] };
}
