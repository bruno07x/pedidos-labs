import { expect, test } from '@jest/globals';
import { createOrder } from '../src/orders';

/** Checks that the order contains the requested items. */
function expectOrderWithItems(): void {
  const items = [{ productId: 'book-1', quantity: 2 }];

  expect(createOrder(items)).toEqual({ items });
}

/** Checks that creating an order without items throws an error. */
function expectEmptyOrderRejection(): void {
  expect(createOrder.bind(undefined, [])).toThrow('An order must contain at least one item.');
}

test('creates an order with the requested items', expectOrderWithItems);
test('rejects an order without items', expectEmptyOrderRejection);
