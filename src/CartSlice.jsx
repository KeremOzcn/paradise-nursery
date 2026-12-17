import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addItem(state, { payload: plant }) {
      if (!state.items.some((item) => item.id === plant.id)) {
        state.items.push({ ...plant, quantity: 1 });
      }
    },
    updateQuantity(state, { payload: { id, quantity } }) {
      const index = state.items.findIndex((item) => item.id === id);
      if (index === -1 || !Number.isSafeInteger(quantity) || quantity < 0) return;

      if (quantity === 0) {
        state.items.splice(index, 1);
      } else {
        state.items[index].quantity = quantity;
      }
    },
    removeItem(state, { payload: id }) {
      state.items = state.items.filter((item) => item.id !== id);
    },
  },
});

export const { addItem, updateQuantity, removeItem } = cartSlice.actions;
export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) =>
  selectCartItems(state).reduce((count, item) => count + item.quantity, 0);
export const getSubtotal = (item) => item.priceCents * item.quantity;
export const selectCartTotal = (state) =>
  selectCartItems(state).reduce((total, item) => total + getSubtotal(item), 0);

export default cartSlice.reducer;
