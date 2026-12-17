import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { test } from 'node:test';
import { configureStore } from '@reduxjs/toolkit';

// The rubric requires a .jsx filename. The slice contains plain JavaScript.
const sliceUrl = new URL('../src/CartSlice.jsx', import.meta.url);
const hook = registerHooks({
  load(url, context, nextLoad) {
    if (url === sliceUrl.href) {
      return { format: 'module', source: readFileSync(sliceUrl, 'utf8'), shortCircuit: true };
    }
    return nextLoad(url, context);
  },
});

const {
  addItem,
  default: cartReducer,
  getSubtotal,
  removeItem,
  selectCartCount,
  selectCartItems,
  selectCartTotal,
  updateQuantity,
} = await import(sliceUrl.href);
hook.deregister();

const snake = { id: 'snake-plant', name: 'Snake Plant', priceCents: 2400 };
const rosemary = { id: 'rosemary', name: 'Rosemary', priceCents: 1950 };

function makeStore() {
  return configureStore({ reducer: { cart: cartReducer } });
}

test('quantity changes update line subtotals, total quantity, and order total', () => {
  const store = makeStore();
  store.dispatch(addItem(snake));
  store.dispatch(addItem(rosemary));
  store.dispatch(updateQuantity({ id: rosemary.id, quantity: 2 }));

  const cart = store.getState();
  assert.equal(selectCartCount(cart), 3);
  assert.deepEqual(selectCartItems(cart).map(getSubtotal), [2400, 3900]);
  assert.equal(selectCartTotal(cart), 6300);

  store.dispatch(updateQuantity({ id: rosemary.id, quantity: 1 }));
  assert.equal(selectCartCount(store.getState()), 2);
  assert.equal(selectCartTotal(store.getState()), 4350);
});

test('adding an existing plant keeps its quantity and reducing it to zero removes it', () => {
  const store = makeStore();
  store.dispatch(addItem(snake));
  store.dispatch(addItem(snake));
  assert.equal(selectCartCount(store.getState()), 1);

  store.dispatch(updateQuantity({ id: snake.id, quantity: 0 }));
  assert.deepEqual(selectCartItems(store.getState()), []);
  assert.equal(selectCartCount(store.getState()), 0);
  assert.equal(selectCartTotal(store.getState()), 0);
});

test('removing a plant clears all of its units and allows the plant to be added again', () => {
  const store = makeStore();
  store.dispatch(addItem(snake));
  store.dispatch(updateQuantity({ id: snake.id, quantity: 2 }));
  store.dispatch(removeItem(snake.id));

  assert.deepEqual(selectCartItems(store.getState()), []);
  assert.equal(selectCartCount(store.getState()), 0);
  assert.equal(selectCartTotal(store.getState()), 0);

  store.dispatch(addItem(snake));
  assert.equal(selectCartCount(store.getState()), 1);
  assert.equal(selectCartTotal(store.getState()), 2400);
});
